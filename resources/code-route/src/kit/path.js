// Plan geometry. x to the right, z towards the viewer, metres. Headings: radians, 0 looks to -z (away from the viewer), clockwise.
import { Vector2 } from 'three';

/** A drivable path: points every ~0.1 m with their distance from the start. */
export class Path {
  constructor(points) {
    this.p = points;
    this.d = [0];
    for (let i = 1; i < points.length; i++) this.d.push(this.d[i - 1] + points[i].distanceTo(points[i - 1]));
    this.length = this.d[this.d.length - 1];
  }
  /** Straight lines joined by arcs: [[x, z, r?], …], r = radius of the turn at that point. */
  static through(list) {
    const v = list.map(([x, z]) => new Vector2(x, z));
    const out = [v[0].clone()];
    for (let i = 1; i < v.length - 1; i++) {
      const a = v[i - 1].clone().sub(v[i]), b = v[i + 1].clone().sub(v[i]);
      const la = a.length(), lb = b.length();
      a.divideScalar(la); b.divideScalar(lb);
      const ang = Math.acos(Math.min(1, Math.max(-1, a.dot(b))));
      if (Math.PI - ang < 1e-4) { out.push(v[i].clone()); continue; }
      let r = list[i][2] ?? 6;
      const cut = Math.min(r / Math.tan(ang / 2), la * 0.98, lb * 0.98);
      r = cut * Math.tan(ang / 2);
      const p0 = v[i].clone().addScaledVector(a, cut), p1 = v[i].clone().addScaledVector(b, cut);
      const bis = a.clone().add(b).normalize();
      const c = v[i].clone().addScaledVector(bis, r / Math.sin(ang / 2));
      const a0 = Math.atan2(p0.y - c.y, p0.x - c.x);
      let da = Math.atan2(p1.y - c.y, p1.x - c.x) - a0;
      while (da > Math.PI) da -= 2 * Math.PI;
      while (da < -Math.PI) da += 2 * Math.PI;
      const n = Math.max(6, Math.ceil(Math.abs(da) * r / 0.25));
      for (let k = 0; k <= n; k++) out.push(new Vector2(c.x + r * Math.cos(a0 + da * k / n), c.y + r * Math.sin(a0 + da * k / n)));
    }
    out.push(v[v.length - 1].clone());
    return new Path(resample(out, 0.2));
  }
  /** Position on the path; straight on past both ends. */
  at(s, out = new Vector2()) {
    const { p, d } = this, n = p.length;
    if (s <= 0) return out.copy(p[0]).addScaledVector(p[1].clone().sub(p[0]).normalize(), s);
    if (s >= this.length) return out.copy(p[n - 1]).addScaledVector(p[n - 1].clone().sub(p[n - 2]).normalize(), s - this.length);
    let lo = 0, hi = n - 1;
    while (hi - lo > 1) { const m = (lo + hi) >> 1; if (d[m] <= s) lo = m; else hi = m; }
    return out.lerpVectors(p[lo], p[hi], (s - d[lo]) / (d[hi] - d[lo] || 1));
  }
  heading(s) { const a = this.at(s - 0.15), b = this.at(s + 0.15); return Math.atan2(b.x - a.x, -(b.y - a.y)); }
  /** Distance along the path of the point nearest to (x, z). */
  nearest(x, z) {
    let best = 1e9, s = 0;
    for (let i = 0; i < this.p.length; i++) { const q = this.p[i], e = (q.x - x) ** 2 + (q.y - z) ** 2; if (e < best) { best = e; s = this.d[i]; } }
    return s;
  }
}
export function resample(pts, step) {
  const d = [0];
  for (let i = 1; i < pts.length; i++) d.push(d[i - 1] + pts[i].distanceTo(pts[i - 1]));
  const L = d[d.length - 1], n = Math.max(1, Math.round(L / step)), out = [];
  let j = 0;
  for (let i = 0; i <= n; i++) {
    const s = L * i / n;
    while (j < pts.length - 2 && d[j + 1] < s) j++;
    out.push(new Vector2().lerpVectors(pts[j], pts[j + 1], Math.min(1, (s - d[j]) / (d[j + 1] - d[j] || 1))));
  }
  return out;
}

/** Motion with constant acceleration in each leg: legs = [{ t: seconds, a: m/s² }]. */
export class Motion {
  constructor(s0, v0, legs = []) {
    this.k = [{ t: 0, s: s0, v: v0, a: 0 }];
    for (const l of legs) this.add(l.t, l.a);
  }
  get end() { return this.k[this.k.length - 1]; }
  add(t, a) {
    if (t <= 1e-6) return this;
    const e = this.end; e.a = a;
    this.k.push({ t: e.t + t, s: e.s + e.v * t + a * t * t / 2, v: Math.max(0, e.v + a * t), a: 0 });
    return this;
  }
  hold(t) { return this.add(t, 0); }
  holdUntil(t) { return this.add(t - this.end.t, 0); }
  /** Reach speed v at |a|. */
  to(v, a = 2) { const e = this.end; return this.add(Math.abs(v - e.v) / a, Math.sign(v - e.v) * a); }
  /** Drive on, then brake at a, and stand still exactly at s. */
  stopAt(s, a = 2.4) {
    const e = this.end, brake = e.v * e.v / (2 * a), run = s - e.s - brake;
    if (run >= 0) { if (e.v > 0) this.hold(run / e.v); this.add(e.v / a, -a); }
    else if (e.v > 0) this.add(e.v / (e.v * e.v / (2 * (s - e.s))), -(e.v * e.v) / (2 * (s - e.s)));
    this.end.v = 0; this.end.s = s;
    return this;
  }
  /** Cover ds more metres at the present speed. */
  run(ds) { return this.hold(ds / this.end.v); }
  at(t) {
    const k = this.k; let i = 0;
    while (i < k.length - 1 && k[i + 1].t <= t) i++;
    const e = k[i], u = i === k.length - 1 ? t - e.t : t - e.t;
    return { s: e.s + e.v * u + e.a * u * u / 2, v: e.v + e.a * u, a: e.a };
  }
  /** Time at which distance s is reached. */
  when(s) {
    const k = this.k;
    for (let i = 0; i < k.length; i++) {
      const e = k[i], last = i === k.length - 1, ds = s - e.s;
      if (ds <= 0) return e.t;
      if (!last && k[i + 1].s < s) continue;
      if (Math.abs(e.a) < 1e-9) return e.v > 0 ? e.t + ds / e.v : Infinity;
      const D = e.v * e.v + 2 * e.a * ds;
      return D < 0 ? Infinity : e.t + (-e.v + Math.sqrt(D)) / e.a;
    }
    return Infinity;
  }
}
