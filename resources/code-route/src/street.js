// Lines of sight past a parked van, and who goes first in the street of the scene "pieton". Metres; x east, z south; tested by tests/street.test.mjs.
import { reaction, braking } from './rules.js';

/** box: { x0, x1, z0, z1 }. Does it stand between a and b, both [x, z]? */
export function blocked(a, b, box) {
  let t0 = 0, t1 = 1;
  for (const [p, d, lo, hi] of [[a[0], b[0] - a[0], box.x0, box.x1], [a[1], b[1] - a[1], box.z0, box.z1]]) {
    if (Math.abs(d) < 1e-9) { if (p <= lo || p >= hi) return false; continue; }
    const u = (lo - p) / d, v = (hi - p) / d; t0 = Math.max(t0, Math.min(u, v)); t1 = Math.min(t1, Math.max(u, v));
  }
  return t1 - t0 > 1e-6;
}
/** The two corners of the box that bound what it hides from the eye, seen from there: [left, right]. */
export function corners(eye, box) {
  const c = [[box.x0, box.z0], [box.x1, box.z0], [box.x1, box.z1], [box.x0, box.z1]], m = Math.atan2((box.z0 + box.z1) / 2 - eye[1], (box.x0 + box.x1) / 2 - eye[0]);
  const a = p => { const d = Math.atan2(p[1] - eye[1], p[0] - eye[0]) - m; return Math.atan2(Math.sin(d), Math.cos(d)); }; c.sort((p, q) => a(p) - a(q)); return [c[0], c[3]];
}
/** Ground hidden behind the box, cut to the rectangle `area` (same shape as box): convex polygon [[x, z], …], [] when nothing is hidden. */
export function hiddenGround(eye, box, area) {
  const [l, r] = corners(eye, box), far = (p, k) => [eye[0] + (p[0] - eye[0]) * k, eye[1] + (p[1] - eye[1]) * k];
  let poly = [l, far(l, 60), far(r, 60), r];
  for (const [i, s, lim] of [[0, 1, area.x0], [0, -1, area.x1], [1, 1, area.z0], [1, -1, area.z1]]) {
    const inside = p => s * (p[i] - lim) >= 0, out = [];
    poly.forEach((p, n) => { const q = poly[(n + 1) % poly.length], a = inside(p), b = inside(q); if (a) out.push(p); if (a !== b) { const u = (lim - p[i]) / (q[i] - p[i]); out.push([p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u]); } }); poly = out; if (!poly.length) return [];
  }
  return poly;
}
/** Metres a car needs from the moment its driver sees something: reaction, then brakes. v in km/h. */
export const needs = (v, decel, seconds = 1) => reaction(v, seconds) + braking(v, decel);

/** Who goes before the blue car. fine in euros, points on the licence. */
export const FIRST = {
  walker: { first: 'walker', article: 'R415-11', fine: 135, points: 6 },
  child: { first: 'child', article: 'R415-11', fine: 135, points: 6 },
  bus: { first: 'bus', article: 'R412-11', fine: 35, points: 0 },
  velo: { first: 'velo', article: 'R415-3', fine: 135, points: 0 },
};
