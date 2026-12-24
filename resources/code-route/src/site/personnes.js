import { wire } from './quiz.js';
// The drawings follow the sliders.
import * as D from './draw.js';
const T = JSON.parse(document.getElementById('figs').textContent), l = document.documentElement.dataset.locale, f = (s, o) => s.replace(/\{(\w+)\}/g, (_, k) => o[k] ?? '');
const fill = i => i.style.setProperty('--p', (i.value - i.min) / (i.max - i.min) * 100 + '%');
for (const el of document.querySelectorAll('.fig')) {
  const k = el.dataset.fig, t = T[k], draw = el.querySelector('.draw'), out = n => el.querySelector(`[data-o="${n}"]`), val = n => +el.querySelector(`[name="${n}"]`).value;
  const show = {
    alcool() { const g = val('g'); draw.innerHTML = D.alcool(g, l, t); out('g').textContent = D.num(l, g, 2); out('mg').textContent = D.num(l, g / 2, Math.round(g * 100) % 2 ? 3 : 2); for (const w of ['all', 'young']) { const v = D.verdict(w, g); out(w).textContent = t[v]; out(w).dataset.v = v === 'zero' ? 'ok' : v; } out('gone').textContent = g ? f(t.gone, { a: D.num(l, g / 0.15, 1), b: D.num(l, g / 0.1, 1) }) : t.zero; },
    regard() { const v = val('v'), m = v / 3.6 * 5; draw.innerHTML = D.regard(v); out('v').textContent = v; out('m').textContent = f(t.out, { m: Math.round(m) }); out('n').textContent = f(t.cars, { n: Math.round(m / 4.06) }); },
    siege() { const h = val('h'), s = D.seatOf(h); draw.innerHTML = D.siege(h); out('h').textContent = h; out('k').textContent = t[s]; out('more').textContent = t[s + 'More']; },
    pneu() { const d = val('d'), s = d < 1.6 ? 'bad' : d < 3 ? 'soon' : 'ok'; draw.innerHTML = D.pneu(d, l); out('d').textContent = D.num(l, d, 1); out('k').textContent = t[s]; out('k').dataset.v = s === 'bad' ? 'fine' : 'ok'; },
    remorque() { const c = val('c'), r = val('t'); draw.innerHTML = D.remorque(c, r, l); out('cv').textContent = `${D.thousand(l, c)} kg`; out('tv').textContent = `${D.thousand(l, r)} kg`; out('k').textContent = t[D.licence(c, r)]; out('sum').textContent = r <= 750 ? t.small : f(t.sum, { n: D.thousand(l, c + r) }); },
  }[k];
  for (const i of el.querySelectorAll('input')) { fill(i); i.addEventListener('input', () => { fill(i); show(); }); }
  if (k === 'gestes') { // 110 a minute, then two breaths
    let raf, t0, set = 30; const go = el.querySelector('[data-go]'), stop = () => { cancelAnimationFrame(raf); raf = 0; go.textContent = t.beat; draw.innerHTML = D.gestes(0); };
    const tick = now => { const beat = 60 / 110, cycle = set * beat + 3, s = ((now - t0) / 1000) % cycle, n = Math.floor(s / beat), u = s / beat % 1; if (n < set) { draw.innerHTML = D.gestes(Math.sin(Math.PI * u) ** 2); out('c').textContent = f(t.push, { n: n + 1 }); } else { draw.innerHTML = D.gestes(0); out('c').textContent = t.breath; } raf = requestAnimationFrame(tick); };
    go.addEventListener('click', () => { if (raf) return stop(); go.textContent = t.stop; t0 = performance.now(); raf = requestAnimationFrame(tick); });
    for (const b of el.querySelectorAll('[data-kid]')) b.addEventListener('click', () => { set = +b.dataset.kid; t0 = performance.now(); for (const x of el.querySelectorAll('[data-kid]')) x.setAttribute('aria-pressed', x === b); });
  }
}
const QT = JSON.parse(document.getElementById('quiz-t').textContent); for (const f of document.querySelectorAll('.q')) wire(f, QT, { onAnswer: () => cover() });
// Beside a question that is still open the drawing would give the answer away.
const pairs = [...document.querySelectorAll('.pair')].map(p => [p.querySelector('.fig'), [...p.querySelectorAll('.q')]]), cover = () => { for (const [fig, qs] of pairs) fig.classList.toggle('is-away', qs.some(q => { if (q.classList.contains('is-done')) return false; const r = q.getBoundingClientRect(); return r.top < innerHeight * 0.72 && r.bottom > 90; })); };
let raf = 0; addEventListener('scroll', () => { raf ||= requestAnimationFrame(() => { raf = 0; cover(); }); }, { passive: true }); cover();
