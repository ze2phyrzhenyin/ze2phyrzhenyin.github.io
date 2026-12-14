(() => {
  'use strict';
  const root = document.documentElement;
  root.classList.add('js');
  const cfg = JSON.parse(document.getElementById('cfg').textContent);
  const ui = cfg.ui;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const fill = (t, o) => t.replace(/\{(\w+)\}/g, (_, k) => o[k] ?? '');
  const EASE = 'cubic-bezier(.22,.61,.36,1)';

  /* ---------- Dates ---------- */
  const todayISO = (() => { const n = new Date(); return `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, '0')}-${String(n.getDate()).padStart(2, '0')}`; })();
  const dayNum = iso => Math.round(Date.parse(iso + 'T00:00:00Z') / 864e5);
  const daysTo = iso => dayNum(iso) - dayNum(todayISO);
  const countText = n => n === 1 && ui.day1 ? ui.day1 : n > 0 ? fill(ui.days, { n }) : n === 0 ? ui.today : ui.passed;
  const agoText = n => n === 1 && cfg.lang === 'en' ? '1 day ago' : fill(ui.daysAfter, { n });
  // Short date; the year is left out only for the current year.
  const shortDate = iso => {
    const d = new Date(iso + 'T12:00:00Z');
    const t = cfg.lang === 'zh' ? `${d.getUTCMonth() + 1} 月 ${d.getUTCDate()} 日` : new Intl.DateTimeFormat({ en: 'en-GB', fr: 'fr-FR' }[cfg.lang], { month: 'short', day: 'numeric', timeZone: 'UTC' }).format(d);
    return iso.slice(0, 4) !== todayISO.slice(0, 4) ? `${t} ${iso.slice(0, 4)}` : t;
  };
  $$('.wk-dl time[datetime]').forEach(t => { t.textContent = shortDate(t.dateTime); });
  // How long ago the research was done.
  $$('[data-since]').forEach(el => { const n = -daysTo(el.dataset.since); el.textContent = n > 0 ? ' · ' + agoText(n) : ''; });
  // Everything below that depends on the date reads the visitor's clock: day counts, past deadlines,
  // statuses and sort order change by themselves. The static HTML carries the state on the day of checking.
  const isPast = iso => !!iso && daysTo(iso) < 0;
  // Put list items whose date has passed after the others, keeping their order.
  const pastLast = list => { if (list) $$(':scope>li[data-deadline]', list).filter(li => isPast(li.dataset.deadline)).forEach(li => list.append(li)); };
  const fmt = new Intl.DateTimeFormat({ zh: 'zh-CN', en: 'en-GB', fr: 'fr-FR' }[cfg.lang], { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' });

  /* ---------- Theme toggle ---------- */
  const themeBtn = $('.guide-theme-toggle');
  function themeLabel() {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    const [lightAction, darkAction, light, dark] = ui.theme;
    themeBtn.textContent = next === 'light' ? light : dark;
    const label = next === 'light' ? lightAction : darkAction;
    themeBtn.setAttribute('aria-label', label); themeBtn.title = label;
    const meta = $('meta[name="theme-color"]'); if (meta) meta.content = root.dataset.theme === 'dark' ? '#0f1113' : '#f7f7f5';
  }
  themeBtn.addEventListener('click', () => window.GuideTheme?.toggle());
  document.addEventListener('guide-theme-change', themeLabel);
  themeLabel();
  // Language links keep the open card or section.
  $$('.bar-langs a').forEach(a => a.addEventListener('click', () => { a.href = a.href.split('#')[0] + location.search + location.hash; }));

  /* ---------- Toast and copy ---------- */
  const toast = $('.toast');
  let toastTimer = 0;
  function say(text) { toast.textContent = text; toast.classList.add('is-on'); clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove('is-on'), 1600); }
  async function copyText(text) {
    try { await navigator.clipboard.writeText(text); return true; } catch {
      const t = document.createElement('textarea'); t.value = text; t.setAttribute('readonly', ''); t.style.cssText = 'position:fixed;opacity:0;top:0';
      document.body.append(t); t.select(); let ok = false; try { ok = document.execCommand('copy'); } catch { /* no clipboard */ } t.remove(); return ok;
    }
  }
  document.addEventListener('click', async e => {
    const b = e.target.closest('.copy'); if (!b) return;
    e.preventDefault();
    if (!(await copyText(b.dataset.copy))) return;
    const span = b.querySelector('span'), old = span.textContent;
    b.classList.add('is-done'); span.textContent = b.dataset.done;
    say(b.dataset.done);
    clearTimeout(b._t); b._t = setTimeout(() => { b.classList.remove('is-done'); span.textContent = old; }, 1600);
  });

  /* ---------- Section nav ---------- */
  const navLinks = $$('.bar-nav a'), ink = $('.bar-ink'), nav = $('.bar-nav');
  const secs = navLinks.map(a => document.getElementById(a.dataset.nav));
  let current = null;
  function setNav(id) {
    if (id === current) return; current = id;
    navLinks.forEach(a => a.classList.toggle('is-on', a.dataset.nav === id));
    const a = navLinks.find(x => x.dataset.nav === id);
    if (!a) { ink.style.opacity = 0; nav.scrollTo({ left: 0, behavior: reduce ? 'auto' : 'smooth' }); return; }
    ink.style.opacity = 1; ink.style.width = a.offsetWidth - 20 + 'px'; ink.style.transform = `translateX(${a.offsetLeft + 10}px)`;
    if (nav.scrollWidth > nav.clientWidth) nav.scrollTo({ left: a.offsetLeft - 40, behavior: reduce ? 'auto' : 'smooth' });
  }
  function spy() {
    const y = innerHeight * 0.3;
    let id = null;
    for (const s of secs) if (s && s.getBoundingClientRect().top < y) id = s.id;
    setNav(id);
  }
  addEventListener('scroll', () => requestAnimationFrame(spy), { passive: true });
  addEventListener('resize', () => { current = null; spy(); });
  spy();

  /* ---------- Details open and close, animated ---------- */
  function animateDetails(det, open) {
    const body = det.querySelector(':scope > summary + *');
    if (reduce || !body || !body.animate) { det.open = open; return; }
    det._anim?.cancel();
    if (open) {
      det.open = true;
      const h = body.scrollHeight;
      det._anim = body.animate([{ height: '0px', opacity: 0 }, { height: h + 'px', opacity: 1 }], { duration: Math.min(520, 220 + h / 6), easing: EASE });
    } else {
      const h = body.offsetHeight;
      det._anim = body.animate([{ height: h + 'px', opacity: 1 }, { height: '0px', opacity: 0 }], { duration: Math.min(380, 180 + h / 10), easing: EASE });
      det._anim.onfinish = () => { det.open = false; };
    }
    body.style.overflow = 'hidden';
    det._anim.addEventListener('finish', () => { body.style.overflow = ''; det._anim = null; });
  }
  document.addEventListener('click', e => {
    const sum = e.target.closest('details > summary'); if (!sum) return;
    e.preventDefault();
    const det = sum.parentElement;
    animateDetails(det, !det.open || !!det._anim && det._anim.playState === 'running' && !det.open);
  });
  addEventListener('beforeprint', () => $$('details').forEach(d => { d.open = true; }));

  /* ---------- Routes and filters ---------- */
  const routes = $$('.route');
  // A specific open project (tier A) whose firm deadline has passed becomes history (tier D).
  routes.forEach(r => {
    const dl = $('.r-deadline[data-deadline]', r);
    if (r.dataset.tier !== 'A' || !dl || dl.hasAttribute('data-uncertain') || !isPast(dl.dataset.deadline)) return;
    r.dataset.tier = 'D';
    const t = $('.r-meta .tier', r); t.className = 'tier tier-D'; t.textContent = 'D'; t.title = cfg.tierD;
  });
  $$('.chip-tier').forEach(c => {
    const k = routes.filter(r => r.dataset.tier === c.dataset.v).length;
    c.lastElementChild.textContent = k;
    c.hidden = !k;
  });
  const byId = Object.fromEntries(routes.map(r => [r.dataset.id, r]));
  const groups = $$('.r-group[data-group]');
  const state = { country: '', tier: '', interest: '', place: '', row: '' };
  const chips = $$('.chip[data-f]');
  const shownEl = $('.f-shown'), clearBtn = $('.f-clear'), gapEl = $('.f-gap'), empty = $('.ex-empty');

  const match = (r, skip) => (skip === 'country' || !state.country || r.dataset.country === state.country)
    && (skip === 'tier' || !state.tier || r.dataset.tier === state.tier)
    && (skip === 'interest' || !state.interest || cfg.interests[state.interest].includes(r.dataset.id))
    && (skip === 'place' || !state.place || r.dataset.place === state.place)
    && (skip === 'row' || !state.row || rowRoutes(state.row).includes(r.dataset.id));
  function rowRoutes(id) { return ($(`.tl-row[data-row="${id}"]`)?.dataset.routes || '').split(' '); }

  function flip(apply) {
    if (reduce || !Element.prototype.animate) { apply(); return; }
    const items = [...routes, ...groups, empty];
    const first = new Map(items.map(el => [el, el.hidden ? null : el.getBoundingClientRect()]));
    apply();
    for (const el of items) {
      const a = first.get(el);
      if (el.hidden) continue;
      const b = el.getBoundingClientRect();
      if (!a) { el.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 380, easing: EASE, delay: 60 }); continue; }
      const dy = a.top - b.top;
      if (Math.abs(dy) > 1 && Math.abs(dy) < innerHeight * 2) el.animate([{ transform: `translateY(${dy}px)` }, { transform: 'none' }], { duration: 420, easing: EASE });
    }
  }

  function render(opts = {}) {
    const run = () => {
      let n = 0;
      for (const r of routes) { const ok = match(r); r.hidden = !ok; if (ok) n++; }
      for (const g of groups) {
        const visible = $$('.route', g).filter(r => !r.hidden).length;
        g.hidden = visible === 0;
        const c = $('.g-count', g); if (c) c.textContent = visible === +c.dataset.total ? c.dataset.total : `${visible} / ${c.dataset.total}`;
      }
      empty.hidden = n > 0;
      shownEl.textContent = fill(ui.shown, { n, t: routes.length });
      const any = Object.values(state).some(Boolean);
      clearBtn.hidden = !any;
      for (const c of chips) {
        const f = c.dataset.f, v = c.dataset.v;
        c.setAttribute('aria-pressed', String(state[f] === v));
        if (v) { const k = routes.filter(r => match(r, f) && ({ country: r.dataset.country === v, tier: r.dataset.tier === v, interest: cfg.interests[v]?.includes(r.dataset.id) })[f]).length; c.classList.toggle('is-zero', k === 0); }
      }
      const ic = chips.find(c => c.dataset.f === 'interest' && c.dataset.v === state.interest && state.interest);
      gapEl.textContent = '';
      if (ic) { const b = document.createElement('b'); b.textContent = ic.firstChild.textContent; gapEl.append(b, document.createTextNode({ zh: '：', en: ': ', fr: ' : ' }[cfg.lang] + ic.dataset.gap)); }
      globe?.filter(routes.filter(r => !r.hidden).map(r => r.dataset.id));
      globe?.setPlace(state.place);
      const q = new URLSearchParams(location.search);
      for (const [k, v] of Object.entries(state)) v ? q.set(k, v) : q.delete(k);
      const s = q.toString();
      history.replaceState(history.state, '', location.pathname + (s ? '?' + s : '') + location.hash);
    };
    opts.animate === false ? run() : flip(run);
  }
  function set(f, v, opts) { state[f] = state[f] === v ? '' : v; render(opts); }
  chips.forEach(c => c.addEventListener('click', () => set(c.dataset.f, c.dataset.v)));
  function clearAll() { for (const k in state) state[k] = ''; render(); }
  clearBtn.addEventListener('click', clearAll);
  $('.f-clear-2').addEventListener('click', clearAll);
  {
    const q = new URLSearchParams(location.search);
    for (const k in state) { const v = q.get(k); if (v) state[k] = v; }
    if (state.interest && !cfg.interests[state.interest]) state.interest = '';
  }

  function scrollToEl(el, block = 'start') { el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block }); }
  function flash(el) { el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash'); }
  function openRoute(id, { scroll = true, open = true } = {}) {
    const r = byId[id]; if (!r) return;
    if (r.hidden) { for (const k in state) state[k] = ''; render({ animate: false }); }
    const det = $('.r-more', r);
    if (open && det && !det.open) animateDetails(det, true);
    if (scroll) setTimeout(() => { scrollToEl(r); flash(r); }, 30);
  }
  function fromHash() {
    const h = decodeURIComponent(location.hash.slice(1));
    if (h.startsWith('r-')) openRoute(h.slice(2));
    else if (h.startsWith('w-')) openRecord(h.slice(2));
    else if (h.startsWith('x-')) openProgramme(h.slice(2));
    else if (h.startsWith('s-')) { const s = document.getElementById(h); if (s) { srcInput.value = ''; filterSources(''); setTimeout(() => flash(s), 300); } }
  }
  addEventListener('hashchange', fromHash);
  $$('.r-anchor').forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    const id = a.closest('.route').dataset.id;
    history.replaceState(history.state, '', location.pathname + location.search + '#r-' + id);
    const det = $('.r-more', byId[id]);
    animateDetails(det, !det.open);
  }));
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#r-"]:not(.r-anchor)'); if (!a) return;
    e.preventDefault();
    const id = a.getAttribute('href').slice(3);
    history.pushState(null, '', location.pathname + location.search + '#r-' + id);
    openRoute(id);
  });

  // Hovering a card turns the globe toward it.
  let hoverTimer = 0;
  routes.forEach(r => {
    const on = () => { clearTimeout(hoverTimer); routes.forEach(x => x.classList.toggle('is-hot', x === r)); globe?.focus([r.dataset.id]); };
    const off = () => { hoverTimer = setTimeout(() => { r.classList.remove('is-hot'); globe?.release(); }, 250); };
    r.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') on(); });
    r.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') off(); });
    r.addEventListener('focusin', on);
    r.addEventListener('focusout', off);
  });
  // On narrow screens the card nearest the top of the viewport drives the globe.
  if (matchMedia('(max-width: 900px)').matches && 'IntersectionObserver' in window) {
    const seen = new Map();
    const io = new IntersectionObserver(es => {
      es.forEach(e => seen.set(e.target, e.isIntersecting ? e.boundingClientRect.top : null));
      const vis = [...seen].filter(([, t]) => t !== null).sort((a, b) => a[1] - b[1]);
      if (vis[0] && globeVisible()) globe?.focus([vis[0][0].dataset.id], true);
    }, { rootMargin: '-30% 0px -50% 0px' });
    routes.forEach(r => io.observe(r));
  }

  /* ---------- Timeline ---------- */
  const tl = $('.tl');
  if (tl) {
    const a0 = dayNum(tl.dataset.a0), a1 = dayNum(tl.dataset.a1);
    const frac = iso => (dayNum(iso) - a0) / (a1 - a0);
    const t = Math.max(0, Math.min(1, frac(todayISO)));
    tl.style.setProperty('--t', t);
    if (frac(todayISO) < 0 || frac(todayISO) > 1) $('.tl-today', tl).hidden = true;
    const rows = $$('.tl-row', tl);
    rows.forEach((row, i) => {
      row.style.setProperty('--i', i);
      const n = daysTo(row.dataset.deadline);
      row.classList.toggle('is-past', n < 0);
      $('[data-count]', row).textContent = countText(n);
    });
    const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { requestAnimationFrame(() => tl.classList.add('is-in')); io.disconnect(); } }, { threshold: 0.2 });
    reduce ? tl.classList.add('is-in') : io.observe(tl);

    const hot = row => {
      tl.classList.toggle('is-hover', !!row);
      rows.forEach(r => r.classList.toggle('is-hot', r === row));
      if (row) globe?.focus(row.dataset.routes.split(' ')); else globe?.release();
    };
    rows.forEach(row => {
      row.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') hot(row); });
      row.addEventListener('focus', () => hot(row));
      row.addEventListener('blur', () => hot(null));
      const go = () => {
        state.row = row.dataset.row; state.country = state.tier = state.interest = state.place = '';
        render({ animate: false });
        scrollToEl($('#routes'));
      };
      row.addEventListener('click', go);
      row.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
    });
    $('.tl-rows', tl).addEventListener('pointerleave', () => hot(null));
    // Scrubbing: a date under the pointer.
    const hover = $('.tl-hover', tl), hoverText = $('span', hover), axis = $('.tl-axis', tl);
    tl.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse') return;
      const ar = axis.getBoundingClientRect(), tr = tl.getBoundingClientRect();
      const x = e.clientX - ar.left;
      if (x < 0 || x > ar.width) { tl.classList.remove('is-scrub'); return; }
      const day = a0 + Math.round(x / ar.width * (a1 - a0));
      const iso = new Date(day * 864e5).toISOString().slice(0, 10);
      const n = daysTo(iso);
      hover.style.left = (ar.left - tr.left + x) + 'px';
      hoverText.textContent = fmt.format(new Date(iso + 'T12:00:00Z')) + (n > 0 ? ' · ' + fill(ui.days, { n }) : n < 0 ? ' · ' + agoText(-n) : ' · ' + ui.today);
      tl.classList.add('is-scrub');
    });
    tl.addEventListener('pointerleave', () => tl.classList.remove('is-scrub'));
  }
  // Countdowns on cards.
  $$('.r-deadline[data-deadline]').forEach(el => {
    const n = daysTo(el.dataset.deadline);
    el.classList.toggle('is-past', n < 0);
    $('[data-count]', el).textContent = countText(n);
  });
  // Findings that point at a timeline row light it up.
  $$('.finding[data-row]').forEach(a => a.addEventListener('click', () => {
    const row = $(`.tl-row[data-row="${a.dataset.row}"]`);
    if (row) setTimeout(() => { row.classList.add('is-hot'); tl.classList.add('is-hover'); setTimeout(() => { row.classList.remove('is-hot'); tl.classList.remove('is-hover'); }, 1800); }, 400);
  }));

  /* ---------- Source popover ---------- */
  const pop = $('.pop'), popBody = $('.pop-body');
  let popFor = null;
  function closePop() { if (!popFor) return; popFor.setAttribute('aria-expanded', 'false'); popFor = null; pop.hidden = true; }
  document.addEventListener('click', e => {
    const a = e.target.closest('a.src:not(.src-ext)');
    if (!a) { if (popFor && !pop.contains(e.target)) closePop(); return; }
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    if (popFor === a) { closePop(); return; }
    closePop();
    const li = document.getElementById('s-' + a.dataset.src); if (!li) return;
    popBody.innerHTML = '';
    const id = document.createElement('span'); id.className = 's-id'; id.textContent = a.dataset.src;
    const content = li.querySelector('div').cloneNode(true);
    const more = document.createElement('a'); more.href = '#s-' + a.dataset.src; more.textContent = '#' + a.dataset.src; more.className = 'pop-more';
    more.addEventListener('click', () => closePop());
    popBody.append(id, ...content.childNodes);
    popFor = a; a.setAttribute('aria-expanded', 'true');
    pop.hidden = false;
    const r = a.getBoundingClientRect(), w = pop.offsetWidth, h = pop.offsetHeight;
    let left = r.left + scrollX + r.width / 2 - w / 2;
    left = Math.max(12 + scrollX, Math.min(left, scrollX + document.documentElement.clientWidth - w - 12));
    const below = r.bottom + h + 12 < innerHeight;
    pop.style.left = left + 'px';
    pop.style.top = (below ? r.bottom + scrollY + 8 : r.top + scrollY - h - 8) + 'px';
    pop.style.setProperty('--ox', (r.left + scrollX + r.width / 2 - left) + 'px');
    pop.style.setProperty('--oy', below ? '0' : '100%');
    pop.classList.remove('is-in'); void pop.offsetWidth; pop.classList.add('is-in');
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { closePop(); globe?.hideTip(); } });
  addEventListener('resize', closePop);

  /* ---------- Sources search ---------- */
  const srcInput = $('#s-q'), srcItems = $$('.sources li'), srcCount = $('.s-count');
  const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  srcItems.forEach(li => { li._t = norm(li.textContent); });
  function filterSources(q) {
    const terms = norm(q).split(/\s+/).filter(Boolean);
    let n = 0;
    srcItems.forEach(li => { const ok = terms.every(t => li._t.includes(t)); li.hidden = !ok; if (ok) n++; });
    srcCount.textContent = terms.length ? `${n} / ${srcItems.length}` : '';
  }
  srcInput.addEventListener('input', () => filterSources(srcInput.value));

  /* ---------- Hero country links ---------- */
  $$('.hero-countries a').forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    for (const k in state) state[k] = '';
    state.country = a.dataset.country; render({ animate: false });
    scrollToEl($('#routes'));
  }));

  /* ---------- Tabs (templates, countries) ---------- */
  $$('[role=tablist]').forEach(list => {
    const tabs = $$('[role=tab]', list);
    function selectTab(tab, focus) {
      tabs.forEach(t => { const on = t === tab; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; const p = document.getElementById(t.getAttribute('aria-controls')); if (on && p.hidden) { p.hidden = false; p.classList.remove('is-in'); void p.offsetWidth; p.classList.add('is-in'); } else if (!on) p.hidden = true; });
      if (focus) tab.focus();
      if (list.scrollWidth > list.clientWidth) tab.scrollIntoView({ block: 'nearest', inline: 'center', behavior: reduce ? 'auto' : 'smooth' });
    }
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => selectTab(t));
      t.addEventListener('keydown', e => {
        const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
        if (d) { e.preventDefault(); selectTab(tabs[(i + d + tabs.length) % tabs.length], true); }
        if (e.key === 'Home') { e.preventDefault(); selectTab(tabs[0], true); }
        if (e.key === 'End') { e.preventDefault(); selectTab(tabs[tabs.length - 1], true); }
      });
    });
  });

  /* ---------- Research interest split ---------- */
  const segs = $$('.split-seg'), segText = $('.split-text');
  function segOn(i) {
    segs.forEach(s => s.classList.toggle('is-on', s.dataset.i === i));
    segText?.classList.toggle('has-on', i != null);
    $$('li', segText).forEach(li => li.classList.toggle('is-on', li.dataset.i === i));
  }
  let segLocked = null;
  segs.forEach(s => {
    s.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse' && segLocked == null) segOn(s.dataset.i); });
    s.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse' && segLocked == null) segOn(null); });
    s.addEventListener('click', () => { segLocked = segLocked === s.dataset.i ? null : s.dataset.i; segOn(segLocked); });
  });

  /* ---------- Three-minute timer ---------- */
  const pitch = $('.pitch');
  if (pitch) {
    const total = +pitch.dataset.total, go = $('.pitch-go', pitch), head = $('.pitch-head', pitch), clock = $('.pitch-clock', pitch);
    const psegs = $$('.pitch-seg', pitch), ptext = $('.pitch-text', pitch);
    const secs = psegs.map(s => +s.style.flexGrow || parseFloat(s.style.flex));
    const mmss = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
    let start = 0, raf = 0;
    function stop() { cancelAnimationFrame(raf); raf = 0; pitch.classList.remove('is-run'); go.textContent = go.dataset.start; psegs.forEach(s => s.classList.remove('is-on')); ptext.classList.remove('has-on'); $$('li', ptext).forEach(l => l.classList.remove('is-on')); clock.textContent = `0:00 / ${mmss(total)}`; }
    function tick() {
      const el = (performance.now() - start) / 1000;
      if (el >= total) { stop(); say(mmss(total)); return; }
      const w = $('.pitch-bar', pitch).clientWidth;
      head.style.transform = `translateX(${el / total * w - 1}px)`;
      let acc = 0, idx = 0; for (let i = 0; i < secs.length; i++) { if (el >= acc) idx = i; acc += secs[i]; }
      psegs.forEach((s, i) => s.classList.toggle('is-on', i === idx));
      ptext.classList.add('has-on'); $$('li', ptext).forEach((l, i) => l.classList.toggle('is-on', i === idx));
      clock.textContent = `${mmss(el)} / ${mmss(total)}`;
      raf = requestAnimationFrame(tick);
    }
    go.addEventListener('click', () => { if (raf) { stop(); return; } start = performance.now(); pitch.classList.add('is-run'); go.textContent = go.dataset.stop; tick(); });
  }

  /* ---------- Globe ---------- */
  const globe = makeGlobe($('.ex-side .globe'), { view: { lon: 96, lat: 10, zoom: 0.9 } });
  const globeVisible = () => globe?.isVisible() || false;

  function makeGlobe(box, opts) {
    if (!box || !window.CanvasRenderingContext2D) return null;
    const canvas = document.createElement('canvas');
    canvas.setAttribute('aria-hidden', 'true');
    box.prepend(canvas);
    const ctx = canvas.getContext('2d');
    const labelsEl = $('.globe-labels', box) || box, resetBtn = $('.globe-reset', box);
    const D = Math.PI / 180;
    const vec = (lon, lat) => [Math.cos(lat * D) * Math.cos(lon * D), Math.cos(lat * D) * Math.sin(lon * D), Math.sin(lat * D)];
    const dot3 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
    const angle = (a, b) => Math.acos(Math.max(-1, Math.min(1, dot3(a, b))));
    const toLL = v => { const l = Math.hypot(...v); return [Math.atan2(v[1], v[0]) / D, Math.asin(v[2] / l) / D]; };

    const bin = atob(cfg.land), N = 24000, GA = Math.PI * (3 - Math.sqrt(5));
    const pts = [];
    for (let i = 0; i < N; i++) {
      if (!(bin.charCodeAt(i >> 3) & (1 << (i & 7)))) continue;
      const y = 1 - (i + 0.5) * 2 / N, r = Math.sqrt(1 - y * y), t = i * GA;
      const lat = Math.asin(y), lon = Math.atan2(Math.sin(t) * r, Math.cos(t) * r);
      pts.push(Math.cos(lat) * Math.cos(lon), Math.cos(lat) * Math.sin(lon), Math.sin(lat));
    }
    const P = new Float32Array(pts), NP = P.length / 3;
    const scr = new Float32Array(NP * 2), bucket = new Uint8Array(NP);

    const pins = new Map();
    for (const [key, [lon, lat, name]] of Object.entries(cfg.places)) pins.set(key, { key, name, v: vec(lon, lat), ids: [], sx: 0, sy: 0, vis: false, dim: false });
    for (const r of routes) pins.get(r.dataset.place)?.ids.push(r.dataset.id);
    const home = pins.get(cfg.home);
    const placeOf = Object.fromEntries(routes.map(r => [r.dataset.id, r.dataset.place]));
    const arcs = [...pins.values()].filter(p => p !== home)
      .sort((a, b) => angle(home.v, a.v) - angle(home.v, b.v))
      .map((p, i) => ({ pin: p, w: angle(home.v, p.v), i }));

    let W = 0, H = 0, dpr = 1, colors = {};
    const HOME_VIEW = opts.view;
    let lon0 = HOME_VIEW.lon, lat0 = HOME_VIEW.lat, zoom = HOME_VIEW.zoom;
    let target = null, active = new Set(), hover = null, place = '';
    let dragging = null, vx = 0, vy = 0, visible = false, raf = 0, last = 0;
    let t0 = 0, intro = !reduce, introDone = reduce;

    function readColors() {
      const cs = getComputedStyle(box);
      const v = n => cs.getPropertyValue(n).trim();
      colors = { sea: v('--sea'), sea2: v('--sea2'), dot: v('--dot'), dotA: parseFloat(v('--dot-a')) || 0.6, acc: v('--acc'), bg: v('--bg'), ink: v('--ink'), mute: v('--mute'), line: v('--line2'), paper: v('--paper'), sans: getComputedStyle(document.body).fontFamily };
    }
    function resize() {
      const r = box.getBoundingClientRect();
      dpr = Math.min(2, devicePixelRatio || 1);
      W = r.width; H = r.height;
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      kick();
    }
    readColors();
    new ResizeObserver(resize).observe(box);
    document.addEventListener('guide-theme-change', () => { readColors(); kick(); });
    const io = new IntersectionObserver(e => {
      visible = e[0].isIntersecting && !document.hidden;
      if (visible && !introDone && !t0) { t0 = performance.now(); }
      if (visible) kick();
    }, { threshold: 0.15 });
    io.observe(box);
    document.addEventListener('visibilitychange', () => { visible = !document.hidden && box.getBoundingClientRect().bottom > 0; if (visible) kick(); });

    function kick() { if (!raf && visible) { last = performance.now(); raf = requestAnimationFrame(frame); } }
    const wrap = d => ((d + 540) % 360) - 180;
    function frame(now) {
      raf = 0;
      const dt = Math.min(0.064, (now - last) / 1000); last = now;
      let moving = !!dragging;
      if (!dragging && (Math.abs(vx) > 0.5 || Math.abs(vy) > 0.5)) {
        lon0 -= vx * dt; lat0 = Math.max(-70, Math.min(75, lat0 + vy * dt));
        const f = Math.pow(0.03, dt); vx *= f; vy *= f; moving = true;
      } else if (!dragging) {
        const goal = target || (userMoved || opts.spin ? null : HOME_VIEW);
        if (!goal && opts.spin && !reduce && !hover && performance.now() > spinAt) { lon0 -= 5 * dt * Math.min(1, (performance.now() - spinAt) / 1500); moving = true; }
        if (goal) {
          const k = reduce ? 1 : 1 - Math.pow(0.0025, dt);
          lon0 += wrap(goal.lon - lon0) * k; lat0 += (goal.lat - lat0) * k; zoom += (goal.zoom - zoom) * k;
          moving = Math.abs(wrap(goal.lon - lon0)) + Math.abs(goal.lat - lat0) + Math.abs(goal.zoom - zoom) * 40 > 0.02;
        }
      }
      draw(now);
      if (intro && t0 && now - t0 > 3200) { intro = false; introDone = true; }
      const pulse = active.size > 0 && !reduce;
      if (visible && (moving || (intro && t0) || pulse)) raf = requestAnimationFrame(frame);
    }
    let userMoved = false, spinAt = performance.now() + 3600;

    function draw(now) {
      const c = ctx;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      c.clearRect(0, 0, W, H);
      if (!W || !H) return;
      const ti = intro ? (t0 ? Math.min(1, (now - t0) / 1100) : 0) : 1;
      const e = 1 - Math.pow(1 - ti, 3);
      const cx = W / 2, cy = H / 2;
      const R0 = Math.min(W, H) / 2 * (opts.scale || 0.92);
      const R = R0 * zoom * (0.9 + 0.1 * e);
      c.globalAlpha = e;
      const clipR = zoom <= 1.001 ? Math.hypot(W, H) : R0 * (1 + 0.4 / ((zoom - 1) * 8 + 1));
      const lens = Math.min(R, clipR);
      const g = c.createRadialGradient(cx - lens * 0.35, cy - lens * 0.4, lens * 0.05, cx, cy, lens);
      g.addColorStop(0, colors.sea); g.addColorStop(1, colors.sea2);
      c.save();
      c.beginPath(); c.arc(cx, cy, lens, 0, Math.PI * 2); c.fillStyle = g; c.fill();
      c.lineWidth = 1; c.strokeStyle = colors.line; c.stroke();
      c.beginPath(); c.arc(cx, cy, clipR, 0, Math.PI * 2); c.clip();
      const l = lon0 * D, p = lat0 * D, cl = Math.cos(l), sl = Math.sin(l), cp = Math.cos(p), sp = Math.sin(p);
      const proj = (x, y, z) => { const x1 = x * cl + y * sl, y1 = -x * sl + y * cl; return [cx + R * y1, cy - R * (-x1 * sp + z * cp), x1 * cp + z * sp]; };
      const s = Math.max(1.1, Math.min(3.4, R / 120));
      for (let i = 0; i < NP; i++) {
        const x = P[i * 3], y = P[i * 3 + 1], z = P[i * 3 + 2];
        const x1 = x * cl + y * sl, depth = x1 * cp + z * sp;
        if (depth <= 0.02) { bucket[i] = 255; continue; }
        const sx = cx + R * (-x * sl + y * cl), sy = cy - R * (-x1 * sp + z * cp);
        if (sx < -4 || sx > W + 4 || sy < -4 || sy > H + 4) { bucket[i] = 255; continue; }
        scr[i * 2] = sx; scr[i * 2 + 1] = sy; bucket[i] = Math.min(3, (depth * 4) | 0);
      }
      c.fillStyle = colors.dot;
      for (let b = 0; b < 4; b++) {
        c.globalAlpha = e * colors.dotA * (0.18 + 0.82 * Math.pow((b + 0.5) / 4, 0.7));
        c.beginPath();
        if (s > 1.9) { for (let i = 0; i < NP; i++) if (bucket[i] === b) { c.moveTo(scr[i * 2] + s / 2, scr[i * 2 + 1]); c.arc(scr[i * 2], scr[i * 2 + 1], s / 2, 0, 6.2832); } }
        else for (let i = 0; i < NP; i++) if (bucket[i] === b) c.rect(scr[i * 2] - s / 2, scr[i * 2 + 1] - s / 2, s, s);
        c.fill();
      }
      c.globalAlpha = 1;
      const anyActive = active.size > 0;
      for (const a of arcs) {
        const on = active.has(a.pin.key) || place === a.pin.key;
        let prog = 1;
        if (intro) prog = t0 ? Math.max(0, Math.min(1, (now - t0 - 450 - a.i * 140) / 1100)) : 0;
        if (prog <= 0) continue;
        prog = 1 - Math.pow(1 - prog, 3);
        const alpha = a.pin.dim ? 0.07 : on ? 1 : anyActive || place ? 0.14 : 0.45;
        const lift = Math.min(0.2, a.w * 0.16), steps = 72, sw = Math.sin(a.w);
        c.beginPath();
        let pen = false, head = null;
        for (let k = 0; k <= steps * prog; k++) {
          const t = k / steps;
          const f1 = Math.sin((1 - t) * a.w) / sw, f2 = Math.sin(t * a.w) / sw, h = 1 + lift * Math.sin(Math.PI * t);
          const [sx, sy, depth] = proj((f1 * home.v[0] + f2 * a.pin.v[0]) * h, (f1 * home.v[1] + f2 * a.pin.v[1]) * h, (f1 * home.v[2] + f2 * a.pin.v[2]) * h);
          const show = depth > 0 || Math.hypot(sx - cx, sy - cy) > R;
          if (show) { if (pen) c.lineTo(sx, sy); else c.moveTo(sx, sy); pen = true; head = [sx, sy]; } else pen = false;
        }
        c.strokeStyle = colors.acc; c.globalAlpha = alpha * e; c.lineWidth = on ? 2 : 1.2; c.stroke();
        if (head && prog < 1) { c.globalAlpha = e; c.fillStyle = colors.acc; c.beginPath(); c.arc(head[0], head[1], 2.4, 0, Math.PI * 2); c.fill(); }
        if (on && !reduce) {
          for (const off of [0, 0.5]) {
            const t = ((now / 1800) + off) % 1;
            const f1 = Math.sin((1 - t) * a.w) / sw, f2 = Math.sin(t * a.w) / sw, h = 1 + lift * Math.sin(Math.PI * t);
            const [sx, sy, depth] = proj((f1 * home.v[0] + f2 * a.pin.v[0]) * h, (f1 * home.v[1] + f2 * a.pin.v[1]) * h, (f1 * home.v[2] + f2 * a.pin.v[2]) * h);
            if (depth > 0 || Math.hypot(sx - cx, sy - cy) > R) { c.globalAlpha = 1; c.fillStyle = colors.acc; c.beginPath(); c.arc(sx, sy, 2.6, 0, Math.PI * 2); c.fill(); }
          }
        }
      }
      c.globalAlpha = 1;
      c.restore();
      // Pins and labels.
      const labels = [];
      for (const pin of pins.values()) {
        const [sx, sy, depth] = proj(...pin.v);
        pin.sx = sx; pin.sy = sy;
        pin.vis = depth > 0.04 && sx > 0 && sx < W && sy > 0 && sy < H && Math.hypot(sx - cx, sy - cy) < lens + 2;
        if (!pin.vis) continue;
        let appear = 1;
        if (intro) { const ai = arcs.find(a => a.pin === pin)?.i ?? -4; appear = t0 ? Math.max(0, Math.min(1, (now - t0 - 1300 - ai * 140) / 380)) : 0; }
        if (appear <= 0) continue;
        const on = active.has(pin.key) || place === pin.key || hover === pin;
        const fade = Math.min(1, depth * 3) * appear * (pin.dim ? 0.28 : 1);
        if (on && !reduce) {
          const ph = (now / 1500) % 1;
          c.globalAlpha = (1 - ph) * 0.8 * fade; c.strokeStyle = colors.acc; c.lineWidth = 1.3;
          c.beginPath(); c.arc(sx, sy, 5 + ph * 15, 0, Math.PI * 2); c.stroke();
        }
        c.globalAlpha = fade;
        c.beginPath(); c.arc(sx, sy, (on ? 5 : pin === home ? 4.4 : 3.6) * (0.6 + 0.4 * appear), 0, Math.PI * 2);
        c.fillStyle = pin === home ? colors.ink : colors.acc; c.fill();
        c.lineWidth = 1.8; c.strokeStyle = colors.bg; c.stroke();
        if (pin === home) { c.beginPath(); c.arc(sx, sy, 8.5, 0, Math.PI * 2); c.lineWidth = 1; c.strokeStyle = colors.ink; c.globalAlpha = fade * 0.5; c.stroke(); }
        if (on || pin === home || (!anyActive && !place && !intro && W > 300 && !pin.dim)) labels.push({ pin, on, fade });
      }
      c.globalAlpha = 1;
      c.font = `500 12px ${colors.sans}`;
      c.textBaseline = 'middle';
      const placed = [];
      labels.sort((a, b) => (b.on - a.on));
      for (const { pin, on, fade } of labels) {
        const n = pin.ids.length;
        const text = pin.name + (n && on ? ` · ${n}` : '');
        const w = c.measureText(text).width + 14, h = 21;
        let x = pin.sx + 10, y = pin.sy - h / 2;
        if (x + w > W - 4) x = pin.sx - 10 - w;
        let clash = false;
        for (const r of placed) if (x < r.x + r.w && x + w > r.x && y < r.y + r.h && y + h > r.y) { if (on) y = r.y + r.h + 3; else clash = true; }
        if (clash) continue;
        placed.push({ x, y, w, h });
        if (on) {
          c.globalAlpha = 0.94 * fade; c.fillStyle = colors.paper;
          c.beginPath(); c.roundRect ? c.roundRect(x, y, w, h, 6) : c.rect(x, y, w, h); c.fill();
          c.globalAlpha = fade; c.lineWidth = 1; c.strokeStyle = colors.line; c.stroke();
          c.fillStyle = colors.ink;
        } else { c.globalAlpha = 0.75 * fade; c.fillStyle = pin === home ? colors.ink : colors.mute; }
        c.fillText(text, x + 7, y + h / 2 + 0.5);
      }
      c.globalAlpha = 1;
    }

    function aim(keys) {
      const vs = keys.map(k => pins.get(k).v);
      const far = Math.max(...vs.map(v => angle(home.v, v)));
      const mean = vs.reduce((m, v) => [m[0] + v[0], m[1] + v[1], m[2] + v[2]], [0, 0, 0]).map(x => x / vs.length);
      let center, z;
      if (far > 125 * D) { center = toLL(mean); z = 1.15; }
      else { center = toLL([mean[0] + home.v[0] * 0.8, mean[1] + home.v[1] * 0.8, mean[2] + home.v[2] * 0.8]); z = far > 75 * D ? 0.92 : far > 40 * D ? 1.05 : 1.3; }
      return { lon: center[0], lat: Math.max(-55, Math.min(62, center[1])), zoom: z };
    }
    let releaseTimer = 0, scrollFocus = false;
    function focus(ids, fromScroll) {
      clearTimeout(releaseTimer);
      const keys = [...new Set(ids.map(id => placeOf[id]).filter(Boolean))];
      if (!keys.length) return;
      if (fromScroll && dragging) return;
      scrollFocus = !!fromScroll;
      active = new Set(keys);
      target = aim(keys);
      vx = vy = 0;
      kick();
    }
    function release() {
      clearTimeout(releaseTimer);
      releaseTimer = setTimeout(() => { active = new Set(); target = place ? aim([place]) : null; kick(); }, 500);
    }
    function filter(shownIds) {
      const set = new Set(shownIds);
      for (const pin of pins.values()) pin.dim = pin !== home && !pin.ids.some(id => set.has(id));
      kick();
    }
    function setPlace(key) {
      place = key || '';
      if (resetBtn) resetBtn.hidden = !place;
      if (place && !active.size) target = aim([place]);
      if (!place && !active.size) target = null;
      kick();
    }
    resetBtn?.addEventListener('click', () => { state.place = ''; userMoved = false; target = null; render(); });

    // Tip with the routes at a pin.
    let tip = null;
    function hideTip() { tip?.remove(); tip = null; }
    function showTip(pin) {
      hideTip();
      if (!pin.ids.length) return;
      tip = document.createElement('div'); tip.className = 'g-tip';
      const b = document.createElement('b'); b.textContent = `${pin.name} · ${fill(ui.routesOn, { n: pin.ids.length })}`; tip.append(b);
      for (const id of pin.ids) {
        const btn = document.createElement('button'); btn.type = 'button'; btn.textContent = `${id}  ${cfg.names[id]}`;
        btn.addEventListener('click', () => { hideTip(); openRoute(id); });
        tip.append(btn);
      }
      tip.style.left = Math.max(110, Math.min(W - 110, pin.sx)) + 'px';
      tip.style.top = pin.sy + 'px';
      labelsEl.append(tip); labelsEl.style.pointerEvents = 'none'; tip.style.pointerEvents = 'auto';
    }
    function pinAt(x, y) {
      let best = null, bd = 16;
      for (const pin of pins.values()) {
        if (!pin.vis || !pin.ids.length) continue;
        const d = Math.hypot(pin.sx - x, pin.sy - y);
        if (d < bd) { bd = d; best = pin; }
      }
      return best;
    }
    const local = e => { const r = canvas.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    canvas.addEventListener('pointerdown', e => {
      const [x, y] = local(e);
      dragging = { x, y, sx: x, sy: y, t: performance.now(), moved: false, id: e.pointerId, type: e.pointerType };
      vx = vy = 0;
    });
    canvas.addEventListener('pointermove', e => {
      const [x, y] = local(e);
      if (dragging && dragging.id === e.pointerId) {
        const dx = x - dragging.x, dy = y - dragging.y;
        if (!dragging.moved && Math.hypot(x - dragging.sx, y - dragging.sy) > 5) {
          // On touch screens a mostly vertical first move scrolls the page.
          if (dragging.type !== 'mouse' && Math.abs(y - dragging.sy) > Math.abs(x - dragging.sx)) { dragging = null; return; }
          dragging.moved = true; canvas.setPointerCapture(e.pointerId); canvas.classList.add('dragging'); hideTip(); target = null; userMoved = true; box.classList.add('is-used');
        }
        if (dragging.moved) {
          const R = Math.min(W, H) / 2 * (opts.scale || 0.92) * zoom, k = 180 / Math.PI / R;
          lon0 -= dx * k; lat0 = Math.max(-70, Math.min(75, lat0 + dy * k));
          const now = performance.now(), dtm = Math.max(1, now - dragging.t) / 1000;
          vx = vx * 0.6 + (dx * k / dtm) * 0.4; vy = vy * 0.6 + (dy * k / dtm) * 0.4;
          dragging.t = now; kick();
        }
        dragging.x = x; dragging.y = y;
        return;
      }
      if (e.pointerType !== 'mouse') return;
      const pin = pinAt(x, y);
      if (pin !== hover) { hover = pin; canvas.classList.toggle('on-pin', !!pin); if (!pin) spinAt = performance.now() + 1200; kick(); }
    });
    const end = e => {
      if (!dragging || dragging.id !== e.pointerId) return;
      const d = dragging; dragging = null;
      canvas.classList.remove('dragging');
      if (d.moved || e.type === 'pointercancel') { spinAt = performance.now() + 2500; kick(); return; }
      const pin = pinAt(...local(e));
      if (!pin) { hideTip(); return; }
      box.classList.add('is-used');
      if (opts.onPin) { opts.onPin(pin.key); return; }
      state.place = state.place === pin.key ? '' : pin.key;
      state.row = '';
      render();
      if (state.place) showTip(pin); else hideTip();
    };
    canvas.addEventListener('pointerup', end);
    canvas.addEventListener('pointercancel', end);
    canvas.addEventListener('pointerleave', () => { if (hover) { hover = null; canvas.classList.remove('on-pin'); kick(); } });
    canvas.addEventListener('wheel', e => {
      if (!e.ctrlKey && !e.metaKey) return;
      e.preventDefault(); userMoved = true; target = null;
      zoom = Math.max(0.8, Math.min(3, zoom * Math.exp(-e.deltaY * 0.002))); kick();
    }, { passive: false });
    document.addEventListener('pointerdown', e => { if (tip && !tip.contains(e.target) && e.target !== canvas) hideTip(); });
    return { focus, release, filter, setPlace, hideTip, isVisible: () => visible };
  }

  /* ---------- Weekly ---------- */
  const wk = $('.sec-weekly');
  let openRecord = () => false, openProgramme = () => false;
  if (wk) {
    // A call or funding window whose firm deadline has passed is closed, whatever it was on the day of checking.
    const wIso = r => $('.wk-dl[data-deadline]', r)?.dataset.deadline || '';
    const wAll = $$('.wk-row', wk);
    wAll.forEach(r => {
      if (!['open', 'fund'].includes(r.dataset.status) || $('.wk-guess', r) || !isPast(wIso(r))) return;
      r.dataset.status = 'closed';
      const b = $('.wk-badge', r); b.className = 'wk-badge wk-closed'; b.textContent = cfg.wk.status.closed;
    });
    const sc = {};
    wAll.forEach(r => { sc[r.dataset.status] = (sc[r.dataset.status] || 0) + 1; });
    $$('.wk-seg', wk).forEach(s => { s.style.flex = sc[s.dataset.status] || 0; s.hidden = !sc[s.dataset.status]; });
    $$('.wk-stat', wk).forEach(b => { $('b', b).textContent = sc[b.dataset.status] || 0; });
    $$('.chip[data-wf="status"]', wk).forEach(c => { if (c.dataset.v) c.lastElementChild.textContent = sc[c.dataset.v] || 0; });
    const wChart = $('.chart a[href="#weekly"] .c-t>span');
    if (wChart) wChart.textContent = fill(cfg.wk.chart, { n: sc.open || 0 });
    // Upcoming first, then no date, then closed or past (latest first).
    const wGrp = r => r.dataset.status === 'closed' || isPast(wIso(r)) ? 2 : wIso(r) ? 0 : 1;
    const wList = $('.wk-rows', wk);
    wAll.sort((a, b) => wGrp(a) - wGrp(b) || (wGrp(a) === 2 ? wIso(b).localeCompare(wIso(a)) : wIso(a).localeCompare(wIso(b))) || a.dataset.id.localeCompare(b.dataset.id)).forEach(r => wList.append(r));
    pastLast($('.wk-urgent', wk));
    // Countdowns.
    $$('.wk-dl[data-deadline]', wk).forEach(el => {
      const n = daysTo(el.dataset.deadline);
      el.classList.toggle('is-past', n < 0);
      $('[data-count]', el).textContent = countText(n);
    });
    $$('.wk-urgent>li', wk).forEach(li => li.classList.toggle('is-past', daysTo(li.dataset.deadline) < 0));
    // Bar grows in when it reaches the screen.
    const counts = $('.wk-counts', wk), segs = $$('.wk-seg', wk);
    segs.forEach((s, i) => s.style.setProperty('--i', i));
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { requestAnimationFrame(() => wk.classList.add('is-in')); io.disconnect(); } }, { threshold: 0.4 });
      io.observe(counts);
    } else wk.classList.add('is-in');
    // Records: status, region, text.
    const rows = $$('.wk-row', wk), wchips = $$('.chip[data-wf]', wk);
    const wq = $('#w-q'), wShown = $('.wk-shown', wk), wClear = $('.wk-clear', wk), wEmpty = $('.wk-empty', wk);
    const ws = { status: '', region: '', q: '' };
    rows.forEach(r => { r._t = norm(r.textContent); });
    function wRender(animate) {
      const terms = norm(ws.q).split(/\s+/).filter(Boolean);
      let n = 0; const shown = [];
      rows.forEach(r => {
        const ok = (!ws.status || r.dataset.status === ws.status) && (!ws.region || r.dataset.region === ws.region) && terms.every(t => r._t.includes(t));
        const was = !r.hidden; r.hidden = !ok; if (ok) { n++; if (!was) shown.push(r); }
      });
      wchips.forEach(c => c.setAttribute('aria-pressed', String(ws[c.dataset.wf] === c.dataset.v)));
      wShown.textContent = fill(cfg.wk.shown, { n, t: rows.length });
      wClear.hidden = !(ws.status || ws.region || ws.q);
      wEmpty.hidden = n > 0;
      if (animate && !reduce) shown.slice(0, 24).forEach((r, i) => r.animate([{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], { duration: 320, delay: i * 18, easing: EASE, fill: 'backwards' }));
    }
    wchips.forEach(c => c.addEventListener('click', () => { const f = c.dataset.wf; ws[f] = ws[f] === c.dataset.v ? '' : c.dataset.v; wRender(true); }));
    wq.addEventListener('input', () => { ws.q = wq.value; wRender(false); });
    wClear.addEventListener('click', () => { ws.status = ws.region = ws.q = ''; wq.value = ''; wRender(true); });
    // Stat buttons: hover lights the bar, click filters the records.
    $$('.wk-stat', wk).forEach(b => {
      const k = b.dataset.status;
      b.addEventListener('pointerenter', () => { counts.classList.add('is-hover'); segs.forEach(s => s.classList.toggle('is-on', s.dataset.status === k)); });
      b.addEventListener('pointerleave', () => counts.classList.remove('is-hover'));
      b.addEventListener('click', () => { ws.status = k; ws.region = ''; ws.q = ''; wq.value = ''; wRender(true); scrollToEl($('#weekly-all')); });
    });
    openRecord = id => {
      const r = document.getElementById('w-' + id); if (!r) return false;
      if (r.hidden) { ws.status = ws.region = ws.q = ''; wq.value = ''; wRender(false); }
      const det = $('.wk-d', r);
      if (!det.open) animateDetails(det, true);
      setTimeout(() => { scrollToEl(r); flash(r); }, 30);
      return true;
    };
    document.addEventListener('click', e => {
      const a = e.target.closest('a[href^="#w-"]'); if (!a) return;
      e.preventDefault();
      const id = a.getAttribute('href').slice(3);
      history.pushState(null, '', location.pathname + location.search + '#w-' + id);
      openRecord(id);
    });
    // Search boxes for the log and the archive.
    $$('input[data-filter]', wk).forEach(inp => {
      const items = $$(inp.dataset.filter, wk), count = inp.parentElement.querySelector('.s-count');
      items.forEach(x => { x._t = norm(x.textContent); });
      inp.addEventListener('input', () => {
        const terms = norm(inp.value).split(/\s+/).filter(Boolean); let n = 0;
        items.forEach(x => { const ok = terms.every(t => x._t.includes(t)); x.hidden = !ok; if (ok) n++; });
        count.textContent = terms.length ? `${n} / ${items.length}` : '';
      });
    });
  }

  /* ---------- Programmes worldwide ---------- */
  const xg = $('.sec-prog');
  if (xg) {
    // An open entry whose date has passed: this round is closed; if a later round is listed, count down to it.
    const xAll = $$('.x-row', xg);
    xAll.forEach(r => {
      const dl = $('.wk-dl[data-deadline]', r);
      if (!dl || !isPast(dl.dataset.deadline)) return;
      const later = (r.dataset.next || '').split(' ').filter(Boolean);
      const next = later.find(x => !isPast(x)) || later.at(-1);
      if (next) { dl.dataset.deadline = next; const t = $('time', dl); t.dateTime = next; t.textContent = shortDate(next); }
      if (r.dataset.state !== 'open') return;
      r.dataset.state = 'closed';
      const b = $('.wk-badge', r); b.className = 'wk-badge x-closed'; b.textContent = cfg.x.state.closed;
    });
    const xc = {};
    xAll.forEach(r => { xc[r.dataset.state] = (xc[r.dataset.state] || 0) + 1; });
    $$('.chip[data-xf="state"]', xg).forEach(c => { if (c.dataset.v) { c.lastElementChild.textContent = xc[c.dataset.v] || 0; c.hidden = !xc[c.dataset.v]; } });
    const xIso = r => $('.wk-dl[data-deadline]', r)?.dataset.deadline || '';
    const xGrp = r => r.dataset.state === 'closed' || r.dataset.state === 'watch' ? 2 : xIso(r) && !isPast(xIso(r)) ? 0 : 1;
    const regionOrder = $$('.chip[data-xf="region"]', xg).map(c => c.dataset.v);
    const xList = $('.wk-rows', xg);
    xAll.sort((a, b) => xGrp(a) - xGrp(b) || (xIso(a) || '9').localeCompare(xIso(b) || '9') || regionOrder.indexOf(a.dataset.region) - regionOrder.indexOf(b.dataset.region) || a.dataset.id.localeCompare(b.dataset.id, 'en', { numeric: true })).forEach(r => xList.append(r));
    pastLast($('.x-dates', xg));
    $$('.wk-dl[data-deadline]', xg).forEach(el => {
      const n = daysTo(el.dataset.deadline);
      el.classList.toggle('is-past', n < 0);
      $('[data-count]', el).textContent = countText(n);
    });
    $$('.x-dates>li', xg).forEach(li => li.classList.toggle('is-past', daysTo(li.dataset.deadline) < 0));
    const rows = $$('.x-row', xg), chips = $$('.chip[data-xf]', xg);
    const q = $('#x-q'), shownEl = $('.x-shown', xg), clear = $('.x-clear', xg), empty = $('.x-empty', xg);
    const xs = { state: '', region: '', q: '' };
    rows.forEach(r => { r._t = norm(r.textContent); });
    function xRender(animate) {
      const terms = norm(xs.q).split(/\s+/).filter(Boolean);
      let n = 0; const shown = [];
      rows.forEach(r => {
        const ok = (!xs.state || r.dataset.state === xs.state) && (!xs.region || r.dataset.region === xs.region) && terms.every(t => r._t.includes(t));
        const was = !r.hidden; r.hidden = !ok; if (ok) { n++; if (!was) shown.push(r); }
      });
      chips.forEach(c => c.setAttribute('aria-pressed', String(xs[c.dataset.xf] === c.dataset.v)));
      shownEl.textContent = fill(cfg.x.shown, { n, t: rows.length });
      clear.hidden = !(xs.state || xs.region || xs.q);
      empty.hidden = n > 0;
      if (animate && !reduce) shown.slice(0, 24).forEach((r, i) => r.animate([{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], { duration: 320, delay: i * 18, easing: EASE, fill: 'backwards' }));
    }
    chips.forEach(c => c.addEventListener('click', () => { const f = c.dataset.xf; xs[f] = xs[f] === c.dataset.v ? '' : c.dataset.v; xRender(true); }));
    q.addEventListener('input', () => { xs.q = q.value; xRender(false); });
    clear.addEventListener('click', () => { xs.state = xs.region = xs.q = ''; q.value = ''; xRender(true); });
    openProgramme = id => {
      const r = document.getElementById('x-' + id); if (!r) return false;
      if (r.hidden) { xs.state = xs.region = xs.q = ''; q.value = ''; xRender(false); }
      const det = $('.wk-d', r);
      if (!det.open) animateDetails(det, true);
      setTimeout(() => { scrollToEl(r); flash(r); }, 30);
      return true;
    };
    document.addEventListener('click', e => {
      const a = e.target.closest('a[href^="#x-"]'); if (!a) return;
      e.preventDefault();
      const id = a.getAttribute('href').slice(3);
      history.pushState(null, '', location.pathname + location.search + '#x-' + id);
      openProgramme(id);
    });
  }

  render({ animate: false });
  if (location.hash) setTimeout(fromHash, 60);
})();
