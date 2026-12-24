// Everything painted or laid flat on the ground.
import { BufferAttribute, BufferGeometry, ExtrudeGeometry, Path as TPath, Shape, ShapeGeometry, Vector2 } from 'three';

/** Polygon with rounded corners: [[x, z, r], …] → THREE.Shape in (x, -z), so that extruding goes up after rotateX(-90°). */
export function outline(list, Kind = Shape) {
  const v = list.map(([x, z]) => new Vector2(x, -z)), n = v.length, s = new Kind();
  for (let i = 0; i < n; i++) {
    const r = list[i][2] ?? 0, p = v[i], a = v[(i + n - 1) % n].clone().sub(p), b = v[(i + 1) % n].clone().sub(p);
    if (!r) { i ? s.lineTo(p.x, p.y) : s.moveTo(p.x, p.y); continue; }
    const la = a.length(), lb = b.length(); a.divideScalar(la); b.divideScalar(lb);
    const ang = Math.acos(Math.min(1, Math.max(-1, a.dot(b))));
    const cut = Math.min(r / Math.tan(ang / 2), la * 0.499, lb * 0.499), rr = cut * Math.tan(ang / 2);
    const p0 = p.clone().addScaledVector(a, cut), p1 = p.clone().addScaledVector(b, cut);
    const c = p.clone().addScaledVector(a.clone().add(b).normalize(), rr / Math.sin(ang / 2));
    const a0 = Math.atan2(p0.y - c.y, p0.x - c.x); let da = Math.atan2(p1.y - c.y, p1.x - c.x) - a0;
    while (da > Math.PI) da -= 2 * Math.PI; while (da < -Math.PI) da += 2 * Math.PI;
    const k = Math.max(4, Math.ceil(Math.abs(da) * rr / 0.5));
    for (let j = 0; j <= k; j++) { const x = c.x + rr * Math.cos(a0 + da * j / k), y = c.y + rr * Math.sin(a0 + da * j / k); i || j ? s.lineTo(x, y) : s.moveTo(x, y); }
  }
  s.closePath();
  return s;
}
export const hole = list => outline(list, TPath);
export function circle(x, z, r, Kind = Shape) { const s = new Kind(); s.absarc(x, -z, r, 0, Math.PI * 2); return s; }

/** Flat sheet at height y. */
export function sheet(shape, y = 0, seg = 48) { const g = new ShapeGeometry(shape, seg); g.rotateX(-Math.PI / 2); g.translate(0, y, 0); planar(g); return g; }
/** Slab from y0 up to y1 with a small bevel on the top edge. */
export function slab(shape, y0, y1, bevel = 0.02, seg = 48) {
  const h = y1 - y0 - bevel;
  const g = new ExtrudeGeometry(shape, { depth: h, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelOffset: -bevel, bevelSegments: 2, curveSegments: seg });
  g.rotateX(-Math.PI / 2); g.translate(0, y0, 0); planar(g); return g;
}
/** UV = metres seen from above, so textures keep their scale everywhere. */
export function planar(g) {
  const p = g.attributes.position, uv = new Float32Array(p.count * 2);
  const n = g.attributes.normal; // walls take their height as the second axis
  for (let i = 0; i < p.count; i++) { const wall = n && Math.abs(n.getY(i)) < 0.5; uv[2 * i] = wall ? (Math.abs(n.getX(i)) > Math.abs(n.getZ(i)) ? p.getZ(i) : p.getX(i)) : p.getX(i); uv[2 * i + 1] = wall ? p.getY(i) : p.getZ(i); }
  g.setAttribute('uv', new BufferAttribute(uv, 2)); return g;
}

/** Collects painted quads into one geometry. */
export class Paint {
  constructor(y = 0.008) { this.y = y; this.pos = []; this.idx = []; }
  quad(a, b, c, d) { const i = this.pos.length / 3; for (const p of [a, b, c, d]) this.pos.push(p[0], this.y, p[1]); this.idx.push(i, i + 1, i + 2, i, i + 2, i + 3); return this; }
  /** Rectangle centred at (x, z), w along its own x, l along its heading. */
  rect(x, z, w, l, rot = 0) {
    const c = Math.cos(rot), s = Math.sin(rot), q = (u, v) => [x + u * c - v * s, z + u * s + v * c];
    return this.quad(q(-w / 2, l / 2), q(w / 2, l / 2), q(w / 2, -l / 2), q(-w / 2, -l / 2));
  }
  /** Line of width w along a Path between s0 and s1. dash = [on, off] or null; side = offset to the right of the direction of travel. */
  line(path, w, { dash = null, from = 0, to = path.length, side = 0, phase = 0 } = {}) {
    const strip = (a, b) => {
      const n = Math.max(1, Math.ceil((b - a) / 0.4)); let prev = null;
      for (let i = 0; i <= n; i++) {
        const s = a + (b - a) * i / n, p = path.at(s), h = path.heading(s), rx = Math.cos(h), rz = Math.sin(h);
        const l = [p.x + rx * (side - w / 2), p.y + rz * (side - w / 2)], r = [p.x + rx * (side + w / 2), p.y + rz * (side + w / 2)];
        if (prev) this.quad(prev[0], prev[1], r, l);
        prev = [l, r];
      }
    };
    if (!dash) strip(from, to);
    else for (let s = from - phase; s < to; s += dash[0] + dash[1]) { const a = Math.max(from, s), b = Math.min(to, s + dash[0]); if (b - a > 0.05) strip(a, b); }
    return this;
  }
  /** Any polygon given as [[x, z], …], convex. */
  poly(pts) { const i = this.pos.length / 3; for (const p of pts) this.pos.push(p[0], this.y, p[1]); for (let k = 1; k < pts.length - 1; k++) this.idx.push(i, i + k, i + k + 1); return this; }
  geometry() {
    const g = new BufferGeometry();
    // One winding for all: up.
    const p = this.pos, ix = this.idx;
    for (let i = 0; i < ix.length; i += 3) {
      const [a, b, c] = [ix[i] * 3, ix[i + 1] * 3, ix[i + 2] * 3];
      const ny = (p[b + 2] - p[a + 2]) * (p[c] - p[a]) - (p[b] - p[a]) * (p[c + 2] - p[a + 2]);
      if (ny < 0) { const t = ix[i + 1]; ix[i + 1] = ix[i + 2]; ix[i + 2] = t; }
    }
    g.setAttribute('position', new BufferAttribute(new Float32Array(p), 3));
    const n = new Float32Array(p.length); for (let i = 1; i < n.length; i += 3) n[i] = 1;
    g.setAttribute('normal', new BufferAttribute(n, 3)); g.setIndex(ix); planar(g); return g;
  }
}
