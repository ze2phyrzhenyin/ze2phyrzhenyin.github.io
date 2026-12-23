// AirPods section of the first page: one or two boxes, ticks (shared with the tutorial page through localStorage), folding.
const $$ = s => [...document.querySelectorAll(s)], root = document.documentElement, KEY = 'airpods-station';
let saved = {}; try { saved = JSON.parse(localStorage.getItem(KEY)) ?? {}; } catch { /* private mode */ } saved.done ??= {};
const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch { /* private mode */ } };
const boxes = n => { root.dataset.boxes = n; $$('button[data-boxes]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.boxes === n))); };
$$('button[data-boxes]').forEach(b => { b.onclick = () => { const y = b.getBoundingClientRect().top; saved.boxes = b.dataset.boxes; keep(); boxes(saved.boxes); scrollBy({ top: b.getBoundingClientRect().top - y, behavior: 'instant' }); }; });
boxes(saved.boxes === '2' ? '2' : '1');
$$('[data-ck]').forEach(c => { c.checked = !!saved.done[c.dataset.ck]; c.onchange = () => { if (c.checked) saved.done[c.dataset.ck] = 1; else delete saved.done[c.dataset.ck]; keep(); }; });
const all = $$('.kit>details'), btn = document.querySelector('[data-expand]');
const label = () => { btn.textContent = all.every(d => d.open) ? btn.dataset.on : btn.dataset.off; };
btn.onclick = () => { const o = !all.every(d => d.open); all.forEach(d => { d.open = o; }); label(); };
all.forEach(d => d.addEventListener('toggle', label));
const go = () => { const d = document.getElementById(location.hash.slice(1)); if (d?.matches('.kit>details')) { d.open = true; d.scrollIntoView(); } };
addEventListener('hashchange', go); document.addEventListener('click', e => { const a = e.target.closest('a[href^="#airpods-"]'); if (a && a.hash === location.hash) go(); }); go();
