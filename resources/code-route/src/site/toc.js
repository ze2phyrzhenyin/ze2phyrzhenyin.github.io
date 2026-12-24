// The list of parts marks the one being read.
const as = [...document.querySelectorAll('.toc a')], parts = as.map(a => document.getElementById(a.hash.slice(1))); let t = 0;
const mark = () => { let i = 0; const end = innerHeight + scrollY >= document.documentElement.scrollHeight - 4; parts.forEach((p, k) => { if (p.getBoundingClientRect().top < innerHeight * 0.32) i = k; }); if (end) i = parts.length - 1; as.forEach((a, k) => k === i ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')); };
addEventListener('scroll', () => { t ||= requestAnimationFrame(() => { t = 0; mark(); }); }, { passive: true }); mark();
