// Overtaking on a two-way road: which line, which vehicle, how much room beside it.
import { Block } from '../kit/block.js';
import { tree, hedge, house, Bin, Group } from '../kit/build.js';
import { car, PAINT } from '../kit/vehicles.js';
import { truckLike, bicycle } from '../kit/vehicles2.js';
import { Motion } from '../kit/path.js';
import { Paint } from '../kit/flat.js';
import { post } from '../kit/signs3d.js';
import { paintMesh, Band, INKS, smooth, edges, at as V } from './kit.js';
import { may } from '../rules.js';

const L = 380, W = 3.5, X0 = -L / 2;
export default function doubler() {
  const b = new Block({ w: L, d: 26, ground: 'grass' }), N = b.bin; b.road([[X0, -W], [-X0, -W], [-X0, W], [X0, W]]); edges(b, L, W);
  const fields = new Bin(), street = new Bin(), country = new Group(), village = new Group(); street.shade = N.shade; const had = new Set(b.children);
  for (let i = 0; i < 20; i++) { const x = X0 + 8 + i * 19; tree(fields, { x: x + (i % 3) * 2, z: -8.4 - (i % 2) * 1.2, h: 6.6 + (i % 4) * 0.4, r: 2, seed: i + 1 }); }
  hedge(fields, X0 + 4, 10.6, -46, 10.6); hedge(fields, 10, 10.6, -X0 - 4, 10.6); fields.into(country);
  for (let i = 0, x = X0 + 36; x < -X0 - 8; i++) { const w = 10 + (i * 7) % 4; house(street, { x: x + w / 2, z: -9.2, w, d: 7, floors: 2 + (i % 3 === 1 ? 1 : 0), seed: i + 50, wall: ['wall', 'wall2', 'wall3'][i % 3], shop: i % 3 === 0 }); x += w + (i % 4 === 3 ? 4 : 0.6); }
  for (const s of [1, -1]) b.pavement([[X0 + 30, s * W, 1], [-X0, s * W], [-X0, s * 12.9], [X0 + 30, s * 12.9]]); street.into(village); for (const o of [...b.children]) if (!had.has(o)) village.add(o); b.done(); b.add(country, village);
  const mk = f => { const p = new Paint(0.01); for (let x = X0 + 0.5; x < -X0 - 3; x += 13) f(p, x); const m = paintMesh(p); b.add(m); return m; };
  const bar = (p, x, l, z, w = 0.13) => p.rect(x + l / 2, z, l, w), solid = z => (p, x) => bar(p, x, Math.min(13, -X0 - x), z);
  const lines = { dash: [mk((p, x) => bar(p, x, 3, 0))], solid: [mk(solid(0))], mixed: [mk(solid(-0.14)), mk((p, x) => bar(p, x, 3, 0.14))], mixedno: [mk((p, x) => bar(p, x, 3, -0.14)), mk(solid(0.14))] };
  const town = [post(['EB10:VERNAY'], { x: X0 + 26, z: W + 1.9, rot: -Math.PI / 2, size: 1.2 }), ...[]]; town.forEach(p => b.add(p));
  const me = car(PAINT.me), C = car(PAINT.a), T = { velo: bicycle(), auto: car(PAINT.b), tract: truckLike('tractor') }; b.add(me, C, ...Object.values(T));
  const gap = new Band(INKS.yellow, 0.78), bad = new Band(INKS.red, 0.6); b.add(gap, bad);
  const S = { target: 'velo', line: 'solid', place: 'out', way: 'busy' }; let res, P, end = 14, now = {};
  function plan() {
    res = may(S.target, S.line); const vT = { velo: 5, auto: S.place === 'out' ? 15 : 9, tract: 7 }[S.target], vMe = S.place === 'out' ? 20 : 13.5, half = { velo: 0.3, auto: 0.88, tract: 1.1 }[S.target], z = { velo: W - 0.75, auto: W / 2, tract: W / 2 + 0.2 }[S.target];
    const room = S.place === 'out' ? 1.5 : 1, x0 = X0 + 34, tc = 4.4, vC = S.place === 'out' ? 18 : 12, len = T[S.target].len, need = S.target === 'velo' ? room : 0.9;
    const zMe = Math.min(W / 2, z - half - need - 0.98); // mirrors count: 1.95 m over all
    // Follow, let the oncoming car pass, then out, by, back in.
    const follow = Math.max(8, vT * 1.4), m = new Motion(x0 - len - follow, vT, [{ t: tc + 0.2, a: 0 }]); let out = 1e9, back = 1e9;
    if (res.ok) { m.to(vMe, 3); out = tc + 0.3; const tx = t => x0 + vT * t; let t = out; while (m.at(t).s - 4.06 < tx(t) + Math.max(6, vT * 0.55) && t < 30) t += 0.05; back = t; end = back + 2.6; m.hold(20); } else { m.hold(30); end = 10; }
    P = { vT, vMe, half, z, zMe, x0, tc, vC, len, need, m, out, back, room }; for (const [k, v] of Object.entries(T)) v.visible = k === S.target; for (const [k, v] of Object.entries(lines)) v.forEach(o => { o.visible = k === S.line; }); town[0].visible = village.visible = S.place === 'town'; country.visible = !village.visible;
  }
  plan();
  const lateral = t => W / 2 + (P.zMe - W / 2) * (smooth(P.out, P.out + 1.7, t) - smooth(P.back, P.back + 1.9, t));
  return {
    group: b, radius: 46, state: S, only: { way: 'busy' }, still: 6.6, set(k, v) { S[k] = v; plan(); }, get duration() { return end; }, focus: () => [now.x ?? 0, 0],
    at(t) {
      const k = P.m.at(t), x = k.s, z = lateral(t), dz = (lateral(t + 0.05) - lateral(t - 0.05)) / 0.1, h = Math.PI / 2 + Math.atan2(dz, Math.max(1, k.v)); now = { x };
      me.pose(x, z, h, { v: k.v, a: k.a, run: x }); me.signal({ t, blink: t > P.out - 1.2 && t < P.out + 1.8 ? 'l' : t > P.back - 0.3 && t < P.back + 1.7 ? 'r' : null, brake: false });
      const tx = P.x0 + P.vT * t; T[S.target].pose(tx, P.z, Math.PI / 2, { v: P.vT, run: tx }); T[S.target].signal({ t, brake: false });
      const cx = P.x0 + P.vT * P.tc + (P.tc - t) * P.vC - 4; C.pose(cx, -W / 2, -Math.PI / 2, { v: P.vC, run: -cx }); C.signal({ t, brake: false }); C.visible = S.way !== 'free' && cx < -X0 && cx > X0 + 4;
      const edge = P.z - P.half; gap.visible = S.target === 'velo'; if (gap.visible) gap.span(tx - P.len - 0.6, tx + 0.6, edge - P.room, edge); bad.visible = false; now.tx = tx; now.edge = edge;
    },
    controls: [{ key: 'target', type: 'choice', options: ['velo', 'auto', 'tract'] }, { key: 'line', type: 'choice', options: ['dash', 'solid', 'mixed', 'mixedno'] }, { key: 'place', type: 'choice', options: ['out', 'town'] }],
    read: () => [{ key: (res.ok ? 'yes_' : 'no_') + res.why, tone: res.ok ? null : 'bad', main: true }, ...(S.target === 'velo' ? [{ key: 'room', args: { m: S.place === 'out' ? '1.5' : '1' }, main: true }] : [])],
    labels: () => [{ id: 'me', at: me }, { id: 'B', key: S.target, at: T[S.target] }, { id: 'C', at: C, hide: !C.visible }, ...(S.target === 'velo' ? [{ id: 'gap', kind: 'dim', key: 'gap', args: { m: P.room }, at: V(now.tx - P.len / 2, 0.1, now.edge - P.room / 2) }] : [])],
    views: { oblique: { moving: () => ({ from: [now.x - 16, 17, 32], to: [now.x + 9, 0, -0.5] }), fov: 27 }, plan: { moving: () => ({ from: [now.x + 9, 52, 0.01], to: [now.x + 9, 0, 0] }), fov: 27 }, driver: { of: () => me } },
  };
}
