// Plain SVG drawings used by the page builder (static) and by report.js (live). No DOM here.
import { WHEELS, beltPath, PHONE, LIMITS } from './corexy.js';
const r1 = n => Math.round(n * 100) / 100;
const pathOf = (k, x, y) => 'M' + beltPath(k, x, y, 15).pts.map(p => `${r1(p[0])} ${r1(-p[1])}`).join('L');
export const PLAN_BOX = '-128 -166 256 322';
// plan seen from above, motors at the top. only: 'A' | 'B' | null, n: number the wheels
export function plan(x, y, { only = null, n = false, label = {} } = {}) {
  const belts = only ? [only] : ['A', 'B'];
  let s = `<rect class="pl-fr" x="-115" y="-152" width="230" height="300" rx="2"/><rect class="pl-in" x="-95" y="-132" width="190" height="260"/>`;
  s += `<path class="pl-rail" d="M-105 112V-112M105 112V-112"/><rect class="pl-beam" x="-96" y="${r1(-(16.4 + y) - 8)}" width="192" height="16"/>`;
  if (!only) s += `<rect class="pl-ph" x="${PHONE.cx - PHONE.w / 2}" y="${-(PHONE.cy + PHONE.h / 2)}" width="${PHONE.w}" height="${PHONE.h}" rx="10"/>`;
  for (const k of belts) s += `<path class="pl-b pl-${k}" d="${pathOf(k, x, y)}"/>`;
  for (const k of belts) WHEELS(x, y).forEach(([a, b, sgn], i) => {
    const cx = k === 'A' ? a : -a, motor = i === 3;
    s += `<g class="pl-w${motor ? ' m' : sgn > 0 ? ' t' : ''} ${k}" transform="translate(${r1(cx)} ${r1(-b)})"><circle r="${n ? 8.4 : 5.6}"/>${motor && !n ? `<path class="pl-hand" d="M0 0V-5.6" transform="rotate(${r1((k === 'A' ? x + y : x - y) * 9)})"/>` : ''}${n ? `<text y="3.1">${String(i + 1).padStart(2, '0')}</text>` : ''}</g>`;
  });
  s += `<rect class="pl-cl" x="${r1(x - 10)}" y="${r1(-(16.4 + y) - 6)}" width="20" height="12" rx="1.5"/>`;
  if (label.A && belts.includes('A')) s += `<text class="pl-t" x="-47" y="-100">${label.A}</text>`;
  if (label.B && belts.includes('B')) s += `<text class="pl-t" x="47" y="-100">${label.B}</text>`;
  if (!only) s += `<circle class="pl-pen" cx="${r1(x)}" cy="${r1(-(y - 7.5))}" r="5"/>`;
  return s;
}
// section through the AirPods fixture: outlet height h above the insert, total gap t, both mm
export function section(h, t, T, f) {
  const k = 13, cx = 250, y0 = 150, top = y0, bot = y0 + 2.4 * k, dk = bot + 5 * k, g = t - 2.4 - h, out = top - h * k, mic = bot + g * k, w = 5 * k;
  return `<g class="sc"><path class="sc-bud" d="M${cx - 46} ${out} C${cx - 78} ${out - 22} ${cx - 92} ${out - 96} ${cx - 30} ${out - 112} C${cx + 60} ${out - 128} ${cx + 98} ${out - 52} ${cx + 46} ${out} Z"/><path class="sc-tip" d="M${cx - 46} ${out}L${cx - 30} ${out - 22}H${cx + 30}L${cx + 46} ${out}Z"/><rect class="sc-hole" x="${cx - 14}" y="${out - 60}" width="28" height="60"/>
<rect class="sc-pl" x="${cx - 190}" y="${top}" width="${190 - w}" height="${2.4 * k}"/><rect class="sc-pl" x="${cx + w}" y="${top}" width="${190 - w}" height="${2.4 * k}"/>
<rect class="sc-pad" x="${cx - w - 34}" y="${top - 12}" width="26" height="12" rx="4"/><rect class="sc-pad" x="${cx + w + 8}" y="${top - 12}" width="26" height="12" rx="4"/>
<rect class="sc-dk" x="${cx - 220}" y="${bot}" width="${220 - 11.5 * k}" height="${5 * k}"/><rect class="sc-dk" x="${cx + 11.5 * k}" y="${bot}" width="${220 - 11.5 * k}" height="${5 * k}"/>
<path class="sc-mic" d="M${cx - 40} ${mic}h80v${Math.max(40, 330 - mic)}h-80z"/><path class="sc-mesh" d="M${cx - 34} ${mic}h68"/>
<path class="sc-wave" d="M${cx - 12} ${(out + mic) / 2 - 8}q12 8 24 0M${cx - 18} ${(out + mic) / 2 + 2}q18 11 36 0"/>
<path class="sc-dim" d="M${cx + 250} ${out}V${mic}M${cx + 240} ${out}h20M${cx + 240} ${mic}h20"/><path class="sc-ref" d="M${cx + 50} ${out}H${cx + 238}M${cx + 44} ${mic}H${cx + 238}"/>
<text x="${cx + 266}" y="${(out + mic) / 2 + 6}" class="big">${f(t)} mm</text><text x="${cx - 226}" y="${top + 20}" text-anchor="end">${T.plate}</text><text x="${cx - 226}" y="${bot + 38}" text-anchor="end">${T.deck}</text>
<text x="${cx - 100}" y="${out - 62}" text-anchor="end">${T.bud}</text><text x="${cx + 52}" y="${mic + 78}">${T.mic}</text></g>`;
}
// A_stereo.wav: noise, sweep, tone per channel. Log frequency 100 Hz to 10 kHz
export function signal(T) {
  const X = t => 70 + t / 15 * 590, lane = [20, 170], H = 120, Y = (l, hz) => lane[l] + H - Math.log(hz / 100) / Math.log(100) * H; let s = '';
  [T.l, T.r].forEach((n, l) => {
    const o = l * 7; s += `<rect class="sg-bg" x="70" y="${lane[l]}" width="590" height="${H}"/>`;
    for (const hz of [100, 1000, 10000]) s += `<path class="sg-gr" d="M70 ${Y(l, hz)}H660"/><text x="64" y="${Y(l, hz) + 4}" text-anchor="end">${hz >= 1000 ? hz / 1000 + 'k' : hz}</text>`;
    s += `<rect class="sg-n" x="${X(1 + o)}" y="${Y(l, 8000)}" width="${X(1.2) - X(0)}" height="${Y(l, 150) - Y(l, 8000)}"/><path class="sg-s" d="M${X(2.5 + o)} ${Y(l, 150)}L${X(5.5 + o)} ${Y(l, 8000)}"/><path class="sg-s" d="M${X(5.8 + o)} ${Y(l, 1000)}H${X(6.8 + o)}"/>`;
    s += `<text class="nm" x="${l ? 78 : 652}" y="${lane[l] + 18}" text-anchor="${l ? 'start' : 'end'}">${n}</text>`;
    s += `<text x="${X(1 + o)}" y="${lane[l] + H + 14}">${T.noise}</text><text x="${X(3.1 + o)}" y="${lane[l] + H + 14}" class="${l ? '' : ''}">${T.sweep}</text><text x="${X(5.8 + o)}" y="${Y(l, 1000) - 7}">${T.tone}</text>`;
  });
  for (let t = 0; t <= 15; t++) s += `<path class="sg-tk" d="M${X(t)} 318v${t % 5 ? 4 : 8}"/>${t % 5 ? '' : `<text x="${X(t)}" y="340" text-anchor="middle">${t}</text>`}`;
  return s + '<path class="sg-tk" d="M70 318H660"/>';
}
export { LIMITS, PHONE, beltPath };
