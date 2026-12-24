// People who move: every step is planted and stays where it is, kerbs and barriers are stepped over, hands reach.
// Build and colours follow people.js; the figure is one skinned mesh, so it costs two draws with its shadow.
import { Bone, Color, CylinderGeometry, Euler, Float32BufferAttribute, Group, Matrix4, Mesh, MeshStandardMaterial, PlaneGeometry, Quaternion, Skeleton, SkinnedMesh, SphereGeometry, CapsuleGeometry, Uint16BufferAttribute, Vector3 } from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { shade } from './materials.js';
import { Motion, Path } from './path.js';

const HIP = 0.93, LEG = 0.45, ARM = 0.292, ANKLE = 0.06, TALL = 1.72, VEST = 0xd9e021, BAND = 0xe9edf0;
const clamp = (x, a, b) => Math.min(b, Math.max(a, x)), ease = u => u * u * (3 - 2 * u);
const DOWN = new Vector3(0, -1, 0), A = new Vector3(), B = new Vector3(), C = new Vector3(), D = new Vector3(), Q = new Quaternion(), E = new Euler();

/** Bones: 0 trunk, 1 head, then for the left and the right side thigh, shin, shoe, upper arm, lower arm with the hand. */
function figure({ top, leg, skin, hair, bag }) {
  const list = [], col = new Color(), wear = new Color();
  const part = (bone, geo, hex, { vest = null, glow = 0 } = {}) => {
    const g = geo.index ? geo.toNonIndexed() : geo, n = g.attributes.position.count; g.deleteAttribute('uv'); col.set(hex); wear.set(vest ?? hex);
    const fill = (k, v) => { const a = new Float32Array(n * v.length); for (let i = 0; i < a.length; i++) a[i] = v[i % v.length]; g.setAttribute(k, new Float32BufferAttribute(a, v.length)); };
    fill('color', [col.r, col.g, col.b]); fill('wear', [wear.r, wear.g, wear.b, vest == null ? 0 : 1]); fill('glow', [glow]); fill('skinWeight', [1, 0, 0, 0]);
    const ix = new Uint16Array(n * 4); for (let i = 0; i < n; i++) ix[i * 4] = bone; g.setAttribute('skinIndex', new Uint16BufferAttribute(ix, 4)); list.push(g);
  };
  const cap = (r, l, y, sx = 1) => new CapsuleGeometry(r, l, 4, 12).scale(sx, 1, 1).translate(0, y, 0);
  part(0, cap(0.155, 0.36, 0.25, 1.22), top, { vest: VEST, glow: 0.22 }); part(0, cap(0.05, 0.05, 0.595), skin); part(0, cap(0.125, 0.06, 0.02, 1.28), leg);
  for (const y of [0.17, 0.35]) part(0, new CylinderGeometry(0.16, 0.16, 0.05, 24, 1, true).scale(1.22, 1, 1).translate(0, y, 0), top, { vest: BAND, glow: 0.3 });
  if (bag) part(0, new RoundedBoxGeometry(0.27, 0.36, 0.15, 2, 0.05).translate(0, 0.3, -0.2), bag);
  part(1, new SphereGeometry(0.105, 22, 16).scale(0.86, 1.12, 0.98), skin); part(1, new SphereGeometry(0.018, 8, 6).translate(0, -0.005, 0.104), skin);
  part(1, new SphereGeometry(0.112, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.55).rotateX(-0.3).translate(0, 0.022, -0.014), hair);
  for (const s of [0, 1]) {
    const o = 2 + s * 5; part(o, cap(0.078, LEG, -LEG / 2), leg); part(o + 1, cap(0.056, LEG, -LEG / 2), leg); part(o + 2, new RoundedBoxGeometry(0.1, 0.09, 0.26, 2, 0.035).translate(0, -0.015, 0.05), 0x202326);
    part(o + 3, cap(0.052, ARM, -ARM / 2), top); part(o + 4, cap(0.042, ARM, -ARM / 2), top); part(o + 4, new SphereGeometry(0.056, 14, 10).scale(0.75, 1.15, 1).translate(0, -ARM - 0.01, 0), skin);
  }
  return mergeGeometries(list);
}
function cloth() {
  const m = new MeshStandardMaterial({ vertexColors: true, roughness: 0.85 }), vest = m.userData.vest = { value: 0 };
  m.onBeforeCompile = s => {
    s.uniforms.vest = vest;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 wear; attribute float glow; uniform float vest; varying float vGlow;').replace('#include <color_vertex>', '#include <color_vertex>\nvColor.rgb = mix(vColor.rgb, wear.rgb, wear.a * vest); vGlow = glow * wear.a * vest;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vGlow;').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += vColor.rgb * vGlow;');
  };
  m.customProgramCacheKey = () => 'walker'; return m;
}

/** Faces +z of its own group like the cars. h: heading, 0 = north, clockwise. */
export class Walker extends Group {
  constructor({ top = 0x4a6a8a, leg = 0x3a4046, skin = 0xd8b79c, hair = 0x3a2f28, height = TALL, bag = null } = {}) {
    super(); this.k = height / TALL; this.high = height; this.fig = new Group(); this.fig.scale.setScalar(this.k); this.add(this.fig);
    this.bones = Array.from({ length: 12 }, () => new Bone()); this.fig.add(...this.bones); this.cloth = cloth();
    const m = this.mesh = new SkinnedMesh(figure({ top, leg, skin, hair, bag }), this.cloth); m.castShadow = true; m.receiveShadow = false; m.frustumCulled = false; this.fig.add(m);
    m.bind(new Skeleton(this.bones, this.bones.map(() => new Matrix4())), new Matrix4());
    const u = this.under = new Mesh(new PlaneGeometry(0.9, 0.9).rotateX(-Math.PI / 2), shade()); u.position.y = 0.016; u.renderOrder = 2; this.add(u);
    this.hand = [new Vector3(), new Vector3()]; this.crown = new Vector3(0, TALL, 0); this.acts = []; this.pose({ x: 0, z: 0, h: 0 });
  }
  set vest(on) { this.cloth.userData.vest.value = on ? 1 : 0; }
  /** Acts in the order of time: [{ from, to, at(t) → pose }]; each holds its last pose until the next one begins. */
  play(acts) { this.acts = acts; return this; }
  at(t) { let a = this.acts[0]; for (const b of this.acts) if (b.from <= t) a = b; return this.pose(a.at(clamp(t, a.from, a.to))); }
  /**
   * x, z: under the hips. h: heading. y: height of the ground there. hip: hips above that ground. lean: forward.
   * feet: [left, right] ankles as [x, y, z, heading, toe-down angle] in the scene; hands: [left, right] in the figure's own metres; knees: how far the knees point outwards.
   */
  pose({ x, z, h, y = 0, hip = HIP, lean = 0, tilt = 0, feet, hands = [], head = 0, nod = 0, knees = 0 }) {
    const k = this.k, sn = Math.sin(h), cs = Math.cos(h), b = this.bones; this.position.set(x, y, z); this.rotation.y = Math.PI - h; this.x = x; this.z = z; this.h = h;
    const own = (f, o) => o.set((-(f[0] - x) * cs - (f[2] - z) * sn) / k, (f[1] - y) / k, ((f[0] - x) * sn - (f[2] - z) * cs) / k);
    const F = [0, 1].map(i => feet ? own(feet[i], new Vector3()) : new Vector3(i ? -0.1 : 0.1, ANKLE, 0));
    // The hips never hang higher than the legs can reach.
    for (const f of F) { const r = (2 * LEG - 0.006) ** 2 - f.z * f.z - (Math.abs(f.x) - 0.095) ** 2; if (r > 0) hip = Math.min(hip, f.y + Math.sqrt(r)); }
    const trunk = Q.setFromEuler(E.set(lean, 0, tilt)); b[0].position.set(0, hip, 0); b[0].quaternion.copy(trunk);
    A.set(0, 0.69, 0).applyQuaternion(trunk); b[1].position.set(A.x, A.y + hip, A.z); b[1].quaternion.setFromEuler(E.set(lean * 0.45 + nod, head, 0, 'YXZ')); E.order = 'XYZ'; this.crown.set(A.x, A.y + hip + 0.12, A.z);
    for (const i of [0, 1]) {
      const s = i ? -1 : 1, o = 2 + i * 5, f = F[i], yaw = feet?.[i][3] == null ? 0 : h - feet[i][3], hipJ = A.set(s * 0.095, hip, 0);
      const kn = joint(hipJ, f, LEG, B.set(s * knees * 1.6, knees * 0.4, 1), C); aim(b[o], hipJ, kn); aim(b[o + 1], kn, f);
      b[o + 2].position.copy(f); b[o + 2].quaternion.setFromEuler(E.set(feet?.[i][4] ?? 0, yaw, 0, 'YXZ')); E.order = 'XYZ';
      const sh = A.set(s * 0.2, 0.49, 0).applyQuaternion(trunk); sh.y += hip; const w = hands[i], hd = w ? D.set(...w) : D.set(s * 0.27, hip - 0.07, 0.06 - clamp(f.z, -0.5, 0.5) * 0.62);
      if (!w) hd.z += Math.sin(lean) * 0.4; const reach = hd.distanceTo(sh); if (reach > 2 * ARM - 0.004) hd.sub(sh).multiplyScalar((2 * ARM - 0.004) / reach).add(sh);
      const el = joint(sh, hd, ARM, B.set(s * 0.35, -0.25, -1), C); aim(b[o + 3], sh, el); aim(b[o + 4], el, hd); this.hand[i].copy(hd);
    }
    this.hip = hip; return this;
  }
  /** Where a hand is, in the scene's metres. */
  grip(i, out) { const p = this.hand[i], k = this.k, sn = Math.sin(this.h), cs = Math.cos(this.h); return out.set(this.x + (-p.x * cs + p.z * sn) * k, this.position.y + p.y * k, this.z + (-p.x * sn - p.z * cs) * k); }
  top(o) { return o.set(this.crown.x * this.k, this.crown.y * this.k + 0.16, this.crown.z * this.k).applyMatrix4(this.matrixWorld); }
}
/** Knee or elbow between a and b, both bones as long as L, bending towards `pole`. */
function joint(a, b, L, pole, out) {
  const dx = b.x - a.x, dy = b.y - a.y, dz = b.z - a.z, l = Math.max(1e-4, Math.hypot(dx, dy, dz)), u = Math.min(l, 2 * L - 1e-3), q = Math.sqrt(L * L - u * u / 4), p = (pole.x * dx + pole.y * dy + pole.z * dz) / (l * l);
  out.copy(pole).addScaledVector(_d.set(dx, dy, dz), -p).normalize().multiplyScalar(q); return out.set(out.x + (a.x + b.x) / 2, out.y + (a.y + b.y) / 2, out.z + (a.z + b.z) / 2);
}
const _d = new Vector3();
const aim = (bone, a, b) => { bone.position.copy(a); bone.quaternion.setFromUnitVectors(DOWN, _d.subVectors(b, a).normalize()); };

const flat = () => 0;
/** Foot beside the point (x, z) for somebody who faces h. */
const beside = (x, z, h, i, k, floor, wide = 0.1) => { const s = (i ? -wide : wide) * k, fx = x - Math.cos(h) * s, fz = z - Math.sin(h) * s; return [fx, floor(fx, fz) + ANKLE * k, fz, h, 0]; };

/** Walk or run along points [[x, z, r?], …]. k: height / 1.72. floor(x, z): ground height. */
export function walk(points, { from, v = 1.3, acc = 1.5, run = 0, k = 1, floor = flat, look = null, arms = null }) {
  const p = points instanceof Path ? points : Path.through(points), L = p.length; v = Math.min(v, Math.sqrt(L * acc) * 0.96);
  const m = new Motion(0, 0).to(v, acc).stopAt(L, acc), stride = (run ? 1.32 : 0.52 + 0.14 * v) * k, n = Math.max(0, Math.round(L / stride - 1.5)), S = L / (n + 1.5);
  // Footprints: both feet together, half a step, full steps, half a step, together again. land[j]: how far the hips have come when foot j touches down.
  const print = [0, 0]; for (let i = 0; i <= n; i++) print.push((0.75 + i) * S); print.push(L, L);
  const ahead = 0.3 * k, land = print.map((q, j) => j < 2 ? 0 : run && j < print.length - 2 ? Math.max(0.2 * S, q - ahead) : (print[j - 1] + q) / 2);
  const lift = j => j < 2 ? 0 : run ? Math.max(0, Math.min(land[j] - 0.25 * S, print[j - 2] + ahead)) : land[j - 1] + 0.2 * (land[j] - land[j - 1]);
  const end = from + m.end.t, foot = (i, d) => {
    let j = i; while (j + 2 < print.length && land[j + 2] <= d) j += 2;
    const at = q => { const o = p.at(print[q]), hd = p.heading(clamp(print[q], 0.2, L - 0.2)); return beside(o.x, o.y, hd, i, k, floor, run ? 0.07 : 0.1); }, a = at(j);
    const next = j + 2 < print.length, off = next ? lift(j + 2) : Infinity, behind = (d - print[j]) / k, heel = clamp((behind - 0.12) / 0.3, 0, 1) * (run ? 0.75 : 0.5);
    if (d <= off) { a[4] = heel; a[1] += Math.sin(heel) * 0.16 * k; const down = clamp((d - land[j]) / (0.14 * S), 0, 1); if (j > 1) a[4] -= 0.22 * (1 - down) * (heel ? 0 : 1); return a; }
    const b = at(j + 2), w = clamp((d - off) / (land[j + 2] - off), 0, 1), e = ease(w), pitch = (1 - w) * (run ? 0.75 : 0.5) - 0.22 * w * w;
    return [a[0] + (b[0] - a[0]) * e, a[1] + (b[1] - a[1]) * ease(clamp(w * 1.7, 0, 1)) + Math.sin(Math.PI * w) * (run ? 0.2 : 0.075) * k + Math.sin(Math.max(0, pitch)) * 0.16 * k, a[2] + (b[2] - a[2]) * e, a[3] + turn(a[3], b[3]) * e, pitch];
  };
  return { from, to: end, L, when: s => from + m.when(s), at(t) {
    const q = m.at(t - from), d = clamp(q.s, 0, L), o = p.at(d), h = p.heading(clamp(d, 0.2, L - 0.2)), r = run * Math.min(1, q.v / v), y = (floor(o.x, o.y) + floor(p.at(clamp(d + 0.18, 0, L)).x, p.at(clamp(d + 0.18, 0, L)).y) + floor(p.at(clamp(d - 0.18, 0, L)).x, p.at(clamp(d - 0.18, 0, L)).y)) / 3;
    const feet = [foot(0, d), foot(1, d)], fz = i => ((feet[i][0] - o.x) * Math.sin(h) - (feet[i][2] - o.y) * Math.cos(h)) / k;
    const hands = arms ? arms(t) : r ? [0, 1].map(i => [(i ? -1 : 1) * (0.27 - 0.05 * r), 0.86 + 0.24 * r, 0.06 + 0.12 * r - clamp(fz(i), -0.5, 0.5) * 0.6]) : [];
    return { x: o.x, z: o.y, h, y, hip: HIP - 0.05 * r, lean: 0.03 + 0.15 * r + 0.02 * q.a, feet, hands, head: look ? look(t) : 0 };
  } };
}
const turn = (a, b) => Math.atan2(Math.sin(b - a), Math.cos(b - a));

/** Stand at (x, z); extra(t) may add hands, head, lean. */
export function stand(x, z, h, { from, to = from, k = 1, floor = flat, extra = null }) {
  return { from, to, at: t => ({ x, z, h, y: floor(x, z), feet: [0, 1].map(i => beside(x, z, h, i, k, floor)), ...(extra?.(t) ?? {}) }) };
}
/** Turn on the spot from heading a to heading b, one foot after the other. */
export function pivot(x, z, a, b, { from, dur = 0.8, k = 1, floor = flat, hands = null }) {
  const d = turn(a, b);
  return { from, to: from + dur, at(t) {
    const u = (t - from) / dur; return { x, z, h: a + d * ease(u), y: floor(x, z), hands: hands?.(t) ?? [], feet: [0, 1].map(i => { const w = clamp((u - (i === (d > 0 ? 1 : 0) ? 0.05 : 0.5)) / 0.45, 0, 1), f = beside(x, z, a + d * ease(w), i, k, floor); f[1] += Math.sin(Math.PI * w) * 0.06 * k; return f; }) };
  } };
}
/** Free movement through key poses [[seconds, pose], …]: smooth curves through every number, never past a turning point. The first pose names everything, later ones only what changes. */
export function keys(list, { from, y = 0 }) {
  const T = list.map(k => k[0]), P = []; for (const [, p] of list) P.push({ ...P[P.length - 1], ...p }); const names = Object.keys(P[0]);
  const mix = (a, b, c, d, i, u) => {
    if (typeof b !== 'number') return b.map((_, n) => mix(a[n], b[n], c[n], d[n], i, u));
    const h = T[i + 1] - T[i], m0 = i && (c - b) * (b - a) > 0 ? (c - a) / (T[i + 1] - T[i - 1]) : 0, m1 = i < T.length - 2 && (d - c) * (c - b) > 0 ? (d - b) / (T[i + 2] - T[i]) : 0, s = u * u, q = s * u;
    return (2 * q - 3 * s + 1) * b + (q - 2 * s + u) * h * m0 + (3 * s - 2 * q) * c + (q - s) * h * m1;
  };
  return { from, to: from + T[T.length - 1], at(t) {
    const q = t - from; let i = 0; while (i < T.length - 2 && T[i + 1] <= q) i++; const u = clamp((q - T[i]) / (T[i + 1] - T[i]), 0, 1), o = { y };
    for (const n of names) o[n] = mix((P[i - 1] ?? P[i])[n], P[i][n], P[i + 1][n], (P[i + 2] ?? P[i + 1])[n], i, u); return o;
  } };
}
export { ANKLE, HIP };
