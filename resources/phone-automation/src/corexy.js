// CoreXY geometry shared by the 3D scene and the plan drawing. Head position (x, y) is the stylus offset from the CAD pose, mm.
export const LIMITS = { x0: -54.55, x1: 54.55, y0: -123.547, y1: 75.547 };              // 05_Check: the slider stays on its rail
export const PHONE = { w: 71.6, h: 147.6, t: 7.8, cx: -4.2, cy: -11.3, z0: -12.5 };      // iPhone 15 without buttons or camera bump
const GX = 59.6, GY = 108, top = PHONE.cy + PHONE.h / 2 - 22;                            // area of the 5 x 9 page, illustrative
export const cells = Array.from({ length: 45 }, (_, i) => ({ x: PHONE.cx - GX / 2 + GX / 5 * (i % 5 + .5), y: top - GY / 9 * (Math.floor(i / 5) + .5), w: GX / 5, h: GY / 9 }));
const R = 6.4;
// Belt A, lower layer, from the clamp's left side: wheels in the order of REX_belts_A4.pdf. +1 turns counter-clockwise. Belt B mirrors it.
export const WHEELS = (x, y) => [[-92.1, 10.1 + y, 1], [-105, -137.5, -1], [-105, 118.5, -1], [-47.5, 130.5, 1], [-105, 142.5, -1], [105, 142.5, -1], [105, 23 + y, -1]];
export function beltPath(k, x, y, stepDeg = 15) {
  const m = k === 'A' ? 1 : -1, W = WHEELS(x, y), hx = x * m, start = [hx - 10, 16.4 + y], end = [hx + 10, 16.4 + y];
  const nodes = [{ c: start, r: 0, s: 0 }, ...W.map(([a, b, s]) => ({ c: [a, b], r: R, s })), { c: end, r: 0, s: 0 }];
  const pts = [], deg = Math.PI / 180;
  // common tangent between consecutive circles, signed radii (left normal)
  const tan = nodes.slice(1).map((b, i) => {
    const a = nodes[i], dx = b.c[0] - a.c[0], dy = b.c[1] - a.c[1], D = Math.hypot(dx, dy), ra = a.r * a.s, rb = b.r * b.s, th = Math.atan2(dy, dx) + Math.asin((rb - ra) / D) * -1;
    const n = [Math.sin(th), -Math.cos(th)]; return { th, p: [a.c[0] + n[0] * ra, a.c[1] + n[1] * ra], q: [b.c[0] + n[0] * rb, b.c[1] + n[1] * rb] };
  });
  pts.push(tan[0].p);
  for (let i = 0; i < tan.length; i++) {
    pts.push(tan[i].q); const nx = tan[i + 1]; if (!nx) break;
    const w = nodes[i + 1]; let d = (nx.th - tan[i].th) % (2 * Math.PI); if (w.s > 0 && d < 0) d += 2 * Math.PI; if (w.s < 0 && d > 0) d -= 2 * Math.PI;
    const n = Math.max(1, Math.ceil(Math.abs(d) / (stepDeg * deg)));
    for (let j = 1; j <= n; j++) { const t = tan[i].th + d * j / n; pts.push([w.c[0] + Math.sin(t) * w.r * w.s, w.c[1] - Math.cos(t) * w.r * w.s]); }
  }
  const len = [0]; for (let i = 1; i < pts.length; i++) len[i] = len[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  return { pts: m < 0 ? pts.map(p => [-p[0], p[1]]) : pts, len };
}
