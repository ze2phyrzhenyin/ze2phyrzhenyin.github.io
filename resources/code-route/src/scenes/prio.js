// Crossroads in a village: put a sign in front of the blue car and see who goes first.
import { Block } from '../kit/block.js';
import { house, tree, lamp, hedge } from '../kit/build.js';
import { car, PAINT } from '../kit/vehicles.js';
import { truckLike } from '../kit/vehicles2.js';
import { Path } from '../kit/path.js';
import { Drive } from '../kit/drive.js';
import { Paint } from '../kit/flat.js';
import { post } from '../kit/signs3d.js';
import { materials } from '../kit/materials.js';
import { solve, exitOf } from '../priority.js';
import { Mesh } from 'three';

const R = 3, W = 34, D = 28, K = 5, LINE = 8.6, LANE = 1.5, PARK = 14.6;
/** Lane centres: in = towards the crossing, out = away from it. Arm → unit vector pointing outwards. */
const OUT = { S: [0, 1], E: [1, 0], N: [0, -1], W: [-1, 0] };
const inLane = a => { const [x, z] = OUT[a]; return [z * LANE, -x * LANE]; };   // right-hand side when driving in
const outLane = a => { const [x, z] = OUT[a]; return [-z * LANE, x * LANE]; };
function route(v) {
  const L = v.arm === 'S' || v.arm === 'N' ? D : W, e = exitOf(v), Le = e === 'S' || e === 'N' ? D : W, [ix, iz] = inLane(v.arm), [ox, oz] = outLane(e), [ux, uz] = OUT[v.arm], [wx, wz] = OUT[e];
  const a = [ux * (L + 14) + ix, uz * (L + 14) + iz], b = [wx * (Le + 14) + ox, wz * (Le + 14) + oz];
  if (v.turn === 's') return Path.through([a, b]);
  const corner = [ux ? ox : ix, uz ? oz : iz];
  return Path.through([a, [corner[0], corner[1], v.turn === 'l' ? 9 : 5.4], b]);
}
/** Which sign each arm shows when the blue car (from S) has `sign`. */
export const SETUP = {
  none: { control: { S: 'none', E: 'none', N: 'none', W: 'none' }, signs: {} },
  AB1: { control: { S: 'none', E: 'none', N: 'none', W: 'none' }, signs: { S: 'AB1', E: 'AB1', N: 'AB1', W: 'AB1' } },
  AB4: { control: { S: 'stop', E: 'prio', N: 'stop', W: 'prio' }, signs: { S: 'AB4', E: 'AB2', N: 'AB4', W: 'AB2' } },
  AB3a: { control: { S: 'yield', E: 'prio', N: 'yield', W: 'prio' }, signs: { S: 'AB3a', E: 'AB6', N: 'AB3a', W: 'AB6' } },
  AB2: { control: { S: 'prio', E: 'stop', N: 'prio', W: 'yield' }, signs: { S: 'AB2', E: 'AB4', N: 'AB2', W: 'AB3a' } },
  AB6: { control: { S: 'prio', E: 'yield', N: 'prio', W: 'yield' }, signs: { S: 'AB6', E: 'AB3a', N: 'AB6', W: 'AB3a' } },
};

export default function prio() {
  const b = new Block({ w: 2 * W, d: 2 * D, ground: 'pavement' });
  b.road([[-W, -R], [-R, -R, K], [-R, -D], [R, -D], [R, -R, K], [W, -R], [W, R], [R, R, K], [R, D], [-R, D], [-R, R, K], [-W, R]]);
  for (const [x, z] of [[-1, 1], [1, -1], [-1, -1]]) b.pavement([[x * R, z * R, K], [x * W, z * R], [x * W, z * D], [x * R, z * D]]);
  // South-east corner: a small car park with its way out onto the street.
  b.road([[PARK - 2.3, R - 0.1], [PARK + 2.3, R - 0.1], [PARK + 2.3, 14.8], [W - 2.5, 14.8], [W - 2.5, D], [8.6, D], [8.6, 14.8], [PARK - 2.3, 14.8]]);
  b.pavement([[R, R, K], [PARK - 2.2, R, 1.4], [PARK - 2.2, 14.9], [8.7, 14.9], [8.7, D], [R, D]]); b.pavement([[PARK + 2.2, R, 1.4], [W, R], [W, D], [W - 2.6, D], [W - 2.6, 14.9], [PARK + 2.2, 14.9]]);
  for (let x = 19; x < W - 3; x += 2.6) b.white.rect(x, D - 2.6, 0.1, 4.8); for (const x of [8.9 + 0.2, 11.7]) b.white.rect(x, D - 2.6, 0.1, 4.8);
  const N = b.bin;
  house(N, { x: 13, z: -12, w: 11, d: 9, floors: 2, seed: 3, shop: true }); house(N, { x: 25, z: -12.4, w: 9.5, d: 9, floors: 3, seed: 4, wall: 'wall2' });
  house(N, { x: -12.6, z: -13, w: 10.5, d: 10, floors: 2, seed: 7, wall: 'wall3' }); house(N, { x: -24, z: -12.4, w: 9, d: 9, floors: 2, seed: 8 });
  house(N, { x: -22, z: 14.6, w: 12, d: 9, floors: 2, seed: 5, wall: 'wall2', rot: Math.PI }); house(N, { x: 12.8, z: -23, w: 8, d: 7, floors: 2, seed: 12, wall: 'wall3', rot: -Math.PI / 2 });
  for (const [x, z, s, h] of [[9.4, 9.4, 1, 7], [20.4, 9.4, 2, 6.6], [28, 9.4, 3, 7.2], [-9.4, 12.2, 4, 6.6], [-9.4, 20.5, 6, 7]]) tree(N, { x, z, seed: s, h, r: 2.3 });
  hedge(N, 8, 14, PARK - 2.9, 14); hedge(N, PARK + 2.9, 14, 31, 14); lamp(N, { x: 5.6, z: 23.5, rot: -Math.PI / 2 }); lamp(N, { x: -5.6, z: -19, rot: Math.PI / 2 }); lamp(N, { x: 19, z: -5.4, rot: 0 });
  b.done();
  // Lines on the ground, one set per arm, shown when the sign asks for them.
  const lines = {};
  for (const a of ['S', 'E', 'N', 'W']) {
    const [ux, uz] = OUT[a], [ix, iz] = inLane(a), rot = ux ? Math.PI / 2 : 0, x = ux * LINE + ix, z = uz * LINE + iz;
    const stop = new Paint(), yl = new Paint(), axis = new Paint();
    stop.rect(x, z, 2.7, 0.5, rot); for (let i = 0; i < 3; i++) { const o = -1 + i; yl.rect(x + (ux ? 0 : o), z + (ux ? o : 0), 0.5, 0.5, rot); }
    const L = ux ? W : D; for (let s = LINE + 1.2; s < L - 0.5; s += 13) axis.rect(ux * (s + 1.5), uz * (s + 1.5), 0.12, Math.min(3, L - s), rot);
    const mk = p => { const m = new Mesh(p.geometry(), materials().paint); m.receiveShadow = true; b.add(m); return m; };
    lines[a] = { stop: mk(stop), yield: mk(yl) }; mk(axis);
  }
  // Posts, one set per sign choice, on the right of each arm.
  const posts = {};
  const face = { S: 0, E: Math.PI / 2, N: Math.PI, W: -Math.PI / 2 };
  for (const [k, { signs }] of Object.entries(SETUP)) posts[k] = Object.entries(signs).map(([a, id]) => {
    const [ux, uz] = OUT[a], [ix, iz] = inLane(a), far = LINE + (id === 'AB1' || id === 'AB2' || id === 'AB6' ? 3.4 : 0.9), off = 4.1 / LANE;
    const p = post([id], { x: ux * far + ix * off, z: uz * far + iz * off, rot: face[a], size: 1.15 }); p.userData.arm = a; b.add(p); return p;
  });
  const cars = { me: car(PAINT.me), A: car(PAINT.a), B: car(PAINT.b), C: car(PAINT.c), U: truckLike('ambulance') };
  for (const c of Object.values(cars)) b.add(c);
  for (const [x, c] of [[20.3, 0x7d8a8f], [25.5, 0xb9b4a6], [28.1, 0x4b5257]]) { const p = car(c); x > 28 ? p.pose(x, D - 0.6, Math.PI) : p.pose(x, D - 4.7, 0); b.add(p); }

  const S = { sign: 'none', turn: 's', extra: 'none', exit: 'no' }, WAVE = 5; let run = [], result = null, end = 10, gone = 10, seq = [];
  /** Out of the car park: whoever uses the street goes first, from both sides (R415-9). */
  const out = { route: () => Path.through([[PARK, 27], [PARK, LANE, 5], [W + 14, LANE]]), line: 27 - R - 1.2, from: 27 - R - 13 };
  function plan() {
    const { control } = SETUP[S.sign];
    const list = [{ id: 'me', arm: 'S', turn: S.turn, kind: 'car' }, { id: 'A', arm: 'E', turn: 's', kind: 'car' }, { id: 'C', arm: 'W', turn: 's', kind: 'car' }];
    if (S.extra === 'facing') list.push({ id: 'B', arm: 'N', turn: 'l', kind: 'car' });
    if (S.extra === 'four') list.push({ id: 'B', arm: 'N', turn: 's', kind: 'car' });
    if (S.extra === 'urgent') list[2] = { id: 'U', arm: 'W', turn: 's', kind: 'urgent' };
    const park = S.exit === 'park'; run = [];
    result = park ? { order: [['A', 'C'], ['me']], blocked: [], pairs: ['A', 'C'].map(first => ({ first, second: 'me', why: 'park' })) } : solve(list, control);
    // Nobody may go first: the blue car waves the one on its left through, the others follow one by one.
    seq = result.blocked.length ? ['C', 'U', 'B', 'A', 'me'].filter(id => result.blocked.includes(id)) : [];
    const made = {}, steps = seq.length ? [...result.order, ...seq.map(id => [id])] : result.order;
    for (const group of steps) for (const id of group) {
      const v = list.find(q => q.id === id), mine = park && id === 'me', path = mine ? out.route() : route(v), L = v.arm === 'S' || v.arm === 'N' ? D : W, line = mine ? out.line : L + 14 - LINE - 0.35, body = cars[id];
      const beaten = seq.length ? seq.slice(0, seq.indexOf(id)).filter(q => made[q]).map(first => ({ first })) : result.pairs.filter(p => p.second === id && made[p.first]);
      const until = Math.max(seq[0] === id ? WAVE + 1.3 : 0, ...beaten.map(p => { const o = made[p.first]; return clear(o, path, line, mine ? 9 : 26); }));
      const c = control[v.arm], arrive = 3 + { me: 0, A: 0.35, C: 0.2, B: 0.5, U: 0.9 }[id], from = mine ? out.from : line - 26;
      const opt = { from, v0: mine ? 3.4 : 8, vmax: v.kind === 'urgent' ? 9.5 : 8.3, front: body.fo };
      const free = new Drive(path, opts(opt, 0)); const start = arrive - (free.when(line) - free.start);
      const stops = seq.includes(id) || mine ? [{ s: line, until, min: 0.8 }] : c === 'stop' ? [{ s: line, until: until, min: 1.1 }] : until > arrive - 0.2 ? [{ s: line, until }] : [];
      const d = made[id] = new Drive(path, { ...opts(opt, start), stops }); d.v = v; d.body = body; run.push(d);
    }
    for (const [id, c] of Object.entries(cars)) c.visible = !!made[id];
    gone = Math.max(...run.map(d => d.when(d.path.length - 14 + d.body.len))); end = Math.max(...run.map(d => { const e = d.path.length - 14, z = d.path.at(e); return d.when(e - (Math.abs(z.x) > W - 1 ? 17 : 9)); }));
    for (const [k, l] of Object.entries(posts)) for (const p of l) p.visible = k === S.sign;
    for (const a of ['S', 'E', 'N', 'W']) { lines[a].stop.visible = control[a] === 'stop'; lines[a].yield.visible = control[a] === 'yield'; }
  }
  const opts = (o, start) => ({ ...o, start });
  /** When has `o` left the ground that `path` needs? */
  function clear(o, path, line, span) {
    let last = -1; for (let s = 0; s < o.path.length; s += 0.4) { const p = o.path.at(s); for (let q = line; q < line + span; q += 0.6) { const w = path.at(q); if ((p.x - w.x) ** 2 + (p.y - w.y) ** 2 < 5.3) { last = s; break; } } }
    if (last >= 0) return o.when(last + o.body.len + 0.4) - 1.1;
    // The two lines never touch (a right turn beside a car going straight): wait until that car has gone by.
    const g = path.at(line + 5); let near = 1e9; for (let s = 0; s < o.path.length; s += 0.4) { const p = o.path.at(s), d = (p.x - g.x) ** 2 + (p.y - g.y) ** 2; if (d < near) { near = d; last = s; } } return o.when(last + o.body.len / 2);
  }
  plan();
  return {
    group: b, radius: 40, state: S,
    only: { exit: 'no' }, set(k, v) { S[k] = v; if (k !== 'exit') S.exit = 'no'; plan(); },
    get duration() { return end; }, get gone() { return gone; },
    /** From the driver's seat the film stops before the car leaves the model. */
    seat: () => { const d = run.find(q => q.v.id === 'me'); return d.when(d.path.length - (S.exit === 'park' ? 18 : 30)); },
    at(t) {
      for (const d of run) { const k = d.at(t); d.body.put(d.path, k.s, k.v, k.a); d.body.signal({ t, blink: d.v.kind === 'urgent' ? null : d.v.turn === 'l' ? 'l' : d.v.turn === 'r' ? 'r' : null, brake: k.a < -0.5 || k.v < 0.05 }); }
    },
    controls: [
      { key: 'sign', type: 'choice', options: ['none', 'AB1', 'AB4', 'AB3a', 'AB2', 'AB6'], signs: { AB1: 'AB1', AB4: 'AB4', AB3a: 'AB3a', AB2: 'AB2', AB6: 'AB6' } },
      { key: 'turn', type: 'choice', options: ['s', 'l', 'r'] },
      { key: 'extra', type: 'choice', options: ['none', 'facing', 'four', 'urgent'] },
    ],
    info: () => result,
    /** Order of passage with the reason for each wait. */
    read() {
      const out = []; result.order.forEach((g, i) => g.forEach(id => { const p = result.pairs.filter(q => q.second === id), w = p.find(q => q.why !== 'right') ?? p[0]; out.push({ badge: i + 1, main: id === 'me', key: w ? 'wait_' + w.why : 'free', names: { x: id, y: w && p.filter(q => q.why === w.why).map(q => q.first).sort() } }); }));
      if (result.blocked.length) out.push({ badge: '?', key: 'blocked', tone: 'warn', main: true }); return out;
    },
    labels: t => { const rank = {}; if (t >= WAVE) seq.forEach((id, i) => { rank[id] = i + 1; }); result.order.forEach((g, i) => g.forEach(id => { rank[id] = i + 1; })); return [...run.map(d => ({ id: d.v.id, ...(seq.length && d.v.id === 'me' && t >= WAVE && t < WAVE + 2.6 ? { key: 'wave' } : {}), at: d.body, rank: rank[d.v.id] ?? null })), ...posts[S.sign].map(p => ({ id: p.userData.arm, kind: 'sign', key: S.sign + p.userData.arm, sign: SETUP[S.sign].signs[p.userData.arm], at: p, hide: p.userData.arm === 'N' }))]; },
    begin: 1.2, views: { oblique: { from: [25, 33, 43], to: [0, 0, 1], fov: 26 }, plan: { from: [0, 104, 0.01], to: [0, 0, 0], fov: 26 }, driver: { of: () => cars.me } },
  };
}
