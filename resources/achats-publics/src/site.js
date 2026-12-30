import RIDGES from '../data/ridges.json';
import { drawMap } from './map.js';
const D = JSON.parse(document.getElementById('data').textContent), L = D.ui, T = D.t, $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)], root = document.documentElement, by = new Map(T.map(t => [t.id, t]));
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, wide = matchMedia('(min-width: 1000px)');
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
/* ---------- days left, counted in Paris ---------- */
const paris = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Paris', year: 'numeric', month: '2-digit', day: '2-digit' });
const left = t => (Date.parse(t.due.slice(0, 10) + 'T00:00Z') - Date.parse(paris.format(new Date()) + 'T00:00Z')) / 864e5, over = t => Date.now() > Date.parse(t.due + ':00+01:00');
const days = t => { if (over(t)) return `<b class="off">${L.closed}</b>`; const n = left(t); return n < 1 ? `<b class="now">${L.today}</b>` : `<b>${L.left ? `<small>${L.left}</small>` : ''}<span>${n}</span><small>${n === 1 ? L.day : L.days}</small></b>`; };
const fill = () => $$('[data-left]').forEach(e => { const t = by.get(+e.dataset.left); e.innerHTML = days(t); e.closest('.item, .pick')?.classList.toggle('is-over', over(t)); });
fill(); setInterval(fill, 6e4); $$('.when-l li').forEach(li => li.classList.toggle('is-over', Date.now() > Date.parse(li.dataset.due + ':00+01:00')));
if (D.top.every(id => over(by.get(id)))) $('.stage > .lab').textContent = L.over;
$$('a[data-id]').forEach(a => { a.href = '#t' + a.dataset.id; a.removeAttribute('target'); a.removeAttribute('rel'); }); // without this script they lead to the official notice
$$('.langs a').forEach(a => a.addEventListener('click', () => { a.href = a.getAttribute('href').split(/[?#]/)[0] + location.search + location.hash; }));
{ // the row of next deadlines: open tenders that suit a partner
  const row = $('.next .row'), items = $$('.item', row); items.forEach(i => i.hidden = true); items.filter(i => !over(by.get(+i.dataset.id))).slice(0, 6).forEach(i => i.hidden = false); if (!items.some(i => !i.hidden)) $('.next').hidden = true;
  const grid = $('.grid'); $$('.item', grid).filter(i => over(by.get(+i.dataset.id))).forEach(i => grid.append(i)); }
/* ---------- views and address ---------- */
const views = $$('[data-view]'), nav = $$('nav [data-to]'); let view = '', opened = null, depth = 0, stage = null, scroll = {}; const spots = {};
function show(v, keep) {
  if (v === view) return; if (view) scroll[view] = scrollY; view = v; views.forEach(e => e.classList.toggle('on', e.dataset.view === v)); nav.forEach(a => a.dataset.to === v ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')); root.dataset.at = v;
  const cur = nav.find(a => a.dataset.to === v), n = cur?.parentElement; if (n && n.scrollWidth > n.clientWidth) n.scrollTo({ left: cur.offsetLeft - n.clientWidth / 2 + cur.offsetWidth / 2, behavior: calm ? 'auto' : 'smooth' });
  scrollTo(0, keep ? scroll[v] || 0 : 0); stage?.show(v === 'top' || !!opened); if (v === 'map') map(); }
function route(first) {
  const h = location.hash.slice(1), m = /^t(\d+)$/.exec(h);
  if (m && by.has(+m[1])) { if (!view) show('top'); open(+m[1]); return; }
  if (opened) shut(); show(views.some(e => e.dataset.view === h) ? h : 'top', !first); }
addEventListener('hashchange', () => route()); addEventListener('popstate', () => { depth = Math.max(0, depth - 1); });
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"], a[data-id]'); if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return; if (a.classList.contains('skip')) return; e.preventDefault();
  const to = a.dataset.id ? 't' + a.dataset.id : a.getAttribute('href').slice(1); if (a.dataset.id) spots.from = a; if (location.hash.slice(1) === to) return; if (a.dataset.id && !opened) depth = 1; location.hash = to || 'top'; });
/* ---------- one tender ---------- */
const sheet = $('.sheet'), body = $('.sheet .txt'), pic = $('.sheet .pic'), TOP = D.top; let trap = null;
const order = () => TOP.includes(opened) && view === 'top' ? TOP : view === 'all' ? $$('.grid .item:not([hidden])').map(i => +i.dataset.id) : view === 'map' ? $$('.town .item').map(i => +i.dataset.id) : T.map(t => t.id);
function open(id) {
  const t = by.get(id), was = opened, f = L.f, i = TOP.indexOf(id), live = !!stage && i >= 0 && !stage.state.dead; opened = id;
  const row = (k, v) => v ? `<dt>${k}</dt><dd>${v}</dd>` : '';
  body.innerHTML = `<p class="v v-${t.v}">${L.v[t.v]}</p><h2 id="sheet-h">${root.dataset.locale === 'zh' ? esc(t.t).split(/(?<=，)/).map(x => `<span class="w">${x}</span>`).join('') : esc(t.t)}</h2><p class="who">${esc(t.b)}</p><p class="when">${days(t)}<span>${esc(t.w)}</span></p>
<dl>${row(f.money, esc(t.m || L.amount))}${row(f.what, esc(t.c))}${row(f.tip, esc(t.a))}</dl>
${t.q ? `<div class="ask"><h3>${f.q}</h3><p lang="fr">${esc(t.q)}</p>${t.qt ? `<p class="tr">${esc(t.qt)}</p>` : ''}</div>` : ''}
<p class="act"><a class="go" href="${esc(t.l[0])}" target="_blank" rel="noopener noreferrer">${L.open}</a>${t.q ? `<button type="button" data-copy="${esc(t.q)}">${L.copyq}</button>` : ''}</p>
<dl class="sm">${row(f.ref, esc(t.r))}${row(f.name, `<span lang="fr">${esc(t.f)}</span>`)}${row(f.send, esc(t.s))}${t.l.length > 1 ? row(L.other, t.l.slice(1).map(u => `<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(new URL(u).hostname.replace('www.', ''))}</a>`).join('<br>')) : ''}</dl>`;
  body.scrollTop = 0; sheet.scrollTop = 0; sheet.classList.toggle('live', live); pic.innerHTML = live ? '' : `<img src="${D.base}m/${id}.${D.h[id]}.webp" width="960" height="720" alt="">`;
  const l = order(), at = l.indexOf(id), nb = (d, el) => { const n = l[(at + d + l.length) % l.length]; el.hidden = at < 0 || l.length < 2; el.dataset.id = n; el.href = '#t' + n; }; nb(-1, $('.prev', sheet)); nb(1, $('.nxt', sheet));
  if (!was) { trap = document.activeElement; spots.y = scrollY; root.classList.add('open'); sheet.hidden = false; $$('body > :not(.sheet):not(script):not(.cv)').forEach(e => e.inert = true); requestAnimationFrame(() => sheet.classList.add('in')); sheet.focus({ preventScroll: true }); }
  if (stage) { if (live) { lift(true); stage.show(true); stage.focus(i); } else { stage.focus(-1); lift(false); stage.show(false); } } }
function shut() {
  const id = opened; opened = null; sheet.classList.remove('in'); root.classList.remove('open'); $$('[inert]').forEach(e => e.inert = false); (spots.from?.isConnected ? spots.from : trap)?.focus?.({ preventScroll: true });
  if (stage && TOP.includes(id)) { stage.show(true); stage.focus(-1); setTimeout(() => { if (!opened) { lift(false); stage.show(view === 'top'); } }, calm ? 0 : 1000); } else stage?.show(view === 'top');
  setTimeout(() => { if (!opened) sheet.hidden = true; }, calm ? 0 : 350); }
const back = () => { if (!opened) return; if (depth > 0) { depth = 0; history.back(); } else { const v = view || 'top'; history.replaceState(null, '', '#' + v); shut(); show(v, true); } };
$('.x', sheet).addEventListener('click', back);
sheet.addEventListener('click', e => { const a = e.target.closest('.prev, .nxt'); if (!a) return; e.preventDefault(); e.stopPropagation(); history.replaceState(null, '', a.getAttribute('href')); open(+a.dataset.id); });
addEventListener('keydown', e => {
  const typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName);
  if (opened) { if (e.key === 'Escape') back(); else if (e.key === 'ArrowLeft' && !$('.prev', sheet).hidden) $('.prev', sheet).click(); else if (e.key === 'ArrowRight' && !$('.nxt', sheet).hidden) $('.nxt', sheet).click();
    else if (e.key === 'Tab') { const f = $$('a[href], button', sheet).filter(x => x.offsetParent), a = f[0], z = f.at(-1); if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } } }
  else if (e.key === '/' && !typing) { e.preventDefault(); if (view !== 'all') location.hash = 'all'; setTimeout(() => $('#q').focus(), 30); } });
document.addEventListener('click', async e => { const b = e.target.closest('[data-copy], [data-copy-from]'); if (!b) return; const s = b.dataset.copy ?? document.getElementById(b.dataset.copyFrom).innerText, clean = s.replace(/\u00a0/g, ' '), was = b.textContent;
  try { await navigator.clipboard.writeText(clean); } catch { const a = document.createElement('textarea'); a.value = clean; b.after(a); a.select(); document.execCommand('copy'); a.remove(); b.focus(); } b.textContent = L.copied; clearTimeout(b._t); b._w ??= was; b._t = setTimeout(() => b.textContent = b._w, 1600); });
/* ---------- all tenders: filters ---------- */
const norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[’']/g, ' '), SAME = [['ai', 'ia', '人工智能', '大语言模型', '自动识别', 'intelligence artificielle', 'artificial intelligence', 'language model', 'modele de langage'], ['gis', 'sig', '地理信息', '地图', 'geographic', 'geographique', 'cartographi'], ['web', '网站', '官网', 'website', 'site internet']], hay = new Map(T.map(t => [t.id, ' ' + norm([t.t, t.b, t.c, t.r, t.f, t.m, t.k, L.v[t.v]].join(' ')).replace(/[^\p{L}\p{N}%]+/gu, ' ') + ' '])), q = $('#q'), flt = { v: '', z: '' };
{ const p = new URLSearchParams(location.search); flt.v = p.get('v') || ''; flt.z = p.get('z') || ''; q.value = p.get('q') || ''; }
function filter() {
  const w = norm(q.value).split(/[^\p{L}\p{N}%]+/u).filter(Boolean); let n = 0;
  const has = (h, x) => /[\u4e00-\u9fff]/.test(x) ? h.includes(x) : h.includes(' ' + x + (x.length < 3 ? ' ' : '')) || (x.length > 2 && new RegExp('[\\u4e00-\\u9fff]' + x).test(h)), find = (h, x) => (SAME.find(s => s.includes(x)) || [x]).some(y => has(h, y));
  const go = () => { $$('.grid .item').forEach(i => { const t = by.get(+i.dataset.id), ok = (!flt.v || t.v === flt.v) && (!flt.z || t.z === flt.z) && w.every(x => find(hay.get(t.id), x)); i.hidden = !ok; n += ok; }); $('.none').hidden = n > 0; };
  go(); $$('[data-f]').forEach(b => b.setAttribute('aria-pressed', String(flt[b.dataset.f] === b.dataset.val)));
  const p = new URLSearchParams(); if (flt.v) p.set('v', flt.v); if (flt.z) p.set('z', flt.z); if (q.value.trim()) p.set('q', q.value.trim()); history.replaceState(null, '', (p.size ? '?' + p : location.pathname) + location.hash); }
$$('[data-f]').forEach(b => b.addEventListener('click', () => { flt[b.dataset.f] = b.dataset.val; filter(); })); q.addEventListener('input', filter); $('.none button').addEventListener('click', () => { flt.v = flt.z = q.value = ''; filter(); q.focus(); }); if (flt.v || flt.z || q.value) filter(); else $$('[data-f]').forEach(b => b.setAttribute('aria-pressed', String(!b.dataset.val)));
$$('[data-s]').forEach(b => b.addEventListener('click', () => { $$('[data-s]').forEach(x => x.setAttribute('aria-pressed', String(x === b))); $$('.dir > div').forEach(d => d.hidden = !!b.dataset.s && d.dataset.scope !== b.dataset.s); }));
/* ---------- map ---------- */
let town = 0, drawn = 0;
function map() { const box = $('.france'), w = box.clientWidth; if (!w || w === drawn) return; drawn = w; const g = drawMap($('canvas', box), RIDGES, D.posts, by, w, $('canvas', box).clientHeight); $$('.france button').forEach((b, i) => { const p = g[i]; b.style.left = p.x + 'px'; b.style.top = p.y + 'px'; b.style.width = p.w + 'px'; b.style.height = p.h + 'px'; }); names(g); pick(town); }
function names(g) { // put each name where it covers neither squares nor another name: several orders are tried, the one that places most names wins
  const box = $('.france').getBoundingClientRect(), B = $$('.france button'), own = g.map(p => [p.x + 4, p.y + 4, p.x + p.w - 4, p.y + p.h - 4]), S = B.map(b => [b.firstElementChild.offsetWidth, b.firstElementChild.offsetHeight]); let best = null, seed = 7; const small = box.width < 560, rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const spots = g.map((p, i) => { const [w, h] = S[i], cx = p.x + p.w / 2; return [[cx - w / 2, p.y + p.h - 3], [p.x + p.w - 4, p.y + p.h - h - 1], [p.x - w + 4, p.y + p.h - h - 1], [cx - w / 2, p.y - h + 3]].map(([x, y]) => [x, y, [x + 6, y + 3, x + w - 6, y + h - 3]]).filter(([x]) => x > -8 && x + w < box.width + 8); });
  for (let n = 0; n < 400; n++) { const taken = [...own], at = [], order = [...B.keys()].map(i => [n ? rnd() : -g[i].w, i]).sort((a, b) => a[0] - b[0]); let cost = 0;
    for (const [, i] of order) { if (small && D.posts[i][3].length < 3) continue; const list = spots[i], from = n && rnd() < .3 ? Math.floor(rnd() * list.length) : 0; let k = -1; for (let j = 0; j < list.length && k < 0; j++) { const m = (from + j) % list.length, r = list[m][2]; if (!taken.some(t => r[0] < t[2] && r[2] > t[0] && r[1] < t[3] && r[3] > t[1])) k = m; } if (k < 0) cost += 100; else { cost += k; taken.push(list[k][2]); at[i] = list[k]; } }
    if (!best || cost < best.cost) best = { cost, at }; }
  B.forEach((b, i) => { const p = g[i], s = b.firstElementChild, q = best.at[i]; b.dataset.side = q ? 'on' : 'none'; s.style.left = (q ? q[0] - p.x : p.w / 2 - S[i][0] / 2) + 'px'; s.style.top = (q ? q[1] - p.y : p.h - 3) + 'px'; }); }
function pick(i) { town = i; const p = D.posts[i], l = $('.town'); for (const s of ['.france button', '.towns button']) $$(s).forEach((b, k) => b.setAttribute('aria-pressed', String(k === i))); $('h2', l).textContent = p[0]; const box = $('.items', l); box.replaceChildren(...p[3].map(id => { const c = $(`.grid .item[data-id="${id}"]`).cloneNode(true); c.hidden = false; $$('[style]', c).forEach(e => e.removeAttribute('style')); return c; })); }
$$('.towns button').forEach((b, i) => b.addEventListener('click', () => pick(i)));
$$('.france button').forEach((b, i) => b.addEventListener('click', e => { const near = e.detail && !e.target.closest('span') ? $$('.france button').map((x, k) => { const r = x.getBoundingClientRect(); return [Math.hypot(Math.max(r.left + 6 - e.clientX, 0, e.clientX - r.right + 6), Math.max(r.top + 8 - e.clientY, 0, e.clientY - r.bottom + 6)) + Math.hypot((r.left + r.right) / 2 - e.clientX, (r.top + r.bottom) / 2 - e.clientY) / 50, k]; }).sort((a, b) => a[0] - b[0])[0][1] : i; pick(near); if (!wide.matches) $('.town').scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' }); }));
/* ---------- the stage ---------- */
const cv = $('.cv'), sec = $('.stage'), hold = $('.hold'), picks = $$('.pick'); let up = false, obs = null;
const px = n => parseFloat(getComputedStyle(sec).getPropertyValue(n)), X = [-4.72, 0, 4.54];
function home(W, H, slide) { // the overview, same framing as the poster
  const r = hold.getBoundingClientRect(), c = cv.getBoundingClientRect(), base = r.top - c.top + hold.offsetHeight * hold._f; const k = hold._k, wd = wide.matches, a = Math.floor(slide), x = wd ? 0 : X[Math.min(2, Math.max(0, a))] + ((X[Math.min(2, a + 1)] ?? 0) - X[Math.min(2, Math.max(0, a))]) * (slide - a);
  return { tx: x, ty: 0, tz: .36, pitch: 13 * Math.PI / 180, d: 62, k, sx: r.left - c.left + r.width / 2, sy: base - .36 * .974 * k - (wd ? r.width / 1200 : 0) }; }
function near(W, H) { const wd = wide.matches, w = wd ? W * .54 : W, h = wd ? H : H * .44, k = wd ? Math.min(w / 4.9, h / 5.6) : Math.min(w / 5, (h - 60) / 4.75); return { ty: 0, tz: 1.75, pitch: 10 * Math.PI / 180, d: 24, k, sx: w / 2 + (wd ? W * .015 : 0), sy: wd ? h * .5 : h - 28 - 1.75 * k }; }
const fit = () => { const s = getComputedStyle(sec); hold._k = parseFloat(s.getPropertyValue('--k')) * (wide.matches ? sec.clientWidth / 1600 : sec.clientWidth / 100); hold._f = wide.matches ? (hold.offsetHeight - parseFloat(s.getPropertyValue('--under'))) / hold.offsetHeight : 1 - 46 / hold.offsetHeight; };
function lift(v) { if (up === v) return; up = v; cv.classList.toggle('up', v); stage?.now(); }
async function start() {
  try { if (navigator.connection?.saveData) return; const { createStage } = await import('./gl.js'); fit(); const s = await createStage(cv, D.base + 's/', { calm }); stage = s; } catch (e) { console.info('stage: picture only', e?.message || e); return; }
  cv.addEventListener('lost', () => { sec.classList.remove('live'); cv.classList.remove('ready'); if (opened && TOP.includes(opened)) open(opened); });
  stage.state.slide = stage.state.slideTo = cur; stage.start(home, near); sec.classList.add('live'); cv.classList.add('ready'); stage.show(view === 'top' || !!opened);
  new ResizeObserver(() => { fit(); stage.touch(); }).observe(sec); addEventListener('resize', () => { fit(); stage.touch(); drawn = 0; if (view === 'map') map(); });
  obs = new IntersectionObserver(e => { if (!opened) stage.show(view === 'top' && e[0].isIntersecting); }); obs.observe(hold);
  picks.forEach((p, i) => { p.addEventListener('pointerenter', e => e.pointerType === 'mouse' && stage.hover(i)); p.addEventListener('pointerleave', () => stage.hover(-1)); });
  addEventListener('pointermove', e => { if (e.pointerType === 'mouse' && x0 === null && (view === 'top' || opened)) stage.look(e.clientX / innerWidth * 2 - 1, e.clientY / innerHeight * 2 - 1); }, { passive: true }); document.documentElement.addEventListener('pointerleave', () => stage.look(0, 0));
  let x0 = null; pic.addEventListener('pointerdown', e => { if (!sheet.classList.contains('live')) return; x0 = e.clientX; pic.setPointerCapture(e.pointerId); }); pic.addEventListener('pointermove', e => { if (x0 === null) return; stage.turn((x0 - e.clientX) * .005); x0 = e.clientX; }); for (const n of ['pointerup', 'pointercancel']) pic.addEventListener(n, () => x0 = null);
  if (opened && TOP.includes(opened)) open(opened); }
hold.addEventListener('click', () => { if (!wide.matches && !opened) $('.hit', picks[cur]).click(); });
let cur = 0; // phone: which exhibit the text is about
const slide = () => { if (wide.matches || view !== 'top' || opened) return; const line = hold.getBoundingClientRect().bottom + innerHeight * .22; let n = 0; picks.forEach((p, i) => { if (p.getBoundingClientRect().top < line) n = i; }); if (n !== cur) { cur = n; sec.dataset.cur = n; stage?.slide(n); } };
addEventListener('scroll', slide, { passive: true });
wide.addEventListener('change', () => { drawn = 0; fit(); stage?.touch(); if (view === 'map') map(); }); addEventListener('resize', () => { if (!stage && view === 'map') { drawn = 0; map(); } });
root.classList.add('ready'); route(true); fit(); (window.requestIdleCallback || setTimeout)(start, { timeout: 600 });
