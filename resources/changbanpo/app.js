const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], base = new URL('.', import.meta.url).href, still = matchMedia('(prefers-reduced-motion: reduce)').matches;
// theme
{ const b = $('[data-theme-toggle]'), t = b.dataset.l.split('|'), f = () => b.setAttribute('aria-label', t[document.documentElement.dataset.theme === 'dark' ? 1 : 0]); b.onclick = () => window.GuideTheme.toggle(); document.addEventListener('guide-theme-change', f); f(); }
// language links keep the place on the page
{ const f = () => $$('.right a').forEach(a => { a.hash = location.hash; }); addEventListener('hashchange', f); f(); }
// menu follows the page
{ const a = $$('.links a'), by = Object.fromEntries(a.map(x => [x.hash.slice(1), x])); const o = new IntersectionObserver(l => l.forEach(e => { if (!e.isIntersecting) return; a.forEach(x => x.removeAttribute('aria-current')); const x = by[e.target.id]; x.setAttribute('aria-current', 'true'); x.parentNode.scrollTo({ left: x.offsetLeft - x.parentNode.offsetLeft - 60, behavior: still ? 'auto' : 'smooth' }); }), { rootMargin: '-30% 0px -65%' }); $$('main .sec').forEach(s => o.observe(s)); }
// hero film: after the page is there, silent, only while visible
{ const v = $('[data-hero]'), slow = navigator.connection?.saveData; if (!still && !slow) addEventListener('load', () => { v.src = v.dataset.src; new IntersectionObserver(l => l.at(-1).isIntersecting ? v.play().catch(() => { }) : v.pause()).observe(v); }); }
// story: the picture follows the text
{ const p = $$('.see img'), o = new IntersectionObserver(l => l.forEach(e => { if (e.isIntersecting) p.forEach((x, i) => x.classList.toggle('on', i === +e.target.dataset.step)); }), { rootMargin: '-45% 0px -45%' }); $$('[data-step]').forEach(x => o.observe(x)); if (p[0]?.offsetParent) p.forEach(x => { x.loading = 'eager'; }); }
// recording: chapters
{ const v = $('[data-film]'); $$('[data-at]').forEach(b => b.onclick = () => { v.currentTime = +b.dataset.at; v.play().catch(() => { }); }); }
// enlarge
{ const d = $('.zoom'), im = $('img', d), c = $('figcaption', d); $$('[data-zoom]').forEach(b => b.onclick = () => { const i = $('img', b); im.src = i.currentSrc || i.src; im.alt = i.alt; c.textContent = i.alt; d.showModal(); }); d.onclick = e => { if (e.target !== im) d.close(); }; }
// one table, two chairs
{ const cv = $('[data-arrange]'), bs = $$('[data-sets] button'); let s = null, k = bs[0].dataset.k, asked = false;
  new IntersectionObserver(async (l, o) => { if (!l.some(e => e.isIntersecting) || asked) return; asked = true; o.disconnect(); try { const { arrange } = await import(base + 'arrange.js'); s = await arrange(cv, base); s.go(k, true); cv.dataset.ready = '1'; } catch (x) { cv.closest('.cv').hidden = true; console.warn(x); } }, { rootMargin: '600px' }).observe(cv);
  bs.forEach(b => b.onclick = () => { bs.forEach(x => x.setAttribute('aria-pressed', x === b)); k = b.dataset.k; cv.setAttribute('aria-label', $('b', b).textContent); s?.go(k); }); }
// percussion
{ let D = null; const get = async () => D ??= (await import(base + 'drums.js')).drums(base), pats = $$('[data-pat]'), off = () => pats.forEach(p => { const b = $('[data-play]', p); b.textContent = b.dataset.off; b.removeAttribute('aria-pressed'); $$('.on', p).forEach(x => x.classList.remove('on')); });
  import(base + 'drums.js').then(m => pats.forEach(p => { $('[data-syl]', p).innerHTML = m.score[p.dataset.pat].map(z => `<span${z === '仓' ? ' class="big"' : ''}>${z}</span>`).join(''); }));
  pats.forEach(p => { const b = $('[data-play]', p); b.onclick = async () => { const d = await get(), was = b.hasAttribute('aria-pressed'); d.stop(); off(); if (was) return; b.setAttribute('aria-pressed', 'true'); b.textContent = b.dataset.on; const z = $$('[data-syl] span', p); d.play(p.dataset.pat, i => { z.forEach((x, j) => x.classList.toggle('on', j === i)); }, off); }; });
  $$('[data-one]').forEach(b => b.onclick = async () => { b.classList.add('hit'); setTimeout(() => b.classList.remove('hit'), 140); const d = await get(); off(); d.one(b.dataset.one); }); }
// plan and list light each other up
{ const s = $('.plan'), l = $$('[data-things] li'), f = k => { s.classList.toggle('pick', !!k); $$('g', s).forEach(g => g.classList.toggle('on', g.dataset.t === k)); }; l.forEach(x => { x.onmouseenter = x.onfocus = () => f(x.dataset.t); x.onmouseleave = x.onblur = () => f(null); }); }
// grey model against the finished stage
$$('[data-cmp]').forEach(c => { $('input', c).oninput = e => c.style.setProperty('--x', e.target.value + '%'); });
