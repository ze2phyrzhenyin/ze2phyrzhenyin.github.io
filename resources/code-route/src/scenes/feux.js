// Night on a country road: what each lamp shows, and how early a walker appears.
import { Block } from '../kit/block.js';
import { tree, hedge } from '../kit/build.js';
import { car, PAINT } from '../kit/vehicles.js';
import { Person } from '../kit/people.js';
import { post } from '../kit/signs3d.js';
import { Band, INKS, edges, at as V } from './kit.js';
import { SpotLight, Object3D, Mesh, PlaneGeometry, MeshBasicMaterial, CanvasTexture, SphereGeometry } from 'three';

const L = 230, W = 3.5, X = -L / 2 + 40, REACH = { pos: 0, cro: 30, rou: 100, fog: 14 };
export default function feux() {
  const b = new Block({ w: L, d: 24, ground: 'grass' }), N = b.bin; b.road([[-L / 2, -W], [L / 2, -W], [L / 2, W], [-L / 2, W]]); edges(b, L, W); for (let x = -L / 2 + 0.5; x < L / 2 - 3; x += 13) b.white.rect(x + 1.5, 0, 3, 0.13);
  for (let i = 0; i < 12; i++) { tree(N, { x: -L / 2 + 9 + i * 19 + (i % 3) * 2, z: -8.4 - (i % 2), h: 6.4 + (i % 4) * 0.5, r: 1.9, seed: i + 80 }); if (i % 2 && -L / 2 + 16 + i * 19 > X + 150) tree(N, { x: -L / 2 + 16 + i * 19, z: 8.8, h: 6, r: 1.8, seed: i + 95 }); } hedge(N, -L / 2 + 4, 11.2, L / 2 - 4, 11.2, 0.7); b.done();
  const sign = post(['B14:80'], { x: X + 62, z: W + 1.4, rot: -Math.PI / 2, size: 1.1 }); b.add(sign);
  const me = car(PAINT.me), O = car(PAINT.a); b.add(me, O); me.pose(X, W / 2, Math.PI / 2); me.lights('on'); O.lights('on');
  const dark = new Person({ top: 0x2a2d33, leg: 0x202429 }), vest = new Person({ top: 0x2a2d33, leg: 0x202429, vest: 0xd9e021, glow: 1.4 }); b.add(dark, vest);
  // Two lamps, 0.65 m high. Dipped: cut off so that the bright patch ends at the legal 30 m; full beam reaches 100 m.
  const lamps = [0.62, -0.62].map(o => { const s = new SpotLight(0xfff0d2, 0, 0, 0.4, 0.55, 1.35), t = new Object3D(); s.position.set(X - 0.1, 0.66, W / 2 + o); b.add(s, t); s.target = t; return s; });
  const other = new SpotLight(0xfff0d2, 0, 60, 0.35, 0.7, 1.4), ot = new Object3D(); b.add(other, ot); other.target = ot;
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'), q = g.createRadialGradient(64, 64, 0, 64, 64, 64); q.addColorStop(0, 'rgba(255,248,230,1)'); q.addColorStop(0.12, 'rgba(255,240,205,.75)'); q.addColorStop(0.4, 'rgba(255,225,170,.16)'); q.addColorStop(1, 'rgba(255,220,160,0)'); g.fillStyle = q; g.fillRect(0, 0, 128, 128);
  const halo = new CanvasTexture(c), glare = [0.62, -0.62].map(() => { const m = new Mesh(new PlaneGeometry(1, 1), new MeshBasicMaterial({ map: halo, transparent: true, depthWrite: false, toneMapped: false })); b.add(m); return m; });
  const reach = new Band(0xffdf8a, 0.9); b.add(reach); void SphereGeometry; void INKS;
  const S = { lamp: 'cro', who: 'dark', meet: 'none', dist: 34 }; let r;
  const plan = () => {
    const m = { pos: [0, 30, 0.3, 0.9], cro: [520, 27, 0.36, 0.7], rou: [3400, 105, 0.3, 0.8] }[S.lamp]; for (const s of lamps) { s.intensity = m[0]; s.angle = m[2]; s.penumbra = m[3]; s.target.position.set(X + m[1], S.lamp === 'rou' ? 0.45 : -0.35, W / 2 - (s.position.z - W / 2) * 0.2 + 0.4); s.distance = S.lamp === 'rou' ? 170 : 46; }
    const near = REACH[S.lamp]; reach.span(X + 0.4, X + 0.4 + near, W + 0.2, W + 0.42); O.visible = other.visible = S.meet === 'car'; glare.forEach(x => { x.visible = O.visible; });
    dark.visible = S.who === 'dark'; vest.visible = !dark.visible; r = { lit: S.dist <= near, near };
  };
  plan(); const OX = X + 78, span = () => Math.max(S.dist, REACH[S.lamp], S.meet === 'car' ? 82 : 0, 30) + 8, far = () => (span() / 2 + 6) / 0.4;
  return {
    group: b, radius: 60, state: S, night: true, duration: 0, still: 0, focus: () => [X + 45, 0], set(k, v) { S[k] = v; plan(); },
    at(t, P) {
      me.signal({ brake: false }); O.pose(OX, -W / 2, -Math.PI / 2); O.signal({ brake: false }); other.intensity = 420; other.position.set(OX - 0.2, 0.66, -W / 2); ot.position.set(OX - 30, -0.3, -W / 2 + 0.3);
      glare.forEach((m, i) => { m.position.set(OX + 0.05 - 0.2, 0.67, -W / 2 + (i ? -0.62 : 0.62)); const k = S.lamp === 'rou' ? 2.6 : 2.2; m.scale.setScalar(k); if (P) m.quaternion.copy(P.stage.camera.quaternion); });
      const p = dark.visible ? dark : vest; p.stand(X + S.dist, W - 0.55, Math.PI / 2);
    },
    held: () => [X + S.dist, 0], drag(k, g) { S.dist = Math.round(Math.max(6, Math.min(140, g.x - X))); plan(); }, nudge(k, [x]) { S.dist = Math.max(6, Math.min(140, S.dist + x)); plan(); },
    controls: [{ key: 'lamp', type: 'choice', options: ['pos', 'cro', 'rou'] }, { key: 'who', type: 'choice', options: ['dark', 'vest'] }, { key: 'meet', type: 'choice', options: ['none', 'car'] }],
    read: () => [{ key: 'lamp_' + S.lamp, main: !(S.meet === 'car' && S.lamp === 'rou') }, ...(S.meet === 'car' && S.lamp === 'rou' ? [{ key: 'glare', tone: 'bad', main: true }] : []), { key: S.lamp === 'pos' ? 'p_none' : S.who === 'vest' ? 'p_vest' : r.lit ? 'p_lit' : 'p_dark', args: { m: S.dist }, tone: S.lamp !== 'pos' && (r.lit || S.who === 'vest') ? null : 'bad', main: true }],
    labels: () => [{ id: 'p', kind: 'handle', drag: 'dist', key: 'p', args: { m: S.dist }, aria: 'drag', up: true, at: V(X + S.dist, 1.85, W - 0.55) }, { id: 'me', at: me }, ...(REACH[S.lamp] ? [{ id: 'n', kind: 'dim', key: 'n', args: { m: REACH[S.lamp] }, at: V(X + REACH[S.lamp], 0.1, W + 0.9) }] : [])],
    views: { oblique: { moving: () => { const D = far(), m = X + span() / 2 - 5; return { from: [m - D * 0.42, D * 0.4, D * 0.81], to: [m, 0, 1] }; }, fov: 32, aspect: 1.4, squeeze: 0.8 }, driver: { of: () => me, fov: 40, down: 0.035 } },
  };
}
