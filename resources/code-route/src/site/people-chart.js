// One dot for each candidate: days of preparation across, marks up. Drawn by the build and again in the browser at the real width.
export const TICKS = [1, 3, 7, 14, 30, 60, 120];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export function layout(P, W) {
  const phone = W < 640, r = phone ? 5 : 7.2, gap = r * 2 + (phone ? 1.6 : 2.4), L = phone ? 26 : 40, band = phone ? Math.round(W * 0.36) : 300, X0 = L + band + (phone ? 14 : 34), X1 = W - r - 4, lx = d => X0 + (X1 - X0) * Math.log(d) / Math.log(240), per = Math.floor(band / gap);
  const known = P.map((p, i) => ({ i, d: p[2], s: p[4], f: p[6] })), rows = [], at = []; let y = 26;
  const lay = list => {
    const un = list.filter(p => !p.d), kn = list.filter(p => p.d).sort((a, b) => a.d - b.d), lines = []; for (const p of kn) { const x = lx(p.d); let k = 0; while (lines[k] != null && x - lines[k] < gap) k++; lines[k] = x; p.k = k; p.x = x; }
    const n = Math.max(1, Math.ceil(un.length / per), lines.length), h = n * gap + (phone ? 7 : 10), top = y; un.forEach((p, j) => { at[p.i] = [L + r + (j % per) * gap, top + h / 2 + (Math.floor(j / per) - (Math.ceil(un.length / per) - 1) / 2) * gap]; }); for (const p of kn) at[p.i] = [p.x, top + h / 2 + (p.k - (lines.length - 1) / 2) * gap]; y += h; return [top, h];
  };
  for (let s = 40; s >= 30; s--) rows.push([s, ...lay(known.filter(p => p.s === s))]); y += phone ? 24 : 32; const none = lay(known.filter(p => p.s == null)); rows.push([null, ...none]);
  return { phone, r, L, band, X0, X1, lx, rows, at, H: y + (phone ? 58 : 64), base: y };
}
export function svg(P, W, C, sel = -1) {
  const o = layout(P, W), { rows, at, r, L, X0, X1, band, lx, H, base } = o, row = s => rows.find(q => q[0] === s), mid = q => q[1] + q[2] / 2, pass = row(35), yl = pass[1] + pass[2] + 0.5;
  const f = P.map((p, i) => p[6] && row(p[6]) && p[6] !== p[4] && (p[2] || i === sel) ? `<path class="was${i === sel ? ' is-sel' : ''}" d="M${at[i][0].toFixed(1)} ${at[i][1].toFixed(1)}V${mid(row(p[6])).toFixed(1)}"/><circle class="was${i === sel ? ' is-sel' : ''}" cx="${at[i][0].toFixed(1)}" cy="${mid(row(p[6])).toFixed(1)}" r="${(r * 0.55).toFixed(1)}"/>` : '').join('');
  return `<svg viewBox="0 0 ${W} ${H.toFixed(0)}" width="${W}" height="${H.toFixed(0)}" role="img" aria-label="${esc(C.alt)}"><text x="0" y="14">${esc(C.y)}</text>${rows.filter(q => q[0] && q[0] < 40 && q[0] !== 34).map(q => `<path class="rl" d="M${L} ${(q[1] + 0.5).toFixed(1)}H${W}"/>`).join('')}<path class="line" d="M${L} ${yl}H${W}"/><text class="lim" x="${(L + P.filter(p => p[4] === 35 && !p[2]).length * (r * 2 + 2.4) + 24).toFixed(0)}" y="${yl - 7}">${esc(C.line)}</text>
<text x="${L}" y="${rows[rows.length - 1][1] - 5}">${esc(C.noScore)}</text>${rows.filter(q => q[0]).map(q => `<text class="sc" x="${L - (o.phone ? 6 : 14)}" y="${(mid(q) + 5).toFixed(1)}" text-anchor="end">${q[0]}</text>`).join('')}<path class="ax" d="M${L} ${base + 4}H${L + band}M${X0} ${base + 4}H${X1}"/>${TICKS.filter(t => !o.phone || ![3, 14, 60].includes(t)).map(t => `<text x="${lx(t).toFixed(1)}" y="${base + 23}" text-anchor="middle">${t}</text>`).join('')}<text x="${L + band / 2}" y="${base + 23}" text-anchor="middle">${esc(C.none)}</text><text x="${X1}" y="${base + 44}" text-anchor="end">${esc(C.x)}</text>
${f}${P.map((p, i) => `<circle class="p ${p[5] === false ? 'ko' : 'ok'}${i === sel ? ' is-sel' : ''}" data-i="${i}" cx="${at[i][0].toFixed(1)}" cy="${at[i][1].toFixed(1)}" r="${p[5] === false ? r - 1 : r}"/>`).join('')}</svg>`;
}
export function person(p, C, lang, text) {
  const f = (s, o) => esc(s).replace(/\{(\w+)\}/g, (_, k) => o[k] ?? ''), bits = [p[4] != null ? f(C.score, { n: p[4] }) : esc(p[5] === false ? C.fail : C.pass), p[3] ? f(C.tries, { n: p[3] }) : '', p[6] ? f(C.first, { n: p[6] }) : '', p[2] ? f(C.days, { n: p[2] }) : ''].filter(Boolean);
  return `<p class="who">${esc(text)}</p><p class="bits"><b class="${p[5] === false ? 'ko' : 'ok'}">${bits[0]}</b>${bits.slice(1).map(b => `<span>${b}</span>`).join('')}<span>${p[0]}</span><span>${esc(C.langs[p[1]])}</span></p>`;
}
