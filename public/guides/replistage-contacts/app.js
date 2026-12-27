// /guides/replistage-contacts/ — addresses, copy, directory filters, map, tabs, today marker.
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  root.classList.add('js');
  const ui = JSON.parse($('#ui').textContent);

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

  /* Directory */
  const recs = $$('.rec');
  const groups = $$('.rgroup');
  const q = $('#q');
  const shown = $('#shown');
  const mapBox = $('.map');
  const dots = $$('.dot');
  const nocity = $('.nocity');
  const clear = $('#clear');
  const cityTag = $('.city-tag');
  const state = { group: '', p: '', kind: '', city: '', q: '' };
  const norm = s => s.normalize('NFKD').replace(/\p{Diacritic}/gu, '').toLowerCase();
  const index = new Map(recs.map(r => [r, norm(r.dataset.s + ' ' + r.textContent)]));
  const cityName = k => k === 'none' && nocity ? nocity.firstChild.textContent.trim() : ($(`.dot[data-city="${k}"]`)?.getAttribute('aria-label') || '').replace(/,.*$/, '');

  function apply(push = true) {
    const words = norm(state.q).split(/\s+/).filter(Boolean);
    let n = 0;
    for (const r of recs) {
      const ok = (!state.group || r.dataset.group === state.group) && (!state.p || r.dataset.p === state.p) &&
        (!state.kind || r.dataset.kind === state.kind) && (!state.city || r.dataset.city === state.city) &&
        words.every(w => index.get(r).includes(w));
      r.hidden = !ok; if (ok) n++;
    }
    for (const g of groups) g.hidden = !$$('.rec', g).some(r => !r.hidden);
    $('.empty').hidden = n > 0;
    shown.textContent = ui.shown.replace('{n}', n).replace('{t}', recs.length);
    for (const b of $$('.fl button')) b.setAttribute('aria-pressed', String(state[b.dataset.f] === b.dataset.v));
    for (const d of dots) d.setAttribute('aria-pressed', String(state.city === d.dataset.city));
    nocity?.setAttribute('aria-pressed', String(state.city === 'none'));
    mapBox.classList.toggle('filtering', !!state.city);
    cityTag.hidden = !state.city; cityTag.textContent = state.city ? '· ' + cityName(state.city) : '';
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

  $('.filters').addEventListener('click', e => {
    const b = e.target.closest('.fl button');
    if (!b) return;
    state[b.dataset.f] = state[b.dataset.f] === b.dataset.v ? '' : b.dataset.v;
    apply();
  });
  q.addEventListener('input', () => { state.q = q.value.trim(); apply(); });
  const pickCity = k => { state.city = state.city === k ? '' : k; apply(); };
  for (const d of dots) {
    d.addEventListener('click', () => pickCity(d.dataset.city));
    d.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pickCity(d.dataset.city); } });
  }
  nocity?.addEventListener('click', () => pickCity('none'));
  clear.addEventListener('click', () => { for (const k of Object.keys(state)) state[k] = ''; q.value = ''; apply(); });
  const toggleAll = $('#toggle-all');
  toggleAll.addEventListener('click', () => {
    const open = !recs.filter(r => !r.hidden).every(r => r.open);
    for (const r of recs) if (!r.hidden) r.open = open;
    toggleAll.textContent = open ? toggleAll.dataset.close : toggleAll.dataset.open;
  });
  apply(false);

  /* Open a record from a link (#T03), clearing filters that would hide it. */
  function openRecord(id, scroll = true) {
    const r = document.getElementById(ui.moved[id] || id);
    if (!r) return;
    const old = r.closest('.oldg');
    if (old) old.open = true;
    if (r.hidden) { for (const k of Object.keys(state)) state[k] = ''; q.value = ''; apply(); }
    if (r.classList.contains('rec')) r.open = true;
    r.classList.add('flash'); setTimeout(() => r.classList.remove('flash'), 1800);
    if (scroll) r.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }
  document.addEventListener('click', e => {
    const a = e.target.closest('a[data-open]');
    if (!a) return;
    e.preventDefault();
    history.pushState(null, '', '#' + a.dataset.open);
    openRecord(a.dataset.open);
  });
  if (/^#[A-Z]+\d+$/.test(location.hash)) openRecord(location.hash.slice(1));
  addEventListener('hashchange', () => { if (/^#[A-Z]+\d+$/.test(location.hash)) openRecord(location.hash.slice(1)); });

  /* Mail templates as tabs */
  const tabs = $$('.tabs [role="tab"]');
  const show = id => {
    for (const t of tabs) t.setAttribute('aria-selected', String(t.getAttribute('aria-controls') === id));
    for (const p of $$('.letter')) p.hidden = p.id !== id;
  };
  for (const t of tabs) t.addEventListener('click', () => show(t.getAttribute('aria-controls')));
  $('.tabs').addEventListener('keydown', e => {
    const i = tabs.indexOf(document.activeElement);
    if (i < 0 || !['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
    const n = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
    n.focus(); show(n.getAttribute('aria-controls'));
  });
  show(tabs[0].getAttribute('aria-controls'));

  /* Plan: mark today (Paris date) when it falls inside the window. */
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Paris' }).format(new Date());
  const day = $(`.days [data-day="${today}"]`);
  if (day) { day.classList.add('today'); day.title = ui.today; }
  for (const s of $$('.step')) if (s.dataset.from <= today && today <= s.dataset.to) s.classList.add('now');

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
