// Two cars face to face, both turning left: round each other, or in front of each other.
import { Block } from '../kit/block.js';
import { house, tree, lamp } from '../kit/build.js';
import { car, PAINT } from '../kit/vehicles.js';
import { Path } from '../kit/path.js';
import { Drive } from '../kit/drive.js';
import { Paint } from '../kit/flat.js';
import { post } from '../kit/signs3d.js';
import { crew, cleared, paintMesh, INKS } from './kit.js';
import { Mesh, MeshBasicMaterial } from 'three';

const R = 7, H = 34, K = 6, LINE = 13;
export default function gauche() {
  const b = new Block({ w: 2 * H, d: 2 * H, ground: 'pavement' }), N = b.bin;
  b.road([[-H, -R], [-R, -R, K], [-R, -H], [R, -H], [R, -R, K], [H, -R], [H, R], [R, R, K], [R, H], [-R, H], [-R, R, K], [-H, R]]);
  for (const [x, z] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) b.pavement([[x * R, z * R, K], [x * H, z * R], [x * H, z * H], [x * R, z * H]]);
  house(N, { x: 20, z: -18, w: 14, d: 10, floors: 3, seed: 3, shop: true }); house(N, { x: -20, z: -18, w: 13, d: 10, floors: 3, seed: 6, wall: 'wall2' }); house(N, { x: -23, z: 21, w: 12, d: 10, floors: 2, seed: 9, wall: 'wall3', rot: Math.PI });
  for (const [x, z, s] of [[14, 13, 1], [22, 13, 2], [30, 13, 3], [14, 22, 5]]) tree(N, { x, z, seed: s, h: 7, r: 2.2 });
  lamp(N, { x: 9.2, z: 30, rot: -Math.PI / 2 }); lamp(N, { x: -9.2, z: -28, rot: Math.PI / 2 });
  // Centre lines solid near the lights, lane lines dashed, stop lines.
  for (const [ux, uz] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) {
    const rot = ux ? Math.PI / 2 : 0, put = (s0, s1, off, w) => { const m = (s0 + s1) / 2; b.white.rect(ux * m + uz * off, uz * m - ux * off, w, s1 - s0, rot); };
    put(LINE, H, 0, 0.15); for (const o of [3.5, -3.5]) for (let s = LINE; s < H - 1; s += 4.33) put(s, Math.min(H, s + 3), o, 0.12); put(LINE, LINE + 0.5, 3.5, 6.7);
  }
  b.done();
  for (const [x, z, rot, id] of [[8, LINE + 0.6, 0, 'feuV'], [-8, -LINE - 0.6, Math.PI, 'feuV'], [LINE + 0.6, -8, Math.PI / 2, 'feuR'], [-LINE - 0.6, 8, -Math.PI / 2, 'feuR']]) b.add(post([id], { x, z, rot, size: 1.3 }));
  const L = H + 12, fr = Path.through([[1.75, L], [1.75, -5.2, 4.6], [-L, -5.2]]), ind = Path.through([[1.75, L], [1.75, -1.75, 10.5], [-L, -1.75]]), turn = p => new Path(p.p.map(q => q.clone().multiplyScalar(-1)));
  const guide = new Paint(0.01); for (const p of [ind, turn(ind)]) guide.line(p, 0.12, { dash: [0.5, 0.5], from: L - 8.8, to: L + 7.7 }); const dashes = paintMesh(guide); b.add(dashes);
  // The two lines of travel, in the colours of the cars.
  const trace = (p, c) => { const q = new Paint(0.02); q.line(p, 0.26, { from: L - LINE, to: p.length - L + LINE }); const m = new Mesh(q.geometry(), new MeshBasicMaterial({ color: c, transparent: true, opacity: 0.85, depthWrite: false, toneMapped: false })); m.renderOrder = 2; b.add(m); return m; };
  const T = { fr: [trace(fr, INKS.blue), trace(turn(fr), INKS.yellow)], ind: [trace(ind, INKS.blue), trace(turn(ind), INKS.yellow)] };
  const me = car(PAINT.me), D = car(PAINT.a), E = car(PAINT.c); b.add(me, D, E);
  const S = { style: 'fr', extra: 'none' }; let run = [], end = 0, gone = 0;
  function plan() {
    const p = S.style === 'fr' ? fr : ind, line = L - LINE - 0.4, opt = { from: line - 20, v0: 7, vmax: 7, front: 0.8 };
    const d = { id: 'B', body: D, path: turn(p), drive: new Drive(turn(p), opt), blink: 'l' }, list = [d]; let until = 0;
    if (S.extra === 'straight') {
      // Straight on in the right-hand lane: whoever turns left lets it by.
      const q = Path.through([[-5.25, -L], [-5.25, L]]); list.push({ id: 'A', body: E, path: q, drive: new Drive(q, { ...opt, from: line - 32, vmax: 8 }) });
      until = Math.max(0, cleared(list[1], p, line + 6, line + 34) - 0.9);
    }
    const hold = line + (S.style === 'fr' ? 14.2 : 8); // wait inside the crossing, facing the other car
    list.push({ id: 'me', body: me, path: p, drive: new Drive(p, { ...opt, stops: until ? [{ s: hold, until }] : [] }), blink: 'l' });
    run = list; gone = Math.max(...list.map(k => k.drive.when(k.path.length - 14 + k.body.len))); end = Math.max(...list.map(k => k.drive.when(k.path.length - 20))); E.visible = S.extra === 'straight'; dashes.visible = S.style === 'ind';
    for (const [k, v] of Object.entries(T)) for (const m of v) m.visible = k === S.style;
  }
  plan();
  return {
    group: b, radius: 46, state: S, still: 4.4, set(k, v) { S[k] = v; plan(); }, get duration() { return end; }, get gone() { return gone; }, at(t) { crew(run, t); },
    controls: [{ key: 'style', type: 'choice', options: ['fr', 'ind'] }, { key: 'extra', type: 'choice', options: ['none', 'straight'] }],
    read: () => [{ key: S.style, main: true }, ...(S.extra === 'straight' ? [{ key: 'straight', names: { x: 'A' }, main: true }] : [])],
    labels: () => run.map(d => ({ id: d.id, at: d.body })), run: () => run,
    views: { oblique: { from: [30, 44, 48], to: [0, 0, 0], fov: 26 }, plan: { from: [0, 88, 0.01], to: [0, 0, 0], fov: 26 }, driver: { of: () => me } },
  };
}
