/* /guides/creative-hosting/ interactions. Motion only follows a click, key or drag. */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const D = JSON.parse($('#ch-data').textContent);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const smooth = () => (reduced.matches ? 'auto' : 'smooth');
  const clock = s => { s = Math.max(0, Math.round(s)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
  const prime = s => { s = Math.round(s); return `${Math.floor(s / 60)}′${String(s % 60).padStart(2, '0')}″`; };
  const plain = (el, ver = 'full') => { const c = el.cloneNode(true); $$(ver === 'short' ? '.cue,del' : '.cue,ins', c).forEach(x => x.remove()); return c.textContent.replace(/\s+/g, ' ').trim(); };

  /* theme */
  const themeBtn = $('[data-theme-toggle]');
  function themeLabel() {
    const dark = document.documentElement.dataset.theme === 'dark';
    const label = dark ? '切换到亮色模式' : '切换到深色模式';
    themeBtn.setAttribute('aria-label', label); themeBtn.title = label;
    $('meta[name="theme-color"]').content = dark ? '#131312' : '#f4f2ed';
  }
  themeBtn.addEventListener('click', () => window.GuideTheme.toggle());
  document.addEventListener('guide-theme-change', themeLabel);
  themeLabel();

  /* section nav */
  const navLinks = $$('.bar-nav a');
  const secs = navLinks.map(a => document.getElementById(a.dataset.nav));
  function markNav() {
    const y = innerHeight * 0.3;
    let cur = null;
    for (const s of secs) if (s.getBoundingClientRect().top <= y) cur = s.id;
    navLinks.forEach(a => { if (a.dataset.nav === cur) { a.setAttribute('aria-current', 'true'); } else a.removeAttribute('aria-current'); });
    const on = navLinks.find(a => a.dataset.nav === cur), nav = $('.bar-nav');
    if (on && (on.offsetLeft < nav.scrollLeft || on.offsetLeft + on.offsetWidth > nav.scrollLeft + nav.clientWidth)) nav.scrollLeft = on.offsetLeft - 16;
  }
  let navTick = 0;
  addEventListener('scroll', () => { if (!navTick) navTick = requestAnimationFrame(() => { navTick = 0; markNav(); }); }, { passive: true });
  markNav();

  /* four tasks */
  const tabs = $$('.tasks-tabs [role=tab]');
  function showTask(i, focus) {
    tabs.forEach((t, j) => { t.setAttribute('aria-selected', String(i === j)); t.tabIndex = i === j ? 0 : -1; });
    $$('.task').forEach((p, j) => { if (i === j) p.removeAttribute('data-off'); else p.setAttribute('data-off', ''); });
    if (focus) tabs[i].focus();
  }
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => showTask(i));
    t.addEventListener('keydown', e => {
      const k = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (k) { e.preventDefault(); showTask((i + k + tabs.length) % tabs.length, true); }
    });
  });

  /* reader */
  const reader = $('#reader');
  $$('[data-tools]').forEach(t => t.removeAttribute('hidden'));
  const articles = $$('.script', reader);
  const picks = $$('.picker a', reader);
  let current = articles[0].dataset.scriptId;
  function verData(id, ver) { const s = D.scripts[id]; return ver === 'short' ? s.short : ver === 'extra' ? s.extra : s.full; }
  function setVersion(art, ver) {
    const id = art.dataset.scriptId, d = verData(id, ver);
    if (!d) return;
    art.dataset.ver = ver;
    $$('[data-ver]', $('.script-tools', art)).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.ver === ver)));
    $$('.lines', art).forEach(l => { l.hidden = (l.dataset.ver === 'extra') !== (ver === 'extra'); });
    const list = $(`.lines[data-ver="${ver === 'extra' ? 'extra' : 'full'}"]`, art);
    $$('.ln', list).forEach((li, i) => { const seg = d.segs[i]; $('.tc', li).textContent = seg && seg.dur ? clock(seg.start) : ''; });
    $('[data-chars]', art).textContent = `约 ${d.chars} 字`;
    $('[data-est]', art).textContent = `${prime(d.lo)}–${prime(d.hi)}`;
  }
  function select(id, { line = null, ver = null, scroll = true, push = true } = {}) {
    const art = articles.find(a => a.dataset.scriptId === id);
    if (!art) return;
    current = id;
    articles.forEach(a => { if (a === art) a.removeAttribute('data-off'); else a.setAttribute('data-off', ''); });
    picks.forEach(p => p.setAttribute('aria-selected', String(p.dataset.pick === id)));
    if (ver) setVersion(art, ver);
    if (push) history.replaceState(null, '', '#script-' + id);
    if (!scroll) return;
    const target = line != null ? $$(`.lines:not([hidden]) .ln`, art)[line] : reader;
    target.scrollIntoView({ behavior: smooth(), block: line != null ? 'center' : 'start' });
    if (line != null) { target.classList.remove('flash'); void target.offsetWidth; target.classList.add('flash'); setTimeout(() => target.classList.remove('flash'), 1600); }
  }
  articles.forEach(art => {
    art.dataset.ver = 'full';
    $$('[data-ver]', $('.script-tools', art)).forEach(b => b.addEventListener('click', () => setVersion(art, b.dataset.ver)));
    $('[data-rehearse]', art).addEventListener('click', e => openStage(art, e.currentTarget));
  });
  $$('[data-cues]').forEach(b => b.addEventListener('click', () => {
    const off = !reader.classList.toggle('no-cues');
    $$('[data-cues]').forEach(x => x.setAttribute('aria-pressed', String(off)));
  }));
  picks.forEach((p, i) => {
    p.addEventListener('click', e => { e.preventDefault(); select(p.dataset.pick, { scroll: false }); });
    p.addEventListener('keydown', e => {
      const k = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (k) { e.preventDefault(); const n = picks[(i + k + picks.length) % picks.length]; select(n.dataset.pick, { scroll: false }); n.focus(); }
    });
  });

  /* chart */
  const tip = $('.chart-tip');
  const lineText = (id, i) => { const art = articles.find(a => a.dataset.scriptId === id); const li = $$('.lines[data-ver="full"] .ln', art)[i]; return li ? plain($('p', li)) : ''; };
  $$('.seg').forEach(seg => {
    const show = () => {
      const id = seg.dataset.script, i = +seg.dataset.line, s = D.scripts[id];
      const t = lineText(id, i);
      tip.textContent = `${id} 稿 ${clock(s.full.segs[i].start)}　${D.fn[s.fns[i]]}　${t.length > 46 ? t.slice(0, 46) + '……' : t}`;
    };
    seg.addEventListener('mouseenter', show); seg.addEventListener('focus', show);
  });

  /* any link into the reader */
  document.addEventListener('click', e => {
    const a = e.target.closest('a[data-script]');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    if (drawer.open) drawer.close();
    select(a.dataset.script, { line: a.dataset.line != null ? +a.dataset.line : null, ver: a.dataset.openVer || (a.dataset.line != null ? 'full' : null) });
  });

  /* rehearsal stage */
  const stage = $('[data-stage]');
  let st = null;
  function openStage(art, opener) {
    const id = art.dataset.scriptId, ver = art.dataset.ver || 'full', d = verData(id, ver);
    const list = $(`.lines[data-ver="${ver === 'extra' ? 'extra' : 'full'}"]`, art);
    const items = $$('.ln', list).map((li, i) => ({ html: $('p', li).innerHTML, text: plain($('p', li), ver), est: d.segs[i] ? d.segs[i].dur : 0 }))
      .filter(x => x.text.length || x.est);
    const label = ver === 'short' ? '压缩版' : ver === 'extra' ? D.scripts[id].extra.label + '版' : '完整版';
    stage.dataset.ver = ver;
    stage.innerHTML = `<div class="stage-top"><div class="stage-title"><b>${id}</b>${D.scripts[id].title}　<span>${label}</span></div>
<div class="stage-clock" aria-live="off">0:00</div>
<div class="stage-right"><span>估读 ${prime(d.lo)}–${prime(d.hi)}</span><button type="button" class="tgl" data-exit>退出</button></div>
<p class="stage-hint" aria-live="polite"></p></div>
<div class="stage-body" tabindex="-1"><ol class="stage-lines">${items.map((x, i) => `<li data-i="${i}">${x.html}</li>`).join('')}</ol></div>
<div class="stage-bottom"><button type="button" class="tgl" data-prev disabled title="← 上一段">上一段</button><button type="button" class="go" data-next title="空格或 → 下一段">开始</button></div>`;
    if (reader.classList.contains('no-cues')) stage.classList.add('no-cues'); else stage.classList.remove('no-cues');
    st = { id, ver, d, items, idx: -1, marks: [], t0: 0, raf: 0, opener, plan: id === 'C' && ver === 'full' ? D.shotPlanC : null };
    stage.hidden = false; document.body.classList.add('staged');
    $('[data-exit]', stage).addEventListener('click', closeStage);
    $('[data-next]', stage).addEventListener('click', next);
    $('[data-prev]', stage).addEventListener('click', prev);
    $$('.stage-lines li', stage).forEach(li => li.addEventListener('click', () => { if (st.idx < 0) next(); else go(+li.dataset.i); }));
    hint(0);
    $('.stage-body', stage).focus();
  }
  function hint(t) {
    const h = $('.stage-hint', stage);
    if (!st.plan) { h.textContent = st.idx < 0 ? '准备好就开始，每说完一段点“下一段”。' : ''; return; }
    const row = st.plan.find(r => t >= r[0] && t < r[1]) || st.plan[st.plan.length - 1];
    h.innerHTML = `<b>${clock(row[0])}–${clock(row[1])}</b>${row[2]}`;
  }
  function tick() {
    const t = (performance.now() - st.t0) / 1000;
    const c = $('.stage-clock', stage);
    c.textContent = clock(t);
    c.classList.toggle('over', t > st.d.hi);
    if (st.plan) hint(t);
    st.raf = setTimeout(tick, 250);
  }
  function paint() {
    $$('.stage-lines li', stage).forEach((li, i) => { li.classList.toggle('now', i === st.idx); li.classList.toggle('done', i < st.idx); });
    const now = $$('.stage-lines li', stage)[st.idx];
    if (now) now.scrollIntoView({ behavior: smooth(), block: 'center' });
    $('[data-prev]', stage).disabled = st.idx <= 0;
    $('[data-next]', stage).textContent = st.idx >= st.items.length - 1 ? '结束' : '下一段';
  }
  function next() {
    const now = performance.now();
    if (st.idx < 0) { st.t0 = now; st.marks = [0]; st.idx = 0; tick(); paint(); return; }
    if (st.idx >= st.items.length - 1) { st.marks[st.items.length] = (now - st.t0) / 1000; finish(); return; }
    st.idx++; st.marks[st.idx] = (now - st.t0) / 1000; st.marks.length = st.idx + 1; paint();
  }
  function prev() { if (st.idx > 0) go(st.idx - 1); }
  function go(i) { st.idx = i; st.marks.length = i + 1; if (st.marks[i] == null) st.marks[i] = (performance.now() - st.t0) / 1000; paint(); }
  function finish() {
    clearTimeout(st.raf);
    const total = st.marks[st.items.length], { lo, hi } = st.d;
    const verdict = total < lo ? `比估读下限快 ${Math.round(lo - total)} 秒。看看是不是哪一处停顿没给够。` : total > hi ? `比估读上限慢 ${Math.round(total - hi)} 秒。先找实际比估读多出最多的那一段。` : '在估读范围以内。';
    const rows = st.items.map((x, i) => { const real = st.marks[i + 1] - st.marks[i]; const slow = x.est && real > x.est * 1.4 && real - x.est > 3; return `<tr><td>${i + 1}</td><td>${x.text.slice(0, 18)}${x.text.length > 18 ? '……' : ''}</td><td>${x.est ? clock(x.est) : ''}</td><td class="${slow ? 'slow' : ''}">${clock(real)}</td></tr>`; }).join('');
    $('.stage-body', stage).innerHTML = `<div class="stage-result"><h3>${clock(total)}</h3><p>估读 ${prime(lo)}–${prime(hi)}。${verdict}</p><table><thead><tr><th>段</th><th>开头</th><th>估读</th><th>实际</th></tr></thead><tbody>${rows}</tbody></table></div>`;
    $('.stage-body', stage).scrollTop = 0;
    $('.stage-hint', stage).textContent = '';
    $('.stage-bottom', stage).innerHTML = `<button type="button" class="tgl" data-again>再来一遍</button><button type="button" class="go" data-done>回到读稿</button>`;
    $('[data-again]', stage).addEventListener('click', () => { const art = articles.find(a => a.dataset.scriptId === st.id); const o = st.opener; closeStage(); openStage(art, o); });
    $('[data-done]', stage).addEventListener('click', closeStage);
    $('[data-done]', stage).focus();
    st.finished = true;
  }
  function closeStage() {
    if (!st) return;
    clearTimeout(st.raf);
    stage.hidden = true; stage.innerHTML = ''; document.body.classList.remove('staged');
    const o = st.opener; st = null; if (o) o.focus();
  }
  document.addEventListener('keydown', e => {
    if (!st || stage.hidden) return;
    if (e.key === 'Escape') { e.preventDefault(); closeStage(); return; }
    if (st.finished) return;
    if (e.target.closest('button')) { if (e.key === ' ' || e.key === 'Enter') return; }
    if (e.key === ' ' || e.key === 'ArrowRight' || e.key === 'Enter' || e.key === 'PageDown') { e.preventDefault(); next(); }
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); prev(); }
  });

  /* drawer */
  const drawer = $('[data-drawer]'), dBody = $('[data-drawer-body]'), dKind = $('[data-drawer-kind]');
  let drawerOpener = null;
  function fillDrawer(id) {
    const card = document.getElementById('card-' + id), src = document.getElementById('src-' + id);
    dBody.innerHTML = '';
    if (card) {
      dKind.textContent = `${id} · ${$('.card-top span:last-child', card).textContent}`;
      const h = document.createElement('h3'); h.id = 'drawer-title'; h.textContent = $('.card-title', card).textContent;
      dBody.append(h, $('.card-meta', card).cloneNode(true), $('.card-more', card).cloneNode(true));
    } else if (src) {
      dKind.textContent = id;
      const body = $('div', src).cloneNode(true);
      const a = $('a', body), h = document.createElement('h3'); h.id = 'drawer-title';
      h.append(a); body.prepend(h);
      dBody.append(...body.childNodes);
    }
    dBody.scrollTop = 0;
  }
  function openDrawer(id, opener) {
    if (!document.getElementById('card-' + id) && !document.getElementById('src-' + id)) return false;
    fillDrawer(id);
    if (!drawer.open) { drawerOpener = opener; drawer.showModal(); }
    $('[data-close]', drawer).focus();
    return true;
  }
  $('[data-close]', drawer).addEventListener('click', () => drawer.close());
  drawer.addEventListener('click', e => { if (e.target === drawer) drawer.close(); });
  drawer.addEventListener('close', () => { if (drawerOpener && drawerOpener.isConnected) drawerOpener.focus({ preventScroll: true }); });
  document.addEventListener('click', e => {
    const a = e.target.closest('a[data-ref]');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
    if (openDrawer(a.dataset.ref, a)) e.preventDefault();
  });

  /* library */
  const lib = $('#library');
  const cardsEls = $$('.card', lib);
  const filters = $('[data-filters]', lib); filters.hidden = false;
  const q = $('#q'), fm = $('#fm'), ft = $('#ft'), count = $('[data-count]', lib), empty = $('[data-empty]', lib);
  let group = '';
  const hay = new Map(cardsEls.map(c => [c, (c.dataset.id + ' ' + c.textContent).toLowerCase()]));
  function filter() {
    const words = q.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    let n = 0;
    for (const c of cardsEls) {
      const ok = (!group || c.dataset.g === group) && (!fm.value || c.dataset.method === fm.value) && (!ft.value || c.dataset.tag === ft.value) && words.every(w => hay.get(c).includes(w));
      c.hidden = !ok; if (ok) n++;
    }
    count.textContent = n === cardsEls.length ? `共 ${n} 张` : `显示 ${n} 张，共 ${cardsEls.length} 张`;
    empty.hidden = n > 0;
  }
  $$('[data-group]', lib).forEach(b => b.addEventListener('click', () => {
    group = b.dataset.group;
    $$('[data-group]', lib).forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    filter();
  }));
  q.addEventListener('input', filter); fm.addEventListener('change', filter); ft.addEventListener('change', filter);
  $('[data-clear]', lib).addEventListener('click', () => { q.value = ''; fm.value = ''; ft.value = ''; group = ''; $$('[data-group]', lib).forEach(x => x.setAttribute('aria-pressed', String(x.dataset.group === ''))); filter(); q.focus(); });
  filter();

  /* random pair + countdown */
  $('[data-draw-tools]').hidden = false;
  const pair = $('[data-pair]'), clockEl = $('[data-clock]'), startBtn = $('[data-start]');
  const methodCards = cardsEls.filter(c => c.dataset.g !== 'M'), topicCards = cardsEls.filter(c => c.dataset.g === 'M');
  let last = [];
  const pick = (arr, avoid) => { let c; do { c = arr[Math.floor(Math.random() * arr.length)]; } while (arr.length > 1 && c === avoid); return c; };
  function cardBrief(c, field, label) {
    const more = $('.card-more', c), ps = $$('p', more);
    const text = field === 'fact' ? ps[0].textContent.replace($('.k', ps[0]).textContent, '') : $('.card-lesson', c).textContent;
    return `<div><h4>${label}</h4><p class="pt"><a href="#card-${c.dataset.id}" data-ref="${c.dataset.id}">${c.dataset.id}　${$('.card-title', c).textContent}</a></p><p>${text}</p></div>`;
  }
  $('[data-roll]').addEventListener('click', () => {
    const a = pick(methodCards, last[0]), b = pick(topicCards, last[1]); last = [a, b];
    pair.innerHTML = cardBrief(a, 'lesson', '做法') + cardBrief(b, 'fact', '素材');
    pair.hidden = false; resetClock();
  });
  let len = 60, left = 60, until = 0, timer = 0;
  const showClock = () => { clockEl.textContent = clock(left); clockEl.classList.toggle('zero', left === 0); };
  function stopClock(label) { clearInterval(timer); timer = 0; startBtn.textContent = label; }
  function resetClock() { stopClock('开始'); left = len; showClock(); }
  $$('[data-len]').forEach(b => b.addEventListener('click', () => { len = +b.dataset.len; $$('[data-len]').forEach(x => x.setAttribute('aria-pressed', String(x === b))); resetClock(); }));
  $('[data-reset]').addEventListener('click', resetClock);
  startBtn.addEventListener('click', () => {
    if (timer) { stopClock('继续'); return; }
    if (!left) left = len;
    until = Date.now() + left * 1000; startBtn.textContent = '暂停';
    timer = setInterval(() => { left = Math.max(0, Math.ceil((until - Date.now()) / 1000)); showClock(); if (!left) stopClock('再来'); }, 200);
  });
  showClock();

  /* prompt copy */
  const pt = $('[data-prompt-tools]'); pt.hidden = false;
  $('[data-copy]').addEventListener('click', async () => {
    const done = $('[data-copied]');
    try { await navigator.clipboard.writeText($('#prompt-text').textContent); done.textContent = '已复制'; }
    catch { const r = document.createRange(); r.selectNodeContents($('#prompt-text')); getSelection().removeAllRanges(); getSelection().addRange(r); done.textContent = '已选中，按 Ctrl+C 或 ⌘C 复制'; }
    setTimeout(() => { done.textContent = ''; }, 2500);
  });

  /* deep links */
  function fromHash() {
    const h = decodeURIComponent(location.hash.slice(1));
    let m;
    if ((m = h.match(/^script-([A-H])$/))) select(m[1], { push: false });
    else if ((m = h.match(/^card-([A-Z]\d\d)$/))) openDrawer(m[1], null);
  }
  fromHash();
  addEventListener('hashchange', fromHash);
})();
