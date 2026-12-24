import './toc.js'; import { svg, layout, person } from './people-chart.js';
const { p: P, C, first } = JSON.parse(document.getElementById('people').textContent), plot = document.querySelector('.plot'), one = document.querySelector('.one'), lang = document.documentElement.dataset.locale, chips = [...document.querySelectorAll('.chips button')]; let sel = first, W = 0, at; const F = { l: '', t: '' };
const inF = i => (!F.l || P[i][1] === F.l) && (!F.t || P[i][7] === F.t);
function draw() { W = Math.round(plot.clientWidth); at = layout(P, W).at; plot.innerHTML = svg(P, W, C, sel); dim(); }
function dim() { for (const c of plot.querySelectorAll('.p')) c.classList.toggle('is-dim', !inF(+c.dataset.i)); }
function pick(i) { if (i === sel || i < 0) return; sel = i; for (const e of plot.querySelectorAll('.is-sel')) e.classList.remove('is-sel'); const c = plot.querySelector(`[data-i="${i}"]`); c.classList.add('is-sel'); draw(); one.innerHTML = person(P[i], C, lang, P[i][8]); }
/** The dot nearest to the pointer, so that small dots are easy to hit. */
function near(e) { const b = plot.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top; let m = -1, d = 26 ** 2; at.forEach(([u, v], i) => { const k = (u - x) ** 2 + (v - y) ** 2; if (k < d && inF(i)) { d = k; m = i; } }); return m; }
plot.addEventListener('pointermove', e => { if (e.pointerType !== 'touch') pick(near(e)); }); plot.addEventListener('click', e => pick(near(e)));
document.querySelector('.next').addEventListener('click', () => { for (let k = 1; k <= P.length; k++) { const i = (sel + k) % P.length; if (inF(i)) return pick(i); } });
for (const b of chips) b.addEventListener('click', () => { const { g, v } = b.dataset; if (g === 'l' && !v) F.l = F.t = ''; else F[g] = F[g] === v ? '' : v; for (const c of chips) c.setAttribute('aria-pressed', c.dataset.v ? F[c.dataset.g] === c.dataset.v : !F.l && !F.t); dim(); if (!inF(sel)) document.querySelector('.next').click(); });
new ResizeObserver(() => { if (Math.round(plot.clientWidth) !== W) draw(); }).observe(plot); draw();
