// Drawings of the page "personnes", used by the build (first picture) and by the page (every move).
const n = (x, d = 1) => +x.toFixed(d), P = (...a) => a.map(v => typeof v === 'number' ? n(v) : v).join(' ');
const dot = (l, x, d) => { const s = x.toFixed(d); return l === 'en' ? s : l === 'fr' ? s.replace('.', ',') : s; };
export const num = (l, x, d = 0) => { const s = dot(l, x, d); return l === 'zh' ? s : s; };
export const thousand = (l, x) => String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g, l === 'en' ? ',' : '\u202f');

export const ALC = { max: 1.2, zones: { all: [0.5, 0.8], young: [0.2, 0.8] } };
export const verdict = (who, g) => g >= 0.8 ? 'crime' : g >= ALC.zones[who][0] ? 'fine' : g > 0 ? 'ok' : 'zero';
export function alcool(g, l, t) {
  const W = 560, x = v => 14 + v / ALC.max * (W - 28), lane = (k, y) => { const [a, b] = ALC.zones[k]; return `<text x="14" y="${y - 9}" class="lab">${t[k]}</text><path class="z-ok" d="M${P(x(0), y)}H${n(x(a))}v32H${n(x(0))}z"/><path class="z-fine" d="M${P(x(a), y)}H${n(x(b))}v32H${n(x(a))}z"/><path class="z-crime" d="M${P(x(b), y)}H${n(x(ALC.max))}v32H${n(x(b))}z"/><path class="needle" d="M${n(x(g))} ${y - 5}v42"/>`; };
  const ticks = (y, f) => [0, 0.2, 0.5, 0.8, 1.2].map(v => `<text x="${n(x(v))}" y="${y}" text-anchor="${v ? v === 1.2 ? 'end' : 'middle' : 'start'}">${f(v)}</text>`).join('');
  return `<svg viewBox="0 0 ${W} 196" role="img" aria-hidden="true">${ticks(20, v => num(l, v, v ? 1 : 0))}${lane('all', 58)}${lane('young', 130)}${ticks(188, v => num(l, v / 2, v ? 2 : 0))}</svg>`;
}
export function regard(v) {
  const m = v / 3.6 * 5, W = 560, k = 530 / 190, x = d => 18 + d * k, L = 4.06, cars = Math.floor(182 / L);
  return `<svg viewBox="0 0 ${W} 118" role="img" aria-hidden="true"><rect x="0" y="10" width="${W}" height="70" rx="3" class="tar"/><path d="M0 40H${W}" class="mid"/>${Array.from({ length: cars }, (_, i) => `<g class="${(i + 1) * L <= m + 0.5 ? 'pk in' : 'pk'}">${`<rect x="${n(x(i * L) + 1.4)}" y="66.5" width="${n(L * k - 2.8)}" height="9" rx="2.6"/>`}</g>`).join('')}<rect x="${n(x(0))}" y="42" width="${n(m * k)}" height="19" class="blind"/>${`<g transform="translate(${n(x(0) - L * k)} 51.5)"><rect x="0" y="-5" width="${n(L * k)}" height="10" rx="2.8" fill="#2f74ee"/><rect x="7.4" y="-3.8" width="2.2" height="7.6" rx=".8" fill="#0d2347"/></g>`}${[0, 50, 100, 150].map(d => `<path d="M${n(x(d))} 84v7" class="tk"/><text x="${n(x(d))}" y="109" text-anchor="middle">${d}</text>`).join('')}<text x="${W - 4}" y="109" text-anchor="end">m</text></svg>`;
}
/** Child on a car seat seen from the side, h in cm. */
export const seatOf = h => h < 83 ? 'back' : h < 150 ? 'seat' : 'belt';
export function siege(h) {
  const kind = seatOf(h), H = h * (kind === 'back' ? 1.5 : 1.86), cap = (pts, w, c) => `<path d="M${pts.map(p => P(...p)).join('L')}" class="${c}" stroke-width="${n(w)}"/>`;
  // bench of the car, facing right: headrest, back, cushion
  const car = `<g class="seat"><rect x="132" y="34" width="40" height="50" rx="14" transform="rotate(-12 152 59)"/><path d="M140 104c-2-12 6-20 18-21 13-1 22 6 25 19l28 128c2 10-4 18-14 19l-24 1c-9 0-15-5-17-14z"/><path d="M178 226c34-9 76-11 112-8 14 2 20 10 20 22 0 14-8 23-22 25-34 5-72 6-106 4-14-1-21-9-21-21 0-12 6-19 17-22z"/></g><path class="floor" d="M120 318H470"/>`;
  const head = kind === 'back' ? 14 + H * 0.045 : Math.max(18, H * 0.076), limb = kind === 'back' ? H * 0.098 : H * 0.062;
  if (kind === 'back') {
    // the shell leans on the bench, its high end toward the front of the car, the child looks backwards
    const s = H / 122, hip = [272, 193], neck = [hip[0] + 47 * s, hip[1] - 52 * s], hd = [neck[0] + 9 * s, neck[1] - head * 0.92], knee = [hip[0] - 25 * s, hip[1] - 17 * s], foot = [knee[0] - 15 * s, knee[1] + 17 * s];
    return `<svg viewBox="110 20 370 306" role="img" aria-hidden="true">${car}<path class="base" d="M206 224c30-8 92-9 124-2l-8-22H222z"/><path class="shell" d="M214 172c-5 20 6 40 30 44 34 5 66 2 84-12 26-22 45-62 55-112 3-15-14-24-26-13-10 38-26 70-50 88-22 12-48 12-66 0-9-7-23-6-27 5z"/><g class="kid"><circle cx="${n(hd[0])}" cy="${n(hd[1])}" r="${n(head)}"/>${cap([hip, neck], limb * 2.1, 'b')}${cap([hip, knee, foot], limb, 'b')}${cap([[neck[0] - 5, neck[1] + 12], [neck[0] - 24 * s, neck[1] + 32 * s]], limb * 0.8, 'arm2')}</g><path class="belt" d="M${P(neck[0] - 9, neck[1] + 3)}L${P(hip[0] - 1, hip[1] - 12)}L${P(hip[0] - 13, hip[1] - 1)}"/></svg>`;
  }
  const lift = kind === 'seat' ? 12 + 20 * (150 - h) / 67 : 0, y0 = 213 - lift, hip = [204 + limb * 1.05 + (kind === 'seat' ? 15 : 0), y0 - limb], sit = H * 0.375, neck = [hip[0] - sit * 0.24, hip[1] - sit], hd = [neck[0] + 2, neck[1] - head * 0.95], thigh = H * 0.235, knee = [hip[0] + thigh, hip[1] + 2], foot = [knee[0] + 7, Math.min(knee[1] + H * 0.235, 306)];
  const shell = kind === 'seat' ? `<path class="shell" d="M${P(hip[0] - 26, y0 + 9)}L${P(neck[0] - 26, neck[1] - 8)}q-3-${n(head * 2)} 13-${n(head * 2.3)}q12-1 13 11L${P(hip[0] - 1, y0 - 2)}H${n(hip[0] + thigh * 0.86)}q10 1 10 10v${n(lift * 0.6)}q0 7-9 8H${n(hip[0] - 10)}q-13-1-16-${n(12 + lift * 0.3)}z"/>` : '';
  const sh = [neck[0] + 6, neck[1] + 13];
  return `<svg viewBox="110 ${kind === 'belt' ? n(Math.min(20, hd[1] - head - 8)) : 20} 370 306" role="img" aria-hidden="true">${car}${shell}<g class="kid"><circle cx="${n(hd[0])}" cy="${n(hd[1])}" r="${n(head)}"/>${cap([hip, neck], limb * 2, 'b')}${cap([hip, knee, foot], limb * 1.15, 'b')}${cap([sh, [sh[0] + H * 0.07, sh[1] + H * 0.15], [sh[0] + H * 0.19, sh[1] + H * 0.17]], limb * 0.85, 'arm2')}</g><path class="belt" d="M${P(neck[0] - 15, neck[1] - 6)}L${P(sh[0] + 3, sh[1] - 4)}L${P(hip[0] + 13, hip[1] - 3)}M${P(hip[0] - 12, hip[1] + 5)}L${P(hip[0] + 15, hip[1] - 4)}"/></svg>`;
}
export function pneu(mm, l) {
  const k = 13, top = 118 - mm * k, blocks = [[20, 128], [156, 256], [284, 384], [412, 520]]; let d = `M20 176V${n(top)}`;
  blocks.forEach(([a, b], i) => { d += `H${b}`; if (blocks[i + 1]) { const c = blocks[i + 1][0], y = 118; d += `V${y}H${b + 7}v${n(-1.6 * k)}H${c - 7}v${n(1.6 * k)}H${c}V${n(top)}`; } });
  if (mm <= 1.6) d = `M20 176V${n(top)}` + blocks.map(([, b], i) => blocks[i + 1] ? `H${b}V118H${b + 3}V${n(top)}H${blocks[i + 1][0] - 3}V118H${blocks[i + 1][0]}V${n(top)}` : `H${b}`).join('');
  d += 'V176z'; const y16 = 118 - 1.6 * k;
  return `<svg viewBox="0 0 560 190" role="img" aria-hidden="true"><path class="rub" d="${d}"/><path class="cord" d="M28 150H512M28 160H512"/><path class="mk" d="M8 ${n(y16)}H532"/><text x="536" y="${n(y16 + 5)}">${num(l, 1.6, 1)}</text></svg>`;
}
export const licence = (c, t) => t > 3500 ? 'over' : t <= 750 || c + t <= 3500 ? 'B' : c + t <= 4250 ? 'B96' : 'BE';
export function remorque(c, t, l) {
  const x = v => 10 + v / 7000 * 540; return `<svg viewBox="0 0 560 110" role="img" aria-hidden="true"><rect x="10" y="34" width="${n(x(c) - 10)}" height="38" fill="#1c5bd0"/><rect x="${n(x(c))}" y="34" width="${n(x(c + t) - x(c))}" height="38" class="trl"/>${[3500, 4250].map(v => `<path class="lim" d="M${n(x(v))} 24V82"/><text x="${n(x(v))}" y="${v === 3500 ? 16 : 102}" text-anchor="middle">${thousand(l, v)}</text>`).join('')}</svg>`;
}
export function gestes(p) { // p: 0 released … 1 pressed
  const d = 15 * p; return `<svg viewBox="0 0 560 200" role="img" aria-hidden="true"><path class="body" d="M40 168C44 128 96 118 150 ${n(116 + d * 0.3)}C186 ${n(114 + d)} 214 ${n(114 + d)} 250 ${n(116 + d * 0.3)}C330 122 400 134 520 146V176H40z"/><circle class="body" cx="66" cy="136" r="27"/><g class="arm"><path d="M196 ${n(20 + d)}V${n(104 + d)}M212 ${n(20 + d)}V${n(104 + d)}"/><path d="M182 ${n(110 + d)}h46" stroke-width="17"/></g><path class="tk" d="M300 116h26M300 131h26M313 116v15"/><text x="334" y="129">5 cm</text></svg>`;
}
export function points(l, t) {
  const x = y => 46 + y * 158, Y = p => 214 - p * 15.5, step = a => { let d = `M${n(x(0))} ${n(Y(a[0]))}`; a.forEach((p, i) => { if (i) d += `H${n(x(i))}V${n(Y(p))}`; }); return d + `H${n(x(3) + 24)}`; };
  return `<svg viewBox="0 0 560 262" role="img" aria-label="${t.plain}: 6, 8, 10, 12. ${t.aac}: 6, 9, 12."><g class="grid">${[0, 6, 12].map(p => `<path d="M46 ${n(Y(p))}H544"/><text x="36" y="${n(Y(p) + 5)}" text-anchor="end">${p}</text>`).join('')}</g><path class="aac" d="${step([6, 9, 12, 12])}"/><path class="plain" d="${step([6, 8, 10, 12])}"/><text class="t-a" x="${n(x(1) + 10)}" y="${n(Y(9) - 9)}">${t.aac}</text><text class="t-p" x="${n(x(1) + 10)}" y="${n(Y(8) + 22)}">${t.plain}</text>${[0, 1, 2, 3].map(i => `<text x="${n(x(i))}" y="246" text-anchor="${i ? 'middle' : 'start'}">${i ? t.year.replace('{n}', i) : t.start}</text>`).join('')}</svg>`;
}
// Warning lamps, drawn after the ISO 2575 symbols.
const L = (d, more = '') => `<svg viewBox="0 0 48 32" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/>${more}</g></svg>`;
export const LAMP = {
  oil: L('M8 14h5l3-3h9l3 4 9-5 2 3-10 11H14v-8M20 11V7m-4 0h8', '<path d="M41 19c2 3 2 5 0 5s-2-2 0-5z" fill="currentColor"/>'), temp: L('M24 5v15M24 8h5M24 13h5M8 25c3-2 5 2 8 0s5 2 8 0 5 2 8 0 5 2 8 0', '<circle cx="24" cy="21" r="2.6" fill="currentColor"/>'),
  battery: L('M8 9h32v17H8zM13 9V5h5v4M30 9V5h5v4M13 16h6M29 16h6M32 13v6'), brake: L('M10 6a14 14 0 0 0 0 20M38 6a14 14 0 0 1 0 20M24 10v8M24 22v.5', '<circle cx="24" cy="16" r="10.5"/>'), belt: L('M19 26l4-14M16 27h16l-2-8M18 14l13 12', '<circle cx="25" cy="7" r="3.4"/>'),
  abs: `<svg viewBox="0 0 48 32" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2.2"><path d="M9 6a14 14 0 0 0 0 20M39 6a14 14 0 0 1 0 20" stroke-linecap="round"/><circle cx="24" cy="16" r="11"/></g><text x="24" y="20" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">ABS</text></svg>`, engine: L('M12 13h5l3-3h9v3h5l3 3v8h-4l-3 3H17l-3-3h-2zM8 14v9M41 15v8M24 10V7M20 7h8'), tyre: L('M14 6c-5 6-5 13 1 18h18c6-5 6-12 1-18M15 24l-1 3M21 24v3M27 24v3M33 24l1 3M24 10v7M24 20.5v.4'),
  fogr: L('M28 7a9 9 0 0 0 0 18c6 0 6-18 0-18zM8 10h10M8 16h9M8 22h10M13 6c-3 4 3 6 0 10s3 6 0 10'), fogf: L('M20 7a9 9 0 0 1 0 18c-6 0-6-18 0-18zM40 10H30M40 16h-9M40 22H30M35 6c3 4-3 6 0 10s-3 6 0 10'), fuel: L('M13 26V7h12v19M11 26h16M16 11h6v5h-6zM25 13h3v9a2.5 2.5 0 0 0 5 0V13l-4-4'), heat: L('M8 20h4c0-12 9-12 9-3 0 4-3 5-3 2 0-13 14-13 14 0 0 3-3 2-3-2 0-9 9-9 9 3h3'),
  low: L('M20 7a9 9 0 0 1 0 18c-6 0-6-18 0-18zM40 13l-10-4M41 19l-10-4M40 25l-10-4'), high: L('M20 7a9 9 0 0 1 0 18c-6 0-6-18 0-18zM41 10H31M41 16H32M41 22H31'), side: L('M20 9a7 7 0 0 0 0 14c5 0 5-14 0-14zM28 9a7 7 0 0 1 0 14c-5 0-5-14 0-14zM5 10l5 2M4 16h5M5 22l5-2M43 10l-5 2M44 16h-5M43 22l-5-2'), turn: `<svg viewBox="0 0 48 32" aria-hidden="true"><path d="M20 6v6h-6v0 8h6v6L6 16zM28 6v6h6v8h-6v6l14-10z" fill="currentColor"/></svg>`,
};
export const LAMPS = { red: ['oil', 'temp', 'battery', 'brake', 'belt'], amber: ['engine', 'abs', 'tyre', 'fogr', 'fuel', 'heat'], green: ['low', 'side', 'fogf', 'turn'], blue: ['high'] };
