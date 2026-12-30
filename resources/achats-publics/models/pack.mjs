// node pack.mjs <bake folder> <out folder> <data folder>   geometry -> one small binary per exhibit, textures -> webp
import fs from 'node:fs'; import { gzipSync } from 'node:zlib'; import { execFileSync } from 'node:child_process'; import { createHash } from 'node:crypto';
const hash = b => createHash('sha1').update(b).digest('hex').slice(0, 8);
const [, , IN, OUT, DATA] = process.argv; fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true }); fs.mkdirSync(DATA, { recursive: true });
const npz = f => { // plain (stored) npz reader
  const b = fs.readFileSync(f), r = {}; let o = 0;
  while (b.readUInt32LE(o) === 0x04034b50) { const nl = b.readUInt16LE(o+26), xl = b.readUInt16LE(o+28), name = b.toString('utf8', o+30, o+30+nl).replace('.npy', ''); let size = b.readUInt32LE(o+18); const s = o+30+nl+xl; if (size === 0xffffffff) size = Number(b.readBigUInt64LE(o+30+nl+4+8)); const d = b.subarray(s, s+size), hl = d.readUInt16LE(8), h = d.toString('latin1', 10, 10+hl), ty = /'descr': '<(..)'/.exec(h)[1], raw = Uint8Array.from(d.subarray(10+hl)).buffer; r[name] = ty === 'f4' ? new Float32Array(raw) : new Int32Array(raw); o = s+size; }
  return r; };
const zig = v => (v << 1) ^ (v >> 31); const X = JSON.parse(fs.readFileSync(IN+'/bake.json')).X, meta = {};
const Q = 6.4; // every exhibit fits in +-3.2 around its own origin (z from 0)
for (const g of Object.keys(X)) {
  const chunks = [], head = { x: X[g], parts: [] };
  for (const f of fs.readdirSync(IN).filter(f => f.startsWith(g+'.') && f.endsWith('.npz'))) {
    const part = f.split('.')[1], { pos, uv, tri } = npz(IN+'/'+f), key = new Map(), idx = [], P = [], U = [];
    for (const v of tri) { const p = [0, 1, 2].map(k => Math.round(((pos[v*3+k] - (k === 0 ? X[g] : 0)) / Q) * 32767)), t = [0, 1].map(k => Math.round(Math.min(1, Math.max(0, uv[v*2+k])) * 65535)), s = p+'|'+t; let i = key.get(s); if (i === undefined) { i = P.length/3; key.set(s, i); P.push(...p); U.push(...t); } idx.push(i); }
    if (P.some(v => Math.abs(v) > 32767)) throw Error('too big '+g+part);
    // delta coding, bytes split into planes so that gzip works well
    const n = P.length/3, col = [], push = a => { const lo = new Uint8Array(a.length), hi = new Uint8Array(a.length); a.forEach((v, i) => { lo[i] = v & 255; hi[i] = (v >> 8) & 255; }); col.push(lo, hi); };
    for (let k = 0; k < 3; k++) { let q = 0; push(Array.from({ length: n }, (_, i) => { const d = (P[i*3+k]-q) & 65535; q = P[i*3+k]; return zig(d << 16 >> 16) & 65535; })); }
    for (let k = 0; k < 2; k++) { let q = 0; push(Array.from({ length: n }, (_, i) => { const d = (U[i*2+k]-q) & 65535; q = U[i*2+k]; return zig(d << 16 >> 16) & 65535; })); }
    let hw = 0; push(idx.map(i => { const c = hw - i; if (i === hw) hw++; if (c > 65535) throw Error('index'); return c; }));
    head.parts.push({ n: part, v: n, i: idx.length }); chunks.push(...col);
  }
  const all = Buffer.concat(chunks.map(c => Buffer.from(c))), z = gzipSync(all, { level: 9 }); head.h = hash(z); fs.writeFileSync(`${OUT}/${g}.${head.h}.bin`, z); meta[g] = head;
  for (const p of head.parts) { const f = `${OUT}/tmp.webp`; execFileSync('cwebp', ['-quiet', '-q', p.n === 'static' ? '86' : '88', '-sharp_yuv', '-m', '6', `${IN}/${g}.${p.n}.png`, '-o', f]); const b = fs.readFileSync(f); p.h = hash(b); p.kb = Math.round(b.length/1024); fs.renameSync(f, `${OUT}/${g}.${p.n}.${p.h}.webp`); }
  console.log(g, (z.length/1024).toFixed(0)+' KB', head.parts.map(p => `${p.n} ${p.v}v ${p.i/3}t ${p.kb}KB`).join(', ')); head.parts.forEach(p => delete p.kb);
}
fs.writeFileSync(DATA+'/exhibits.json', JSON.stringify(meta));
if (fs.existsSync(IN+'/poster.png')) { execFileSync('cwebp', ['-quiet', '-q', '84', '-sharp_yuv', '-m', '6', '-resize', '2400', '0', IN+'/poster.png', '-o', OUT+'/tmp.webp']); const b = fs.readFileSync(OUT+'/tmp.webp'); fs.renameSync(OUT+'/tmp.webp', `${OUT}/poster.${hash(b)}.webp`); console.log('poster', Math.round(b.length/1024)+' KB'); }
