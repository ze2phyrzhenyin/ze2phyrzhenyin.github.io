// Long and light vehicles, made of plain volumes: van, ambulance, lorry, bus, tram, bicycle, motorbike.
import { BoxGeometry, CylinderGeometry, ExtrudeGeometry, Group, Mesh, MeshBasicMaterial, MeshStandardMaterial, Shape, TorusGeometry, CapsuleGeometry } from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { carPaint, materials } from './materials.js';
import { Vehicle } from './vehicles.js';

const wheel = (v, x, z, r, w, steer, dual = false) => {
  const M = materials(), hub = new Group(), yaw = new Group(), spin = new Group(), t = new CylinderGeometry(r, r, w, 28); t.rotateZ(Math.PI / 2);
  const tyre = new Mesh(t, M.rubber), rim = new Mesh(new CylinderGeometry(r * 0.6, r * 0.6, w + 0.02, 20).rotateZ(Math.PI / 2), M.steel); tyre.castShadow = true; spin.add(tyre, rim);
  for (let i = 0; i < 5; i++) { const s = new Mesh(new BoxGeometry(w + 0.03, r * 0.16, r * 0.95).rotateX(i * Math.PI / 5), M.dark); spin.add(s); }
  void dual; yaw.add(spin); hub.add(yaw); hub.position.set(x, r, z); v.add(hub); v.wheels.push(spin); if (steer) v.steer.push(yaw);
};
/** Side outline [[z, y], …] pulled across the width, edges rounded. */
function hull(points, width, mat, bevel = 0.09) {
  const s = new Shape(); points.forEach(([z, y], i) => i ? s.lineTo(z, y) : s.moveTo(z, y)); s.closePath();
  const g = new ExtrudeGeometry(s, { depth: width - 2 * bevel, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelOffset: -bevel, bevelSegments: 4 });
  g.translate(0, 0, -(width / 2 - bevel)); g.rotateY(-Math.PI / 2); // shape x → z, depth → -x
  const m = new Mesh(g, mat); m.castShadow = m.receiveShadow = true; return m;
}
const box = (w, h, d, mat, x, y, z, r = 0.03) => { const m = new Mesh(r ? new RoundedBoxGeometry(w, h, d, 2, r) : new BoxGeometry(w, h, d), mat); m.position.set(x, y, z); m.castShadow = true; return m; };
const lampMat = c => new MeshBasicMaterial({ color: c, toneMapped: false });
function lights(v, half, zf, zr, yf, yr) {
  for (const [k, x] of [['l', 1], ['r', -1]]) {
    const a = box(0.16, 0.1, 0.06, lampMat(0xff9a1a), x * (half - 0.16), yf, zf, 0.02), b = box(0.12, 0.16, 0.06, lampMat(0xff9a1a), x * (half - 0.14), yr + 0.2, zr, 0.02), c = box(0.14, 0.18, 0.06, lampMat(0xff2a1c), x * (half - 0.14), yr, zr, 0.02);
    a.visible = b.visible = c.visible = false; v.body.add(a, b, c); v.blinkers[k].push(a, b); v.brakes.push(c);
  }
}
/** kind: van | ambulance | lorry | bus */
export function truckLike(kind, color = 0xf1f1ee) {
  if (kind === 'tractor') return tractor(color === 0xf1f1ee ? 0x3f7a3a : color);
  const M = materials(), P = carPaint(color), dark = M.dark, glass = M.glass;
  if (kind === 'van' || kind === 'ambulance') {
    const v = new Vehicle({ length: 5.6, width: 2.0, front: 0.95, wheelbase: 3.3, radius: 0.35, height: 2.55 }), f = 2.8;
    v.body.add(hull([[-f, 0.42], [-f, 2.35], [-f + 0.12, 2.5], [1.05, 2.5], [1.28, 2.42], [1.98, 1.42], [f - 0.12, 1.14], [f, 0.98], [f, 0.42]], 2.0, P));
    v.body.add(box(1.72, 0.05, 1.12, glass, 0, 1.92, 1.66, 0));
    const ws = v.body.children[v.body.children.length - 1]; ws.rotation.x = Math.atan2(1, 0.7);
    for (const x of [1, -1]) { v.body.add(box(0.03, 0.62, 0.95, glass, x * 0.995, 1.8, 0.95)); if (kind === 'van') v.body.add(box(0.03, 0.62, 1.4, glass, x * 0.995, 1.85, -0.6)); v.body.add(box(0.16, 0.26, 0.1, dark, x * 1.12, 1.5, 1.45)); v.body.add(box(0.3, 0.16, 0.05, M.steel, x * 0.72, 0.92, f - 0.02)); }
    v.body.add(box(1.7, 0.24, 0.06, dark, 0, 0.55, f + 0.01), box(1.9, 0.2, 0.05, dark, 0, 0.5, -f), box(1.62, 0.62, 0.04, glass, 0, 1.85, -f + 0.0));
    if (kind === 'ambulance') {
      const blue = lampMat(0x2f7bff), off = new MeshStandardMaterial({ color: 0x23409a, roughness: 0.3 }), stripe = new MeshStandardMaterial({ color: 0x1b56b5, roughness: 0.5 }), yel = new MeshStandardMaterial({ color: 0xe8d21d, roughness: 0.5 });
      const L = [1, -1].map(x => { const m = box(0.42, 0.13, 0.24, off, x * 0.52, 2.58, 0.86, 0.05); v.body.add(m); return m; });
      for (const x of [1, -1]) { v.body.add(box(0.02, 0.2, 4.7, stripe, x * 1.002, 1.18, -0.38, 0), box(0.02, 0.1, 4.7, yel, x * 1.003, 1.0, -0.38, 0)); }
      const sig = v.signal.bind(v); v.signal = o => { sig(o); const k = Math.floor((o.t ?? 0) * 6) % 4; L[0].material = k === 0 || k === 1 ? blue : off; L[1].material = k > 1 ? blue : off; };
    }
    for (const x of [0.86, -0.86]) { wheel(v, x, f - 0.95, 0.35, 0.22, true); wheel(v, x, f - 4.25, 0.35, 0.22, false); }
    lights(v, 1.0, f + 0.02, -f - 0.01, 0.8, 1.05); return v;
  }
  if (kind === 'lorry') {
    // Rigid lorry, 9.5 m, box body.
    const v = new Vehicle({ length: 9.5, width: 2.5, front: 1.35, wheelbase: 5.3, radius: 0.5, height: 3.75 }), f = 4.75;
    v.body.add(hull([[f - 2.15, 0.62], [f - 2.15, 2.9], [f - 2.0, 3.02], [f - 0.55, 3.02], [f - 0.12, 2.1], [f, 1.5], [f, 0.42], [f - 0.6, 0.42]], 2.4, P));
    const w = box(2.05, 0.05, 1.0, glass, 0, 2.5, f - 0.31, 0); w.rotation.x = Math.atan2(1, 0.47); v.body.add(w);
    for (const x of [1, -1]) { v.body.add(box(0.03, 0.75, 0.95, glass, x * 1.195, 2.35, f - 1.1), box(0.2, 0.62, 0.12, dark, x * 1.42, 2.35, f - 0.35), box(0.34, 0.2, 0.05, M.steel, x * 0.9, 0.85, f)); }
    v.body.add(box(1.9, 0.42, 0.06, dark, 0, 1.2, f), box(2.1, 0.22, 0.08, dark, 0, 0.5, f), box(2.5, 2.7, 7.05, new MeshStandardMaterial({ color: 0xdedfdc, roughness: 0.6 }), 0, 2.4, -1.2, 0.04), box(0.9, 0.3, 8.2, dark, 0, 0.85, -0.6, 0), box(2.4, 0.12, 0.1, dark, 0, 0.55, -f + 0.1), box(0.05, 0.4, 3.0, dark, 1.2, 0.72, -0.2), box(0.05, 0.4, 3.0, dark, -1.2, 0.72, -0.2));
    for (const x of [1.02, -1.02]) { wheel(v, x, f - 1.35, 0.5, 0.3, true); wheel(v, x, f - 6.65, 0.5, 0.42, false); }
    lights(v, 1.25, f + 0.02, -f + 0.08, 1.02, 0.95); return v;
  }
  // bus, 12 m
  const v = new Vehicle({ length: 12, width: 2.55, front: 2.7, wheelbase: 5.9, radius: 0.48, height: 3.05 }), f = 6;
  v.body.add(hull([[-f, 0.36], [-f, 2.9], [-f + 0.15, 3.02], [f - 0.3, 3.02], [f - 0.06, 2.7], [f, 1.2], [f, 0.34]], 2.55, P));
  for (const x of [1, -1]) { v.body.add(box(0.02, 1.15, 11.1, glass, x * 1.272, 2.05, -0.2, 0)); for (let i = -4; i <= 4; i++) v.body.add(box(0.03, 1.15, 0.07, dark, x * 1.275, 2.05, i * 1.24, 0)); v.body.add(box(0.12, 0.5, 0.1, dark, x * 1.42, 2.3, f + 0.12)); }
  for (const z of [f - 0.75, 0.4, -3.4]) v.body.add(box(0.03, 2.05, 1.15, glass, -1.28, 1.45, z, 0), box(0.04, 2.05, 0.05, dark, -1.285, 1.45, z, 0));
  const w = box(2.3, 0.04, 1.6, glass, 0, 1.95, f - 0.025, 0); w.rotation.x = Math.atan2(1, 0.04); v.body.add(w); v.body.add(box(2.2, 1.0, 0.04, glass, 0, 2.2, -f, 0), box(1.5, 0.26, 0.05, new MeshBasicMaterial({ color: 0xffc04a }), 0, 2.83, f - 0.14, 0));
  for (const x of [1.08, -1.08]) { wheel(v, x, f - 2.7, 0.48, 0.28, true); wheel(v, x, f - 8.6, 0.48, 0.4, false); }
  lights(v, 1.27, f + 0.03, -f - 0.01, 0.75, 1.0); return v;
}

/** Three-car tram, 24 m, bends at two joints. */
export function tram(color = 0xe9ebe8) {
  const M = materials(), v = new Vehicle({ length: 24, width: 2.4, front: 2, wheelbase: 20, radius: 0.3, height: 3.4 }), P = carPaint(color), parts = [];
  const seg = (len, nose) => { const g = new Group(); const l = len / 2, pts = nose ? [[-l, 0.3], [-l, 3.2], [l - 1.5, 3.2], [l - 0.55, 2.5], [l, 1.25], [l - 0.1, 0.3]] : [[-l, 0.3], [-l, 3.2], [l, 3.2], [l, 0.3]]; g.add(hull(pts, 2.4, P)); for (const x of [1, -1]) { g.add(box(0.02, 1.25, len - (nose ? 2 : 0.7), M.glass, x * 1.197, 2.05, nose ? -0.7 : 0, 0)); g.add(box(0.02, 0.18, len - 0.8, M.dark, x * 1.197, 0.5, nose ? -0.3 : 0, 0)); } if (nose) { const w = box(2.05, 0.04, 1.42, M.glass, 0, 2.02, l - 0.36, 0); w.rotation.x = Math.atan2(1, 0.44); g.add(w); } return g; };
  for (const [len, n] of [[8.4, 1], [7, 0], [8.4, 1]]) { const g = seg(len, n); v.add(g); parts.push(g); }
  v.remove(v.body); v.under.visible = false;
  v.put = (path, s) => { const c = [s - 4.2, s - 12, s - 19.8]; const p0 = path.at(s - 12); v.position.set(0, 0, 0); v.rotation.set(0, 0, 0); parts.forEach((g, i) => { const a = path.at(c[i] - 2.6), b = path.at(c[i] + 2.6), h = Math.atan2(b.x - a.x, -(b.y - a.y)); g.position.set((a.x + b.x) / 2, 0, (a.y + b.y) / 2); g.rotation.y = Math.PI - h + (i === 2 ? Math.PI : 0); }); v.anchor = p0; v.s = s; v.speed = 0; return v; };
  v.signal = () => {}; v.top = o => { const p = parts[0].position; return o.set(p.x, 3.7, p.z).applyMatrix4(v.parent.matrixWorld); };
  return v;
}

const rod = (a, b, r, mat) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), m = new Mesh(new CylinderGeometry(r, r, d, 8), mat); m.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2); m.lookAt(b[0], b[1], b[2]); m.rotateX(Math.PI / 2); m.castShadow = true; return m; };
const limb = (a, b, r, mat) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), m = new Mesh(new CapsuleGeometry(r, d, 4, 10), mat); m.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2); m.lookAt(b[0], b[1], b[2]); m.rotateX(Math.PI / 2); m.castShadow = true; return m; };
/** Knee between hip and foot, thigh and shin of equal length L, bending forward. */
function knee(h, f, L) { const dy = f[1] - h[1], dz = f[2] - h[2], d = Math.min(Math.hypot(dy, dz), 2 * L - 0.001), k = Math.sqrt(L * L - d * d / 4); return [(h[0] + f[0]) / 2, (h[1] + f[1]) / 2 + (-dz / d) * -k, (h[2] + f[2]) / 2 + (dy / d) * -k]; }
/** Bicycle with its rider; faces +z like the cars. */
export function bicycle(vest = 0xd9e021) {
  const M = materials(), v = new Vehicle({ length: 1.75, width: 0.6, front: 0.34, wheelbase: 1.05, radius: 0.34, height: 1.75 }), T = M.dark;
  const skin = new MeshStandardMaterial({ color: 0xd8b79c, roughness: 0.8 }), top = new MeshStandardMaterial({ color: vest, roughness: 0.8 }), leg = new MeshStandardMaterial({ color: 0x4a5560, roughness: 0.9 }), hat = new MeshStandardMaterial({ color: 0xf0f0ec, roughness: 0.4 });
  for (const z of [0.535, -0.515]) { const s = new Group(); s.add(new Mesh(new TorusGeometry(0.325, 0.018, 8, 40).rotateY(Math.PI / 2), M.rubber)); for (let i = 0; i < 8; i++) s.add(new Mesh(new CylinderGeometry(0.003, 0.003, 0.64, 4).rotateX(i * Math.PI / 8), M.steel)); s.children[0].castShadow = true; s.position.set(0, 0.34, z); v.body.add(s); v.wheels.push(s); }
  const B = [0, 0.3, -0.06], H = [0, 0.88, 0.36], S = [0, 0.86, -0.2];
  for (const [a, b] of [[B, H], [B, S], [S, [0, 0.8, 0.36]], [B, [0, 0.34, -0.515]], [S, [0, 0.34, -0.515]], [H, [0, 0.34, 0.535]], [S, [0, 0.97, -0.24]], [H, [0, 1.05, 0.34]], [[-0.27, 1.05, 0.36], [0.27, 1.05, 0.36]]]) v.body.add(rod(a, b, 0.018, T));
  v.body.add(box(0.15, 0.06, 0.25, M.dark, 0, 0.99, -0.24, 0.02), limb([0, 1.06, -0.2], [0, 1.44, 0.03], 0.135, top), limb([0, 1.6, 0.1], [0, 1.66, 0.12], 0.095, skin), limb([0, 1.7, 0.05], [0, 1.7, 0.15], 0.108, hat));
  for (const x of [0.17, -0.17]) v.body.add(limb([x, 1.42, 0.03], [x * 1.45, 1.2, 0.16], 0.045, top), limb([x * 1.45, 1.2, 0.16], [x * 1.4, 1.07, 0.35], 0.036, skin));
  const legs = [1, -1].map(x => { const g = new Group(); v.body.add(g); return { g, x }; });
  const put = v.put.bind(v);
  v.put = (path, s, sp = 0, a = 0) => { put(path, s, sp, a); v.pedal(s); return v; };
  v.pedal = s => { const ph = s / 0.34 * 0.42; for (const { g, x } of legs) { const q = ph + (x > 0 ? 0 : Math.PI), ft = [x * 0.1, 0.3 + 0.17 * Math.cos(q), -0.06 + 0.17 * Math.sin(q)], hip = [x * 0.09, 0.99, -0.18], kn = knee(hip, ft, 0.42); g.clear(); g.add(limb(hip, kn, 0.068, leg), limb(kn, ft, 0.05, leg), box(0.09, 0.07, 0.24, M.dark, ft[0], ft[1] - 0.02, ft[2] + 0.05, 0.02)); } }; v.pedal(0);
  v.under.material = v.under.material.clone(); v.under.material.opacity = 0.25;
  return v;
}

/** Motorbike with rider. */
export function motorbike(paint = 0xb5232c) {
  const M = materials(), v = new Vehicle({ length: 2.1, width: 0.8, front: 0.32, wheelbase: 1.42, radius: 0.31, height: 1.7 }), P = carPaint(paint);
  const suit = new MeshStandardMaterial({ color: 0x3c4348, roughness: 0.8 }), hat = new MeshStandardMaterial({ color: 0xeeeeea, roughness: 0.3 });
  for (const z of [0.73, -0.69]) { const s = new Group(); const t = new Mesh(new TorusGeometry(0.255, 0.06, 12, 36).rotateY(Math.PI / 2), M.rubber); t.castShadow = true; s.add(t, new Mesh(new CylinderGeometry(0.12, 0.12, 0.09, 18).rotateZ(Math.PI / 2), M.steel)); for (let i = 0; i < 5; i++) s.add(new Mesh(new BoxGeometry(0.03, 0.03, 0.4).rotateX(i * Math.PI / 5), M.steel)); s.position.set(0, 0.31, z); v.body.add(s); v.wheels.push(s); }
  v.body.add(box(0.3, 0.3, 0.5, M.dark, 0, 0.5, 0.02, 0.06), box(0.34, 0.24, 0.52, P, 0, 0.83, 0.2, 0.1), box(0.3, 0.12, 0.72, M.dark, 0, 0.82, -0.36, 0.05), box(0.24, 0.13, 0.34, P, 0, 0.88, -0.78, 0.05), box(0.32, 0.3, 0.2, P, 0, 0.92, 0.62, 0.08));
  v.body.add(rod([0.09, 0.95, 0.5], [0.09, 0.31, 0.75], 0.025, M.steel), rod([-0.09, 0.95, 0.5], [-0.09, 0.31, 0.75], 0.025, M.steel), rod([-0.36, 1.05, 0.42], [0.36, 1.05, 0.42], 0.018, M.dark), rod([0.13, 0.4, -0.1], [0.15, 0.45, -0.85], 0.05, M.steel));
  v.body.add(limb([0, 0.98, -0.28], [0, 1.4, 0.02], 0.16, suit), limb([0, 1.56, 0.08], [0, 1.58, 0.12], 0.135, hat), box(0.2, 0.08, 0.05, M.dark, 0, 1.58, 0.24, 0.02));
  for (const x of [1, -1]) v.body.add(limb([x * 0.2, 1.36, 0], [x * 0.33, 1.12, 0.16], 0.055, suit), limb([x * 0.33, 1.12, 0.16], [x * 0.31, 1.06, 0.4], 0.045, suit), limb([x * 0.12, 0.93, -0.25], [x * 0.19, 0.78, 0.2], 0.08, suit), limb([x * 0.19, 0.78, 0.2], [x * 0.17, 0.4, -0.06], 0.06, suit), box(0.1, 0.09, 0.27, M.dark, x * 0.18, 0.36, 0.0, 0.03));
  lights(v, 0.3, 0.72, -0.98, 0.98, 0.9); v.under.material = v.under.material.clone(); v.under.material.opacity = 0.3; return v;
}
export { rod, limb, box };

function tractor(color) {
  const M = materials(), P = carPaint(color), v = new Vehicle({ length: 4.2, width: 2.2, front: 0.7, wheelbase: 2.5, radius: 0.8, height: 2.75 }), f = 2.1;
  v.body.add(box(0.85, 0.62, 1.9, P, 0, 1.3, f - 1.05, 0.12), box(0.7, 0.45, 2.6, M.dark, 0, 0.85, f - 1.6, 0.05), box(1.5, 0.12, 1.5, P, 0, 2.7, -f + 1.25, 0.06), box(1.3, 1.45, 1.25, M.glass, 0, 1.95, -f + 1.25, 0.06), rod([0.28, 1.6, f - 0.7], [0.28, 2.5, f - 0.7], 0.045, M.dark));
  for (const x of [1, -1]) { v.body.add(box(0.5, 0.1, 1.5, P, x * 0.86, 1.72, -f + 0.85, 0.05)); for (const z of [-f + 0.66, -f + 1.85]) v.body.add(rod([x * 0.68, 1.3, z], [x * 0.68, 2.68, z], 0.045, M.dark)); wheel(v, x * 0.72, f - 0.7, 0.47, 0.3, true); wheel(v, x * 0.86, f - 3.2, 0.8, 0.45, false); }
  for (const w of [v.wheels[0], v.wheels[2]]) { const s = w; Object.defineProperty(s.rotation, 'fast', { value: 0.8 / 0.47 }); }
  lights(v, 0.95, f - 0.1, -f + 0.1, 1.3, 1.5); return v;
}
