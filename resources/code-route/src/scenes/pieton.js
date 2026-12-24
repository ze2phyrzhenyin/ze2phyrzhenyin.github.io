// A town street, 30 km/h, seen four ways: somebody who wants to cross, a child behind a parked van, a bus leaving its stop, a bicycle beside a right turn.
import { Block } from '../kit/block.js';
import { house, tree, lamp, hedge } from '../kit/build.js';
import { car, PAINT } from '../kit/vehicles.js';
import { truckLike, bicycle } from '../kit/vehicles2.js';
import { Path, Motion } from '../kit/path.js';
import { Drive } from '../kit/drive.js';
import { post } from '../kit/signs3d.js';
import { materials } from '../kit/materials.js';
import { bake, parked, slim } from '../kit/bake.js';
import { Walker, walk, stand } from '../kit/walker.js';
import { blocked, hiddenGround, needs, FIRST } from '../street.js';
import { INKS, line, smooth, at as V } from './kit.js';
import { BufferGeometry, CylinderGeometry, DynamicDrawUsage, Float32BufferAttribute, Group, Mesh, MeshBasicMaterial, MeshStandardMaterial, SphereGeometry, TorusGeometry } from 'three';

// x east, z south. Carriageway ±3.1; bays, then a paved strip, the cycle track (7.9 to 10.3) and the pavement in front of the houses.
const W = 3.1, LANE = 1.55, V30 = 30 / 3.6, S0 = 69, N0 = -66, ZEBRA = 4, SIDE = -46, RUN = 26.5, KID = 5.95, WEST = -Math.PI / 2, BASE = 100; // on the straight path s = BASE - z
const VAN = { x0: 3.2, x1: 5.2, z0: 27.8, z1: 33.4 }, EAST = [[69, 3.1], [48.2, 3.1], [47.2, 5.3], [14, 5.3], [13, 3.1], [-4, 3.1], [-9, 5.9], [-31, 5.9], [-38, 3.1], [-66, 3.1]];
const kerb = z => { for (let i = 1; i < EAST.length; i++) { const [a, x0] = EAST[i - 1], [b, x1] = EAST[i]; if (z >= b) return x0 + (x1 - x0) * (a - z) / (a - b); } return W; };
/** Height of the ground. */
export const ground = (x, z) => x >= -W ? (x < kerb(z) || (x > 7.9 && x < 10.3) || (z < SIDE + 3 && z > SIDE - 3) ? 0 : 0.143) : z > 24.9 && z < 28.1 ? 0.033 : x > -6.4 ? 0.143 : -0.05;

function street() {
  const b = new Block({ w: 37, d: S0 - N0, cx: 3.5, cz: (S0 + N0) / 2, ground: 'grass' }), N = b.bin, s = SIDE;
  b.road([[-W, S0], [-W, N0], [W, N0], [W, s - 3, 3], [22, s - 3], [22, s + 3], [W, s + 3, 4], ...EAST.slice(1, -1).reverse().map(([z, x]) => [x, z]), [W, S0]]); b.road([[7.9, N0], [10.3, N0], [10.3, S0], [7.9, S0]]);
  b.pavement([[7.9, S0], ...EAST.slice(0, -1).map(([z, x]) => [x, z]), [W, s + 3, 4], [7.9, s + 3]]); b.pavement([[W, s - 3, 3], [7.9, s - 3], [7.9, N0], [W, N0]]);
  b.pavement([[10.3, S0], [22, S0], [22, s + 3], [10.3, s + 3, 2.5]]); b.pavement([[10.3, s - 3, 2.5], [22, s - 3], [22, N0], [10.3, N0]]);
  b.pavement([[-6.4, N0], [-W, N0], [-W, 24.9], [-6.4, 24.9]]); b.pavement([[-6.4, 28.1], [-W, 28.1], [-W, S0], [-6.4, S0]]); b.pavement([[-6.4, 24.9], [-W, 24.9], [-W, 28.1], [-6.4, 28.1]], { top: 0.03 }); b.pavement([[-15, 24.9], [-6.4, 24.9], [-6.4, 28.1], [-15, 28.1]], { top: 0.03, kerb: 0.08 });
  for (const [z0, z1, x0] of [[51, 66, 4.4], [35, 46.4, 5.9], [14.8, 22.6, 5.9], [-59, -64.5, 4.4]]) b.pavement([[x0, z0], [7.4, z0], [7.4, z1], [x0, z1]], { top: 0.2, mat: 'grass', kerb: 0.07 });
  // Lines: centre 3 m in every 13, crossing with the line to stop at three metres before it, bays, bus zigzag, cycle track.
  for (let z = S0 - 1; z > N0 + 3; z -= 13) if (Math.abs(z - 1.5 - ZEBRA) > 3.6) b.white.rect(0, z - 1.5, 0.12, 3);
  for (let i = 0; i < 6; i++) b.white.rect(-2.65 + i * 1.06, ZEBRA, 0.5, 3); for (let i = 0; i < 4; i++) b.white.rect(8.2 + i * 0.6, ZEBRA, 0.25, 3);
  for (const [x, z] of [[1, ZEBRA + 4.5], [-1, ZEBRA - 4.5]]) for (let i = 0; i < 3; i++) b.white.rect(x * (0.55 + i), z, 0.5, 0.15);
  for (const z of [47, 40.9, 35, 26.5, 20.4, 14.2]) b.white.rect(4.2, z, 2.05, 0.1);
  for (let z = -10, up = 0; z > -29.5; z -= 2, up ^= 1) b.yellow.rect(4.5, z - 1, 0.12, Math.hypot(2, 1.7), (up ? 1 : -1) * Math.atan2(1.7, 2));
  for (let z = S0 - 1; z > N0 + 2; z -= 4.5) if (Math.abs(z - 0.75 - ZEBRA) > 2.4) b.white.rect(9.1, z - 0.75, 0.06, 1.5);
  b.green.rect(9.1, s, 2.4, 6.02); for (const x of [7.9, 10.3]) for (let z = s + 2.75; z > s - 3; z -= 1) b.white.rect(x, z, 0.15, 0.5);
  for (const z of [56, 38, 12, -34, -56]) { bikeMark(b.white, 9.7, z, 1); bikeMark(b.white, 8.5, z - 3.4, -1); }
  for (let i = 0; i < 5; i++) b.white.rect(12.6, s + 2.4 - i * 1.2, 2.6, 0.5);
  // Houses along the east side, a small park on the west side, low so that the street stays in sight.
  for (let i = 0; i < 8; i++) house(N, { x: 17.6, z: 61.4 - i * 13.4, rot: WEST, w: 12.8, d: 8, floors: [2, 3, 2, 2, 3, 2, 2, 3][i], seed: i + 41, wall: ['wall', 'wall2', 'wall3'][i % 3], shop: i % 2 === 1 }); house(N, { x: 17.6, z: -58, rot: WEST, w: 13, d: 8, floors: 2, seed: 52, wall: 'wall2' });
  for (const [z0, z1] of [[67, 29.3], [23.7, -22], [-24.5, -64]]) hedge(N, -7.2, z0, -7.2, z1, 0.75, 0.7);
  for (const [x, z, h, r, q] of [[6.65, 58.5, 5, 1.5, 1], [6.65, 40.5, 4.6, 1.3, 2], [6.65, 18.4, 4.6, 1.3, 3], [5.9, -62, 4.8, 1.4, 4], [-11.4, 51, 6, 1.8, 5], [-11.6, 9, 5.4, 1.7, 6], [-11.2, -12, 6, 1.9, 7], [-11.6, -34, 6.2, 1.9, 8], [-11, -55, 6, 1.8, 9]]) tree(N, { x, z, h, r, seed: q + 400 });
  for (const z of [47, 10.4, -25.5]) lamp(N, { x: 6.9, z: z, rot: WEST, h: 6.2, arm: 1.7 });
  // Bus shelter: open towards the kerb.
  for (const z of [-16.2, -20.8]) { N.box('dark', 0.07, 2.35, 0.07, 7.62, 1.31, z).box('dark', 0.07, 2.35, 0.07, 6.5, 1.31, z).box('glass', 0.03, 1.7, 0.02, 7.05, 1.3, z); N.box('glass', 1.05, 1.7, 0.02, 7.06, 1.3, z); }
  N.box('glass', 0.02, 1.7, 4.5, 7.62, 1.3, -18.5).box('dark', 1.6, 0.09, 5.1, 6.95, 2.5, -18.5).box('trim', 0.4, 0.06, 3, 7.3, 0.62, -18.5).box('dark', 0.06, 0.46, 0.06, 7.3, 0.36, -17.4).box('dark', 0.06, 0.46, 0.06, 7.3, 0.36, -19.6);
  b.done();
  b.add(post(['C20a'], { x: 3.95, z: ZEBRA + 1.95, rot: 0, size: 1 }), post(['C20a'], { x: -3.95, z: ZEBRA - 1.95, rot: Math.PI, size: 1 }), post(['C6'], { x: 6.45, z: -28.4, rot: 0, size: 1 }), post(['B30'], { x: 3.8, z: 50, rot: 0, size: 1.1 }));
  // Parked cars and the van never move: one mesh for each material.
  const g = new Group(), lots = [[truckLike('van', 0xe9e7df), VAN.z0], [car(PAINT.c), 20.94], [car(PAINT.a), 15.2]]; let one;
  for (const [v, z] of lots) { v.pose(4.2, z, 0); v.signal({ brake: false }); g.add(v); if (v.mat) { v.updateMatrixWorld(true); parked(v); one ??= v.mat; v.traverse(o => { if (o.material === v.mat.lf) o.material = one.lf; else if (o.material === v.mat.lr) o.material = one.lr; }); } }
  b.add(bake(g)); return b;
}
/** Bicycle painted on the ground, 1.3 m long; dir 1 = towards the north. */
function bikeMark(p, x, z, dir) {
  const q = (u, v) => [x + u * dir, z - v * dir], bar = (a, b, w = 0.05) => { const [x0, z0] = q(...a), [x1, z1] = q(...b); p.rect((x0 + x1) / 2, (z0 + z1) / 2, w, Math.hypot(x1 - x0, z1 - z0), -Math.atan2(x1 - x0, z1 - z0)); };
  // The rider sees it upright: wheels side by side across the track, handlebar on top.
  for (const c of [-0.33, 0.33]) for (let i = 0; i < 12; i++) { const a = i / 12 * 2 * Math.PI, e = (i + 1) / 12 * 2 * Math.PI, R = 0.21; bar([c + R * Math.cos(a), R * 1.6 * Math.sin(a)], [c + R * Math.cos(e), R * 1.6 * Math.sin(e)]); }
  for (const [a, b2] of [[[-0.33, 0], [-0.12, 0.42]], [[-0.12, 0.42], [0.22, 0.42]], [[0.33, 0], [0.18, 0.62]], [[-0.12, 0.42], [-0.02, 0]], [[-0.33, 0], [-0.02, 0]], [[-0.02, 0], [0.22, 0.42]], [[-0.22, 0.58], [-0.06, 0.58]], [[0.08, 0.66], [0.2, 0.62]]]) bar(a, b2);
}
/** A flat patch whose outline changes with time. */
class Patch extends Mesh {
  constructor(color, opacity) { const g = new BufferGeometry(); g.setAttribute('position', new Float32BufferAttribute(new Float32Array(3 * 3 * 40), 3).setUsage(DynamicDrawUsage)); super(g, new MeshBasicMaterial({ color, transparent: true, opacity, depthWrite: false, toneMapped: false, side: 2, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 })); this.renderOrder = 3; this.frustumCulled = false; this.guide = true; }
  /** polys: [[y, [[x, z], …]], …], each convex. */
  put(polys) { const a = this.geometry.attributes.position; let n = 0; for (const [y, p] of polys) for (let i = 1; i < p.length - 1; i++) for (const [x, z] of [p[0], p[i], p[i + 1]]) a.setXYZ(n++, x, y, z); this.geometry.setDrawRange(0, n); a.needsUpdate = true; this.visible = n > 0; return this; }
}
/** A straight line of sight, a thin rod. */
class Ray extends Mesh {
  constructor() { super(new CylinderGeometry(0.045, 0.045, 1, 8).rotateX(Math.PI / 2), new MeshBasicMaterial({ color: INKS.red, toneMapped: false })); this.frustumCulled = false; this.guide = true; }
  put(a, b, color) { this.position.lerpVectors(a, b, 0.5); this.scale.set(1, 1, a.distanceTo(b)); this.lookAt(b.clone().applyMatrix4(this.parent.matrixWorld)); this.material.color.set(color); return this; }
}

export default function pieton() {
  const b = street(), M = materials(), me = car(PAINT.me), bus = slim(truckLike('bus', 0xe7eae6)), velo = bicycle(); b.add(me, bus, velo);
  const man = new Walker({ top: 0x7d3f38, leg: 0x39424c, hair: 0x59483b }), kid = new Walker({ height: 1.18, top: 0xd9893a, leg: 0x3f5878, hair: 0x4a3427, bag: 0x2f6b72 }); b.add(man, kid);
  const R = 0.13, ball = new Group(), skin = new Mesh(new SphereGeometry(R, 24, 16), new MeshStandardMaterial({ color: 0xe2482d, roughness: 0.5 })); skin.castShadow = true; ball.add(skin); for (const a of [0, Math.PI / 2]) ball.add(new Mesh(new TorusGeometry(R * 0.985, 0.011, 6, 28).rotateY(a), M.trim)); b.add(ball);
  const hid = new Patch(INKS.red, 0.5), rays = [new Ray(), new Ray()]; b.add(hid, ...rays);
  const S = { who: 'walker' }; let c, now = {}, seat = false, narrow = false; const straight = line(LANE, BASE, LANE, -BASE);
  const eyeOf = z => [LANE - 0.36, z + 2.01]; // the driver sits two metres behind the bumper, left of the middle

  // ---- the four situations: how the blue car and the others move ----
  const make = {
    walker() {
      const x0 = 3.72, stop = ZEBRA + 4.95, from = 4, act = walk([[x0, ZEBRA], [-4.9, ZEBRA, 1.2], [-4.9, -30]], { from, v: 1.3, floor: ground }), over = act.when(x0 + W + 0.35);
      const d = new Drive(straight, { from: BASE - stop - 22, v0: V30, vmax: V30, dec: 2.4, acc: 1.6, stops: [{ s: BASE - stop, until: over + 0.4 }] });
      man.play([stand(x0, ZEBRA, WEST, { from: 0, to: from, floor: ground, extra: t => ({ head: 1.05 * smooth(0, 0.5, t + 0.5) * (1 - 0.75 * smooth(from - 0.7, from, t)), lean: 0.05 + 0.04 * Math.sin(t * 1.7) }) }), act]);
      return { car: t => d.at(t), path: straight, end: d.when(BASE + 27), say: t => t < 2.6 ? 'slow' : t < from ? 'stop' : t < over ? 'wait' : 'go' };
    },
    child() {
      const k = kid.k, tk = 0.9, roll = t => { const u = Math.min(Math.max(0, t - tk), 7.6); return { x: 5.45 - 4.2 * u + 0.276 * u * u, v: 4.2 - 0.552 * u }; }, from = tk + 0.75, act = walk([[KID, RUN], [-7.6, RUN]], { from, v: 3, acc: 3.4, run: 1, k, floor: ground });
      // The driver sees the ball at 20.5 m, needs one second, then brakes firmly at 4.5 m/s².
      const seen = (f, z0) => { for (let t = tk; t < 12; t += 0.01) if (!blocked(eyeOf(z0 - V30 * t), [f(t), RUN], VAN)) return t; }; let z0 = 63, ts = 2; for (let i = 0; i < 4; i++) { ts = seen(t => roll(t).x, z0); z0 = RUN + 20.5 + V30 * ts; }
      const tc = seen(t => act.at(t).x - 0.16, z0), late = RUN + 20.5 + V30 * ts - V30 * tc - RUN, over = act.when(KID + W + 0.9), m = new Motion(BASE - z0, V30).hold(ts + 1).to(0, 4.5); m.holdUntil(Math.max(m.end.t + 0.5, over + 0.9)); m.to(V30, 1.4).hold(20);
      const wait = stand(KID, RUN, WEST, { from: 0, to: from, k, floor: ground }), swing = t => t < tk - 0.3 ? 0 : t < tk ? -0.8 * smooth(tk - 0.3, tk - 0.08, t) + 1.7 * smooth(tk - 0.08, tk + 0.06, t) : 0.9 - 0.9 * smooth(tk + 0.12, tk + 0.5, t);
      kid.play([{ from: 0, to: from, at(t) { const p = wait.at(t), w = swing(t); p.feet[1][0] -= w * 0.3; p.feet[1][1] += Math.abs(w) * 0.07; return p; } }, act]);
      return { car: t => m.at(t), path: straight, end: m.when(BASE - 3), roll, tk, ts, tc, late, say: t => t < ts ? 'c_look' : t < ts + 2.9 ? 'c_ball' : t < over + 0.9 ? 'c_wait' : 'c_go' };
    },
    bus() {
      const lane = Path.through([[4.45, 30], [4.45, -26, 45], [LANE, -45, 45], [LANE, -BASE]]), s0 = lane.nearest(4.45, -22), tb = 3.1, B = new Motion(s0, 0).hold(tb).to(V30, 0.95).hold(20), stop = -5.6;
      const d = new Drive(straight, { from: BASE - stop - 23, v0: V30, vmax: V30, dec: 2.4, acc: 1.1, stops: [{ s: BASE - stop, until: B.when(s0 + 9) }] });
      return { car: t => d.at(t), path: straight, bus: t => B.at(t), lane, end: B.when(lane.nearest(LANE, N0 + 1.2)), say: t => t < d.when(BASE - stop) - 0.4 ? 'b_slow' : t < B.when(s0 + 9) ? 'b_stop' : 'b_go' };
    },
    velo() {
      const turn = Path.through([[LANE, BASE], [LANE, SIDE + 1.5, 5.4], [60, SIDE + 1.5]]), hold = turn.nearest(7.35, SIDE + 1.5), z0 = -13.5, v = 4.2, clear = (z0 - (SIDE - 2.2)) / v;
      const d = new Drive(turn, { from: BASE + 12, v0: 6.6, vmax: 6.6, dec: 1.9, acc: 1.5, lat: 2.4, stops: [{ s: hold, until: clear }] });
      return { car: t => d.at(t), path: turn, velo: t => ({ s: BASE - z0 + v * t, v }), end: d.when(turn.nearest(24, SIDE + 1.5)), clear, blink: 'r', say: t => t < d.when(hold - 6) ? 'v_look' : t < clear ? 'v_wait' : 'v_go' };
    },
  };
  const track = line(9.7, BASE, 9.7, -BASE);
  function plan() { c = make[S.who](); man.visible = S.who === 'walker'; kid.visible = ball.visible = S.who === 'child'; bus.visible = S.who === 'bus'; velo.visible = S.who === 'velo'; hid.visible = false; for (const r of rays) r.visible = false; }
  plan();

  // Cameras: from the south-west, so that whoever steps off the right-hand kerb comes towards the viewer.
  const cam = { walker: () => { const u = smooth(0.2, 4.2, now.t); return [[-13, 21 - 3 * u, 50 - 13 * u], [4, 0, 16.5 - 9.5 * u]]; }, child: () => { const u = smooth(0.2, 3.4, now.t); return [[-20 + 6 * u, 38 - 14 * u, 75 - 29 * u], [3.4, 0, 45.5 - 17.5 * u]]; }, bus: () => { const u = smooth(0, 4, now.t), w = smooth(6, 13, now.t); return [[-17 + 2 * u, 25 - 5 * u, 41 - 19 * u - 17 * w], [3.4, 0, 0 - 11 * u - 17 * w]]; }, velo: () => { const u = smooth(0, 6, now.t); return [[-13, 21, 14 - 28 * u], [5.4, 0, -14 - 28 * u]]; } };
  /** Where the driver looks before the turn: over the right shoulder, then after the bicycle. */
  const look = () => { const e = me.head, dx = 9.7 - me.position.x, dz = velo.position.z - me.position.z, a = Math.atan2(dx, -dz) - e, w = smooth(0.8, 2, now.t) * (1 - smooth(c.clear, c.clear + 1.2, now.t)); return -Math.max(0, Math.min(1.3, Math.atan2(Math.sin(a), Math.cos(a)))) * w; };
  return {
    group: b, radius: 40, state: S, still: 5, liveRead: true, set(k, v) { S[k] = v; plan(); }, get duration() { return c.end; }, focus: () => [0, Math.round((cam[S.who]()[1][2]) / 5) * 5],
    at(t, P) {
      now.t = t; seat = P?.view === 'driver'; narrow = !!P && P.w < P.h; const k = c.car(t); now.v = k.v; me.put(c.path, k.s, k.v, k.a); me.signal({ t, blink: c.blink ?? null, brake: k.a < -0.5 || k.v < 0.05 });
      if (S.who === 'walker') man.at(t);
      if (S.who === 'bus') { const q = c.bus(t); bus.put(c.lane, q.s, q.v, q.a); bus.signal({ t, blink: q.s < c.lane.nearest(LANE, -50) ? 'l' : null, brake: false }); }
      if (S.who === 'velo') { const q = c.velo(t); velo.put(track, q.s, q.v, 0); velo.signal({ t, brake: false }); }
      if (S.who === 'child') {
        kid.at(t); const q = c.roll(t), te = c.tk + 0.0357, y = q.x > 5.3 ? 0.143 : Math.max(q.x > -W ? 0 : 0.033 * smooth(0, 0.12, -W - q.x), 0.143 - 4.9 * (t - te) ** 2); ball.position.set(q.x, y + R, RUN); ball.rotation.z = (5.45 - q.x) / R;
        const z = BASE - k.s, eye = eyeOf(z), open = !blocked(eye, [kid.x - 0.1, kid.z], VAN), sees = !blocked(eye, [q.x, RUN], VAN); Object.assign(now, { open, sees });
        const draw = !seat && z > VAN.z0 - 2; hid.put(draw && t < c.tc + 1.2 ? [[0.022, 3.1, 5.3], [0.166, 5.3, 7.9], [0.022, 7.9, 10.3], [0.166, 10.3, 13.55]].map(([h, x0, x1]) => [h, hiddenGround(eye, VAN, { x0, x1, z0: 14.2, z1: 47 })]) : []);
        const E = V(eye[0], 1.2, eye[1]), aim = (r, to, free, on) => { r.visible = on; if (!on) return; let T = to; if (!free) { let lo = 0, hi = 1; for (let i = 0; i < 14; i++) { const h = (lo + hi) / 2; blocked(eye, [eye[0] + (to.x - eye[0]) * h, eye[1] + (to.z - eye[1]) * h], VAN) ? (hi = h) : (lo = h); } T = E.clone().lerp(to, lo); } r.put(E, T, free ? INKS.green : INKS.red); };
        const live = draw && k.v + (t < c.end - 3 ? 1 : 0) > 0; aim(rays[0], V(kid.x, 0.95, kid.z), open, live); aim(rays[1], V(q.x, R + y, RUN), sees, live && sees && !open);
      }
    },
    controls: [{ key: 'who', type: 'choice', options: ['walker', 'child', 'bus', 'velo'] }],
    read: t => {
      const f = FIRST[S.who], v = Math.round(now.v * 3.6), out = [{ key: S.who, main: true }, { key: c.say(t), args: { v }, main: true }];
      if (S.who === 'child') out.push({ key: 'late', args: { a: Math.round(c.late), b: Math.round(needs(30, 7)) } }); else out.push({ key: f.points ? 'fine_p' : 'fine', args: { f: f.fine, p: f.points } }); return out;
    },
    labels: () => {
      const out = [{ id: 'me', at: me }]; if (S.who === 'walker') out.push({ id: 'walker', at: man }); if (S.who === 'bus') out.push({ id: 'bus', at: bus }); if (S.who === 'velo') out.push({ id: 'velo', at: velo });
      if (S.who === 'child') { out.push({ id: 'child', key: now.open || now.t > c.tc ? 'child' : 'hidden', at: kid, hide: seat && !now.open }); if (now.sees && !now.open && now.t < c.tk + 4) out.push({ id: 'ball', at: { top: o => o.copy(ball.position).setY(0.4).applyMatrix4(b.matrixWorld) } }); } return out;
    },
    views: { get oblique() { return { moving: () => { const [from, to] = cam[S.who](); return { from, to }; }, fov: 30, aspect: narrow ? 1.02 : 1.4, squeeze: 0.9 }; }, get plan() { const z = cam[S.who]()[1][2]; return { from: [3, 62, z + 0.01], to: [3, 0, z], fov: 32 }; }, get driver() { return S.who === 'velo' ? { of: () => me, yaw: look() } : { of: () => me }; } },
    /** For checks: who is where at time t. */
    cast: () => ({ me, man, kid, ball, bus, velo, c }),
  };
}
