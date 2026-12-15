// Builds the SO-101 meshes for /guides/phone-automation/.
// Source: TheRobotStudio/SO-ARM100 @ 141aea7bcac2744d92998e30268c413202a56f96 (Apache-2.0):
//   <src>/so101_new_calib.urdf, <src>/assets/*.stl, <src>/stl/Ender_Follower_SO101.stl
// Run: node build_models.mjs <src> <out> <path to meshoptimizer/index.js>
// Output: so101.bin/.json (printed parts, simplified with meshoptimizer, positions quantised to uint16,
// URDF joint tree; the STS3215 servos are written as plain boxes, no servo CAD is redistributed),
// plate.bin/.json (the Ender plate of 11 files, for the slicing figure).
import { readFileSync, writeFileSync } from 'node:fs';
const [src, out, meshopt] = process.argv.slice(2);
const { MeshoptSimplifier: S } = await import(meshopt);
await S.ready;

function stl(file) {
  const b = readFileSync(file), pos = [], map = new Map();
  const ascii = b.subarray(0, 5).toString() === 'solid' && 84 + b.readUInt32LE(80) * 50 !== b.length;
  const verts = ascii ? [...b.toString('latin1').matchAll(/vertex\s+(\S+)\s+(\S+)\s+(\S+)/g)].map(m => [+m[1], +m[2], +m[3]]) : null;
  const n = ascii ? verts.length / 3 : b.readUInt32LE(80), idx = new Uint32Array(n * 3);
  for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) {
    const o = 84 + i * 50 + 12 + k * 12, [x, y, z] = ascii ? verts[i * 3 + k] : [b.readFloatLE(o), b.readFloatLE(o + 4), b.readFloatLE(o + 8)];
    const key = `${x.toFixed(6)},${y.toFixed(6)},${z.toFixed(6)}`;
    let id = map.get(key); if (id === undefined) { id = pos.length / 3; map.set(key, id); pos.push(x, y, z); }
    idx[i * 3 + k] = id;
  }
  return { pos: new Float32Array(pos), idx };
}
function simplify({ pos, idx }, keep, err) {
  const [r] = S.simplify(idx, pos, 3, Math.max(3, Math.floor(idx.length / 3 * keep) * 3), err, []);
  const used = new Map(), np = [], ni = new Uint32Array(r.length);
  r.forEach((v, i) => { let id = used.get(v); if (id === undefined) { id = used.size; used.set(v, id); np.push(pos[v * 3], pos[v * 3 + 1], pos[v * 3 + 2]); } ni[i] = id; });
  return { pos: new Float32Array(np), idx: ni };
}
function bounds(pos) {
  const lo = [Infinity, Infinity, Infinity], hi = [-Infinity, -Infinity, -Infinity];
  for (let i = 0; i < pos.length; i += 3) for (let k = 0; k < 3; k++) { lo[k] = Math.min(lo[k], pos[i + k]); hi[k] = Math.max(hi[k], pos[i + k]); }
  return [lo, hi];
}
function volume({ pos, idx }) {
  let v = 0;
  for (let i = 0; i < idx.length; i += 3) {
    const a = idx[i] * 3, b = idx[i + 1] * 3, c = idx[i + 2] * 3;
    v += pos[a] * (pos[b + 1] * pos[c + 2] - pos[b + 2] * pos[c + 1]) - pos[a + 1] * (pos[b] * pos[c + 2] - pos[b + 2] * pos[c]) + pos[a + 2] * (pos[b] * pos[c + 1] - pos[b + 1] * pos[c]);
  }
  return Math.abs(v / 6);
}
class Pack {
  chunks = []; size = 0; items = [];
  push(buf) { const pad = (4 - this.size % 4) % 4; if (pad) { this.chunks.push(Buffer.alloc(pad)); this.size += pad; } const at = this.size; this.chunks.push(buf); this.size += buf.length; return at; }
  add(name, m, extra = {}) {
    const [lo, hi] = bounds(m.pos), q = new Uint16Array(m.pos.length);
    for (let i = 0; i < m.pos.length; i++) { const k = i % 3, s = hi[k] - lo[k] || 1; q[i] = Math.round((m.pos[i] - lo[k]) / s * 65535); }
    const big = m.pos.length / 3 > 65535, I = big ? Uint32Array.from(m.idx) : Uint16Array.from(m.idx);
    const v = this.push(Buffer.from(q.buffer)), i = this.push(Buffer.from(I.buffer));
    this.items.push({ name, v: [v, m.pos.length / 3], i: [i, m.idx.length], u32: big, min: lo.map(x => +x.toFixed(6)), max: hi.map(x => +x.toFixed(6)), ...extra });
  }
  write(file) { writeFileSync(file, Buffer.concat(this.chunks)); return this.size; }
}

const urdf = readFileSync(`${src}/so101_new_calib.urdf`, 'utf8');
const nums = s => s.trim().split(/\s+/).map(Number);
const attr = (tag, a) => (tag.match(new RegExp(`${a}="([^"]*)"`)) || [])[1];
const arm = new Pack(), seen = new Set(), links = [], joints = [];
for (const [, name, body] of urdf.matchAll(/<link name="([^"]+)">([\s\S]*?)<\/link>/g)) {
  const visuals = [];
  for (const [, v] of body.matchAll(/<visual>([\s\S]*?)<\/visual>/g)) {
    const o = v.match(/<origin[^>]*>/)[0], mesh = attr(v.match(/<mesh[^>]*>/)[0], 'filename').split('/').pop().slice(0, -4);
    const e = { xyz: nums(attr(o, 'xyz')), rpy: nums(attr(o, 'rpy')) };
    if (mesh.startsWith('sts3215')) { const [lo, hi] = bounds(stl(`${src}/assets/${mesh}.stl`).pos); visuals.push({ ...e, kind: 'servo', box: [lo, hi].map(a => a.map(x => +x.toFixed(5))) }); continue; }
    if (!seen.has(mesh)) {
      seen.add(mesh);
      const full = stl(`${src}/assets/${mesh}.stl`), [lo, hi] = bounds(full.pos);
      arm.add(mesh, simplify(full, mesh.startsWith('waveshare') ? 1 : 0.09, 0.004), { volume_cm3: +(volume(full) * 1e6).toFixed(2), extent_mm: hi.map((x, k) => +((x - lo[k]) * 1000).toFixed(1)) });
    }
    visuals.push({ ...e, kind: 'part', mesh });
  }
  links.push({ name, visuals });
}
for (const [, head, body] of urdf.matchAll(/<joint ([^>]*type="[^"]*"[^>]*)>([\s\S]*?)<\/joint>/g)) {
  const o = body.match(/<origin[^>]*>/)[0], ax = body.match(/<axis[^>]*>/), lim = body.match(/<limit[^>]*>/);
  joints.push({ name: attr(head, 'name'), type: attr(head, 'type'), parent: attr(body.match(/<parent[^>]*>/)[0], 'link'), child: attr(body.match(/<child[^>]*>/)[0], 'link'),
    xyz: nums(attr(o, 'xyz')), rpy: nums(attr(o, 'rpy')), axis: ax ? nums(attr(ax[0], 'xyz')) : [0, 0, 1], limit: lim ? [+attr(lim[0], 'lower'), +attr(lim[0], 'upper')] : null });
}
const armBytes = arm.write(`${out}/so101.bin`);
writeFileSync(`${out}/so101.json`, JSON.stringify({ source: 'TheRobotStudio/SO-ARM100@141aea7, Apache-2.0', meshes: arm.items, links, joints }));
const plate = new Pack(), full = stl(`${src}/stl/Ender_Follower_SO101.stl`), [lo, hi] = bounds(full.pos);
const cx = (lo[0] + hi[0]) / 2, cy = (lo[1] + hi[1]) / 2;
for (let i = 0; i < full.pos.length; i += 3) { full.pos[i] -= cx; full.pos[i + 1] -= cy; full.pos[i + 2] -= lo[2]; }
plate.add('Ender_Follower_SO101', simplify(full, 0.22, 0.0015));
const plateBytes = plate.write(`${out}/plate.bin`);
writeFileSync(`${out}/plate.json`, JSON.stringify({ meshes: plate.items }));
console.log('arm', armBytes, arm.items.reduce((s, m) => s + m.i[1] / 3, 0), 'tris; plate', plateBytes, plate.items[0].i[1] / 3, 'tris');
