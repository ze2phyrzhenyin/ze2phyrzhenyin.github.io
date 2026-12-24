// Practice: by lesson, a whole set at the pace of the exam, or the mistakes that are due.
import { card, isPhoto, figure, esc, parse } from './qcard.js'; import { wire, reveal, chosen, say, canSay, hush, script } from './quiz.js'; import { state, save, answer, due, waiting, later, day, onChange } from './store.js';
const D = JSON.parse(document.getElementById('quiz').textContent), T = D.t, lang = document.documentElement.dataset.locale, byId = new Map(D.q.map(q => [q[0], q])), lessonOf = id => id.replace(/-\d+$/, ''), $ = q => document.querySelector(q), $$ = q => [...document.querySelectorAll(q)], f = (s, o) => s.replace(/\{(\w+)\}/g, (_, k) => o[k] ?? '');
const base = new URL('../', import.meta.url).pathname.replace(/\/$/, ''), src = q => q[2].length ? `<span class="src">${[...new Map(q[2].map(s => [s[1], s])).values()].map(s => `<a href="${esc(s[1])}" target="_blank" rel="noopener noreferrer">${esc(s[0])}</a>`).join('<i> · </i>')}</span>` : '';
// ---- menus ----
const play = $('.play'), end = $('.end'), menus = $$('.menu'), root = $('.stage'), poster = $('.stage-poster'), box = $('.play-q'); let run = null;
function menu(mode) { stop(); for (const b of $$('.modes button')) b.setAttribute('aria-pressed', b.dataset.mode === mode); for (const m of menus) m.hidden = m.dataset.for !== mode; play.hidden = end.hidden = true; $('.desk').classList.remove('is-on'); paint(); }
function paint() {
  const s = state(); for (const b of $$('.pick button')) { const ids = D.q.filter(q => lessonOf(q[0]) === b.dataset.lesson).map(q => q[0]), good = ids.filter(i => s.q[i]?.r > 0).length; b.querySelector('i').textContent = f(T.done, { a: good, b: ids.length }); b.classList.toggle('is-full', good === ids.length); }
  const n = due().length, w = waiting(); $('[data-mode=back] span').textContent = n || ''; $('.back-now').textContent = n ? '' : T.backNone + (w ? ' ' + f(T.backWait, { n: w }) : ''); const g = $('[data-start=back]'); g.hidden = !n && !w; g.textContent = f(n ? T.backStart : T.backEarly, { n: n || w });
  $('.past').innerHTML = s.sets.length ? `<h2>${esc(T.sets)}</h2><ol>${s.sets.slice(-8).map(x => `<li><b class="${x.s >= 35 ? 'ok' : ''}">${x.s}</b><span>${new Date(x.d * 864e5).toLocaleDateString(document.documentElement.lang, { day: 'numeric', month: 'short', timeZone: 'UTC' })}</span></li>`).join('')}</ol>` : '';
}
for (const b of $$('.modes button')) b.addEventListener('click', () => menu(b.dataset.mode));
for (const b of $$('.pick button')) b.addEventListener('click', () => begin({ kind: 'lesson', lesson: b.dataset.lesson, page: b.dataset.page, list: D.q.filter(q => lessonOf(q[0]) === b.dataset.lesson) }));
$('[data-start=set]').addEventListener('click', () => begin({ kind: 'set', list: draw() })); $('[data-start=back]').addEventListener('click', () => begin({ kind: 'back', list: (due().length ? due() : later()).map(i => byId.get(i)).filter(Boolean) }));
$('.play-quit').addEventListener('click', () => run?.kind === 'set' && run.got.length ? finish(true) : menu(run?.kind ?? 'lesson'));
const tick = $('.tick'), voices = () => { tick.hidden = !canSay(); }; voices(); globalThis.speechSynthesis?.addEventListener?.('voiceschanged', voices); tick.querySelector('input').checked = state().opt.read ?? true; tick.addEventListener('change', e => { state().opt.read = e.target.checked; save(); });
/** 8 of the first official family, 32 of the rest, the ones seen least often first. */
function draw() { const s = state(), mix = a => a.map(q => [(s.q[q[0]]?.n ?? 0) + Math.random() * 0.9, q]).sort((a, b) => a[0] - b[0]).map(x => x[1]), fam = q => D.family.includes(lessonOf(q[0])), a = mix(D.q.filter(fam)).slice(0, 8), b = mix(D.q.filter(q => !fam(q))).slice(0, 32); return [...a, ...b].map(q => [Math.random(), q]).sort((x, y) => x[0] - y[0]).map(x => x[1]); }
// ---- the picture, and the way up from the driver's seat ----
let P, loading; const player = () => loading ??= import('../stage-entry.js').then(async ({ Player }) => { const p = new Player(root, { assets: base, strings: JSON.parse(document.getElementById('scenes').textContent) }); return p; });
function picture(q) {
  const photo = isPhoto(q[3]); root.classList.remove('is-live', 'is-photo', 'is-up'); root.hidden = !photo && !q[3]; play.classList.toggle('no-pic', !q[3]); root.classList.toggle('is-flat', !photo); $('.flat')?.remove();
  if (photo) { poster.hidden = false; $('.stage picture source')?.remove(); poster.src = `${base}/q/${q[0]}.webp`; } else { poster.hidden = true; if (q[3]) root.querySelector('.stage-pic').insertAdjacentHTML('beforeend', `<div class="flat">${figure(q[3], base)}</div>`); }
}
async function lift(q, b) {
  b.disabled = true; const l = lessonOf(q[0]), put = q[3]; try { const p = await player(); if (!P) { await p.start(l, put + (put.includes('t=') ? '' : '&t=0')); P = p; window.__P = p; } else { await P.go(l, { put: put + (put.includes('t=') ? '' : '&t=0'), fly: false }); P.draw(); root.classList.add('is-live'); } if (run?.now !== q) return; root.classList.add('is-up'); setTimeout(() => P.go(l, { put: 'view=oblique' }), 350); b.remove(); } catch (e) { console.warn(e); b.remove(); }
}
// ---- one question after the other ----
function begin(r) { if (!r.list.length) return; run = { ...r, i: -1, got: [] }; for (const m of menus) m.hidden = true; $('.desk').classList.add('is-on'); end.hidden = true; play.hidden = false; play.dataset.kind = r.kind; next(); scrollTo(0, 0); if (r.list.some(q => isPhoto(q[3]))) setTimeout(() => player().catch(() => {}), 2500); }
function next() {
  clock(null); hush(); if (++run.i >= run.list.length) return finish(); const q = run.now = run.list[run.i], learn = run.kind !== 'set'; $('.play-n').textContent = `${run.i + 1} / ${run.list.length}`; picture(q);
  box.innerHTML = card(q, lang, T, { src: src(q), assets: base, fig: false, tag: 'h2' }); const form = box.firstElementChild;
  wire(form, T, { learn, onAnswer: got => { if (!learn) return leave(); run.got.push(got); const bar = document.createElement('p'); bar.className = 'row'; bar.innerHTML = `<button type="button" class="big-go">${esc(T.next)}</button>${isPhoto(q[3]) ? `<button type="button" class="ghost">${esc(T.up)}</button>` : ''}`; form.append(bar); bar.firstElementChild.addEventListener('click', next); bar.firstElementChild.focus({ preventScroll: true }); bar.querySelector('.ghost')?.addEventListener('click', e => { lift(q, e.target); if (innerWidth < 960) root.scrollIntoView({ block: 'start', behavior: 'smooth' }); }); } });
  if (!learn) { form.querySelector('.q-go').textContent = T.next; form.querySelector('.q-tr')?.remove(); form.classList.remove('has-tr'); form.querySelector('.q-say').remove(); const go = () => run?.now === q && clock(20, leave); if (state().opt.read !== false && canSay()) { clock('read'); say(script(form), go); } else { clock('read'); run.wait = setTimeout(go, 2500 + script(form).join(' ').length * 62); } }
  if (run.i) scrollTo(0, 0);
}
function leave() { const form = box.firstElementChild, pick = chosen(form), q = run.now; run.got.push([pick, pick === q[1]]); answer(q[0], pick === q[1]); next(); }
let raf; const bar = $('.play-time i'), sec = $('.play-s');
function clock(n, done) { cancelAnimationFrame(raf); clearTimeout(run?.wait); play.classList.toggle('is-reading', n === 'read'); bar.style.transform = `scaleX(${n ? 1 : 0})`; sec.textContent = n === 'read' ? T.reading : ''; if (typeof n !== 'number') return; const t0 = performance.now(), step = now => { const left = n - (now - t0) / 1000; bar.style.transform = `scaleX(${Math.max(0, left / n)})`; sec.textContent = f(T.left, { s: Math.max(0, Math.ceil(left)) }); play.classList.toggle('is-short', left < 5); if (left <= 0) return done(); raf = requestAnimationFrame(step); }; raf = requestAnimationFrame(step); }
function stop() { cancelAnimationFrame(raf); clearTimeout(run?.wait); hush(); run = null; }
function finish(part) {
  const r = run, page = l => $(`.pick [data-lesson="${l}"]`)?.dataset.page; stop(); play.hidden = true; end.hidden = false;
  if (r.kind === 'set') {
    const good = r.got.filter(g => g[1]).length, s = state(); if (part) r.list = r.list.slice(0, r.got.length); else { s.sets.push({ d: day(), s: good }); save(); } const bad = r.list.map((q, i) => [q, r.got[i]]).filter(x => !x[1][1]);
    end.innerHTML = `<p class="score ${!part && good >= 35 ? 'ok' : ''}">${part ? `${good} / ${r.list.length}` : f(T.score, { a: good })}</p><p>${esc(part ? T.part : good >= 35 ? T.pass : f(T.fail, { n: 35 - good }))}</p><p class="row"><button type="button" class="big-go" data-again>${esc(T.again)}</button></p>${bad.length ? `<h2>${esc(T.wrongList)}</h2>` : `<p>${esc(T.allRight)}</p>`}<div class="bad">${bad.map(([q]) => `<article>${isPhoto(q[3]) ? `<img src="${base}/q/${q[0]}.webp" alt="" loading="lazy" width="960" height="640">` : ''}${card(q, lang, T, { src: src(q), assets: base, fig: true })}<p><a href="../${page(lessonOf(q[0]))}/#${lessonOf(q[0])}">${esc(T.lesson)}</a></p></article>`).join('')}</div>`;
    end.querySelectorAll('.q').forEach((form, i) => { wire(form, T); form.classList.add('has-tr'); reveal(form, T, bad[i][1][0]); }); end.querySelector('[data-again]').addEventListener('click', () => begin({ kind: 'set', list: draw() }));
  } else {
    const good = r.got.filter(Boolean).length, order = $$('.pick button'), k = order.findIndex(b => b.dataset.lesson === r.lesson), nx = r.kind === 'lesson' ? order[k + 1] : null;
    end.innerHTML = `<p class="score ${good === r.list.length ? 'ok' : ''}">${good} / ${r.list.length}</p><p class="row">${nx ? `<button type="button" class="big-go" data-next>${esc(T.nextLesson)}：${nx.querySelector('span').innerHTML}</button>`.replace('：', lang === 'zh' ? '：' : lang === 'fr' ? '\u00a0: ' : ': ') : ''}<button type="button" class="ghost" data-menu>${esc(T.modes[r.kind])}</button></p>`;
    end.querySelector('[data-next]')?.addEventListener('click', () => nx.click()); end.querySelector('[data-menu]').addEventListener('click', () => menu(r.kind));
  } end.scrollIntoView({ block: 'nearest' });
}
addEventListener('keydown', e => { if (!run || e.metaKey || e.ctrlKey || e.altKey) return; const k = e.key.toUpperCase(), i = box.querySelector(`input[value="${k}"]:not(:disabled)`); if (i) { i.type === 'radio' ? (i.checked = true) : (i.checked = !i.checked); i.focus(); } });
onChange(paint); paint(); if (location.hash === '#set' || location.hash === '#back') menu(location.hash.slice(1)); else { const b = $(`.pick [data-lesson="${CSS.escape(location.hash.slice(1))}"]`); if (b) b.click(); } void parse;
