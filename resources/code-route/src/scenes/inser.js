// Joining a motorway: match the speed of the lane, take the gap behind, or wait.
import { motorway } from './motorway.js';
import { car, PAINT } from '../kit/vehicles.js';
import { truckLike } from '../kit/vehicles2.js';
import { Path } from '../kit/path.js';
import { post } from '../kit/signs3d.js';

import { smooth } from './kit.js';

const LEN = 640;
export default function inser() {
  const m = motorway(LEN, { ramp: true, d: 40 }), b = m.block, N = b.bin, x0 = m.x0, NOSE = x0 + 120, END = NOSE + 200, ZA = 5.4; // acceleration lane, 200 m
  // Slip road and lane beside the motorway; the taper closes it.
  b.road([[x0, 17], [x0 + 60, 13.6, 60], [NOSE - 6, 7.2, 60], [END, 7.2], [END + 40, 3.6], [END + 40, 3.2], [NOSE - 10, 3.2], [NOSE - 26, 5.6], [x0 + 62, 10.1, 60], [x0, 13.2]]);
  b.white.rect((x0 + NOSE) / 2, 3.6, NOSE - x0 - 1, 0.225); for (let x = NOSE; x < END + 38; x += 6.5) b.white.rect(x + 1.5, 3.62, 3, 0.375); for (let x = END + 42; x < m.x1 - 3; x += 52) b.white.rect(x + Math.min(39, m.x1 - x) / 2, 3.6, Math.min(39, m.x1 - x) - 0.5, 0.225);
  b.white.rect((NOSE + END) / 2, 7.05, END - NOSE, 0.15); m.rail(9.0, NOSE + 6, END + 60); m.finish();
  const give = post(['AB3a'], { x: NOSE - 2, z: 8.6, rot: -Math.PI / 2, size: 1.3 }); b.add(give);
  const me = car(PAINT.me), A = car(PAINT.a), B = car(PAINT.b), C = truckLike('van', 0xdad9d2), D = car(PAINT.c), E = car(PAINT.a), F = car(PAINT.b), all = { A, B, C, D, E, F }, TURN = 474; b.add(me, ...Object.values(all));
  const S = { how: 'fast' }, path = Path.through([[x0 - 30, 16.7], [x0 + 60, 11.9, 90], [NOSE - 6, ZA, 90], [END + 220, ZA]]), sNose = path.nearest(NOSE, ZA);
  const vR = 110 / 3.6, vL = 60 / 3.6; let sim, now = { x: 0 }, end;
  /** Traffic on the right-hand lane: bumper positions when the blue car reaches the lane. */
  const gapAt = { fast: { A: 18, B: 86, D: -104 }, slow: { A: 34, B: -28, C: -104, D: -196, E: -270, F: -352 } };
  function plan() {
    // Blue: 60 km/h on the slip road, then either full acceleration or no change.
    const T = [], dt = 0.05, g = gapAt[S.how]; let s = sNose - 45, v = vL, t = 0, halt = null, out = null; const tN = 45 / vL;
    const car0 = k => NOSE + g[k] - vR * tN; // position at t = 0
    for (; t < 24; t += dt) {
      const x = path.at(s).x; let a = 0;
      if (S.how === 'fast') { if (x > NOSE - 20) a = v < vR ? 2.4 : 0; if (x > END - 130 && out == null && v > vR * 0.93) out = t; }
      else { const left = END - 6 - x; if (out == null) { const need = v * v / (2 * 2.2); if (x > NOSE + 40 && need >= left) a = -Math.min(3, v * v / (2 * Math.max(0.5, left))); if (v < 0.05) { halt ??= t; if (t > halt + 5) { T.push([t, s, 0, 0]); break; } } } }
      T.push([t, s, v, a]); v = Math.max(0, v + a * dt); s += v * dt; if (path.at(s).x > END + 130) break;
    }
    sim = { T, out: out ?? 1e9, car0, g, tN, dur: S.how === 'fast' ? 3 : 5 }; end = t; for (const [k, o] of Object.entries(all)) o.on = k in g;
  }
  plan();
  return {
    group: b, radius: 80, state: S, still: 9, set(k, v) { S[k] = v; plan(); }, focus: () => [now.x, 0], get duration() { return end; }, liveRead: true,
    at(t) {
      const { T } = sim, i = Math.min(T.length - 1, Math.max(0, Math.floor(t / 0.05))), k = T[i], n = T[Math.min(T.length - 1, i + 1)], u = Math.min(1, t / 0.05 - i), s = k[1] + (n[1] - k[1]) * u, v = k[2] + (n[2] - k[2]) * u, p = path.at(s), h = path.heading(s), q = smooth(sim.out + 0.6, sim.out + 0.6 + sim.dur, t), q2 = smooth(sim.out + 0.6, sim.out + 0.6 + sim.dur, t + 0.1), dz = (q2 - q) * (1.75 - ZA) / 0.1;
      now = { x: p.x, v, q, a: k[3] }; me.pose(p.x, p.y + (1.75 - ZA) * q, h + (q > 0 && q < 1 ? Math.atan2(dz, Math.max(2, v)) : 0), { v, a: k[3], run: s }); me.signal({ t, blink: p.x > NOSE - 30 && q < 0.98 ? 'l' : null, brake: k[3] < -0.5 || v < 0.1 });
      for (const [id, o] of Object.entries(all)) { let x = o.on ? sim.car0(id) + vR * t : 0; if (S.how === 'slow') x = x0 + ((x - x0) % TURN + TURN) % TURN; /* the last car leaves, another one comes */ o.visible = o.on && x < x0 + TURN - 1 && x - o.len > x0 + 1; if (o.on) { o.pose(x, 1.75, Math.PI / 2, { v: vR, run: x }); o.signal({ t, brake: false }); } }
    },
    controls: [{ key: 'how', type: 'choice', options: ['fast', 'slow'] }],
    read: () => [{ key: S.how, main: true, tone: S.how === 'slow' ? 'warn' : null }, { key: 'speed', args: { v: Math.round((now.v ?? 0) * 3.6 / 5) * 5 } }],
    labels: () => [{ id: 'me', key: 'mev', args: { v: Math.round((now.v ?? 0) * 3.6 / 5) * 5 }, at: me }, ...Object.entries(all).filter(([, o]) => o.on).map(([id, o]) => ({ id, key: 'other', at: o, hide: !o.visible })), { id: 'give', kind: 'sign', key: 'give', sign: 'AB3a', at: give }],
    views: { oblique: { moving: () => ({ from: [now.x - 34, 30, 48], to: [now.x + 12, 0, 2.5] }), fov: 30, aspect: 1.4, squeeze: 0.9 }, plan: { moving: () => ({ from: [now.x + 12, 92, 2.01], to: [now.x + 12, 0, 2] }), fov: 28, squeeze: 0.9 }, driver: { of: () => me } },
  };
}
