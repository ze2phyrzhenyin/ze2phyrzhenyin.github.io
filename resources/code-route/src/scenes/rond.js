// Roundabout with two lanes: lane, lamps and who waits, with the round signs or without them.
import { Block } from '../kit/block.js';
import { house, tree, hedge } from '../kit/build.js';
import { car, PAINT } from '../kit/vehicles.js';
import { Path, resample } from '../kit/path.js';
import { Drive } from '../kit/drive.js';
import { circle, slab, sheet, Paint, outline } from '../kit/flat.js';
import { post } from '../kit/signs3d.js';
import { materials } from '../kit/materials.js';
import { crew, paintMesh, smooth } from './kit.js';
import { Mesh, Vector2 } from 'three';

const RO = 18, RI = 9, OUTER = 15.7, INNER = 11.3, A = 1.75, HW = 3.5, H = 44, r = 13, rad = d => d * Math.PI / 180;
/** Ring angle: 0 = south arm, 90 = east, counted the way traffic turns. Path from arm `a` to arm `e` (degrees, e > a). lane: ring radius at an angle after the entry. */
export function route(a, e, lane) {
  const R0 = lane(0), R1 = lane(e - a), h = Math.acos((A + r) / (R0 + r)), g = Math.acos((A + r) / (R1 + r)), P = [], z0 = (R0 + r) * Math.sin(h), z1 = (R1 + r) * Math.sin(g);
  P.push([A, H + 14], [A, z0]); for (let i = 1; i <= 16; i++) { const k = h * i / 16; P.push([A + r - r * Math.cos(k), z0 - r * Math.sin(k)]); }
  const f0 = Math.PI / 2 - h, f1 = rad(e - a) - (Math.PI / 2 - g), n = Math.ceil((f1 - f0) * 20); for (let i = 1; i <= n; i++) { const f = f0 + (f1 - f0) * i / n, R = lane(f * 180 / Math.PI); P.push([R * Math.sin(f), R * Math.cos(f)]); }
  const out = []; for (let i = 15; i >= 0; i--) { const k = g * i / 16; out.push([-(A + r - r * Math.cos(k)), z1 - r * Math.sin(k)]); } out.push([-A, H + 14]);
  const T = rad(e - a), c = Math.cos(T), s = Math.sin(T); for (const [x, z] of out) P.push([x * c + z * s, -x * s + z * c]);
  const q = rad(a), C = Math.cos(q), S = Math.sin(q); return new Path(resample(P.map(([x, z]) => new Vector2(x * C + z * S, -x * S + z * C)), 0.2));
}
export default function rond() {
  const b = new Block({ w: 2 * H, d: 2 * H, ground: 'grass' }), N = b.bin, M = materials(), k = 7, w = HW, j = Math.sqrt(RO * RO - w * w);
  // Four arms and the ring, each with its kerb line.
  b.road([[-w, -H], [w, -H], [w, H], [-w, H]]); b.road([[-H, -w], [H, -w], [H, w], [-H, w]]);
  // Rounded corners between arm and ring: a circle that touches both.
  const rf = 9, zc = Math.sqrt((RO + rf) ** 2 - (w + rf) ** 2), a0 = Math.atan2(zc, w + rf), corner = []; for (let i = 0; i <= 14; i++) { const t = Math.PI + (a0) * i / 14; corner.push([w + rf + rf * Math.cos(t), zc + rf * Math.sin(t)]); }
  for (let i = 0; i < 4; i++) for (const m of [1, -1]) { const f = i * Math.PI / 2, c = Math.cos(f), s = Math.sin(f), o = [[0, zc], ...corner, [0, 0]].map(([x, z]) => { const X = m * x; return [X * c + z * s, -X * s + z * c]; }); const g = new Mesh(slab(outline(o), -0.07, -0.001, 0), M.asphalt); g.receiveShadow = true; b.add(g); }
  const ring = new Mesh(slab(circle(0, 0, RO), -0.07, 0.0, 0, 96), M.asphalt); ring.receiveShadow = true; b.add(ring);
  for (const [y, R, mat] of [[0.14, RI, 'kerb'], [0.3, RI - 1.4, 'grass']]) { const m = new Mesh(slab(circle(0, 0, R), -0.05, y, 0.04, 72), M[mat]); m.receiveShadow = m.castShadow = true; b.add(m); }
  tree(N, { x: 0, z: 0, h: 8.5, r: 2.9, seed: 4 }); for (const [x, z, s] of [[3.6, 2.2, 5], [-3.2, 2.8, 6], [0.4, -4.2, 7]]) tree(N, { x, z, h: 4.2, r: 1.4, seed: s });
  house(N, { x: 31, z: -31, w: 13, d: 10, seed: 2, rot: 0 }); house(N, { x: -31, z: -30, w: 12, d: 10, seed: 5, wall: 'wall2' }); house(N, { x: -33, z: 30, w: 10, d: 9, seed: 8, wall: 'wall3', rot: Math.PI / 2 });
  for (const [x, z, s] of [[24, 22, 11], [33, 20, 12], [22, 33, 13], [-20, 24, 14], [-21, -20, 15], [20, -20, 16]]) tree(N, { x, z, h: 7, r: 2.3, seed: s }); hedge(N, 8, 40, 38, 40);
  // Lane line on the ring, centre lines on the arms.
  const full = new Path(Array.from({ length: 200 }, (_, i) => new Vector2(13.5 * Math.sin(i / 199 * 2 * Math.PI), 13.5 * Math.cos(i / 199 * 2 * Math.PI)))); b.white.line(full, 0.13, { dash: [1.5, 2.6] });
  const yl = new Paint(0.01); for (let i = 0; i < 4; i++) { const f = i * Math.PI / 2, c = Math.cos(f), s = Math.sin(f), P = (x, z) => [x * c + z * s, -x * s + z * c]; const [x, z] = P(0, (RO + 5 + H) / 2); b.white.rect(x, z, 0.14, H - RO - 5, -f); for (let q = 0.45; q < w; q += 1) { const [u, v] = P(q, RO + 1.2); yl.rect(u, v, 0.5, 0.5, -f); } }
  const yields = paintMesh(yl); b.add(yields); b.done();
  const signs = []; for (let i = 0; i < 4; i++) { const f = i * Math.PI / 2, c = Math.cos(f), s = Math.sin(f), P = (x, z) => [x * c + z * s, -x * s + z * c]; const [x, z] = P(w + 1.6, RO + 1.6), [x2, z2] = P(w + 1.6, RO + 12); const p = post(['AB3a'], { x, z, rot: f, size: 1.2 }), q = post(['AB25'], { x: x2, z: z2, rot: f, size: 1.2 }); p.userData.i = q.userData.i = i; p.userData.id = 'AB3a'; q.userData.id = 'AB25'; signs.push(p, q); b.add(p, q); }
  const me = car(PAINT.me), B = car(PAINT.a); b.add(me, B);
  const S = { kind: 'gira', exit: 'left' }; let run = [], end = 0, gone = 0, wait = 0;
  const outer = () => OUTER, inside = turn => d => INNER + (OUTER - INNER) * smooth(turn - 88, turn - 52, d);
  const EXIT = { right: [90, outer], ahead: [180, outer], left: [270, inside(270)], back: [360, inside(360)] };
  function plan() {
    const [e, lane] = EXIT[S.exit], p = route(0, e, lane), q = route(270, 450, outer), front = 0.8;
    const line = H + 14 - RO - 1.7, mine = { from: line - 20, v0: 8, vmax: 8.3, front, lat: 3 }, his = { from: H + 14 - RO - 9, v0: 6, vmax: 7, front, lat: 3 };
    // Angle travelled on the ring, for the lamps.
    const ang = s => { const w = p.at(s); let a = Math.atan2(w.x, w.y) * 180 / Math.PI; if (a < -20 || (a < 0 && s > p.length / 2)) a += 360; return Math.hypot(w.x, w.y) > RO + 3 ? (s < p.length / 2 ? -1 : 999) : a; };
    const blink = s => { const a = ang(s - 1); if (S.exit === 'right') return 'r'; const last = e - 90; if (a === -1) return e > 180 ? 'l' : null; return a > last + 4 ? (a < 990 || s < p.length - H + 6 ? 'r' : null) : e > 180 ? 'l' : null; };
    const near = q.nearest(-6, 15.2);
    let d, o;
    if (S.kind === 'gira') { o = new Drive(q, { ...his, start: 0.4 }); const pass = o.when(q.nearest(6.5, 14.5) + 4); d = new Drive(p, { ...mine, stops: [{ s: line, until: pass }] }); wait = 0; }
    else { d = new Drive(p, { ...mine }); const pass = d.when(p.nearest(13.5, 8) + 3); o = new Drive(q, { ...his, start: 0.4, stops: [{ s: near, until: pass }] }); wait = 1; }
    run = [{ id: 'me', body: me, path: p, drive: d, blink }, { id: 'A', body: B, path: q, drive: o, blink: s => { const w = q.at(s); return s > q.length / 2 && w.x > 6 && Math.hypot(w.x, w.y) < RO + 12 ? 'r' : null; } }];
    gone = Math.max(...run.map(k => k.drive.when(k.path.length - 14 + k.body.len))); end = Math.max(...run.map(k => k.drive.when(k.path.length - (k.id === 'me' && S.exit === 'right' ? 28 : 20)))); for (const g of signs) g.visible = S.kind === 'gira'; yields.visible = S.kind === 'gira';
  }
  plan();
  const lampNow = () => me.blinking ?? 'none';
  return {
    group: b, radius: 58, state: S, still: 3.4, set(k2, v) { S[k2] = v; plan(); }, get duration() { return end; }, get gone() { return gone; }, at(t) { crew(run, t); }, liveRead: true, run: () => run,
    controls: [{ key: 'exit', type: 'choice', options: ['right', 'ahead', 'left', 'back'] }, { key: 'kind', type: 'choice', options: ['gira', 'place'] }],
    read: () => [{ key: wait ? 'place' : 'gira', names: { x: 'A' }, main: true }, { key: 'lane_' + S.exit }, { key: 'lamp_' + lampNow(), main: true }],
    labels: () => [...run.map(d => ({ id: d.id, at: d.body })), ...signs.filter(g => g.visible && g.userData.i !== 2).map(g => ({ id: g.userData.id, kind: 'sign', key: g.userData.id + g.userData.i, sign: g.userData.id, at: g, hide: g.userData.i !== 0 }))],
    views: { oblique: { from: [34, 58, 62], to: [0, 0, 1], fov: 26 }, plan: { from: [0, 116, 0.01], to: [0, 0, 0], fov: 26 }, driver: { of: () => me } },
  };
}
