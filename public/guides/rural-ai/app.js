// /guides/rural-ai/ — addresses, copy, directory filters, two maps, tabs, today markers.
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  root.classList.add('js');
  const ui = JSON.parse($('#ui').textContent);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Addresses: stored reversed + base64 so the page is not a list to harvest. */
  const decode = v => { try { return [...new TextDecoder().decode(Uint8Array.from(atob(v), c => c.charCodeAt(0)))].reverse().join(''); } catch { return ''; } };
  for (const a of $$('.mail-a')) { const m = decode(a.dataset.m); if (m) { a.textContent = m; a.href = 'mailto:' + m; } }

  /* Copy */
  const toast = $('.toast');
  let toastTimer;
  const say = text => { toast.textContent = text; toast.classList.add('on'); clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove('on'), 1600); };
  async function copy(text) {
    try { await navigator.clipboard.writeText(text); }
    catch {
      const t = document.createElement('textarea'); t.value = text; t.setAttribute('readonly', ''); t.style.position = 'fixed'; t.style.opacity = '0';
      document.body.append(t); t.select(); document.execCommand('copy'); t.remove();
    }
    say(ui.copied + (text.length < 60 ? ' · ' + text : ''));
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('.cp');
    if (!b) return;
    e.preventDefault();
    copy(b.dataset.m ? decode(b.dataset.m) : b.dataset.copy);
  });

  /* Theme */
  const theme = $('#theme');
  if (theme && window.GuideTheme) {
    const label = () => { theme.textContent = root.dataset.theme === 'dark' ? ui.themeLight : ui.themeDark; };
    theme.hidden = false; label();
    theme.addEventListener('click', () => window.GuideTheme.toggle());
    document.addEventListener('guide-theme-change', label);
  }

  /* Maps: two views, Occitanie and France & Europe. */
  const mapTabs = $$('.map-tabs button');
  const maps = $$('.map');
  function showMap(name) {
    for (const t of mapTabs) t.setAttribute('aria-selected', String(t.dataset.map === name));
    for (const m of maps) m.hidden = m.dataset.map !== name;
  }
  for (const t of mapTabs) t.addEventListener('click', () => showMap(t.dataset.map));

  /* Directory */
  const recs = $$('.rec');
  const groups = $$('.rgroup');
  const q = $('#q');
  const shown = $('#shown');
  const dots = $$('.dot[data-place]');
  const nocity = $('.nocity');
  const clear = $('#clear');
  const placeTag = $('.place-tag');
  const state = { tier: '', p: '', body: '', contact: '', place: '', q: '' };
  const norm = s => s.normalize('NFKD').replace(/\p{Diacritic}/gu, '').toLowerCase();
  const index = new Map(recs.map(r => [r, norm(r.dataset.s + ' ' + r.textContent)]));
  const placeName = k => k === 'networks' ? $('span', nocity).textContent : ($(`.dot[data-place="${k}"]`)?.getAttribute('aria-label') || '').replace(/,[^,]*$/, '');

  function apply(push = true) {
    const words = norm(state.q).split(/\s+/).filter(Boolean);
    let n = 0;
    for (const r of recs) {
      const d = r.dataset;
      const ok = (!state.tier || d.tier === state.tier) && (!state.p || d.p === state.p) && (!state.body || d.body === state.body) &&
        (!state.contact || d.contact === state.contact) && (!state.place || d.place === state.place) && words.every(w => index.get(r).includes(w));
      r.hidden = !ok; if (ok) n++;
    }
    for (const g of groups) g.hidden = !$$('.rec', g).some(r => !r.hidden);
    $('.empty').hidden = n > 0;
    shown.textContent = ui.shown.replace('{n}', n).replace('{t}', recs.length);
    for (const b of $$('.fl button')) b.setAttribute('aria-pressed', String(state[b.dataset.f] === b.dataset.v));
    for (const d of dots) d.setAttribute('aria-pressed', String(state.place === d.dataset.place));
    nocity.setAttribute('aria-pressed', String(state.place === 'networks'));
    for (const m of maps) m.classList.toggle('filtering', !!state.place && state.place !== 'networks');
    placeTag.hidden = !state.place; placeTag.textContent = state.place ? '· ' + placeName(state.place) : '';
    clear.hidden = !Object.values(state).some(Boolean);
    if (push) {
      const url = new URL(location.href);
      for (const [k, v] of Object.entries(state)) v ? url.searchParams.set(k, v) : url.searchParams.delete(k);
      history.replaceState(null, '', url);
    }
  }
  const params = new URLSearchParams(location.search);
  for (const k of Object.keys(state)) if (params.get(k)) state[k] = params.get(k);
  q.value = state.q;
  // A place on the France & Europe map opens that view.
  if (state.place && $(`.map[data-map="fr"] .dot[data-place="${state.place}"]`)) showMap('fr');

  $('.filters').addEventListener('click', e => {
    const b = e.target.closest('.fl button');
    if (!b) return;
    state[b.dataset.f] = state[b.dataset.f] === b.dataset.v ? '' : b.dataset.v;
    apply();
  });
  q.addEventListener('input', () => { state.q = q.value.trim(); apply(); });
  const pick = k => { state.place = state.place === k ? '' : k; apply(); };
  for (const d of $$('.dot')) {
    const act = () => d.dataset.to ? showMap(d.dataset.to) : pick(d.dataset.place);
    d.addEventListener('click', act);
    d.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); act(); } });
  }
  nocity.addEventListener('click', () => pick('networks'));
  clear.addEventListener('click', () => { for (const k of Object.keys(state)) state[k] = ''; q.value = ''; apply(); });
  const toggleAll = $('#toggle-all');
  toggleAll.addEventListener('click', () => {
    const open = !recs.filter(r => !r.hidden).every(r => r.open);
    for (const r of recs) if (!r.hidden) r.open = open;
    toggleAll.textContent = open ? toggleAll.dataset.close : toggleAll.dataset.open;
  });
  apply(false);

  /* Open a record from a link (#O01), clearing filters that would hide it. */
  function openRecord(id, scroll = true) {
    const r = document.getElementById(id);
    if (!r || !r.classList.contains('rec')) return;
    if (r.hidden) { for (const k of Object.keys(state)) state[k] = ''; q.value = ''; apply(); }
    r.open = true;
    r.classList.add('flash'); setTimeout(() => r.classList.remove('flash'), 1800);
    if (scroll) r.scrollIntoView({ block: 'start', behavior: reduce ? 'auto' : 'smooth' });
  }
  document.addEventListener('click', e => {
    const a = e.target.closest('a[data-open]');
    if (!a) return;
    e.preventDefault();
    history.pushState(null, '', '#' + a.dataset.open);
    openRecord(a.dataset.open);
  });
  const REC = /^#(O|FR|EU)\d+$/;
  if (REC.test(location.hash)) openRecord(location.hash.slice(1));
  addEventListener('hashchange', () => { if (REC.test(location.hash)) openRecord(location.hash.slice(1)); });

  /* Tab sets (mails, host materials) */
  for (const set of $$('.tabset')) {
    const tabs = $$('[role="tab"]', set);
    const show = id => {
      for (const t of tabs) t.setAttribute('aria-selected', String(t.getAttribute('aria-controls') === id));
      for (const p of $$('.panel', set)) p.hidden = p.id !== id;
    };
    for (const t of tabs) t.addEventListener('click', () => show(t.getAttribute('aria-controls')));
    $('.tabs', set).addEventListener('keydown', e => {
      const i = tabs.indexOf(document.activeElement);
      if (i < 0 || !['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) return;
      e.preventDefault();
      const next = tabs[(i + (/Right|Down/.test(e.key) ? 1 : tabs.length - 1)) % tabs.length];
      next.focus(); show(next.getAttribute('aria-controls'));
    });
  }

  /* Today (Paris date): Gers week strip, plan timeline. */
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Paris' }).format(new Date());
  for (const li of $$('.gstrip li')) {
    if (li.dataset.day < today) { li.classList.add('past'); li.title = ui.past; }
    if (li.dataset.day === today) { li.classList.add('today'); li.title = ui.today; }
  }
  const gantt = $('.gantt');
  if (gantt && gantt.dataset.a <= today && today < gantt.dataset.b) {
    const a = Date.parse(gantt.dataset.a), b = Date.parse(gantt.dataset.b);
    const line = $('.today-line', gantt);
    line.style.left = ((Date.parse(today) - a) / (b - a) * 100).toFixed(2) + '%';
    line.dataset.l = ui.today; line.hidden = false;
    for (const p of $$('.ph', gantt)) if (p.dataset.from <= today && today <= p.dataset.to) p.classList.add('now');
  }

  /* Language links keep filters and the open record. */
  for (const a of $$('.langs a')) a.addEventListener('click', () => { a.href = a.getAttribute('href').split(/[?#]/)[0] + location.search + location.hash; });

  /* Section index follows the reader. */
  const links = new Map($$('.toc a').map(a => [a.getAttribute('href').slice(1), a]));
  const io = new IntersectionObserver(entries => {
    for (const e of entries) if (e.isIntersecting) {
      for (const a of links.values()) a.removeAttribute('aria-current');
      const a = links.get(e.target.id);
      if (a) { a.setAttribute('aria-current', 'true'); const box = a.parentElement; box.scrollTo({ left: a.offsetLeft - box.clientWidth / 2 + a.offsetWidth / 2 }); }
    }
  }, { rootMargin: '-40% 0px -55% 0px' });
  for (const id of links.keys()) { const s = document.getElementById(id); if (s) io.observe(s); }
})();
