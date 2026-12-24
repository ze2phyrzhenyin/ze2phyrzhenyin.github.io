// A police officer in the middle: what the arms mean from your side.
import { Block } from '../kit/block.js';
import { house, tree } from '../kit/build.js';
import { car, PAINT } from '../kit/vehicles.js';
import { Person } from '../kit/people.js';
import { Path } from '../kit/path.js';
import { Drive } from '../kit/drive.js';
import { post } from '../kit/signs3d.js';
import { crew } from './kit.js';

const R = 3.5, H = 28, K = 5, LINE = 9;
export default function agent() {
  const b = new Block({ w: 2 * H, d: 2 * H, ground: 'pavement' }), N = b.bin;
  b.road([[-H, -R], [-R, -R, K], [-R, -H], [R, -H], [R, -R, K], [H, -R], [H, R], [R, R, K], [R, H], [-R, H], [-R, R, K], [-H, R]]);
  for (const [x, z] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) b.pavement([[x * R, z * R, K], [x * H, z * R], [x * H, z * H], [x * R, z * H]]);
  house(N, { x: 15, z: -15, w: 13, d: 9, floors: 2, seed: 13, shop: true }); house(N, { x: -16, z: -15, w: 13, d: 9, floors: 3, seed: 16, wall: 'wall2' }); house(N, { x: -18, z: 16, w: 11, d: 9, floors: 2, seed: 19, wall: 'wall3', rot: Math.PI }); for (const [x, z, s] of [[11, 10, 1], [19, 10, 2], [11, 19, 3]]) tree(N, { x, z, seed: s + 100, h: 6.6, r: 2.1 });
  for (const [ux, uz] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) { const rot = ux ? Math.PI / 2 : 0, m = (LINE + H) / 2; b.white.rect(ux * m, uz * m, 0.14, H - LINE, rot); for (let q = 0.4; q < R - 0.2; q += 0.95) b.white.rect(ux * LINE + uz * q, uz * LINE - ux * q, 0.55, 0.15, rot); }
  b.done(); for (const [x, z, rot, id] of [[4.6, LINE + 0.3, 0, 'feuR'], [-4.6, -LINE - 0.3, Math.PI, 'feuR'], [LINE + 0.3, -4.6, Math.PI / 2, 'feuV'], [-LINE - 0.3, 4.6, -Math.PI / 2, 'feuV']]) b.add(post([id], { x, z, rot, size: 1.2 }));
  const cop = new Person({ top: 0x1d2c4a, leg: 0x1b2230, vest: 0xd9e021, hat: 0x1d2c4a, glow: 0.4, height: 1.8 }); b.add(cop); const me = car(PAINT.me), A = car(PAINT.a); b.add(me, A);
  const S = { pose: 'side' }; let run, end, gone;
  const straight = (x0, z0, x1, z1) => Path.through([[x0, z0], [x1, z1]]), pm = straight(R / 2, H + 14, R / 2, -H - 14), pa = straight(H + 14, -R / 2, -H - 14, -R / 2);
  // Which way the officer faces, and who has to stand. Arms out = the line of the arms may drive.
  const HOW = { side: { h: Math.PI / 2, arms: 'out', me: 1, A: 0 }, front: { h: Math.PI, arms: 'out', me: 0, A: 1 }, back: { h: 0, arms: 'out', me: 0, A: 1 }, up: { h: Math.PI, arms: 'up', me: 0, A: 0 } };
  function plan() { const w = HOW[S.pose], line = H + 14 - LINE - 0.45, opt = { from: line - 14.5, v0: 8, vmax: 8, front: 0.8 }; const mk = (id, body, path, go) => ({ id, body, path, drive: new Drive(path, { ...opt, stops: go ? [] : [{ s: line, until: 1e4 }] }), go }); run = [mk('me', me, pm, w.me), mk('A', A, pa, w.A)]; const g = run.filter(d => d.go); gone = g.length ? Math.max(...g.map(d => d.drive.when(d.path.length - 14 + d.body.len))) : 7.5; end = g.length ? Math.max(...g.map(d => d.drive.when(d.path.length - 20))) : 7.5; }
  plan();
  return {
    group: b, radius: 38, state: S, still: 6, set(k, v) { S[k] = v; plan(); }, get duration() { return end; }, get gone() { return gone; },
    at(t) { crew(run, t); const w = HOW[S.pose], lift = Math.min(1, t / 0.7), out = 0.27 + 0.48 * lift, y = 0.86 + 0.54 * lift; cop.set({ arms: w.arms === 'up' ? { r: [-0.22, 0.86 + 1.1 * lift, 0.08] } : { l: [out, y, 0.02], r: [-out, y, 0.02] } }).stand(0, 0, w.h); },
    controls: [{ key: 'pose', type: 'choice', options: ['side', 'front', 'back', 'up'] }],
    read: () => [{ key: S.pose, main: true, tone: S.pose === 'side' ? null : 'bad' }], labels: () => [...run.map(d => ({ id: d.id, at: d.body })), { id: 'cop', at: cop }],
    views: { oblique: { from: [9.5, 11, 24], to: [0.5, 0.2, 2.2], fov: 32 }, plan: { from: [0, 70, 0.01], to: [0, 0, 0], fov: 26 }, driver: { of: () => me, fov: 50 } },
  };
}
