// A block of the model: a cut-out of ground with its layers showing at the edge.
import { Group, Mesh, PlaneGeometry } from 'three';
import { materials, shade } from './materials.js';
import { outline, slab, sheet, Paint } from './flat.js';
import { Bin } from './build.js';

export class Block extends Group {
  /** w × d metres, centred on (cx, cz). ground: the material of the verge. */
  constructor({ w, d, cx = 0, cz = 0, ground = 'grass', low = -0.05, r = 1.2 }) {
    super(); Object.assign(this, { w, d, cx, cz, low }); const M = materials();
    const o = q => [[cx - w / 2 - q, cz - d / 2 - q, r], [cx + w / 2 + q, cz - d / 2 - q, r], [cx + w / 2 + q, cz + d / 2 + q, r], [cx - w / 2 - q, cz + d / 2 + q, r]];
    const put = (g, m) => { const x = new Mesh(g, M[m]); x.receiveShadow = true; this.add(x); return x; };
    put(slab(outline(o(0)), low - 0.35, low, 0.03, 8), ground);
    put(slab(outline(o(0)), low - 0.95, low - 0.35, 0, 8), 'base');
    put(slab(outline(o(0)), low - 2.3, low - 0.95, 0, 8), 'soil');
    this.bin = new Bin(); this.bin.shade = (x, z, w, d, rot) => { const g = new Mesh(new PlaneGeometry(w + 1.8, d + 1.8).rotateX(-Math.PI / 2), shade()); g.position.set(x, 0.15, z); g.rotation.y = rot; g.renderOrder = 2; this.add(g); }; this.white = new Paint(0.008); this.yellow = new Paint(0.009); this.green = new Paint(0.005);
  }
  /** Carriageway: polygon [[x, z, radius], …], surface at y = 0. */
  road(list, holes = []) { const s = outline(list); s.holes.push(...holes); const m = new Mesh(slab(s, this.low - 0.02, 0, 0, 64), materials().asphalt); m.receiveShadow = true; this.add(m); return this; }
  /** Pavement with a kerb, 14 cm above the road. */
  pavement(list, { top = 0.14, mat = 'pavement', kerb = 0.16 } = {}) {
    const M = materials(), k = new Mesh(slab(outline(list), this.low - 0.02, top, 0.025, 32), M.kerb); k.receiveShadow = true; k.castShadow = true; this.add(k);
    const inner = shrink(list, kerb), s = new Mesh(sheet(outline(inner), top + 0.003, 32), M[mat]); s.receiveShadow = true; this.add(s); return this;
  }
  done() {
    const M = materials();
    for (const [p, m] of [[this.white, 'paint'], [this.yellow, 'paintYellow'], [this.green, 'paintGreen']]) if (p.idx.length) { const x = new Mesh(p.geometry(), M[m]); x.receiveShadow = true; x.renderOrder = 1; this.add(x); }
    this.bin.into(this); return this;
  }
}
/** Move every edge of a clockwise or anticlockwise polygon inwards by k. */
export function shrink(list, k) {
  const n = list.length; let area = 0;
  for (let i = 0; i < n; i++) { const [x0, z0] = list[i], [x1, z1] = list[(i + 1) % n]; area += x0 * z1 - x1 * z0; }
  const sg = Math.sign(area), e = i => { const [x0, z0] = list[i], [x1, z1] = list[(i + 1) % n], l = Math.hypot(x1 - x0, z1 - z0); return { nx: -(z1 - z0) / l * sg, nz: (x1 - x0) / l * sg, x: x0, z: z0, dx: (x1 - x0) / l, dz: (z1 - z0) / l }; };
  return list.map((p, i) => {
    const a = e((i + n - 1) % n), b = e(i), ax = a.x + a.nx * k, az = a.z + a.nz * k, bx = b.x + b.nx * k, bz = b.z + b.nz * k, det = a.dx * b.dz - a.dz * b.dx;
    if (Math.abs(det) < 1e-6) return [p[0] + a.nx * k, p[1] + a.nz * k, p[2] ?? 0];
    const t = ((bx - ax) * b.dz - (bz - az) * b.dx) / det, turn = det * sg; // convex corner loses radius, concave corner gains
    return [ax + a.dx * t, az + a.dz * t, p[2] ? Math.max(0.02, p[2] + (turn > 0 ? -k : k)) : 0];
  });
}
