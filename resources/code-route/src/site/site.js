// Every page: colour mode, the present tab scrolled into view, language links keep the place.
document.querySelector('.mode')?.addEventListener('click', () => window.GuideTheme?.toggle());
const tab = document.querySelector('.tabs [aria-current]'); if (tab) { const n = tab.parentElement; n.scrollLeft = tab.offsetLeft - n.clientWidth / 2 + tab.offsetWidth / 2; }
const keep = () => { for (const a of document.querySelectorAll('.langs a')) { const u = new URL(a.href); u.hash = location.hash; u.search = location.search; a.href = u; } }; keep(); addEventListener('hashchange', keep);
// A sentence with many sources shows two of them; the others open on request.
document.addEventListener('click', e => { const b = e.target.closest('.src-all'); if (!b) return; const r = b.nextElementSibling; b.setAttribute('aria-expanded', 'true'); r.hidden = false; r.querySelector('a')?.focus({ preventScroll: true }); });
// On a phone the names of the pages open as one list.
const top = document.querySelector('.top'), all = document.querySelector('.all'); if (all) { const set = on => { top.classList.toggle('is-open', on); all.setAttribute('aria-expanded', on); }; all.addEventListener('click', () => set(!top.classList.contains('is-open'))); top.addEventListener('keydown', e => { if (e.key === 'Escape') { set(false); all.focus(); } }); }
// A link to one place of a page: pictures and fonts that arrive later must not push that place away. Stops as soon as the reader moves.
if (location.hash.length > 1) {
  const e = document.getElementById(decodeURIComponent(location.hash.slice(1))), html = document.documentElement; let on = !!e;
  const hold = () => { if (!on) return; const m = parseFloat(getComputedStyle(e).scrollMarginTop) || 0, p = parseFloat(getComputedStyle(html).scrollPaddingTop) || 0, d = e.getBoundingClientRect().top - m - p; if (Math.abs(d) > 2) scrollBy({ top: d, behavior: 'instant' }); };
  const o = new ResizeObserver(hold), end = () => { on = false; o.disconnect(); }; if (on) { o.observe(document.body); document.fonts.ready.then(hold); addEventListener('load', hold); setTimeout(end, 6000); for (const k of ['wheel', 'touchstart', 'pointerdown', 'keydown']) addEventListener(k, end, { once: true, passive: true }); }
}
