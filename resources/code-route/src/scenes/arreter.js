// How far a car runs before it stands still: reaction, then brakes. The broken-down car can be dragged.
import { Block } from '../kit/block.js';
import { tree, hedge } from '../kit/build.js';
import { car, PAINT } from '../kit/vehicles.js';
import { reaction, braking, impact } from '../rules.js';
import { Band, INKS, edges, at as V } from './kit.js';

const L = 330, W = 3.5, X0 = -L / 2 + 70, MAX = 225, DEC = { dry: 7, wet: 3.92 };
export default function arreter() {
  const b = new Block({ w: L, d: 24, ground: 'grass' }), N = b.bin; b.road([[-L / 2, -W], [L / 2, -W], [L / 2, W], [-L / 2, W]]); edges(b, L, W);
  for (let x = -L / 2 + 0.5; x < L / 2 - 3; x += 13) b.white.rect(x + 1.5, 0, 3, 0.13);
  // A post every ten metres from the point where the danger appears, a taller one every fifty.
  for (let d = 0; d <= MAX; d += 10) N.box(d % 50 ? 'trim' : 'dark', 0.12, d % 50 ? 0.7 : 1.3, 0.12, X0 + d, d % 50 ? 0.35 : 0.65, -W - 0.7);
  for (let i = 0; i < 16; i++) tree(N, { x: -L / 2 + 9 + i * 20.5 + (i % 3) * 2, z: -8.6 - (i % 2), h: 6.4 + (i % 4) * 0.5, r: 1.9, seed: i + 20 }); hedge(N, -L / 2 + 4, 9.6, L / 2 - 4, 9.6, 0.8); b.done();
  const wet = new Band(0x2a3440, 0.45, 0.006); wet.renderOrder = 1; wet.span(-L / 2, L / 2, -W, W); b.add(wet);
  const me = car(PAINT.me), D = car(PAINT.red), react = new Band(INKS.yellow, 0.85), brake = new Band(INKS.red, 0.8); b.add(me, D, react, brake);
  const S = { speed: 50, road: 'dry', react: 1, room: 36 }; let now = { d: 0, v: 0 }, c;
  function plan() { const v = S.speed / 3.6, a = DEC[S.road], r = reaction(S.speed, S.react), k = braking(S.speed, a), hit = impact(S.speed, S.room, a, S.react); c = { v, a, r, k, all: r + k, hit }; wet.visible = S.road === 'wet'; }
  plan(); const RUN = 11, lead = () => RUN / c.v; /* metres driven before the danger appears */
  const far = () => Math.max(c.all, S.room + 4) + 6;
  return {
    group: b, radius: 60, state: S, still: 99, liveRead: true, set(k, v) { S[k] = k === 'react' ? +v : v; plan(); }, focus: () => [X0 + now.d, 0],
    get duration() { return lead() + S.react + (c.hit ? Math.min(c.v / c.a, (c.v - c.hit / 3.6) / c.a) : c.v / c.a) + 1.2; },
    at(t) {
      const u = t - lead(), tb = u - S.react; let d = u < 0 ? c.v * u : tb < 0 ? c.v * u : c.r + c.v * Math.min(tb, c.v / c.a) - c.a * Math.min(tb, c.v / c.a) ** 2 / 2, v = tb < 0 ? c.v : Math.max(0, c.v - c.a * tb), hit = false; if (d >= S.room) { d = S.room; hit = true; v = 0; }
      now = { d, v, tb, hit, u }; me.pose(X0 + d, W / 2, Math.PI / 2, { v, a: tb > 0 && v > 0 ? -c.a : 0, run: d }); me.signal({ t, brake: tb > 0 });
      D.pose(X0 + S.room + D.len, W / 2, Math.PI / 2); D.signal({ t, blink: 'both', brake: false });
      react.span(X0, X0 + Math.min(Math.max(0, d), c.r), W + 0.15, W + 1.35); brake.span(X0 + c.r, X0 + Math.max(c.r, d), W + 0.15, W + 1.35);
    },
    controls: [{ key: 'speed', type: 'range', min: 30, max: 130, step: 10, unit: 'km/h' }, { key: 'road', type: 'choice', options: ['dry', 'wet'] }, { key: 'react', type: 'choice', options: ['1', '2'] }],
    held: () => [X0 + S.room, 0], drag(k, g) { S.room = Math.round(Math.min(MAX - 6, Math.max(8, g.x - X0))); plan(); }, nudge(k, [x]) { S.room = Math.min(MAX - 6, Math.max(8, S.room + x)); plan(); },
    read: () => { const o = { all: Math.round(c.all), r: Math.round(c.r), k: Math.round(c.all) - Math.round(c.r), left: Math.round(S.room - c.all), hit: Math.round(c.hit) }; return [{ key: 'sum', args: o, main: true }, c.hit ? { key: 'hit', args: o, tone: 'bad', main: true } : { key: 'ok', args: o, main: true }]; },
    labels: () => [{ id: 'me', at: me }, { id: 'D', kind: 'handle', drag: 'room', key: 'D', up: true, args: { m: S.room }, aria: 'drag', at: V(X0 + S.room + 2, 1.5, W / 2) },
      ...(now.d > 1 ? [{ id: 'r', kind: 'dim', key: 'r', args: { m: Math.round(Math.min(now.d, c.r)) }, at: V(X0 + Math.min(now.d, c.r) / 2, 0, W + 2.3) }] : []), ...(now.d > c.r + 2 ? [{ id: 'k', kind: 'dim', key: 'k', args: { m: Math.round(now.d - c.r) }, at: V(X0 + (c.r + now.d) / 2, 0, W + 2.3) }] : []), ...(now.hit ? [{ id: 'x', kind: 'dim', key: 'x', args: { m: Math.round(c.all - S.room) }, at: V(X0 + S.room - far() * 0.06, 0, W + 2.3 + far() * 0.13) }] : [])],
    views: { oblique: { moving: () => { const a = -RUN - 4.5, w = (far() - a) * 1.1, m = X0 + a + w * 0.43; return { from: [m - w * 0.5, w * 0.48 + 5, w * 0.8 + 8], to: [m, 0, 2.4] }; }, fov: 26, aspect: 1.35, squeeze: 1 }, driver: { of: () => me } },
  };
}
