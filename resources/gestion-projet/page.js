// /guides/gestion-projet/ : theme button, contents list that follows the reading place, answers masked on request,
// language links that keep the place. All text comes from the page; this file holds none.
(() => {
  'use strict';
  const root = document.documentElement;
  const bar = document.getElementById('bar');
  const toc = document.getElementById('toc');
  const wide = matchMedia('(min-width: 1180px)');

  // The bar wraps on phones: sticky offsets follow its real height.
  const measure = () => root.style.setProperty('--bar', bar.offsetHeight + 'px');
  measure();
  addEventListener('resize', measure);
  // A link to a section was placed by the browser with the default bar height: place it again under the real bar.
  addEventListener('load', () => {
    const target = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (!target || performance.getEntriesByType('navigation')[0]?.type === 'reload') return;
    const gap = target.getBoundingClientRect().top - bar.getBoundingClientRect().bottom;
    if (gap < 0 || gap > 60) target.scrollIntoView({block: 'start', behavior: 'instant'});
  });

  // Theme. The choice is stored by /guides/theme.js and shared with the other guides.
  const themeButton = document.getElementById('theme-toggle');
  function showTheme() {
    const dark = root.dataset.theme === 'dark';
    themeButton.textContent = dark ? themeButton.dataset.light : themeButton.dataset.dark;
    themeButton.setAttribute('aria-label', dark ? themeButton.dataset.toLight : themeButton.dataset.toDark);
  }
  if (themeButton && window.GuideTheme) {
    themeButton.addEventListener('click', () => window.GuideTheme.toggle());
    document.addEventListener('guide-theme-change', showTheme);
    showTheme();
  }

  // Answers. ?cover=1 masks every model answer; a click shows one. The state lives in the address.
  const coverButton = document.getElementById('cover-toggle');
  function setCover(on, write) {
    root.classList.toggle('cover', on);
    coverButton.setAttribute('aria-pressed', String(on));
    coverButton.textContent = on ? coverButton.dataset.show : coverButton.dataset.hide;
    for (const shown of document.querySelectorAll('[data-answer].shown')) shown.classList.remove('shown');
    if (!write) return;
    const url = new URL(location.href);
    if (on) url.searchParams.set('cover', '1'); else url.searchParams.delete('cover');
    history.replaceState(history.state, '', url);
  }
  // early.js has already set the class when the address asks for masked answers.
  setCover(root.classList.contains('cover'), false);
  coverButton.addEventListener('click', () => setCover(!root.classList.contains('cover'), true));
  document.addEventListener('click', event => {
    const button = event.target.closest('.reveal');
    if (button) button.closest('[data-answer]').classList.add('shown');
  });

  // Contents. The entry of the section being read is marked and kept in view inside the list.
  const anchors = [...document.querySelectorAll('[data-anchor]')];
  const entries = new Map([...toc.querySelectorAll('a')].map(link => [link.hash.slice(1), link]));
  let current = '';
  let moved = false;
  function place() {
    const line = bar.getBoundingClientRect().bottom + 24;
    let found = '';
    for (const anchor of anchors) if (anchor.getBoundingClientRect().top <= line) found = anchor.id;
    return found;
  }
  function mark() {
    const id = place();
    if (id === current) return;
    current = id;
    for (const link of toc.querySelectorAll('[aria-current]')) link.removeAttribute('aria-current');
    let node = id ? document.getElementById(id) : null;
    // A question card belongs to its section; a section belongs to its part.
    let lowest = null;
    while (node) {
      const link = entries.get(node.id);
      if (link) { link.setAttribute('aria-current', 'true'); lowest = lowest || link; }
      node = node.parentElement && node.parentElement.closest('[data-anchor]');
    }
    if (lowest && wide.matches) {
      const box = toc.getBoundingClientRect(), item = lowest.getBoundingClientRect();
      if (item.top < box.top + 40) toc.scrollTop -= box.top + 40 - item.top;
      else if (item.bottom > box.bottom - 40) toc.scrollTop += item.bottom - box.bottom + 40;
    }
    // After the reader has scrolled, the address follows, so a reload or a shared link returns here.
    if (moved) {
      const url = new URL(location.href);
      url.hash = id && scrollY > 8 ? '#' + id : '';
      history.replaceState(history.state, '', url);
    }
  }
  let waiting = false;
  addEventListener('scroll', () => {
    moved = true;
    if (waiting) return;
    waiting = true;
    requestAnimationFrame(() => { waiting = false; mark(); });
  }, {passive: true});
  mark();

  // Contents on a narrow screen: a panel under the bar.
  const tocButton = document.getElementById('toc-toggle');
  function setToc(open) {
    root.classList.toggle('toc-open', open);
    tocButton.setAttribute('aria-expanded', String(open));
    if (open) {
      const active = [...toc.querySelectorAll('[aria-current]')].pop();
      if (active) toc.scrollTop = Math.max(0, active.offsetTop - toc.clientHeight / 3);
    }
  }
  tocButton.addEventListener('click', () => setToc(!root.classList.contains('toc-open')));
  toc.addEventListener('click', event => { if (event.target.closest('a')) setToc(false); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && root.classList.contains('toc-open')) { setToc(false); tocButton.focus(); } });
  wide.addEventListener('change', () => setToc(false));

  // Language links carry the section being read and the masked state.
  for (const link of document.querySelectorAll('.languages a')) {
    const carry = () => {
      const url = new URL(link.getAttribute('href'), location.href);
      const id = scrollY > 8 ? place() : '';
      url.search = location.search;
      url.hash = id ? '#' + id : '';
      link.href = url.href;
    };
    for (const type of ['click', 'auxclick', 'contextmenu']) link.addEventListener(type, carry);
  }
})();
