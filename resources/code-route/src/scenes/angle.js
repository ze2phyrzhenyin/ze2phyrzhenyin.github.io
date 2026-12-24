// What the mirrors leave out, for a car and for a lorry. The motorbike can be dragged.
import { Block } from '../kit/block.js';
import { tree, Bin } from '../kit/build.js';
import { car, PAINT } from '../kit/vehicles.js';
import { truckLike, motorbike, bicycle } from '../kit/vehicles2.js';
import { sheet, outline } from '../kit/flat.js';
import { seen, ZONES } from '../mirrors.js';
import { INKS } from './kit.js';
import { Group, Mesh, MeshBasicMaterial } from 'three';

const LEN = 74, W = 5.25;
export default function angle() {
  const b = new Block({ w: LEN, d: 30, ground: 'grass' }), x0 = -LEN / 2; b.road([[x0, -W], [-x0, -W], [-x0, W], [x0, W]]);
  for (const z of [-1.75, 1.75]) for (let x = x0 + 0.5; x < -x0 - 3; x += 13) b.white.rect(x + 1.5, z, 3, 0.14); for (const z of [-W + 0.2, W - 0.2]) b.white.rect(0, z, LEN - 0.6, 0.16);
  b.done(); const rows = [10.5, -10.5].map(z => { const n = new Bin(), g = new Group(); for (let i = 0; i < 5; i++) tree(n, { x: x0 + 8 + i * 15, z, h: 6.5, r: 2, seed: i + 60 }); n.into(g); b.add(g); return g; });
  const cars = { car: car(PAINT.me), lorry: truckLike('lorry', 0x2f62b8) }, moto = motorbike(), velo = bicycle(); b.add(cars.car, cars.lorry, moto, velo);
  // Ground plan of the fields: x backwards from the driver's eye, y outwards from the flank; drawn once per vehicle.
  const FRONT = 6, eye = { car: FRONT - 1.95, lorry: FRONT - 1.2 }, draw = {};
  for (const k of ['car', 'lorry']) { const g = new Group(); for (const z of ZONES[k]) { const m = new Mesh(sheet(outline(z.poly.map(([x, y]) => [Math.max(x0 + 0.3, Math.min(-x0 - 0.3, eye[k] - x)), y])), 0), new MeshBasicMaterial({ color: z.blind ? INKS.red : INKS.blue, transparent: true, opacity: z.blind ? 0.62 : 0.3, depthWrite: false, toneMapped: false })); m.position.y = z.blind ? 0.022 : 0.016; m.renderOrder = z.blind ? 4 : 3; g.add(m); } b.add(g); draw[k] = g; }
  const S = { who: 'car', x: 1.6, z: -3.1 }; const other = () => S.who === 'car' ? moto : velo; let r;
  const plan = () => { for (const k of ['car', 'lorry']) { cars[k].visible = draw[k].visible = k === S.who; } moto.visible = rows[0].visible = S.who === 'car'; rows[1].visible = !moto.visible; velo.visible = !moto.visible; r = seen(S.who, eye[S.who] - S.x, S.z); };
  plan();
  return {
    group: b, radius: 26, state: S, duration: 0, still: 0, set(k, v) { S[k] = v; if (k === 'who') { S.x = v === 'car' ? 1.6 : 4.6; S.z = v === 'car' ? -3.1 : 3.3; } plan(); },
    at() { cars[S.who].pose(FRONT, 0, Math.PI / 2); cars[S.who].signal({ brake: false }); const o = other(); o.pose(S.x + o.len / 2, S.z, Math.PI / 2, { run: S.x }); o.signal({ brake: false }); },
    held: () => [S.x, S.z], drag(k, g) { S.x = Math.max(x0 + 3, Math.min(18, g.x)); S.z = Math.max(-W + 0.6, Math.min(W - 0.5, g.z)); const hw = S.who === 'car' ? 1.5 : 1.9, back = FRONT - cars[S.who].len; if (S.x > back - 1.4 && S.x < FRONT + 1.4 && Math.abs(S.z) < hw) S.z = S.z < 0 ? -hw : hw; plan(); }, nudge(k, [x, z]) { this.drag(k, { x: S.x + x * 0.5, z: S.z + z * 0.3 }); },
    controls: [{ key: 'who', type: 'choice', options: ['car', 'lorry'] }],
    read: () => [{ key: (S.who === 'car' ? 'c_' : 'l_') + r, tone: r === 'blind' ? 'bad' : null, main: true }],
    labels: () => [{ id: 'me', key: S.who === 'car' ? 'me' : 'lorry', at: cars[S.who] }, { id: 'm', kind: 'handle', drag: 'm', key: S.who === 'car' ? 'moto' : 'velo', aria: 'drag', at: { top: o => o.set(S.x + 1, 0, S.z + (S.who === 'car' ? -2.1 : 2.1)).applyMatrix4(b.matrixWorld) } }],
    views: { get oblique() { return S.who === 'car' ? { from: [-20, 24, -25], to: [-1.5, 0, 0], fov: 30 } : { from: [-20, 25, 25], to: [-1.5, 0, 0], fov: 30 }; }, plan: { from: [-1, 52, 0.01], to: [-1, 0, 0], fov: 30 }, get driver() { return S.who === 'car' ? { of: () => cars.car, yaw: 0.42 } : null; } },
  };
}
