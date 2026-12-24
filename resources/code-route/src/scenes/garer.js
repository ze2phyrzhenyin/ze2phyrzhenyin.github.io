// A street and its kerb: drag the car and read what stopping there means.
import { Block } from '../kit/block.js';
import { house, hedge } from '../kit/build.js';
import { car, PAINT } from '../kit/vehicles.js';
import { post, plate } from '../kit/signs3d.js';
import { materials } from '../kit/materials.js';
import { spotAt, PARTS } from '../kerb.js';
import { Band, INKS } from './kit.js';
import { CylinderGeometry, Group, Mesh } from 'three';

const L = 112, X0 = -L / 2, W = 5.2, KERB = 3.2; // kerb line of the near side
export default function garer() {
  // Built with the car driving towards +x and the kerb at +z, then turned round, so that the fronts on the reader's side of the street are seen.
  const turned = new Group();
  const b = new Block({ w: L, d: 30, ground: 'pavement' }), N = b.bin, J = X0 + 90, q = X0;
  b.road([[X0, -4], [-X0, -4], [-X0, KERB + 2], [X0, KERB + 2]]); b.road([[J - 3, -15], [J + 3, -15], [J + 3, 15], [J - 3, 15]]);
  // Kerb: bays cut in between x = 6 and 24, otherwise the pavement comes up to the lane.
  for (const [x0, x1, z, top] of [[0, 6, KERB], [6, 24, KERB + 2], [24, 28, KERB], [28, 33, KERB, 0.045], [33, J - q - 3, KERB]]) b.pavement([[q + x0, z], [q + x1, z, x1 > 80 ? 3 : 0], [q + x1, 15], [q + x0, 15]], top ? { top } : {}); b.pavement([[J + 3, KERB, 3], [-X0, KERB], [-X0, 15], [J + 3, 15]]);
  b.pavement([[q, -4], [J - 3, -4, 3], [J - 3, -15], [q, -15]]); b.pavement([[J + 3, -4, 3], [-X0, -4], [-X0, -15], [J + 3, -15]]);
  for (const [i, x, w] of [[0, 7.6, 12.6], [1, 20.9, 12.8], [2, 40.2, 13], [3, 53.4, 12.4], [4, 66.4, 12.6], [5, 79.6, 12.2], [6, 101.6, 12]]) house(N, { x: q + x, z: 11.4, w, d: 7, rot: Math.PI, floors: 2 + (i % 2), seed: i + 30, wall: ['wall', 'wall2', 'wall3'][i % 3], shop: i % 2 === 0 });
  hedge(N, q + 3, -8, J - 5, -8, 0.9);
  // Garage between two houses: one storey, sectional door.
  const gx = q + (PARTS.find(p => p.id === 'gate').a + PARTS.find(p => p.id === 'gate').b) / 2; N.box('wall3', 4.9, 3, 6.8, gx, 1.5, 11.5).box('trim', 5.2, 0.2, 7.1, gx, 3.08, 11.5).box('trim', 3.5, 2.55, 0.1, gx, 1.28, 8.08); for (let k = 0; k < 5; k++) N.box('shutter', 3.2, 0.44, 0.1, gx, 0.3 + k * 0.48, 8.02);
  for (let x = q + 0.5; x < J - 8; x += 4.33) b.white.rect(x + 1.5, -0.4, 3, 0.12); for (const x of [6, 12, 18, 24]) b.white.rect(q + x, KERB + 1, 0.12, 1.9);
  const P = Object.fromEntries(PARTS.map(p => [p.id, p])), mid = p => q + (p.a + p.b) / 2;
  for (let x = P.cross.a + 0.25; x < P.cross.b; x += 0) { for (let z = -3.6; z < KERB; z += 1.1) b.white.rect(q + (P.cross.a + P.cross.b) / 2, z + 0.25, P.cross.b - P.cross.a, 0.5); break; }
  // Bus stop zigzag, garage door with a dropped kerb, hydrant, dashed yellow kerb.
  const zz = P.bus; for (let x = zz.a, up = 0; x < zz.b - 0.1; x += 2, up ^= 1) { const len = Math.hypot(2, 1.6); b.yellow.rect(q + x + 1, KERB - 1.1, len, 0.12, up ? -Math.atan2(1.6, 2) : Math.atan2(1.6, 2)); }
  for (let x = P.yellow.a; x < P.yellow.b - 0.4; x += 1) b.yellow.rect(q + x + 0.3, KERB - 0.08, 0.6, 0.14); b.done();
  const M = materials();
  const hyd = new Mesh(new CylinderGeometry(0.13, 0.16, 0.85, 16), M.red ?? new M.rubber.constructor({ color: 0xc4202b, roughness: 0.5 })); hyd.position.set(mid(P.hydrant), 0.56, KERB + 0.8); hyd.castShadow = true; b.add(hyd);
  const bus = post(['C6'], { x: q + P.bus.b - 1, z: KERB + 0.9, rot: -Math.PI / 2, size: 1 }), no = post(['B6d'], { x: q + P.no.a, z: KERB + 0.9, rot: -Math.PI / 2, size: 1.1 }); b.add(bus, no); const gate = plate('GARAGE', 0.9); gate.position.set(mid(P.gate), 1.55, 7.93); gate.rotation.y = Math.PI; b.add(gate);
  const me = car(PAINT.me), B = car(PAINT.a); b.add(me, B); const band = new Band(INKS.red, 0.62); b.add(band); const S = { x: 15 }; let r; const plan = () => { r = spotAt(S.x, S.x + 4.06); }; plan();
  turned.add(b); b.rotation.y = Math.PI; const cx = () => -(q + S.x + 2);
  return {
    group: turned, radius: 40, state: S, duration: 0, still: 0, focus: () => [cx(), 0], set(k, v) { S[k] = v; plan(); },
    at() { const bay = r.id === 'bay'; me.pose(q + S.x + 4.06, bay ? KERB + 1.0 : KERB - 1.12, Math.PI / 2, { run: S.x }); me.signal({ brake: false }); B.pose(q + 11.2, KERB + 1.0, Math.PI / 2); B.signal({ brake: false }); band.visible = r.fine > 0; band.material.color.set(r.fine >= 135 ? INKS.red : INKS.yellow); if (band.visible) band.span(q + r.part.a, q + r.part.b, KERB - 2.25, KERB - 0.02); },
    held: () => [cx(), 0], drag(k, g) { S.x = Math.max(12, Math.min(L - 6, -g.x - X0 - 2)); plan(); }, nudge(k, [x]) { S.x = Math.max(12, Math.min(L - 6, S.x - x * 0.5)); plan(); }, controls: [],
    read: () => [{ key: r.id, main: true, tone: r.fine ? 'bad' : null }, ...(r.fine ? [{ key: r.points ? 'fine_p' : 'fine', args: { f: r.fine, p: r.points }, main: true }] : [])],
    labels: () => [{ id: 'me', kind: 'handle', drag: 'x', key: 'me', up: true, aria: 'drag', at: { top: o => o.set(0, 1.5, 0).applyMatrix4(me.matrixWorld) } }, ...[['C6', bus], ['B6d', no]].map(([id, at]) => ({ id, kind: 'sign', key: id, sign: id, at, hide: Math.abs(at.position.x - q - S.x - 2) > 16 }))],
    views: { oblique: { moving: () => ({ from: [cx() + 11, 15, 25], to: [cx() - 2.5, 0.6, -3.6] }), fov: 32 }, plan: { moving: () => ({ from: [cx(), 52, -1.49], to: [cx(), 0, -1.5] }), fov: 32 }, driver: { of: () => me } },
  };
}
