/** Curvature-limited drive along a Path. Speeds in m/s. stops: [{ s: front bumper position, until: earliest time to leave, min: seconds standing }] */
export class Drive {
  constructor(path, { from = 0, to = path.length + 12, v0 = 8, vmax = 8.3, lat = 2.4, acc = 1.9, dec = 2.6, front = 0.8, start = 0, stops = [], limits = [] } = {}) {
    this.path = path; this.start = start; const ds = 0.2, n = Math.ceil((to - from) / ds), S = this.S = new Float64Array(n + 1), v2 = new Float64Array(n + 1);
    for (let i = 0; i <= n; i++) {
      const s = S[i] = from + i * ds, c = s - front; // the front axle feels the bend
      let v = vmax; for (const l of limits) if (s >= l.from && s <= l.to) v = Math.min(v, l.v);
      if (c > 1 && c < path.length - 1) { let d = path.heading(c + 0.8) - path.heading(c - 0.8); d = Math.abs(Math.atan2(Math.sin(d), Math.cos(d))) / 1.6; if (d > 1e-3) v = Math.min(v, Math.sqrt(lat / d)); }
      v2[i] = v * v;
    }
    const halt = new Map(); for (const h of stops) { const i = Math.round((h.s - from) / ds); if (i >= 0 && i <= n) { v2[i] = 0; halt.set(i, h); } }
    v2[0] = Math.min(v2[0], v0 * v0);
    for (let i = n - 1; i >= 0; i--) v2[i] = Math.min(v2[i], v2[i + 1] + 2 * dec * ds);
    for (let i = 1; i <= n; i++) v2[i] = Math.min(v2[i], v2[i - 1] + 2 * acc * ds);
    const T = this.T = new Float64Array(n + 1), V = this.V = new Float64Array(n + 1); this.wait = [];
    for (let i = 0; i <= n; i++) V[i] = Math.sqrt(v2[i]);
    T[0] = start;
    const K = this.K = [[T[0], S[0], V[0]]];
    for (let i = 1; i <= n; i++) {
      const m = (V[i] + V[i - 1]) / 2; T[i] = T[i - 1] + ds / Math.max(m, 0.05); K.push([T[i], S[i], V[i]]);
      const h = halt.get(i); if (h) { const go = Math.max(T[i] + (h.min ?? 0), h.until ?? 0); this.wait.push([T[i], go]); if (go > T[i]) { T[i] = go; K.push([go, S[i], 0]); } }
    }
    this.end = T[n];
  }
  at(t) {
    const K = this.K; if (t <= K[0][0]) return { s: K[0][1] + (t - K[0][0]) * K[0][2], v: K[0][2], a: 0 };
    let lo = 0, hi = K.length - 1; if (t >= K[hi][0]) return { s: K[hi][1] + (t - K[hi][0]) * K[hi][2], v: K[hi][2], a: 0 };
    while (hi - lo > 1) { const m = (lo + hi) >> 1; if (K[m][0] <= t) lo = m; else hi = m; }
    const [t0, s0, v0] = K[lo], [t1, s1, v1] = K[hi], h = t1 - t0, u = (t - t0) / (h || 1), a = (v1 - v0) / (h || 1);
    return { s: h ? s0 + (s1 - s0) * (v0 + v1 > 1e-6 ? (v0 * u + (v1 - v0) * u * u / 2) / ((v0 + v1) / 2) : u) : s1, v: v0 + (v1 - v0) * u, a };
  }
  /** First time the front bumper reaches s. */
  when(s) { const { S, K } = this; if (s <= S[0]) return K[0][0]; for (let i = 1; i < K.length; i++) if (K[i][1] >= s) { const [t0, s0] = K[i - 1], [t1, s1] = K[i]; return s1 === s0 ? t1 : t0 + (t1 - t0) * (s - s0) / (s1 - s0); } return Infinity; }
}
