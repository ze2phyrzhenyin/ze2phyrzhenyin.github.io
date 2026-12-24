import './toc.js';
import { days, line, shut, LESSONS } from './plan-data.js'; import { state, save, onChange, day as today } from './store.js';
const { t: C, names, sep, lang } = JSON.parse(document.getElementById('plan').textContent), form = document.querySelector('.plan-set'), grid = document.querySelector('.grid'), box = document.querySelector('.day'), o = { T: C.t, N: names, G: C.wordsGroups, sep };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])), date = d => new Date(d * 864e5), iso = d => date(d).toISOString().slice(0, 10), fmt = (d, f) => date(d).toLocaleDateString(lang, { timeZone: 'UTC', ...f }).replace(/(\d)(?=[\u4e00-\u9fff])/g, '$1 ').replace(/([\u4e00-\u9fff])(?=\d)/g, '$1 ').replace(/日(星期.)/, '日，$1');
const opt = () => state().opt.plan ??= { n: 21, start: today() }; let sel;
const key = (n, i, j) => `${n}.${i + 1}.${j + 1}`, count = (n, i, D) => D[i].filter((_, j) => state().done[key(n, i, j)]).length;
/** What a day is about, in a few characters. */
function short(d) { if (d.some(x => x.k === 'book')) return C.cell.book; const l = d.find(x => x.k === 'lessons'); if (l) { const a = l.ids.map(i => LESSONS.indexOf(i) + 1); return a.length > 1 ? `${a[0]}–${a[a.length - 1]}` : a[0]; } for (const k of ['go', 'hold', 'last', 'set', 'mixed']) if (d.some(x => x.k === k)) return C.cell[k]; return ''; }
function draw(focus) {
  const p = opt(), D = days(p.n, p.neph === 'no'), now = today() - p.start; if (sel == null || sel >= D.length) sel = Math.max(0, Math.min(D.length - 1, now));
  form.elements.n.value = p.n; form.elements.neph.value = p.neph ?? 'yes'; form.elements.start.value = iso(p.start);
  const pad = (date(p.start).getUTCDay() + 6) % 7;
  grid.innerHTML = C.week.map(w => `<span class="wd" aria-hidden="true">${esc(w)}</span>`).join('') + '<span></span>'.repeat(pad) + D.map((d, i) => { const c = count(p.n, i, D), x = date(p.start + i), full = c === d.length; return `<button type="button" class="cell${i === now ? ' is-today' : ''}${full ? ' is-done' : ''}${d.some(t => t.k === 'go' || t.k === 'hold') ? ' is-go' : ''}" data-i="${i}" aria-pressed="${i === sel}" aria-label="${esc(fmt(p.start + i, { weekday: 'long', day: 'numeric', month: 'long' }))}, ${esc(C.day.replace('{n}', i + 1))}, ${esc(C.doneOf.replace('{a}', c).replace('{b}', d.length))}"><b>${x.getUTCDate() === 1 || !i ? esc(fmt(p.start + i, { day: 'numeric', month: 'numeric' })) : x.getUTCDate()}</b><i>${esc(short(d))}</i><s style="--p:${c / d.length}"></s></button>`; }).join('');
  const last = p.start + D.length - 1, no = form.querySelector('.shut'); no.hidden = p.neph === 'no' || !shut(last); no.textContent = no.hidden ? '' : C.shut.replace('{d}', fmt(last, { weekday: 'long', day: 'numeric', month: 'long' }));
  const d = D[sel], c = count(p.n, sel, D);
  box.innerHTML = `<h3>${esc(fmt(p.start + sel, { weekday: 'long', day: 'numeric', month: 'long' }))}</h3><p class="day-n"><span>${esc(C.day.replace('{n}', sel + 1))}${sel === now ? `, ${esc(C.today)}`.replace(', ', lang.startsWith('zh') ? '，' : ', ') : ''}</span><span>${esc(C.doneOf.replace('{a}', c).replace('{b}', d.length))}</span></p><ul>${d.map((t, j) => `<li><input type="checkbox" id="k${j}" data-j="${j}"${state().done[key(p.n, sel, j)] ? ' checked' : ''}><label for="k${j}">${line(t, o)}</label></li>`).join('')}</ul>${Object.keys(state().done).length ? `<button type="button" class="wipe">${esc(C.wipe)}</button>` : ''}`;
  if (focus) document.querySelector(focus)?.focus({ preventScroll: true });
}
form.addEventListener('change', e => { const p = opt(); if (e.target.name === 'n') p.n = +e.target.value; else if (e.target.name === 'neph') p.neph = e.target.value; else if (e.target.value) p.start = Math.round(Date.parse(e.target.value + 'T00:00:00Z') / 864e5); sel = null; save(); });
form.addEventListener('submit', e => e.preventDefault());
grid.addEventListener('click', e => { const b = e.target.closest('.cell'); if (b) { sel = +b.dataset.i; draw(`.cell[data-i="${sel}"]`); if (matchMedia('(max-width:859px)').matches) box.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } });
grid.addEventListener('keydown', e => { const m = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key], b = e.target.closest('.cell'); if (!m || !b) return; e.preventDefault(); const i = Math.max(0, Math.min(days(opt().n).length - 1, +b.dataset.i + m)); sel = i; draw(`.cell[data-i="${i}"]`); });
box.addEventListener('change', e => { const j = e.target.dataset.j; if (j == null) return; const k = key(opt().n, sel, +j); e.target.checked ? state().done[k] = 1 : delete state().done[k]; save(); document.getElementById('k' + j)?.focus({ preventScroll: true }); });
box.addEventListener('click', e => { if (e.target.closest('.wipe') && confirm(C.wipeAsk)) { const s = state(); s.done = {}; s.q = {}; s.sets = []; save(); } });
onChange(() => draw()); draw();
