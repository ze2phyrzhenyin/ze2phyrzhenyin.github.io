// One road, seven signs: which limit holds at the place where the car is.
import { Block } from '../kit/block.js';
import { house, tree, hedge } from '../kit/build.js';
import { car, PAINT } from '../kit/vehicles.js';
import { post } from '../kit/signs3d.js';
import { Drive } from '../kit/drive.js';
import { limitAt, SIGNS } from '../limits.js';
import { line, crew } from './kit.js';

const L = 384, W = 3.25, X0 = -L / 2;
export default function zone() {
  const b = new Block({ w: L, d: 34, ground: 'grass' }), N = b.bin, a = X0 + 62, e = X0 + 270, J = [X0 + 110, X0 + 330]; // town from a to e, side roads at J
  b.road([[X0, -W], [-X0, -W], [-X0, W], [X0, W]]); for (const j of J) b.road([[j - 2.6, -17], [j + 2.6, -17], [j + 2.6, 17], [j - 2.6, 17]]);
  for (const s of [1, -1]) for (const [x0, x1] of [[a + 6, J[0] - 2.6], [J[0] + 2.6, e - 6]]) b.pavement([[x0, s * W], [x1, s * W, 3], [x1, s * (W + 13)], [x0, s * (W + 13)]].map(p => p));
  for (let x = X0 + 0.5; x < -X0 - 3; x += 13) if (!J.some(j => Math.abs(x + 1.5 - j) < 6)) b.white.rect(x + 1.5, 0, 3, 0.12);
  let k = 0; for (let x = a + 16; x < e - 10; x += 14.5) { if (Math.abs(x - J[0]) < 9) continue; k++; house(N, { x, z: -11.6, w: 10 + k % 3, d: 8, floors: k % 4 === 1 ? 3 : 2, seed: k, wall: ['wall', 'wall2', 'wall3'][k % 3], shop: k % 3 === 0 }); if (k % 3 !== 1) tree(N, { x: x + 3, z: 13.2, h: 5, r: 1.6, seed: k + 120 }); }
  for (const x of [X0 + 12, X0 + 30, X0 + 48, e + 14, e + 34, e + 78, e + 98]) { tree(N, { x, z: -9 - (x % 3), h: 7, r: 2.2, seed: Math.round(x) + 300 }); } hedge(N, X0 + 4, 8.5, a - 4, 8.5); hedge(N, e + 6, 8.5, J[1] - 5, 8.5); b.done();
  const posts = SIGNS.map(s => { const p = post(s.plates, { x: X0 + s.x, z: W + 1.5, rot: -Math.PI / 2, size: 1.15 }); b.add(p); return { ...s, p }; });
  const me = car(PAINT.me); b.add(me); const path = line(X0 - 10, W / 2, -X0 + 10, W / 2), S = {}; let run, now = 0;
  const plan = () => { const lim = []; for (let x = 0; x < L; x += 1) lim.push({ from: x + 10, to: x + 11, v: Math.min(26, limitAt(x) / 3.6 * 1.05) }); run = [{ id: 'me', body: me, path, drive: new Drive(path, { from: 26, to: L - 2, v0: 20, vmax: 26, limits: lim, acc: 3, dec: 4 }) }]; };
  plan(); const x = () => now - 10;
  return {
    group: b, radius: 60, state: S, still: 9, liveRead: true, set(k2, v) { S[k2] = v; plan(); }, focus: () => [X0 + x(), 0], seek: m => run[0].drive.when(m + 10), get duration() { return run[0].drive.end - 0.5; },
    at(t) { crew(run, t); now = run[0].now.s; },
    controls: [],
    read: () => { const v = limitAt(x()), s = [...SIGNS].reverse().find(q => q.x <= x() && !q.cut); const cut = x() > 334 ? 'cut' : null; return [{ key: 'now', badge: v, main: true }, { key: cut ?? 'why_' + (s?.id ?? 'start') }]; },
    labels: () => [{ id: 'me', at: me }, ...posts.filter(s => Math.abs(s.x - x() - 12) < 34).map(s => ({ id: s.id, kind: 'sign', key: s.id, sign: s.plates[0], at: s.p }))],
    views: { oblique: { moving: () => ({ from: [X0 + x() - 18, 20, 34], to: [X0 + x() + 10, 0, 0] }), fov: 32 }, plan: { moving: () => ({ from: [X0 + x() + 10, 74, 0.01], to: [X0 + x() + 10, 0, 0] }), fov: 30 }, driver: { of: () => me } },
  };
}
