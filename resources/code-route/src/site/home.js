// One live model: in the first screen, then in whichever of the fourteen pictures the reader points at.
const el = document.querySelector('.hero .stage'), home = el.parentElement, strings = JSON.parse(document.getElementById('scenes').textContent), base = new URL('../', import.meta.url).pathname.replace(/\/$/, ''), lands = [...document.querySelectorAll('.land')]; let P, at = null, saved = '', pend;
/** Move the model into a picture (or back to the first screen) and start that scene. */
async function put(land) {
  if (!P || at === land) return; if (!at) saved = new URLSearchParams(Object.entries(P.sc.state).filter(([, v]) => typeof v !== 'object')).toString();
  at = land; const seq = pend = {}; el.classList.add('is-moving'); (land ? land.querySelector('.land-pic') : home).append(el); P.asked = true; P.fit(); P.resetOrbit();
  await P.go(land ? land.dataset.id : 'prio', { fly: false, put: land ? '' : saved }); if (seq !== pend) return; P.fit(); P.draw(); el.classList.remove('is-moving');
}
function arm() {
  const wide = matchMedia('(hover:hover) and (pointer:fine)');
  let t; for (const a of lands) { a.addEventListener('pointerenter', e => { if (e.pointerType === 'touch') return; clearTimeout(t); t = setTimeout(() => put(a), 90); }); a.addEventListener('focus', () => put(a)); }
  new IntersectionObserver(([e]) => { if (e.isIntersecting) put(null); }, { threshold: 0.12 }).observe(home);
  // On a phone the picture nearest the middle of the screen is the one that moves.
  let raf = 0; const near = () => { raf = 0; if (wide.matches) return; const m = innerHeight / 2; let b = null, d = innerHeight * 0.3; for (const a of lands) { const r = a.firstElementChild.getBoundingClientRect(), k = Math.abs((r.top + r.bottom) / 2 - m); if (k < d) { d = k; b = a; } } if (b) { clearTimeout(t); t = setTimeout(() => put(b), 160); } };
  addEventListener('scroll', () => { raf ||= requestAnimationFrame(near); }, { passive: true }); near();
}
(window.requestIdleCallback ?? (f => setTimeout(f, 200)))(async () => {
  try { const { Player } = await import('../stage-entry.js'); P = new Player(el, { assets: base, strings });
    // In the first screen the whole model stands beside the text; on a phone it fills the width.
    const wide = () => !at && matchMedia('(min-width:960px)').matches, col = () => document.querySelector('.hero-t').offsetWidth;
    P.cover = () => wide() ? col() : 0; P.base = (w, h) => wide() ? Math.min(0.64, 0.53 * (w - col() - 10) / 1020 * 657 / h) : at ? 1 : 0.86; P.lift = () => wide() ? 22 : 0; P.loop = true; await P.start('prio', 'sign=none&turn=s&extra=none'); window.__P = P; arm(); }
  catch (e) { console.warn(e); el.classList.add('is-still'); }
}, { timeout: 800 });
