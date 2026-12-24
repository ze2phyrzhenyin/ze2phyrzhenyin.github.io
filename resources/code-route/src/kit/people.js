// People: capsules on a skeleton. Stand, walk, point.
import { Group, MeshStandardMaterial, Mesh, SphereGeometry, CylinderGeometry } from 'three';
import { limb, box } from './vehicles2.js';
import { shade } from './materials.js';
import { PlaneGeometry } from 'three';
const mat = (c, r = 0.85, e = 0) => new MeshStandardMaterial({ color: c, roughness: r, emissive: c, emissiveIntensity: e });
const bend = (h, f, L, s = 1) => { const d = [f[0] - h[0], f[1] - h[1], f[2] - h[2]], l = Math.min(Math.hypot(...d), 2 * L - 1e-3), k = Math.sqrt(L * L - l * l / 4), n = Math.hypot(d[1], d[2]) || 1; return [(h[0] + f[0]) / 2, (h[1] + f[1]) / 2 + (d[2] / n) * k * s, (h[2] + f[2]) / 2 - (d[1] / n) * k * s]; };
/** Faces +z. arms: { l: [x, y, z] of the hand, r: … } in metres; walk: phase in steps. */
export class Person extends Group {
  constructor({ top = 0x4a6a8a, leg = 0x3a4046, skin = 0xd8b79c, hair = 0x3a2f28, hat = null, vest = null, height = 1.72, glow = 0 } = {}) {
    super(); this.c = { top: mat(top), leg: mat(leg), skin: mat(skin, 0.75), hair: mat(hair), shoe: mat(0x202326), glove: mat(0xf4f4f0, 0.8, 0.15), vest: vest && mat(vest, 0.7, 0.25), band: mat(0xe9edf0, 0.4, glow || 0.2), hat: hat && mat(hat, 0.6) }; this.high = height; this.k = height / 1.72; this.fig = new Group(); this.fig.scale.setScalar(this.k); this.add(this.fig);
    const u = new Mesh(new PlaneGeometry(0.9, 0.9).rotateX(-Math.PI / 2), shade()); u.position.y = 0.016; u.renderOrder = 2; this.add(u); this.under = u; this.set({});
  }
  set({ walk = null, arms = {}, head = 0 }) {
    const c = this.c, g = this.fig; g.traverse(o => o.isMesh && o.geometry.dispose()); g.clear();
    const add = (...m) => { for (const x of m) x.castShadow = true; g.add(...m); };
    const bob = walk == null ? 0 : 0.018 * Math.cos(walk * Math.PI * 2), hipY = 0.93 + bob;
    for (const s of [1, -1]) {
      const p = walk == null ? 0 : walk * Math.PI + (s > 0 ? 0 : Math.PI), foot = [s * 0.1, 0.06 + (walk == null ? 0 : 0.11 * Math.max(0, Math.cos(p))), walk == null ? 0 : 0.31 * Math.sin(p)], hip = [s * 0.095, hipY, 0], knee = bend(hip, foot, 0.45);
      add(limb(hip, knee, 0.078, c.leg), limb(knee, foot, 0.056, c.leg)); const b = box(0.1, 0.09, 0.26, c.shoe, foot[0], foot[1] - 0.015, foot[2] + 0.05, 0.035); add(b);
      const sh = [s * 0.2, 1.42 + bob, 0], free = [s * 0.27, 0.86 + bob, 0.06 + (walk == null ? 0 : -0.24 * Math.sin(p))], hand = arms[s > 0 ? 'l' : 'r'] ?? free, el = bend(sh, hand, 0.292, -1);
      add(limb(sh, el, 0.052, c.top), limb(el, hand, 0.042, c.top)); const h = new Mesh(new SphereGeometry(0.056, 14, 10), c.vest ? c.glove : c.skin); h.position.set(...hand); h.scale.set(0.75, 1.15, 1); add(h);
    }
    const body = limb([0, 1.0 + bob, 0], [0, 1.36 + bob, 0], 0.155, c.vest ?? c.top); body.scale.x = 1.22; add(body);
    if (c.vest) for (const y of [1.1, 1.28]) { const b = new Mesh(new CylinderGeometry(0.16, 0.16, 0.05, 24), c.band); b.position.y = y + bob; b.scale.x = 1.22; add(b); }
    add(limb([0, 1.5 + bob, 0], [0, 1.55 + bob, 0], 0.05, c.skin)); const hd = new Group(); hd.position.set(0, 1.62 + bob, 0); hd.rotation.y = head; const f = new Mesh(new SphereGeometry(0.105, 22, 16), c.skin); f.scale.set(0.86, 1.12, 0.98); const nose = new Mesh(new SphereGeometry(0.018, 8, 6), c.skin); nose.position.set(0, -0.005, 0.104); hd.add(f, nose);
    if (c.hat) { const top = new Mesh(new CylinderGeometry(0.115, 0.104, 0.085, 24), c.hat), rim = new Mesh(new CylinderGeometry(0.112, 0.112, 0.012, 24), c.shoe); top.position.y = 0.105; rim.position.set(0, 0.066, 0.05); hd.add(top, rim); } else { const h = new Mesh(new SphereGeometry(0.112, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.55), c.hair); h.position.set(0, 0.022, -0.014); h.rotation.x = -0.3; hd.add(h); }
    hd.traverse(o => { if (o.isMesh) o.castShadow = true; }); g.add(hd); return this;
  }
  stand(x, z, heading) { this.position.set(x, this.floor ?? 0, z); this.rotation.y = Math.PI - heading; return this; }
  top(o) { return o.set(0, this.high + 0.18, 0).applyMatrix4(this.matrixWorld); }
}
