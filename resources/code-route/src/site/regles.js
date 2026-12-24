import { wire } from './quiz.js'; import { figure } from './qcard.js';
// The lessons: the sentence at reading height decides what the model shows.
const root = document.querySelector('.stage'), strings = JSON.parse(document.getElementById('scenes').textContent), base = new URL('../', import.meta.url).pathname.replace(/\/$/, '');
const T = JSON.parse(document.getElementById('quiz-t').textContent), steps = [...document.querySelectorAll('.lesson .step')], lessons = [...document.querySelectorAll('.lesson')], rail = [...document.querySelectorAll('.rail a')], model = document.querySelector('.model'), road = document.querySelector('.road'), none = root.querySelector('.stage-none');
const lessonOf = e => e.closest('.lesson').dataset.lesson; let P, now, lesson, want;
const mark = s => { for (const x of steps) x.classList.toggle('is-on', x === s); };
/** Reading line: a third down the free part of the window. */
function line() { const p = phone.matches, top = p ? model.offsetHeight + 40 : 56; return top + (innerHeight - top) * (p ? 0.22 : 0.3); }
function find(y = line()) { let l = lessons[0]; for (const x of lessons) if (x.getBoundingClientRect().top <= y) l = x; else break;
  let s = null; for (const x of l.querySelectorAll('.step[data-put],.q')) { if (!s || x.getBoundingClientRect().top <= y) s = x; else break; }
  return [l.dataset.lesson, s];
}
// While the stage is away (phone) the reader sees more of the page, so the next step waits until it has come higher.
const phone = matchMedia('(max-width:959px)'), all = [...document.querySelectorAll('.step')], order = s => all.indexOf(s);
let timer; function follow() { clearTimeout(timer); timer = setTimeout(() => { let [l, s] = find(); if (now && road.classList.contains('is-bare') && phone.matches && order(s) > order(now)) { [l, s] = find(innerHeight * 0.34); if (order(s) < order(now)) [l, s] = [lessonOf(now), now]; } if (l !== lesson) { lesson = l; rail.forEach(a => { const on = a.hash === '#' + l; on ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); if (on) { const o = a.closest('ol'); if (o.scrollWidth > o.clientWidth) o.scrollTo({ left: a.offsetLeft - o.clientWidth / 2 + 20, behavior: 'smooth' }); } }); } if (s !== now) { now = s; mark(s); show(l, s); } }, 90); }
/** A question without a road picture: its sign large on the stage, or the words that there is no picture; on a phone the stage makes room. */
function show(l, s) { const bare = !!s?.matches('.q') && !s.dataset.put; none.hidden = !bare; root.classList.toggle('is-none', bare); road.classList.toggle('is-bare', bare); if (bare) none.innerHTML = figure(s.dataset.pic, base) || `<p>${T.noPic}</p>`; else put(l, s?.dataset.put ?? ''); }
function put(l, q) { want = [l, q]; if (P) P.go(l, { put: q }); else still(l); }
/** Until the model is ready the still picture of the lesson being read stands in its place. */
function still(l) { if (still.at === l) return; still.at = l; const i = root.querySelector('.stage-poster'); i.previousElementSibling.srcset = `${base}/posters/${l}-m.webp`; i.src = `${base}/posters/${l}.webp`; }
for (const s of steps) if (s.dataset.put && !s.matches('.q')) s.querySelector('h3').addEventListener('click', () => { now = s; mark(s); show(lessonOf(s), s); });
document.addEventListener('click', e => { const b = e.target.closest('.put'); if (!b) return; const s = b.closest('.step'); now = s; mark(s); show(lessonOf(s), { matches: () => false, dataset: b.dataset }); if (P) P.asked = true; });
// Three questions after the lesson: the model shows what the driver sees, and rises once the answer is given.
for (const f of document.querySelectorAll('.q')) { const go = () => { if (now !== f) { now = f; mark(f); show(lessonOf(f), f); } }; f.addEventListener('focusin', go); wire(f, T, { onAnswer: () => { if (f.dataset.put && P) { P.asked = true; f.dataset.put.includes('photo=') ? P.go(lessonOf(f), { put: 'view=oblique' }) : P.go(lessonOf(f), { put: f.dataset.put.replace(/&?t=[^&]*/, '') }); } } }); }
addEventListener('scroll', follow, { passive: true }); addEventListener('resize', follow); follow();
const poster = root.querySelector('.stage-poster');
const start = async () => {
  clearTimeout(timer); const [l, s] = find(); follow(); want ??= [l, s?.dataset.put ?? ''];
  try { const { Player } = await import('../stage-entry.js'); const p = new Player(root, { assets: base, strings }); p.onUser = () => { mark(null); now = undefined; }; const w = want; await p.start(...w); P = p; window.__P = p; if (want !== w) P.go(want[0], { put: want[1] }); }
  catch (e) { console.warn(e); root.classList.add('is-still'); poster.src = `${base}/posters/${want[0]}.webp`; }
};
(window.requestIdleCallback ?? (f => setTimeout(f, 200)))(start, { timeout: 800 });
