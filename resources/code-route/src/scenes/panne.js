// The car breaks down: on a motorway, and on an ordinary road outside town. The time bar walks through the steps.
import { motorway } from './motorway.js';
import { Block } from '../kit/block.js';
import { hedge, tree } from '../kit/build.js';
import { car, PAINT, EYE } from '../kit/vehicles.js';
import { Path, Motion } from '../kit/path.js';
import { plate } from '../kit/signs3d.js';
import { carPaint, materials } from '../kit/materials.js';
import { Walker, walk, stand, pivot, keys } from '../kit/walker.js';
import { BACK, STEPS, stepAt } from '../breakdown.js';
import { Band, INKS, edges, smooth, at as V } from './kit.js';
import { BoxGeometry, BufferGeometry, CylinderGeometry, DoubleSide, Float32BufferAttribute, Group, Mesh, MeshStandardMaterial } from 'three';

// Both roads run east, the car stops with its nose at x = 20. z of the middle of the car, height of the ground beside it.
const NOSE = 20, MID = NOSE - 2.03, REAR = NOSE - 4.06, LEN = 200, PI = Math.PI, EAST = PI / 2, SOUTH = PI, WEST = -PI / 2, NORTH = 0;
const PHONE = [0.2, 8.35], AT = { autoroute: { z: 5.4, v: 45 / 3.6, floor: (x, z) => z < 6.8 ? 0 : Math.abs(x - PHONE[0]) < 0.75 && z > PHONE[1] - 0.5 && z < PHONE[1] + 1.4 ? 0.03 : -0.05 }, route: { z: 2.95, v: 45 / 3.6, floor: (x, z) => z < 3.5 ? 0 : -0.05 } };
const RAIL = 7.4, TOP = 0.72, OVER = 12.9, OVER2 = 14.55, TRI = [REAR - BACK - 0.6, 2.85];

function highway() {
  const m = motorway(LEN, { ramp: true }), b = m.block, N = b.bin;
  for (let x = m.x0; x < m.x1; x += 52) { const e = Math.min(x + 39, m.x1 - 0.3); b.white.rect((x + e) / 2 + 0.15, 3.6, e - x - 0.3, 0.225); }
  N.box('steel', LEN - 1, 0.31, 0.05, 0, TOP - 0.155, RAIL); for (let x = m.x0 + 3.5; x < m.x1; x += 4) N.box('steel', 0.09, TOP + 0.05, 0.12, x, TOP / 2 - 0.035, RAIL + 0.085);
  for (const [x, z, h, s] of [[-62, 13.6, 5.6, 1], [-41, 12.6, 5, 2], [38, 13.4, 5.6, 3], [58, 12.8, 5, 4], [80, 13.8, 5.8, 5]]) tree(N, { x, z, h, r: 1.8, seed: s + 500 });
  // Telephone: an orange pillar on a slab; the plate above faces the traffic, the call side faces away from the road.
  const orange = new MeshStandardMaterial({ color: 0xf2700f, roughness: 0.55, emissive: 0xf2700f, emissiveIntensity: 0.12 }), [px, pz] = PHONE;
  N.box('kerb', 1.5, 0.1, 1.9, px, -0.02, pz + 0.45).box(orange, 0.46, 1.5, 0.34, px, 0.78, pz).add(orange, new CylinderGeometry(0.17, 0.17, 0.46, 24).rotateZ(PI / 2).translate(px, 1.53, pz)).box('dark', 0.3, 0.2, 0.03, px, 1.36, pz + 0.17).box('steel', 0.3, 0.24, 0.03, px, 1.02, pz + 0.17).box('dark', 0.07, 0.07, 0.05, px, 1.02, pz + 0.19);
  N.box('steel', 0.07, 2.7, 0.07, px, 1.3, pz - 0.28); m.finish();
  const sos = plate('CE2a', 1.05); sos.position.set(px - 0.06, 2.35, pz - 0.28); sos.rotation.y = -PI / 2; const near = plate('CE2a', 0.42); near.position.set(px, 0.62, pz + 0.16); b.add(sos, near);
  // Arrow plates on both sides of a small post outside the barrier.
  const g = new Group(), pole = new Mesh(new BoxGeometry(0.09, 1.15, 0.06), materials().trim); pole.position.y = 0.5; pole.castShadow = true; g.add(pole); for (const [id, r] of [['Dp1:l', 0], ['Dp1:r', PI]]) { const p = plate(id, 0.6); p.position.set(0, 0.98, r ? -0.035 : 0.035); p.rotation.y = r; g.add(p); }
  g.position.set(8.6, 0, 7.95); b.add(g); b.arrow = g; return b;
}
function country() {
  const b = new Block({ w: LEN, d: 32, ground: 'grass' }), N = b.bin, x0 = -LEN / 2, x1 = LEN / 2; b.road([[x0, -3.5], [x1, -3.5], [x1, 3.5], [x0, 3.5]]);
  for (let x = x0 + 1; x < x1 - 3; x += 13) b.white.rect(x + 1.5, 0, 3, 0.12); edges(b, LEN, 3.5);
  hedge(N, -92, -9.5, -34, -9.5, 1.2, 1); hedge(N, -22, -9.5, 40, -9.5, 1.2, 1); hedge(N, 52, -9.5, 94, -9.5, 1.2, 1);
  for (const [x, z, h, s] of [[-70, -12.5, 7, 1], [-28, -12, 6.4, 2], [-8, -13, 7.2, 3], [16, -12.6, 6.6, 4], [46, -12.2, 7, 5], [72, -13, 6.6, 6], [-86, 12.4, 6, 7], [36, 12, 5.8, 9], [66, 12.6, 6, 10]]) tree(N, { x, z, h, r: 2, seed: s + 520 });
  b.done(); return b;
}
/** Right-hand front door that swings open, and the dark opening behind it. Both follow the side of the car and show only while the door is open. */
function door(me) {
  const M = materials(), side = y => y <= 0.93 ? -0.892 : -0.892 + (y - 0.93) * 0.6, G = new Group(), hinge = new Group(); hinge.position.set(-0.9, 0, 0.72); G.add(hinge);
  const sheet = (pts, mat, off, dz) => { const p = []; for (let i = 1; i < pts.length - 1; i++) for (const [z, y] of [pts[0], pts[i], pts[i + 1]]) p.push(side(y) + off, y, z + dz); const g = new BufferGeometry(); g.setAttribute('position', new Float32BufferAttribute(p, 3)); g.computeVertexNormals(); const m = new Mesh(g, mat); m.castShadow = true; return m; };
  const low = [[0.72, 0.27], [0.72, 0.93], [-0.36, 0.95], [-0.36, 0.27]], high = [[0.72, 0.93], [0.24, 1.36], [-0.36, 1.39], [-0.36, 0.95]], black = new MeshStandardMaterial({ color: 0x14171a, roughness: 1, side: DoubleSide }), paint = carPaint(PAINT.me); paint.side = DoubleSide; const lining = new MeshStandardMaterial({ color: 0x2b3034, roughness: 0.9, side: DoubleSide }), pane = M.glass.clone(); pane.side = DoubleSide;
  const hole = new Group(); const seat = new MeshStandardMaterial({ color: 0x3a4248, roughness: 0.95, side: DoubleSide }); hole.add(sheet(low, black, -0.004, 0), sheet(high, black, -0.004, 0), sheet([[0.1, 0.4], [0.12, 0.53], [-0.36, 0.5], [-0.36, 0.38]], seat, -0.008, 0), sheet([[-0.2, 0.5], [-0.26, 0.93], [-0.36, 0.93], [-0.36, 0.5]], seat, -0.008, 0), sheet([[-0.26, 0.93], [-0.29, 1.12], [-0.36, 1.12], [-0.36, 0.93]], seat, -0.008, 0)); G.add(hole);
  hinge.add(sheet(low, paint, 0.9 - 0.03, -0.72), sheet(low, lining, 0.9 + 0.03, -0.72), sheet([[0.6, 0.96], [0.2, 1.31], [-0.3, 1.34], [-0.3, 0.98]], pane, 0.9, -0.72));
  const bar = (z0, y0, z1, y1) => { const l = Math.hypot(z1 - z0, y1 - y0, side(y1) - side(y0)), m = new Mesh(new BoxGeometry(0.06, 0.06, l + 0.04), lining), a = V(side(y0) + 0.9, y0, z0 - 0.72), c = V(side(y1) + 0.9, y1, z1 - 0.72); m.position.lerpVectors(a, c, 0.5); m.quaternion.setFromUnitVectors(V(0, 0, 1), c.sub(a).normalize()); m.castShadow = true; hinge.add(m); };
  bar(0.7, 0.94, 0.22, 1.35); bar(0.22, 1.35, -0.34, 1.38); bar(-0.34, 1.38, -0.34, 0.95); bar(-0.34, 0.95, -0.34, 0.27); bar(-0.34, 0.27, 0.72, 0.27); bar(0.72, 0.27, 0.72, 0.93); me.body.add(G);
  return (u, inside) => { G.visible = u > 0.01 && !inside; hinge.rotation.y = -u * 1.13; };
}
/** Warning triangle, 45 cm high, standing on the point under its top; its broad side looks along x of its own group. */
function warning() {
  const g = new Group(), red = new MeshStandardMaterial({ color: 0xe0202c, roughness: 0.4, emissive: 0xe0202c, emissiveIntensity: 0.35 }), H = 0.46, L = 0.54, P = [[0, H], [L / 2, 0.035], [-L / 2, 0.035]];
  P.forEach(([z0, y0], i) => { const [z1, y1] = P[(i + 1) % 3], m = new Mesh(new BoxGeometry(0.022, 0.075, Math.hypot(z1 - z0, y1 - y0) + 0.03), red); m.position.set(0, (y0 + y1) / 2, (z0 + z1) / 2); m.rotation.x = -Math.atan2(y1 - y0, z1 - z0); m.castShadow = true; g.add(m); });
  for (const a of [0.5, -0.5]) { const m = new Mesh(new BoxGeometry(0.42, 0.014, 0.03), materials().dark); m.position.y = 0.012; m.rotation.y = a; m.castShadow = true; g.add(m); } return g;
}

/** Poses inside the car are written in the car's own metres (x to its left, z forward, heading relative to the car) and carried along with it. */
const carried = (act, me) => ({ from: act.from, to: act.to, at(t) {
  const p = act.at(t), h = me.head, sn = Math.sin(h), cs = Math.cos(h), w = (x, z) => [me.position.x + z * sn - x * cs, me.position.z - z * cs - x * sn], [x, z] = w(p.x, p.z);
  return { ...p, x, z, h: h + p.h, feet: p.feet.map(([a, y, c, q, e]) => { const [u, v] = w(a, c); return [u, y, v, h + q, e]; }) };
} });
const SEAT = (x, hands) => ({ x, z: -0.24, h: 0, hip: 0.5, lean: -0.16, feet: [[x + 0.1, 0.25, 0.42, 0, 0], [x - 0.1, 0.25, 0.42, 0, 0]], hands, head: 0, knees: 0.1 }), LAP = [[0.14, 0.62, 0.34], [-0.14, 0.62, 0.34]], WHEEL = [[0.16, 0.86, 0.5], [-0.16, 0.86, 0.5]];
/** Into the vest: both hands up to the shoulders and down the front. */
const dress = (x, from, hands) => keys([[0, SEAT(x, hands)], [0.45, { hands: [[0.3, 1.0, 0.16], [-0.3, 1.0, 0.16]], lean: -0.02 }], [0.9, { hands: [[0.13, 1.0, 0.24], [-0.13, 1.0, 0.24]] }], [1.4, { hands: [[0.05, 0.72, 0.27], [-0.05, 0.72, 0.27]] }], [1.9, { hands: LAP, lean: -0.16 }]], { from });
/** From the right-hand seat, feet first, up and out. g: ground beside the car. */
const leave = (from, g) => keys([[0, SEAT(-0.36, LAP)], [0.5, { h: 0.75, hip: 0.52, lean: 0, feet: [[-0.42, 0.27, 0.36, 0.7, 0], [-0.68, 0.42, 0.2, 1, 0]], hands: [[0.16, 0.72, 0.34], [-0.3, 0.75, 0.2]] }], [0.95, { x: -0.5, z: -0.26, h: 1.35, hip: 0.52, lean: 0.12, feet: [[-0.66, 0.44, 0.12, 1.2, 0], [-1.2, g + 0.06, -0.32, 1.5, 0]] }], [1.35, { x: -0.62, h: PI / 2, hip: 0.54, lean: 0.45, feet: [[-1.2, g + 0.06, -0.1, PI / 2, 0], [-1.22, g + 0.06, -0.32, PI / 2, 0]], hands: [[0.24, 0.7, 0.4], [-0.24, 0.7, 0.4]] }], [1.9, { x: -1.08, hip: 0.8, lean: 0.35, hands: [[0.27, 0.8, 0.25], [-0.27, 0.8, 0.25]] }], [2.4, { x: -1.27, hip: 0.93, lean: 0.03, hands: [[0.27, 0.86, 0.06], [-0.27, 0.86, 0.06]] }]], { from });
/** From the left-hand seat across to the right one. */
const across = from => keys([[0, SEAT(0.36, LAP)], [0.55, { x: 0.2, hip: 0.6, lean: 0.1, feet: [[0.4, 0.27, 0.42, 0, 0], [-0.02, 0.44, 0.38, 0, 0]], hands: [[0.3, 0.62, 0.02], [-0.32, 0.72, 0.12]] }], [1.1, { x: -0.1, hip: 0.62, feet: [[0.1, 0.44, 0.38, 0, 0], [-0.42, 0.27, 0.42, 0, 0]] }], [1.7, SEAT(-0.36, LAP)]], { from });
/** Over the barrier: hand on the rail, first the right leg, then the left. Starts at z = 6.95 facing south. */
const climb = (x, from) => {
  const f = (l, r) => [[x + 0.1 + (l[3] ?? 0), l[0], l[1], SOUTH, l[2] ?? 0], [x - 0.1 + (r[3] ?? 0), r[0], r[1], SOUTH, r[2] ?? 0]], up = 0.01, hold = z => [[0.3, TOP + 0.09, RAIL - z], [-0.27, 0.95, 0.12]];
  return keys([[0, { x, z: 6.95, h: SOUTH, hip: 0.93, lean: 0.03, tilt: 0, knees: 0, feet: f([up, 6.95], [up, 6.95]), hands: [[0.27, 0.86, 0.06], [-0.27, 0.86, 0.06]] }], [0.5, { lean: 0.22, hands: hold(6.95), feet: f([up, 6.95], [0.12, 6.9, 0.35]) }], [0.95, { z: 6.93, knees: 0.7, lean: 0.12, hands: hold(6.93), feet: f([up, 6.95], [0.84, 7.02, 0.1, -0.1]) }], [1.35, { z: 7.06, feet: f([up, 6.95], [0.86, 7.5, 0, -0.14]), hands: hold(7.06) }], [1.8, { z: 7.34, hip: 0.9, lean: 0.06, feet: f([0.05, 6.97, 0.3], [up, 7.84, 0, -0.1]), hands: hold(7.34) }], [2.25, { z: 7.68, hip: 0.92, lean: 0.18, feet: f([0.42, 6.84, 0.9], [up, 7.84, 0, -0.1]), hands: hold(7.6) }], [2.6, { z: 7.82, lean: 0.22, feet: f([0.84, 7.06, 0.8, 0.1], [up, 7.84, 0, -0.1]), hands: [[0.34, 0.86, -0.12], [-0.27, 0.9, 0.12]] }], [2.95, { z: 7.86, feet: f([0.85, 7.5, 0.3, 0.12], [up, 7.84, 0, -0.1]), hands: [[0.34, 0.92, 0], [-0.27, 0.9, 0.1]] }], [3.45, { z: 7.9, lean: 0.05, knees: 0.1, feet: f([up, 7.96], [up, 7.84, 0, -0.1]), hands: [[0.27, 0.86, 0.06], [-0.27, 0.86, 0.06]] }], [3.8, { z: 7.9, hip: 0.93, lean: 0.03, knees: 0, feet: f([up, 7.96], [up, 7.84, 0, -0.1]) }]], { from });
};

export default function panne() {
  const g = new Group(), hw = highway(), rd = country(), me = car(PAINT.me), A = car(PAINT.a), D = car(PAINT.b), swing = door(me), dr = new Walker({ top: 0x46617c, leg: 0x33393f }), pa = new Walker({ top: 0x7a5a4a, leg: 0x4b4f58, hair: 0x6b5240, height: 1.66 }), tri = warning(), rig = new Group();
  const back = new Band(INKS.yellow, 0.85, 0.02), ticks = Array.from({ length: 4 }, () => new Band(INKS.white, 1, 0.024)); g.add(hw, rd, me, A, D, dr, pa, tri, rig, back, ...ticks);
  const S = { place: 'autoroute' }; let c, now = { t: 0 };
  const lane = (z, dz) => Path.through([[-120, z], [-10, z, 80], [8, z + dz, 80], [120, z + dz]]);

  /** Everything that happens, in seconds. */
  function plan() {
    const w = S.place, { z, v, floor } = AT[w], hwy = w === 'autoroute', path = lane(1.75, z - 1.75), s0 = path.nearest(NOSE, z), s1 = s0 + NOSE - path.at(s0).x, dec = 2.8, blue = new Motion(s1 - v * v / (2 * dec), v).stopAt(s1, dec), t0 = blue.end.t;
    const g0 = floor(0, z + 1.4), exit = z + 1.27, m = { pull: 0, hazard: t0 - 1.4, vest: t0 + 0.2 }, dressP = dress(-0.36, m.vest, LAP), dressD = dress(0.36, m.vest + 0.2, WHEEL); m.out = m.vest + 1.7;
    const outP = leave(m.out + 0.4, g0), foot = MID - 0.24, open = m.out;
    // Passenger: out first, then to the place where people wait.
    const kP = pa.k, turnP = pivot(foot, exit, SOUTH, WEST, { from: outP.to, dur: 0.7, k: kP, floor }), restP = [];
    const slide = across(outP.to - 0.3), outD = leave(slide.to, g0), turnD = pivot(foot, exit, SOUTH, WEST, { from: outD.to, dur: 0.7, floor }), shut = outD.to + 0.1, acts = []; let end, free, hold = null;
    if (hwy) {
      const go = walk([[foot, exit], [OVER, 6.95]], { from: turnP.to, k: kP, floor }), face = pivot(OVER, 6.95, WEST, SOUTH, { from: go.to, dur: 0.6, k: kP, floor }), cl = climb(OVER, face.to), side = pivot(OVER, 7.9, SOUTH, WEST, { from: cl.to, dur: 0.7, k: kP, floor }), off = walk([[OVER, 7.9], [12.2, 8.9, 1.2], [11.2, 9.4]], { from: side.to, k: kP, floor }), look = pivot(11.2, 9.4, -PI / 2 - 0.46, NORTH + 0.5, { from: off.to, dur: 0.9, k: kP, floor }); restP.push(turnP, go, face, cl, side, off, look);
      const go2 = walk([[foot, exit], [OVER2, 6.95]], { from: turnD.to, floor }), face2 = pivot(OVER2, 6.95, WEST, SOUTH, { from: go2.to, dur: 0.6, floor }), cl2 = climb(OVER2, face2.to), side2 = pivot(OVER2, 7.9, SOUTH, WEST, { from: cl2.to, dur: 0.7, floor }), [px, pz] = PHONE;
      const along = walk([[OVER2, 7.9], [px + 1.7, 8.0, 1.2], [px + 0.02, pz + 0.78]], { from: side2.to, v: 1.4, floor }), h1 = Math.atan2(-1.68, -(pz + 0.78 - 8.0)), call = pivot(px + 0.02, pz + 0.78, h1, NORTH, { from: along.to, dur: 0.7, floor });
      const press = t => { const u = smooth(call.to, call.to + 0.7, t); return { hands: [[0.27, 0.86, 0.06], [-0.27 + 0.2 * u, 0.86 + 0.24 * u, 0.06 + 0.4 * u]], lean: 0.03 + 0.05 * u, nod: 0.12 * u }; }, talk = stand(px + 0.02, pz + 0.78, NORTH, { from: call.to, to: call.to + 4, floor, extra: press });
      acts.push(turnD, go2, face2, cl2, side2, along, call, talk); Object.assign(m, { over: face.from, over2: face2.from, walk: cl2.to, call: along.to }); end = call.to + 3.4; free = cl2.to;
    } else {
      const go = walk([[foot, exit], [foot - 2.4, exit + 0.4, 2], [foot - 4.4, 6.9]], { from: turnP.to, k: kP, floor }), hd = Math.atan2(-2, -(6.9 - exit - 0.4)), look = pivot(foot - 4.4, 6.9, hd, -0.75, { from: go.to, dur: 0.9, k: kP, floor }); restP.push(turnP, go, look);
      const [tx, tz] = TRI, stop = tz + 0.7, carry = () => [[0.27, 0.86, 0.06], [-0.34, 0.82, 0.05]], go2 = walk([[foot, exit], [foot - 3, 4.5, 3], [tx + 0.9, 4.5, 0.9], [tx, stop]], { from: turnD.to, v: 1.4, floor, arms: carry });
      const p0 = stand(tx, stop, NORTH, { from: 0, floor }).at(0), put = keys([[0, { ...p0, hip: 0.93, lean: 0.03, knees: 0, hands: carry(), y: undefined }], [0.8, { hip: 0.62, lean: 0.62, knees: 0.25, hands: [[0.12, 0.62, 0.5], [-0.05, 0.62, 0.62]] }], [1.5, { hip: 0.52, lean: 0.8, hands: [[0.1, 0.5, 0.68], [0, 0.47, 0.7]] }], [1.9, { hip: 0.54, lean: 0.74, hands: [[0.16, 0.56, 0.52], [-0.14, 0.6, 0.5]] }], [2.7, { hip: 0.93, lean: 0.03, knees: 0, hands: [[0.27, 0.86, 0.06], [-0.27, 0.86, 0.06]] }]].map(([t, p]) => { const { y, ...q } = p; void y; return [t, q]; }), { from: go2.to });
      const back2 = pivot(tx, stop, NORTH, SOUTH, { from: put.to - 0.1, dur: 1, floor }), off = walk([[tx, stop], [tx + 0.7, 5.6, 1], [tx + 2.4, 6.9]], { from: back2.to, floor }), hd2 = Math.atan2(1.7, -1.3), look2 = pivot(tx + 2.4, 6.9, hd2, WEST + 0.7, { from: off.to, dur: 0.9, floor });
      acts.push(turnD, go2, put, back2, off, look2); Object.assign(m, { carry: turnD.to, place: go2.to, away: back2.from }); hold = put.from + 1.5; free = off.when(2.6);
    }
    pa.play([carried(dressP, me), carried(outP, me), ...restP]); dr.play([carried(dressD, me), carried(slide, me), carried(outD, me), ...acts]);
    // Traffic. Motorway: it slows down and leaves the lane beside the broken car. Road: the next car sees the triangle, slows, signals, goes round.
    const cars = []; if (hwy) for (const [body, s0, at0] of [[D, 14, 0], [A, -99, m.out + 1.2], [D, -99, m.over + 9.5]]) cars.push({ body, from: at0, path: s0 > 0 ? lane(-1.75, 0) : Path.through([[-120, 1.75], [-66, 1.75, 300], [-34, -1.75, 300], [120, -1.75]]), k: s0 > 0 ? new Motion(120 + s0, 33) : new Motion(21, 31).to(24, 2), blink: s0 > 0 ? null : s => s < 96 ? 'l' : null });
    else { const p = Path.through([[-120, 1.75], [TRI[0] - 16, 1.75, 60], [TRI[0] - 4, -0.75, 60], [30, -0.75, 60], [46, 1.75, 60], [120, 1.75]]), k = new Motion(22, 50 / 3.6).stopAt(1e4); void k; const near = p.nearest(TRI[0] - 14, 1.75), q = new Motion(22, 50 / 3.6), need = (50 / 3.6) ** 2 / 4 - 7.5 ** 2 / 4; q.run(near - 22 - need).to(7.5, 2).hold(8.6).to(13, 1.6).hold(20); cars.push({ body: A, from: free - q.when(near) + 0.4, path: p, k: q, blink: s => s > near - 26 && s < near + 12 ? 'l' : s > p.nearest(24, -0.75) && s < p.nearest(44, 1.75) ? 'r' : null }); end = Math.max(look(restP) + 1, cars[0].from + q.when(p.nearest(NOSE + 18, 1.75))); }
    c = { w, hwy, path, blue, t0, m, outP, outD, slide, open, shut, cars, end, free, hold, exit, foot, driverOut: outD.from + 1.2 }; hw.visible = hwy; rd.visible = tri.visible = !hwy; back.visible = false; for (const k of ticks) k.visible = false;
  }
  const look = l => l[l.length - 1].to;
  plan();

  // Cameras: from the south-west, keyed on the steps; the person who matters and the car stay in the picture.
  const shots = () => { const m = c.m, k = c.hwy ? [[0, [-27, 19, 32], [2, 0, 1.4]], [c.t0 - 0.3, [6, 9, 22.5], [16, 0.4, 4.9]], [m.vest + 1.2, [10.6, 6.4, 15.6], [17, 0.8, 5.7]], [c.outP.to + 1, [8.4, 6.6, 17], [15.9, 0.8, 6.2]], [m.walk - 0.6, [5, 7.2, 20.5], [13.2, 0.8, 6.8]], [m.walk + 3.6, [-5, 11, 27], [8.8, 0.2, 5.8]], [m.call - 0.4, [-7.5, 10.5, 25.5], [7.4, 0.2, 5.8]], [m.call + 1.6, [-6, 8.6, 22], [5.6, 0.6, 6.4]]] : [[0, [-27, 19, 32], [2, 0, 0.6]], [c.t0 - 0.3, [6, 9, 20.5], [16, 0.4, 2.8]], [m.vest + 1.2, [10.6, 6.4, 13.2], [17, 0.8, 3.3]], [c.outP.to + 1, [8, 6.8, 16.6], [15.8, 0.8, 4]], [m.carry + 1, [1, 10, 24], [12.4, 0.2, 3.2]], [m.carry + 9, [-16, 12, 24], [5, 0, 2]], [m.place - 2.5, [-31, 7.4, 14.6], [-5, 0, 2.4]], [m.away, [-29.4, 6, 12.6], [-7.6, 0.2, 2.4]], [c.free + 2.4, [-36, 9.4, 17], [-4, 0, 1.6]]]; return k; };
  const cam = t => { const k = shots(); let i = 0; while (i < k.length - 2 && k[i + 1][0] <= t) i++; const [a, f0, t0] = k[i], [b, f1, t1] = k[i + 1], u = smooth(a, b, t), mix = (p, q) => p.map((v, n) => v + (q[n] - v) * u); return { from: mix(f0, f1), to: mix(t0, t1) }; };
  const top = t => { const m = c.m, k = [[0, 6, 44], [c.t0 - 0.4, 17, 30], [c.hwy ? m.walk : m.carry, 14, 28], [c.hwy ? m.walk + 4 : m.place - 6, c.hwy ? 9 : 2, c.hwy ? 40 : 66], [c.end, c.hwy ? 7 : 2, c.hwy ? 40 : 66]]; let i = 0; while (i < k.length - 2 && k[i + 1][0] <= t) i++; const u = smooth(k[i][0], k[i + 1][0], t); return [1, 2].map(n => k[i][n] + (k[i + 1][n] - k[i][n]) * u); };
  /** On foot the reader looks at the barrier, the triangle, the telephone. */
  const near = (t, a, e) => smooth(a - 0.6, a + 0.3, t) * (1 - smooth(e - 0.3, e + 0.8, t));
  const gaze = t => { const m = c.m; return 0.12 + (c.hwy ? 0.26 * near(t, m.over2 + 0.4, m.walk) + 0.44 * near(t, m.call + 0.6, 1e4) : 0.2 * bend(t)); };
  /** 1 while the triangle goes down: the eyes move to its front, so that the reader sees it with the car behind it. */
  const bend = t => near(t, c.m.place + 0.5, c.m.place + 2.6);
  const grip = V(0, 0, 0), person = { top: o => dr.top(o) };
  return {
    group: g, radius: 40, state: S, still: 9, liveRead: true, set(k, v) { S[k] = v; plan(); }, get duration() { return c.end; }, focus: () => { const [x, , z] = cam(now.t).to; return [x, Math.round(z / 5) * 5]; },
    seek: n => [...STEPS[S.place].map(k => c.m[k]), c.end][Math.max(0, n)] ?? c.end,
    at(t, P) {
      now.t = t; now.view = P?.view; now.tall = !!P && P.w < P.h; const m = c.m, k = c.blue.at(Math.min(t, c.t0)), driving = t < c.t0, seat = P?.view === 'driver', out = t >= c.driverOut; now.out = out;
      me.put(c.path, k.s, driving ? k.v : 0, driving ? k.a : 0); me.signal({ t, blink: t >= m.hazard ? 'both' : 'r', brake: driving });
      pa.vest = smooth(m.vest + 0.55, m.vest + 1, t) > 0.5; dr.vest = smooth(m.vest + 0.75, m.vest + 1.2, t) > 0.5; pa.at(t); dr.at(t); dr.mesh.visible = !seat; dr.under.visible = out && !seat; pa.under.visible = t > c.outP.from + 1.2;
      swing(smooth(c.open, c.open + 0.8, t) - smooth(c.shut, c.shut + 0.9, t), seat && !out);
      for (const b of [A, D]) b.visible = false; for (const o of c.cars) { const q = o.k.at(Math.max(0, t - o.from)), x = q.s - 120; if (t < o.from || x > LEN / 2 - 1 || x - 4 < -LEN / 2 + 1) continue; o.body.visible = true; o.body.put(o.path, q.s, q.v, q.a); o.body.signal({ t, blink: typeof o.blink === 'function' ? o.blink(q.s) : null, brake: q.a < -0.5 }); }
      if (!c.hwy) {
        tri.visible = t > c.outD.from; if (t < c.hold) { dr.grip(1, grip); tri.position.set(grip.x, Math.max(dr.position.y, grip.y - 0.46), grip.z); tri.rotation.y = -dr.h; } else { tri.position.set(TRI[0], 0, now.tz ?? TRI[1]); tri.rotation.y = 0; }
        const far = t >= c.hold ? REAR - TRI[0] : Math.min(REAR - Math.min(REAR, dr.x), REAR - TRI[0]), on = t > m.carry; now.far = far; back.span(REAR - (on ? far : 0), REAR, 2.4, 2.62); ticks.forEach((q, i) => { const x = REAR - (i === 3 ? BACK : (i + 1) * 10); q.span(x - 0.05, x + 0.05, 2.2, 2.82); q.visible = i < 3 ? on && far > (i + 1) * 10 : false; });
      }
      const p = dr.crown; rig.position.set(dr.position.x + Math.sin(dr.h) * (p.z + 0.08), dr.position.y + p.y - 0.1, dr.position.z - Math.cos(dr.h) * (p.z + 0.08)); rig.rotation.y = PI - dr.h;
      if (!c.hwy) { const w = bend(t); rig.position.x -= 1.5 * w; rig.position.z += 0.25 * w; rig.position.y += (1.15 - rig.position.y) * w; }
    },
    controls: [{ key: 'place', type: 'choice', options: ['autoroute', 'route'] }],
    read: t => { const s = stepAt(S.place, c.m, t), out = [{ key: (c.hwy ? 'a_' : 'r_') + s, args: { m: Math.floor(now.far ?? 0), b: BACK }, main: true }]; out.push({ key: c.hwy ? 'a_no' : 'r_why', args: { b: BACK } }); return out; },
    labels: t => {
      const m = c.m, out = [{ id: 'me', at: now.out ? person : me }]; if (t > c.outP.to + 0.9 && (c.hwy || t < m.carry + 6)) out.push({ id: 'pass', at: pa });
      if (c.hwy) { if (t > m.walk - 1 || t < 0.01) out.push({ id: 'phone', at: V(PHONE[0], 2.75, PHONE[1] - 0.28) }); if (t > m.walk - 0.5 && dr.x > 10.4 && now.view !== 'plan') out.push({ id: 'arrow', kind: 'note', at: V(8.6, 1.15, 7.95) }); }
      else { if (t >= m.away + 1.4) out.push({ id: 'tri', at: V(TRI[0], 0.6, TRI[1]) }); if (now.far > 3 && t > m.carry) out.push({ id: 'back', kind: 'dim', args: { m: Math.floor(now.far + 0.01) }, at: V(REAR - now.far * 0.4, 0.05, 2.5) }); } return out;
    },
    views: { oblique: { moving: t => cam(t), fov: 30, get aspect() { const far = c.hwy ? c.m.walk : c.m.carry + 4; return now.tall ? 1.15 + 0.25 * smooth(far, far + 3, now.t) : 1.45; }, squeeze: 0.9 }, plan: { moving: t => { const [x, h] = top(t); return { from: [x, h, 3.01], to: [x, 0, 3] }; }, fov: 32, squeeze: 0.95 }, get driver() { return now.out ? { of: () => rig, eye: [0, 0, 0], down: gaze(now.t), yaw: c.hwy ? -0.95 * near(now.t, c.m.over2 + 0.4, c.m.walk) : -1.3 * bend(now.t), fov: 62 } : { of: () => me, eye: EYE }; } },
    /** For checks: who is where at time t. */
    cast: () => ({ me, dr, pa, A, D, tri, c }),
  };
}
