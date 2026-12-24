// Houses, trees, lamp posts: merged into few meshes per block.
import { BoxGeometry, BufferAttribute, BufferGeometry, CylinderGeometry, Euler, Group, Matrix4, Mesh, Quaternion, Vector3 } from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { materials, rnd } from './materials.js';

/** Gathers geometry per material, then makes one mesh for each. */
export class Bin {
  constructor() { this.g = new Map(); }
  add(mat, geo, m) { const g = geo.index ? geo.toNonIndexed() : geo.clone(); for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(k)) g.deleteAttribute(k); if (m) g.applyMatrix4(m); if (!this.g.has(mat)) this.g.set(mat, []); this.g.get(mat).push(g); return this; }
  box(mat, w, h, d, x, y, z, m) { const g = new BoxGeometry(w, h, d); g.translate(x, y, z); return this.add(mat, g, m); }
  into(group, { cast = true, receive = true } = {}) {
    const M = materials();
    for (const [k, list] of this.g) { const mesh = new Mesh(mergeGeometries(list), typeof k === 'string' ? M[k] : k); mesh.castShadow = cast; mesh.receiveShadow = receive; group.add(mesh); }
    return group;
  }
}
const mat4 = (x, z, rot = 0, y = 0) => new Matrix4().compose(new Vector3(x, y, z), new Quaternion().setFromEuler(new Euler(0, rot, 0)), new Vector3(1, 1, 1));

/** Village house: ridge along its width, shutters, chimney. rot turns the front (+z) */
export function house(bin, { x, z, rot = 0, w = 9, d = 8, floors = 2, wall = 'wall', seed = 1, shop = false }) {
  const M = mat4(x, z, rot), R = rnd(seed * 977), h = floors * 2.9 + 0.5, rise = d * 0.23, eave = 0.45;
  // Walls with gables.
  const g = new BoxGeometry(w, h, d); g.translate(0, h / 2, 0); bin.add(wall, g, M);
  const tri = new BufferGeometry(); const a = w / 2, b = d / 2;
  tri.setAttribute('position', new BufferAttribute(new Float32Array([a, h, b, a, h, -b, a, h + rise, 0, -a, h, -b, -a, h, b, -a, h + rise, 0]), 3));
  tri.setAttribute('uv', new BufferAttribute(new Float32Array(12), 2)); tri.computeVertexNormals(); bin.add(wall, tri, M);
  // Roof planes.
  const L = w + 0.5, sl = Math.hypot(b, rise), ex = eave / sl, t = 0.16;
  for (const s of [1, -1]) {
    const y0 = h - rise * ex, z0 = s * (b + b * ex), y1 = h + rise, z1 = 0, P = [];
    const nrm = new Vector3(0, b, s * rise).normalize().multiplyScalar(t);
    const c = [[-L / 2, y0, z0], [L / 2, y0, z0], [L / 2, y1, z1], [-L / 2, y1, z1]], u = c.map(p => [p[0], p[1] + nrm.y, p[2] + nrm.z]);
    const q = (p1, p2, p3, p4) => P.push(...p1, ...p2, ...p3, ...p1, ...p3, ...p4);
    if (s > 0) { q(u[0], u[1], u[2], u[3]); q(c[1], c[0], c[3], c[2]); q(c[0], c[1], u[1], u[0]); q(c[1], c[2], u[2], u[1]); q(c[3], c[0], u[0], u[3]); }
    else { q(u[1], u[0], u[3], u[2]); q(c[0], c[1], c[2], c[3]); q(c[1], c[0], u[0], u[1]); q(c[2], c[1], u[1], u[2]); q(c[0], c[3], u[3], u[0]); }
    const r = new BufferGeometry(); r.setAttribute('position', new BufferAttribute(new Float32Array(P), 3)); r.computeVertexNormals();
    const uv = []; for (let i = 0; i < P.length; i += 3) uv.push(P[i], Math.hypot(P[i + 2], P[i + 1] - h - rise)); r.setAttribute('uv', new BufferAttribute(new Float32Array(uv), 2));
    bin.add('roof', r, M);
  }
  bin.box(wall, 0.7, 1.5, 0.55, (R() - 0.5) * w * 0.6, h + rise * 0.85, (R() > 0.5 ? 1 : -1) * d * 0.12, M);
  bin.shade?.(x, z, w + 0.6, d + 0.6, rot);
  // Openings on the four sides.
  const side = (len, rotY, off, front) => {
    const F = M.clone().multiply(new Matrix4().makeRotationY(rotY)), n = Math.max(1, Math.round(len / 3.1));
    for (let f = 0; f < floors; f++) for (let i = 0; i < n; i++) {
      const cx = (i - (n - 1) / 2) * (len / n), y = f * 2.9 + 1.75;
      if (!front && R() < 0.45) continue;
      if (f === 0 && front && i === (seed % n)) { bin.box('trim', 1.25, 2.35, 0.1, cx, 1.2, off + 0.03, F).box('shutter', 0.95, 2.1, 0.1, cx, 1.08, off + 0.06, F); continue; }
      if (f === 0 && front && shop) { bin.box('trim', len / n - 0.5, 2.3, 0.1, cx, 1.35, off + 0.02, F).box('pane', len / n - 0.8, 1.95, 0.1, cx, 1.35, off + 0.05, F); continue; }
      const wh = f === floors - 1 && floors > 2 ? 0.95 : 1.4;
      bin.box('trim', 1.12, wh + 0.2, 0.08, cx, y, off + 0.02, F).box('pane', 0.88, wh, 0.08, cx, y, off + 0.04, F);
      bin.box('trim', 0.05, wh, 0.1, cx, y, off + 0.05, F).box('trim', 1.24, 0.08, 0.2, cx, y - wh / 2 - 0.12, off + 0.08, F);
      if (R() > 0.18) for (const s of [-1, 1]) bin.box('shutter', 0.5, wh + 0.06, 0.05, cx + s * 0.84, y, off + 0.05, F);
    }
  };
  side(w, 0, d / 2, true); side(w, Math.PI, d / 2, false); side(d, Math.PI / 2, w / 2, false); side(d, -Math.PI / 2, w / 2, false);
}

/** Foliage: small tilted leaves on a lumpy ball; normals point out of the ball, so the crown is lit as one volume. */
function crown(r, seed, leaf = 0.42, squash = 0.84) {
  const R = rnd(seed), n = Math.round(150 * r * r), pos = [], nor = [], col = [], C = new Vector3(), N = new Vector3(), U = new Vector3(), V = new Vector3(), W = new Vector3();
  const lumps = Array.from({ length: 11 }, () => new Vector3(R() - 0.5, R() - 0.5, R() - 0.5).normalize());
  for (let i = 0; i < n; i++) {
    const y = 1 - 2 * (i + 0.5) / n, q = Math.sqrt(1 - y * y), a = i * 2.39996;
    N.set(Math.cos(a) * q, y, Math.sin(a) * q); let k = 0.8; for (const l of lumps) k = Math.max(k, 0.8 + 0.24 * Math.max(0, (N.dot(l) - 0.72) / 0.28)); k *= 0.93 + 0.14 * R();
    C.copy(N).multiplyScalar(r * k); C.y *= squash;
    W.set(R() - 0.5, R() - 0.5, R() - 0.5).multiplyScalar(1.5).add(N).normalize(); U.set(R() - 0.5, R() - 0.5, R() - 0.5).cross(W).normalize(); V.crossVectors(W, U);
    const s = leaf * (0.7 + 0.6 * R()), P = [[1, 0], [0.18, 0.62], [-1, 0], [0.18, -0.62]].map(([u, v]) => C.clone().addScaledVector(U, u * s).addScaledVector(V, v * s));
    const M = N.clone().lerp(W, 0.28).normalize();
    for (const j of [0, 1, 2, 0, 2, 3]) { pos.push(P[j].x, P[j].y, P[j].z); nor.push(M.x, M.y, M.z); }
  }
  void col;
  const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3)); g.setAttribute('normal', new BufferAttribute(new Float32Array(nor), 3)); g.setAttribute('uv', new BufferAttribute(new Float32Array(pos.length / 3 * 2), 2)); return g;
}
/** Plane tree: trunk, forks, five crowns. */
export function tree(bin, { x, z, h = 8, r = 2.7, seed = 1 }) {
  const M = mat4(x, z, seed), R = rnd(seed * 131), th = h * 0.46;
  const t = new CylinderGeometry(0.13, 0.24, th, 9); t.translate(0, th / 2, 0); bin.add('bark', t, M);
  for (let i = 0; i < 4; i++) { const a = i * 1.6 + R(), b = new CylinderGeometry(0.05, 0.11, h * 0.34, 6); b.translate(0, h * 0.17, 0); b.rotateZ(0.5 + R() * 0.2); b.rotateY(a); b.translate(0, th - 0.15, 0); bin.add('bark', b, M); }
  const c = crown(r * 0.86, seed * 7 + 1); c.translate(0, h * 0.74, 0); bin.add('leaf', c, M);
  for (let i = 0; i < 4; i++) { const a = i * 1.57 + R() * 0.8, k = crown(r * (0.5 + R() * 0.16), seed * 11 + i); k.translate(Math.cos(a) * r * 0.66, h * (0.6 + R() * 0.16), Math.sin(a) * r * 0.66); bin.add('leaf', k, M); }
}
export function hedge(bin, x0, z0, x1, z1, h = 1.1, w = 0.9) {
  const L = Math.hypot(x1 - x0, z1 - z0), M = mat4((x0 + x1) / 2, (z0 + z1) / 2, -Math.atan2(z1 - z0, x1 - x0));
  const core = new BoxGeometry(L - 0.15, h - 0.12, w - 0.2); core.translate(0, h / 2 - 0.05, 0); bin.add('leaf', core, M);
  const R = rnd((x0 * 13 + z0 * 7) | 0 || 1), pos = [], nor = [], n = Math.round(L * (2 * h + w) * 26);
  for (let i = 0; i < n; i++) {
    const per = R() * (2 * h + w), x = (R() - 0.5) * L; let y, z, N;
    if (per < h) { y = per; z = w / 2; N = new Vector3(0, 0.25, 1); } else if (per < h + w) { y = h; z = per - h - w / 2; N = new Vector3(0, 1, 0); } else { y = per - h - w; z = -w / 2; N = new Vector3(0, 0.25, -1); }
    N.normalize(); const W = new Vector3(R() - 0.5, R() - 0.5, R() - 0.5).add(N).normalize(), U = new Vector3(R() - 0.5, R() - 0.5, R() - 0.5).cross(W).normalize(), V = new Vector3().crossVectors(W, U), s = 0.13 + R() * 0.09;
    const P = [[1, 0], [0.18, 0.62], [-1, 0], [0.18, -0.62]].map(([u, v]) => new Vector3(x, y, z).addScaledVector(N, -0.03 + R() * 0.07).addScaledVector(U, u * s).addScaledVector(V, v * s)); N.lerp(W, 0.35).normalize();
    for (const j of [0, 1, 2, 0, 2, 3]) { pos.push(P[j].x, P[j].y, P[j].z); nor.push(N.x, N.y, N.z); }
  }
  const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3)); g.setAttribute('normal', new BufferAttribute(new Float32Array(nor), 3)); g.setAttribute('uv', new BufferAttribute(new Float32Array(pos.length / 3 * 2), 2)); bin.add('leaf', g, M);
}
/** Street lamp; returns where the lamp is. */
export function lamp(bin, { x, z, rot = 0, h = 6.5, arm = 1.5 }) {
  const M = mat4(x, z, rot), p = new CylinderGeometry(0.055, 0.09, h, 10); p.translate(0, h / 2, 0); bin.add('steel', p, M);
  bin.box('steel', 0.07, 0.07, arm, 0, h - 0.05, arm / 2, M).box('dark', 0.22, 0.09, 0.55, 0, h - 0.04, arm, M);
  return new Vector3(0, h - 0.1, arm).applyMatrix4(M);
}
export { mat4, Group };
