import { BackSide, BoxGeometry, CapsuleGeometry, Color, CylinderGeometry, Group, Mesh, MeshBasicMaterial, MeshStandardMaterial, Object3D, PlaneGeometry, SpotLight, TorusGeometry, Vector2, Vector3, WebGLRenderTarget } from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { carPaint, materials, shade } from './materials.js';

/** Colours: `me` is the reader's car, everywhere. */
export const PAINT = { me: 0x1f57c3, a: 0xe8e8e4, b: 0x84898d, c: 0x3a3f43, red: 0xb5232c };
let base = null;
export async function loadCars(url) {
  if (base) return base;
  const l = new GLTFLoader(); l.setMeshoptDecoder(MeshoptDecoder);
  const g = await l.loadAsync(url);
  base = g.scene; return base;
}
const AMBER = 0xff9a1a;

/** Common behaviour: stands on a Path, rolls, steers, blinks, brakes. s is always the front bumper. */
export class Vehicle extends Group {
  constructor({ length, width, front, wheelbase, radius = 0.31, height = 1.5 }) {
    super(); Object.assign(this, { len: length, wid: width, fo: front, wb: wheelbase, rad: radius, high: height });
    this.wheels = []; this.steer = []; this.blinkers = { l: [], r: [] }; this.brakes = []; this.s = 0; this.body = new Group(); this.add(this.body);
    const u = new Mesh(new PlaneGeometry(width * 1.34, length * 1.14).rotateX(-Math.PI / 2), shade()); u.position.y = 0.012; u.renderOrder = 2; this.add(u); this.under = u;
  }
  /** Front axle on the path at s - fo, rear axle on it too: long vehicles cut the corner as they do in life. */
  put(path, s, v = 0, a = 0) {
    const f = path.at(s - this.fo, _f), r = path.at(s - this.fo - this.wb, _r), h = Math.atan2(f.x - r.x, -(f.y - r.y));
    const sx = Math.sin(h), cz = -Math.cos(h), mid = this.len / 2 - this.fo; // axle to centre
    this.position.set(f.x - sx * mid, 0, f.y - cz * mid); this.rotation.y = Math.PI - h; this.head = h; this.s = s;
    const st = path.heading(s - this.fo) - h, roll = -(s / this.rad);
    for (const w of this.wheels) w.rotation.x = -roll;
    for (const w of this.steer) w.rotation.y = -Math.atan2(Math.sin(st), Math.cos(st));
    this.body.rotation.x = -Math.max(-0.018, Math.min(0.012, a * 0.0045)); this.speed = v; this.acc = a;
    return this;
  }
  /** Put the front bumper at (x, z) with heading h; `run` = metres rolled, for the wheels. */
  pose(x, z, h, { v = 0, a = 0, run = 0, steer = 0 } = {}) {
    const back = this.len / 2; this.position.set(x - Math.sin(h) * back, 0, z + Math.cos(h) * back); this.rotation.y = Math.PI - h; this.head = h;
    for (const w of this.wheels) w.rotation.x = run / this.rad; for (const w of this.steer) w.rotation.y = -steer;
    this.body.rotation.x = -Math.max(-0.018, Math.min(0.012, a * 0.0045)); this.speed = v; this.acc = a; this.pedal?.(run); return this;
  }
  /** blink: 'l' | 'r' | 'both' | null; t in seconds gives the 90 flashes a minute. */
  signal({ blink = null, brake = this.acc < -0.6 || this.speed < 0.02, t = 0 }) {
    const on = (t * 1.5) % 1 < 0.55;
    for (const side of ['l', 'r']) for (const m of this.blinkers[side]) m.visible = on && (blink === side || blink === 'both');
    for (const m of this.brakes) m.visible = !!brake;
    this.blinking = blink;
  }
  top(out) { return out.set(0, this.high + 0.2, 0).applyMatrix4(this.matrixWorld); }
}
const _f = new Vector2(), _r = new Vector2();
const glow = (w, h, d, color, x, y, z, parent) => { const r = Math.min(w, h, d) / 2, g = new CapsuleGeometry(r, Math.max(w, h, d) - 2 * r, 4, 10); if (w >= h && w >= d) g.rotateZ(Math.PI / 2); else if (d >= h) g.rotateX(Math.PI / 2); const m = new Mesh(g, new MeshBasicMaterial({ color, toneMapped: false })); m.position.set(x, y, z); m.visible = false; parent.add(m); return m; };

export function car(color = PAINT.a, { lamps = false } = {}) {
  const v = new Vehicle({ length: 4.06, width: 1.76, front: 0.8, wheelbase: 2.56, radius: 0.312, height: 1.47 });
  const src = base.clone(true), paint = carPaint(color), M = materials();
  const lf = new MeshStandardMaterial({ color: 0xe9edf0, roughness: 0.15, metalness: 0.2, emissive: 0xfff3d6, emissiveIntensity: 0 });
  const lr = new MeshStandardMaterial({ color: 0x8c1118, roughness: 0.25, emissive: 0xff1a10, emissiveIntensity: 0 });
  const by = { paint, trim: M.dark, trim_gloss: M.dark, glass: M.glass, tire: M.rubber, rim: M.steel, interior: M.dark };
  src.traverse(o => {
    if (!o.isMesh) return;
    let p = o; while (p && !/^(body|glass|lights_front|lights_rear|interior|underbody|wheel_..)/.test(p.name)) p = p.parent;
    const n = p?.name ?? '';
    o.material = n === 'lights_front' ? lf : n === 'lights_rear' ? lr : by[o.material.name] ?? M.dark;
    o.castShadow = n === 'body' || n.startsWith('wheel') || n === 'glass'; o.receiveShadow = n === 'body';
  });
  v.body.add(src);
  for (const n of ['wheel_fl', 'wheel_fr', 'wheel_rl', 'wheel_rr']) {
    const w = src.getObjectByName(n); if (!w) continue;
    const hub = new Group(), yaw = new Group(); hub.position.copy(w.position); w.position.set(0, 0, 0); const spin = new Group(); spin.add(w); yaw.add(spin); hub.add(yaw); v.add(hub);
    v.wheels.push(spin); if (n[6] === 'f') v.steer.push(yaw);
  }
  for (const [k, x] of [['l', 1], ['r', -1]]) {
    v.blinkers[k].push(glow(0.2, 0.06, 0.06, AMBER, x * 0.72, 0.665, 1.885, v.body), glow(0.13, 0.06, 0.06, AMBER, x * 0.76, 0.855, -1.905, v.body), glow(0.03, 0.03, 0.13, AMBER, x * 0.955, 0.985, 0.7, v.body));
    v.brakes.push(glow(0.26, 0.06, 0.06, 0xff2a1c, x * 0.5, 0.855, -1.985, v.body));
  }
  v.mat = { paint, lf, lr };
  v.lights = mode => { lf.emissiveIntensity = mode ? (mode === 'side' ? 0.6 : 3) : 0; lr.emissiveIntensity = mode ? 0.8 : 0; };
  // Seen from the driver's seat the outer body gives way to a plain cabin with three working mirrors.
  let cab; v.cabin = on => {
    src.visible = !on; if (on && !cab) { cab = cabin(v, paint); v.body.add(cab); } if (cab) cab.visible = on; v.mirrors = on ? cab.mirrors : null;
    v.cabGlass = on ? (show, side) => { cab.visible = show; src.visible = !show && !!side; } : null;
  };
  if (lamps) void lamps;
  return v;
}
const beam = (a, b, w, d, mat) => { const A = new Vector3(...a), B = new Vector3(...b), m = new Mesh(new RoundedBoxGeometry(w, A.distanceTo(B) + 0.02, d, 3, Math.min(w, d) * 0.4), mat); m.position.lerpVectors(A, B, 0.5); m.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), B.sub(A).normalize()); return m; };
const block = (w, h, d, x, y, z, mat, r = 0.03) => { const m = new Mesh(new RoundedBoxGeometry(w, h, d, 3, r), mat); m.position.set(x, y, z); return m; };
/** Eyes of the driver, in the car's own metres: left-hand drive, the driver sits at x = +0.36. */
export const EYE = [0.36, 1.2, 0.02];
function cabin(v, paint) {
  const g = new Group(), skin = new MeshStandardMaterial({ color: 0x3b4145, roughness: 0.9 }), pil = new MeshStandardMaterial({ color: 0x4c5358, roughness: 0.9 }), rim = new MeshStandardMaterial({ color: 0x17191b, roughness: 0.6 });
  for (const x of [1, -1]) {
    g.add(beam([x * 0.75, 0.93, 1.02], [x * 0.6, 1.42, 0.22], 0.055, 0.06, pil), beam([x * 0.76, 0.92, -0.34], [x * 0.62, 1.42, -0.42], 0.05, 0.12, pil), beam([x * 0.74, 0.95, -1.42], [x * 0.6, 1.4, -1.05], 0.05, 0.26, pil));
    g.add(block(0.08, 0.5, 2.6, x * 0.79, 0.7, -0.3, skin), block(0.42, 0.62, 0.12, x * 0.36, 0.74, -0.36, rim, 0.05), block(0.24, 0.16, 0.09, x * 0.36, 1.13, -0.4, rim, 0.04));
  }
  g.add(block(1.3, 0.05, 1.5, 0, 1.45, -0.42, pil), block(1.5, 0.12, 0.62, 0, 0.87, 0.74, skin, 0.05), block(1.4, 0.4, 0.1, 0, 0.66, 0.5, skin, 0.04), block(0.4, 0.1, 0.2, 0.36, 0.93, 0.62, rim, 0.05), block(1.4, 0.06, 0.4, 0, 0.92, -1.5, skin), block(1.46, 0.12, 0.56, 0, 0.845, 1.2, rim));
  // Bonnet: a shallow curve in the car's own paint.
  const b = new Mesh(new PlaneGeometry(1.56, 0.95, 24, 12).rotateX(-Math.PI / 2), paint), q = b.geometry.attributes.position;
  for (let i = 0; i < q.count; i++) { const x = q.getX(i) / 0.78, z = (q.getZ(i) + 0.475) / 0.95; q.setY(i, 0.93 - 0.1 * z * z - 0.07 * x ** 4 + (Math.abs(x) < 0.55 ? 0.012 : 0)); } b.geometry.computeVertexNormals(); b.position.z = 1.48; g.add(b);
  const w = new Group(); w.add(new Mesh(new TorusGeometry(0.18, 0.014, 10, 48), rim)); for (const a of [0.15, Math.PI - 0.15, -Math.PI / 2]) { const s = new Mesh(new BoxGeometry(0.17, 0.028, 0.012), rim); s.position.set(Math.cos(a) * 0.09, Math.sin(a) * 0.09, 0); s.rotation.z = a; w.add(s); } w.add(new Mesh(new CylinderGeometry(0.052, 0.052, 0.03, 20).rotateX(Math.PI / 2), rim));
  w.position.set(0.36, 0.87, 0.46); w.rotation.x = 0.36; g.add(w); v.hand = w;
  g.mirrors = [];
  // side: 1 left, -1 right, 0 inside. The plane is seen from behind, so the picture comes out mirrored as in life.
  const mirror = (side, x, y, z, wd, h, ry, to, fov) => {
    const target = new WebGLRenderTarget(Math.round(wd * 2400), Math.round(h * 2400), { samples: 4 }), m = new Mesh(new PlaneGeometry(wd, h), new MeshBasicMaterial({ map: target.texture, side: BackSide }));
    m.position.set(x, y, z); m.rotation.y = ry; m.userData = { side, target, w: wd, h, to, fov }; g.add(m); g.mirrors.push(m);
    const b = block(wd + 0.02, h + 0.02, 0.03, x + Math.sin(ry) * 0.019, y, z + Math.cos(ry) * 0.019, side ? paint : rim, 0.012); b.rotation.y = ry; g.add(b);
  };
  mirror(0, 0.02, 1.345, 0.5, 0.24, 0.062, -0.36, [0, 1.05, -12], 11);
  mirror(1, 0.93, 1.0, 0.74, 0.18, 0.115, -0.42, [3.4, 0.75, -14], 15);
  mirror(-1, -0.93, 1.0, 0.74, 0.18, 0.115, 0.62, [-3.4, 0.75, -14], 15);
  return g;
}
void Color; void CylinderGeometry; void Object3D; void SpotLight; void Vector3;
