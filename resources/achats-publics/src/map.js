// France from elevation profiles (map/ridges.py), one square per tender above its town.
const n0 = .7256077650, F = 11754255.426, XS = 700000, YS = 12655612.050, E = .0818191910428;
const l93 = (lon, lat) => { const p = lat * Math.PI / 180, s = E * Math.sin(p), t = Math.log(Math.tan(Math.PI / 4 + p / 2) * ((1 - s) / (1 + s)) ** (E / 2)), r = F * Math.exp(-n0 * t), a = n0 * (lon - 3) * Math.PI / 180; return [XS + r * Math.sin(a), YS - r * Math.cos(a)]; };
export function drawMap(cv, R, posts, by, W, H) {
  const dpr = Math.min(2, devicePixelRatio || 1), g = cv.getContext('2d'); cv.width = W * dpr; cv.height = H * dpr; g.scale(dpr, dpr); g.clearRect(0, 0, W, H);
  const PT = 52 * Math.PI / 180, sp = Math.sin(PT), cp = Math.cos(PT), DI = 26, EX = 1.5 / 420; let S = 1, CX = 0, CY = 0;
  const pr = (e, n, z) => { const X = (e - 670000) / 1e5, Y = (n - 6580000) / 1e5, k = S * DI / (DI + Y * cp - z * sp); return [CX + X * k, CY - (Y * sp + z * cp) * k]; };
  { let a = 9, b = -9, c = 9, d = -9; for (const [n, segs] of R.rows) for (const [i0, hs] of segs) for (const i of [0, hs.length - 1]) { const [x, y] = pr(R.x0 + (i0 + i) * R.dx, n, 0); a = Math.min(a, x); b = Math.max(b, x); c = Math.min(c, y); d = Math.max(d, y); } // fill the box
    const m = W < 560 ? 12 : 34; S = Math.min((W - 2 * m) / (b - a), (H - 30) / (d - c)); CX = (W - (a + b) * S) / 2; CY = 18 - c * S; }
  for (const [n, segs] of R.rows) for (const [i0, hs] of segs) {
    const p = hs.map((h, i) => pr(R.x0 + (i0 + i) * R.dx, n, Math.max(h, 0) * EX)), a = pr(R.x0 + i0 * R.dx, n - 6000, 0), b = pr(R.x0 + (i0 + hs.length - 1) * R.dx, n - 6000, 0);
    g.beginPath(); p.forEach((q, i) => i ? g.lineTo(...q) : g.moveTo(...q)); g.lineTo(...b); g.lineTo(...a); g.closePath(); g.fillStyle = '#000'; g.fill(); g.lineWidth = .9; g.lineJoin = 'round';
    for (let i = 1; i < p.length; i++) { const t = Math.min(1, ((hs[i] + hs[i - 1]) / 420) ** .62), c = [52, 64, 70].map((v, k) => Math.round(v + ([128, 142, 150][k] - v) * t)); g.strokeStyle = `rgb(${c})`; g.beginPath(); g.moveTo(...p[i - 1]); g.lineTo(...p[i]); g.stroke(); } }
  const hAt = (e, n) => { const r = R.rows.reduce((a, b) => Math.abs(b[0] - n) < Math.abs(a[0] - n) ? b : a), i = Math.round((e - R.x0) / R.dx); for (const [o, hs] of r[1]) if (i >= o && i < o + hs.length) return hs[i - o]; return 0; };
  const q = W < 560 ? 6 : 9, st = q + (W < 560 ? 2 : 3);
  const at = posts.map(p => { let x, y; if (p[1] === null) { x = CX - S * 4.3; y = CY + S * 2.1; } else { const [e, n] = l93(p[1], p[2]); [x, y] = pr(e, n, hAt(e, n) * EX); }
    const ids = [...p[3]].sort((a, b) => (by.get(b).v === 'S') - (by.get(a).v === 'S')), cols = ids.length > 8 ? 4 : ids.length > 2 ? 3 : ids.length, rows = Math.ceil(ids.length / cols); return { x, y, ids, cols, w: cols * st, h: rows * st }; });
  for (let n = 0; n < 40; n++) for (const a of at) for (const b of at) if (a !== b && a.ids.length <= b.ids.length && Math.abs(a.x - b.x) < (a.w + b.w) / 2 + 5 && a.y > b.y - b.h - 5 && a.y - a.h < b.y + 5) a.x += a.x < b.x ? -1 : 1; // neighbours do not cover each other
  return at.map(({ x, y, ids, cols, w, h }) => {
    g.fillStyle = '#000'; g.fillRect(x - w / 2 - 2, y - h - 3, w + 3, h + 5); g.fillStyle = '#eef1f1'; g.fillRect(x - w / 2, y, w - (st - q), 1.5);
    ids.forEach((id, k) => { const t = by.get(id); g.fillStyle = t.v === 'S' ? '#ffcb2e' : t.v === 'N' ? '#59646a' : '#d5dbdd'; g.fillRect(x - w / 2 + (k % cols) * st, y - st - Math.floor(k / cols) * st + 1, q, q); });
    return { x: x - w / 2 - 6, y: y - h - 8, w: w + 12, h: h + 14 }; }); }
