// Two seconds behind the car in front, counted with the lines of the hard shoulder.
import { motorway } from './motorway.js';
import { car, PAINT } from '../kit/vehicles.js';
import { truckLike } from '../kit/vehicles2.js';
import { Band, INKS, at as V } from './kit.js';

export default function ecart() {
  const m = motorway(420), b = m.block, me = car(PAINT.me), A = car(PAINT.a), T = truckLike('lorry', 0xdad9d2); b.add(me, A, T);
  const S = { speed: 130, gap: 1 }; const band = new Band(INKS.yellow, 0.8); b.add(band);
  const mark = m.x0 + 39 * 3 + 13 * 3; // a line begins here
  let now = { x: 0 }, c; function plan() { const v = S.speed / 3.6, g = S.gap === 1 ? 39 : S.gap === 2 ? 91 : 24, need = 2 * v; c = { v, g, t: g / v, need, ok: g >= need }; } plan();
  return {
    group: b, radius: 70, state: S, loop: true, still: 2.2, set(k, v) { S[k] = k === 'gap' ? +v : v; plan(); }, focus: () => [now.x, 0], get duration() { return 210 / c.v; }, liveRead: false,
    at(t) { const x = m.x0 + 62 + c.v * t, z = m.lane(0); now = { x }; me.pose(x, z, Math.PI / 2, { v: c.v, run: x }); A.pose(x + c.g + A.len, z, Math.PI / 2, { v: c.v, run: x }); me.signal({ t, brake: false }); A.signal({ t, brake: false }); const tx = m.x0 + 150 + c.v * 0.62 * t; T.pose(tx, -m.lane(0) - 1.2, -Math.PI / 2, { v: 22, run: -tx }); T.visible = false; band.span(x, x + c.g, z - 0.5, z + 0.5); band.material.color.set(c.ok ? INKS.green : INKS.red); void mark; },
    controls: [{ key: 'speed', type: 'range', min: 80, max: 130, step: 10, unit: 'km/h' }, { key: 'gap', type: 'choice', options: ['0', '1', '2'] }],
    read: () => [{ key: c.ok ? 'ok' : 'short', tone: c.ok ? null : 'bad', args: { t: c.t.toFixed(1), g: Math.round(c.g), need: Math.round(c.need) }, main: true }],
    labels: () => [{ id: 'me', at: me }, { id: 'A', at: A }, { id: 'g', kind: 'dim', key: 'g', args: { m: Math.round(c.g), t: c.t.toFixed(1) }, at: V(now.x + c.g / 2, 0.1, m.lane(0)) }],
    views: { oblique: { moving: () => { const k = Math.max(1, (c.g + 18) / 44), m = now.x + c.g / 2; return { from: [m - 27 * k, 30 * k, 52 * k], to: [m, 0, 1.5] }; }, fov: 30, aspect: 1.5, squeeze: 1 }, plan: { moving: () => ({ from: [now.x + c.g * 0.5, 118, 0.01], to: [now.x + c.g * 0.5, 0, 0] }), fov: 28, squeeze: 1 }, driver: { of: () => me, fov: 46 } },
  };
}
