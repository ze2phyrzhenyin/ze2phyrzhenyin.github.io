/* /guides/creative-hosting/ interactions. Motion and sound only follow a click, key, drag or the reader's scroll. */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const D = JSON.parse($('#ch-data').textContent);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const smooth = () => (reduced.matches ? 'auto' : 'smooth');
  const clock = s => { s = Math.max(0, Math.round(s)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
  const prime = s => { s = Math.round(s); return `${Math.floor(s / 60)}′${String(s % 60).padStart(2, '0')}″`; };
  const plain = (el, ver = 'full') => { const c = el.cloneNode(true); $$(ver === 'short' ? '.cue,del,button' : '.cue,ins,button', c).forEach(x => x.remove()); return c.textContent.replace(/\s+/g, ' ').trim(); };
  const store = { get(k) { try { return sessionStorage.getItem(k); } catch { return null; } }, set(k, v) { try { sessionStorage.setItem(k, v); } catch {} } };
  const unhide = s => $$(s).forEach(x => { x.hidden = false; });
  unhide('[data-tools],[data-guess],[data-mon-play],[data-reveal-tools],[data-desk-tools],[data-check],.qa-list,.tv-dial,[data-scrub],[data-head],[data-felt],[data-draw-tools],[data-filters],[data-prompt-tools],[data-knock]');

  /* theme */
  const themeBtn = $('[data-theme-toggle]');
  function themeLabel() {
    const dark = document.documentElement.dataset.theme === 'dark';
    const label = dark ? '切换到亮色模式' : '切换到深色模式';
    themeBtn.setAttribute('aria-label', label); themeBtn.title = label;
    $('meta[name="theme-color"]').content = dark ? '#121211' : '#f3f1ec';
  }
  themeBtn.addEventListener('click', () => window.GuideTheme.toggle());
  document.addEventListener('guide-theme-change', themeLabel);
  themeLabel();

  /* section nav and reading progress */
  const navLinks = $$('.bar-nav a');
  const secs = navLinks.map(a => document.getElementById(a.dataset.nav));
  const progress = $('[data-progress]');
  function onScroll() {
    const y = innerHeight * 0.3;
    let cur = null;
    for (const s of secs) if (s.getBoundingClientRect().top <= y) cur = s.id;
    navLinks.forEach(a => { if (a.dataset.nav === cur) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
    const on = navLinks.find(a => a.dataset.nav === cur), nav = $('.bar-nav');
    if (on && (on.offsetLeft < nav.scrollLeft || on.offsetLeft + on.offsetWidth > nav.scrollLeft + nav.clientWidth)) nav.scrollLeft = on.offsetLeft - 16;
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.setProperty('--p', max > 0 ? Math.min(1, scrollY / max).toFixed(4) : 0);
    chainMark();
  }
  let tick = 0;
  addEventListener('scroll', () => { if (!tick) tick = requestAnimationFrame(() => { tick = 0; onScroll(); }); }, { passive: true });

  /* knock: two taps on wood, made with Web Audio on demand */
  let ac = null;
  function knock(onHit) {
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      if (ac.state === 'suspended') ac.resume();
      const t0 = ac.currentTime + 0.05;
      [0, 0.24].forEach((dt, i) => {
        const t = t0 + dt;
        const len = Math.floor(ac.sampleRate * 0.06), buf = ac.createBuffer(1, len, ac.sampleRate), d = buf.getChannelData(0);
        for (let j = 0; j < len; j++) d[j] = (Math.random() * 2 - 1) * Math.pow(1 - j / len, 6);
        const n = ac.createBufferSource(); n.buffer = buf;
        const bp = ac.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1900; bp.Q.value = 3;
        const ng = ac.createGain(); ng.gain.value = 0.9;
        n.connect(bp).connect(ng).connect(ac.destination); n.start(t);
        const o = ac.createOscillator(); o.type = 'sine'; o.frequency.setValueAtTime(220, t); o.frequency.exponentialRampToValueAtTime(120, t + 0.09);
        const og = ac.createGain(); og.gain.setValueAtTime(0.0001, t); og.gain.exponentialRampToValueAtTime(0.55, t + 0.004); og.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);
        o.connect(og).connect(ac.destination); o.start(t); o.stop(t + 0.14);
        if (onHit) setTimeout(() => onHit(i), (t - ac.currentTime) * 1000);
      });
    } catch { if (onHit) { onHit(0); setTimeout(() => onHit(1), 240); } }
  }
  const bigSpans = $$('.knock-big span'), monTc = $('[data-mon-tc]'), taps = $('.taps');
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-knock]');
    if (!b) return;
    e.preventDefault();
    b.classList.add('playing');
    const inMonitor = b.closest('[data-monitor]'), inReveal = b.closest('.reveal');
    if (inReveal && taps) { taps.classList.remove('tapping'); void taps.offsetWidth; taps.classList.add('tapping'); }
    const t0 = performance.now();
    knock(i => {
      if (inMonitor) {
        const s = bigSpans[i]; if (s) { s.classList.remove('hit'); void s.offsetWidth; s.classList.add('hit'); }
        monTc.textContent = `0:0${Math.min(9, Math.round((performance.now() - t0) / 1000))}`;
      }
      if (i === 1) setTimeout(() => b.classList.remove('playing'), 200);
    });
  });

  /* guess on the monitor, paid off in the reveal */
  const guessBtns = $$('[data-guess-key]'), reply = $('[data-guess-reply]');
  function setGuess(k, save = true) {
    guessBtns.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.guessKey === k)));
    reply.innerHTML = `<span>${D.replies[k]}</span> <a href="#reveal">直接看答案</a>`;
    if (save) store.set('ch-guess', k);
    const g = $('[data-reveal-guess]'); g.textContent = D.guessed[k]; g.hidden = false;
  }
  guessBtns.forEach(b => b.addEventListener('click', () => setGuess(b.dataset.guessKey)));
  const savedGuess = store.get('ch-guess'); if (savedGuess && D.replies[savedGuess]) setGuess(savedGuess, false);
  const answer = $('[data-answer]'), unveil = $('[data-unveil]');
  answer.classList.add('veiled'); answer.setAttribute('aria-hidden', 'true');
  unveil.addEventListener('click', () => { answer.classList.remove('veiled'); answer.removeAttribute('aria-hidden'); unveil.hidden = true; if (taps) { taps.classList.add('tapping'); } knock(); });

  /* tablists: arrow keys move, click selects */
  function tablist(tabs, onSelect) {
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => onSelect(i));
      t.addEventListener('keydown', e => {
        const k = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
        if (k) { e.preventDefault(); const j = (i + k + tabs.length) % tabs.length; onSelect(j); tabs[j].focus(); }
      });
    });
    return i => tabs.forEach((t, j) => { t.setAttribute('aria-selected', String(i === j)); t.tabIndex = i === j ? 0 : -1; });
  }

  /* four channels: dial or swipe */
  const tvStrip = $('[data-tv-strip]'), tvTabs = $$('.tv-dial [role=tab]'), tvCh = $$('.tv-ch');
  const tvMark = tablist(tvTabs, i => { tvMark(i); tvStrip.scrollTo({ left: tvCh[i].offsetLeft - tvStrip.offsetLeft, behavior: smooth() }); });
  let tvTick = 0;
  tvStrip.addEventListener('scroll', () => { if (!tvTick) tvTick = requestAnimationFrame(() => { tvTick = 0; tvMark(Math.round(tvStrip.scrollLeft / tvStrip.clientWidth)); }); }, { passive: true });

  /* situation pickers inside the methods */
  $$('[data-qa]').forEach(q => {
    const tabs = $$('.qa-list [role=tab]', q), panels = $$('.qa-p', q);
    const mark = tablist(tabs, i => { mark(i); panels.forEach((p, j) => { if (i === j) p.removeAttribute('data-off'); else p.setAttribute('data-off', ''); }); });
  });

  /* fact trail: the clue nearest the reading line is marked */
  const chainItems = $$('[data-chain] li');
  function chainMark() {
    const y = innerHeight * 0.45; let on = null;
    for (const li of chainItems) { const r = li.getBoundingClientRect(); if (r.top < y) on = li; }
    chainItems.forEach(li => li.classList.toggle('on', li === on));
  }

  /* fact desk */
  const fcs = $$('.fc');
  function check(fc, on = true) { fc.classList.toggle('checked', on); const b = $('[data-check]', fc); b.textContent = on ? '收起' : '核对'; b.setAttribute('aria-expanded', String(on)); }
  fcs.forEach(fc => $('[data-check]', fc).addEventListener('click', () => check(fc, !fc.classList.contains('checked'))));
  const checkAll = $('[data-check-all]');
  checkAll.addEventListener('click', () => { const on = !fcs.every(f => f.classList.contains('checked')); fcs.forEach((f, i) => setTimeout(() => check(f, on), reduced.matches ? 0 : i * 90)); checkAll.textContent = on ? '全部收起' : '全部核对'; });

  /* reader */
  const reader = $('#reader');
  const articles = $$('.script', reader);
  const picks = $$('.picker a', reader);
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
    $('[data-est]', art).textContent = `中速 ${prime(d.mid)}，估读 ${prime(d.lo)}–${prime(d.hi)}`;
  }
  function select(id, { line = null, ver = null, scroll = true, push = true } = {}) {
    const art = articles.find(a => a.dataset.scriptId === id);
    if (!art) return;
    articles.forEach(a => { if (a === art) a.removeAttribute('data-off'); else a.setAttribute('data-off', ''); });
    picks.forEach(p => { p.setAttribute('aria-selected', String(p.dataset.pick === id)); p.tabIndex = p.dataset.pick === id ? 0 : -1; });
    const pk = picks.find(p => p.dataset.pick === id), pr = $('.picker', reader);
    if (pr.scrollWidth > pr.clientWidth) pr.scrollTo({ left: pk.offsetLeft - 16, behavior: smooth() });
    if (ver) setVersion(art, ver);
    if (push) history.replaceState(null, '', '#script-' + id);
    if (!scroll) return;
    const target = line != null ? $$('.lines:not([hidden]) .ln', art)[line] : reader;
    target.scrollIntoView({ behavior: smooth(), block: line != null ? 'center' : 'start' });
    if (line != null) { target.classList.remove('flash'); void target.offsetWidth; target.classList.add('flash'); setTimeout(() => target.classList.remove('flash'), 1600); }
  }
  articles.forEach(art => {
    art.dataset.ver = 'full';
    $$('[data-ver]', $('.script-tools', art)).forEach(b => b.addEventListener('click', () => setVersion(art, b.dataset.ver)));
    $$('[data-rehearse]', art).forEach(b => b.addEventListener('click', e => openStage(art, e.currentTarget, b.dataset.rehearse)));
  });
  $$('[data-cues]').forEach(b => b.addEventListener('click', () => {
    const on = !reader.classList.toggle('no-cues');
    $$('[data-cues]').forEach(x => x.setAttribute('aria-pressed', String(on)));
  }));
  picks.forEach((p, i) => {
    p.addEventListener('click', e => { e.preventDefault(); select(p.dataset.pick, { scroll: false }); });
    p.addEventListener('keydown', e => {
      const k = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (k) { e.preventDefault(); const n = picks[(i + k + picks.length) % picks.length]; select(n.dataset.pick, { scroll: false }); n.focus(); }
    });
  });

  /* timeline scrub: what every script is doing at the same second */
  const tl = $('[data-tl]'), scrub = $('[data-scrub]'), now = $('[data-tl-now]'), segs = $$('.seg', tl);
  function scrubTo(t) {
    tl.style.setProperty('--t', t);
    tl.classList.toggle('scrubbed', t > 0);
    scrub.value = t; scrub.setAttribute('aria-valuetext', clock(t));
    segs.forEach(s => s.classList.toggle('at', t > 0 && t >= +s.dataset.a && t < +s.dataset.b));
    if (t <= 0) { now.hidden = true; return; }
    now.hidden = false;
    now.innerHTML = `<b>${clock(t)}</b>` + Object.keys(D.scripts).map(id => {
      const s = D.scripts[id], i = s.full.segs.findIndex(g => g.dur && t >= g.start && t < g.start + g.dur);
      return i < 0 ? `<span class="none"><i></i>${id} 已结束</span>` : `<span class="fn-${s.fns[i]}"><i></i>${id} ${D.fn[s.fns[i]]}</span>`;
    }).join('');
  }
  scrub.addEventListener('input', () => scrubTo(+scrub.value));
  scrubTo(0);

  /* any link into the reader */
  document.addEventListener('click', e => {
    const a = e.target.closest('a[data-script]');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    if (drawer.open) drawer.close();
    select(a.dataset.script, { line: a.dataset.line != null ? +a.dataset.line : null, ver: a.dataset.openVer || (a.dataset.line != null ? 'full' : null) });
  });

  /* stage: prompter (scrolls at speaking speed) and split timer (one tap a paragraph) */
  const stage = $('[data-stage]');
  const FC = { hook: '#d9d5cd', frame: '#6f6b64', fact: '#9d978b', ask: '#4a4743', turn: '#e0573c', close: '#f2efe8' };
  const RATES = [['slow', '慢', 190], ['mid', '中', 212.5], ['fast', '快', 235]];
  let st = null;
  function openStage(art, opener, mode) {
    const id = art.dataset.scriptId, ver = art.dataset.ver || 'full', d = verData(id, ver), s = D.scripts[id];
    const fns = ver === 'extra' ? s.xfns : s.fns;
    const list = $(`.lines[data-ver="${ver === 'extra' ? 'extra' : 'full'}"]`, art);
    const items = $$('.ln', list).map((li, i) => ({ html: $('p', li).innerHTML, text: plain($('p', li), ver), seg: d.segs[i], fn: fns[i] })).filter(x => x.text.length || (x.seg && x.seg.dur));
    const label = ver === 'short' ? '压缩版' : ver === 'extra' ? s.extra.label + '版' : '完整版';
    stage.dataset.ver = ver;
    stage.classList.toggle('no-cues', reader.classList.contains('no-cues'));
    st = { id, ver, d, items, opener, mode, plan: id === 'C' && ver === 'full' ? D.shotPlanC : null };
    stage.hidden = false; document.body.classList.add('staged');
    if (mode === 'prompter') buildPrompter(label); else buildSplit(label);
  }
  function stageTop(label, right) {
    return `<div class="stage-top"><div class="stage-title"><b>${st.id}</b>${D.scripts[st.id].title}　<span>${label}</span></div>
<div class="stage-clock" aria-live="off">0:00</div>
<div class="stage-right">${right}<button type="button" class="tgl" data-exit>退出</button></div>
<p class="stage-hint" aria-live="polite"></p></div>`;
  }
  function hint(t) {
    const h = $('.stage-hint', stage);
    if (!st.plan) return;
    const row = st.plan.find(r => t >= r[0] && t < r[1]) || st.plan[st.plan.length - 1];
    h.innerHTML = `<b>${clock(row[0])}–${clock(row[1])}</b>${row[2]}`;
  }

  /* prompter */
  function buildPrompter(label) {
    const total = st.d.mid;
    let acc = 0;
    const stops = st.items.map(x => { const a = acc / total * 100; acc += x.seg ? x.seg.dur : 0; return `${FC[x.fn] || '#888'} ${a.toFixed(2)}% ${(acc / total * 100).toFixed(2)}%`; });
    stage.innerHTML = stageTop(label, `<span>估读 ${prime(st.d.lo)}–${prime(st.d.hi)}</span>`) +
      `<span class="stage-mark" aria-hidden="true"></span><div class="stage-body" tabindex="-1"><ol class="stage-lines">${st.items.map((x, i) => `<li data-i="${i}">${x.html}</li>`).join('')}</ol></div>
<div class="stage-bottom" style="--grad:linear-gradient(90deg,${stops.join(',')})">
<input class="stage-scrub" type="range" min="0" max="${Math.round(total * 10)}" value="0" aria-label="稿内位置" aria-valuetext="0:00">
<div class="seg-ctl" role="group" aria-label="语速">${RATES.map(([k, n, r]) => `<button type="button" data-rate="${r}" aria-pressed="${k === 'mid'}">${n} ${Math.round(r)} 字/分</button>`).join('')}</div>
<button type="button" class="go" data-play>开始</button></div>`;
    Object.assign(st, { t: 0, rate: 212.5, playing: false, last: 0, raf: 0, total });
    $('[data-exit]', stage).addEventListener('click', closeStage);
    $('[data-play]', stage).addEventListener('click', togglePlay);
    $$('[data-rate]', stage).forEach(b => b.addEventListener('click', () => { st.rate = +b.dataset.rate; $$('[data-rate]', stage).forEach(x => x.setAttribute('aria-pressed', String(x === b))); paintPrompter(); }));
    const sc = $('.stage-scrub', stage);
    sc.addEventListener('input', () => { st.t = sc.value / 10; paintPrompter(true); });
    sc.addEventListener('pointerdown', () => { if (st.playing) togglePlay(); });
    const body = $('.stage-body', stage);
    body.addEventListener('wheel', () => { if (st.playing) togglePlay(); }, { passive: true });
    body.addEventListener('touchstart', () => { if (st.playing) togglePlay(); }, { passive: true });
    $$('.stage-lines li', stage).forEach(li => li.addEventListener('click', () => { const x = st.items[+li.dataset.i]; if (x.seg) { st.t = x.seg.start + 0.01; paintPrompter(true); } }));
    addEventListener('resize', placeMark);
    placeMark(); paintPrompter(true); body.focus();
  }
  const scale = () => 212.5 / st.rate; // stage seconds -> reader seconds
  function placeMark() { if (!st || st.mode !== 'prompter') return; const body = $('.stage-body', stage); $('.stage-mark', stage).style.top = (body.offsetTop + body.clientHeight * 0.38) + 'px'; }
  function togglePlay() {
    st.playing = !st.playing;
    const b = $('[data-play]', stage);
    b.textContent = st.playing ? '暂停' : (st.t >= st.total ? '重来' : '继续');
    if (st.playing) { if (st.t >= st.total) st.t = 0; st.last = performance.now(); loop(); } else cancelAnimationFrame(st.raf);
  }
  function loop() {
    const n = performance.now(); st.t += (n - st.last) / 1000 / scale(); st.last = n;
    if (st.t >= st.total) { st.t = st.total; paintPrompter(); togglePlay(); return; }
    paintPrompter(); st.raf = requestAnimationFrame(loop);
  }
  function paintPrompter(jump) {
    const t = st.t, lis = $$('.stage-lines li', stage), body = $('.stage-body', stage);
    let idx = st.items.findIndex(x => x.seg && x.seg.dur && t >= x.seg.start && t < x.seg.start + x.seg.dur);
    if (idx < 0) idx = t >= st.total ? st.items.length - 1 : 0;
    lis.forEach((li, i) => { li.classList.toggle('now', i === idx); li.classList.toggle('done', i < idx); });
    const x = st.items[idx], li = lis[idx], f = x.seg && x.seg.dur ? Math.min(1, (t - x.seg.start) / x.seg.dur) : 0;
    const y = li.offsetTop + li.offsetHeight * f - body.clientHeight * 0.38;
    if (reduced.matches && !jump) { const yy = li.offsetTop - body.clientHeight * 0.38; if (Math.abs(body.scrollTop - yy) > 2) body.scrollTop = yy; }
    else body.scrollTop = y;
    const shown = t * scale(), c = $('.stage-clock', stage);
    c.innerHTML = `${clock(shown)}<small>/ ${clock(st.total * scale())}</small>`;
    c.classList.toggle('over', shown > D.limit);
    const sc = $('.stage-scrub', stage); sc.value = Math.round(t * 10); sc.setAttribute('aria-valuetext', clock(shown));
    hint(t);
  }

  /* split timer */
  function buildSplit(label) {
    stage.innerHTML = stageTop(label, `<span>估读 ${prime(st.d.lo)}–${prime(st.d.hi)}</span>`) +
      `<div class="stage-body" tabindex="-1"><ol class="stage-lines">${st.items.map((x, i) => `<li data-i="${i}">${x.html}</li>`).join('')}</ol></div>
<div class="stage-bottom"><button type="button" class="tgl" data-prev disabled title="← 上一段">上一段</button><button type="button" class="go" data-next title="空格或 → 下一段">开始</button></div>`;
    Object.assign(st, { idx: -1, marks: [], t0: 0, raf: 0 });
    $('[data-exit]', stage).addEventListener('click', closeStage);
    $('[data-next]', stage).addEventListener('click', next);
    $('[data-prev]', stage).addEventListener('click', prev);
    $$('.stage-lines li', stage).forEach(li => li.addEventListener('click', () => { if (st.idx < 0) next(); else go(+li.dataset.i); }));
    const h = $('.stage-hint', stage);
    if (st.plan) hint(0); else h.textContent = '准备好就开始，每说完一段点“下一段”。';
    $('.stage-body', stage).focus();
  }
  function splitTick() {
    const t = (performance.now() - st.t0) / 1000, c = $('.stage-clock', stage);
    c.textContent = clock(t); c.classList.toggle('over', t > st.d.hi);
    if (st.plan) hint(t); else $('.stage-hint', stage).textContent = '';
    st.raf = setTimeout(splitTick, 250);
  }
  function paintSplit() {
    $$('.stage-lines li', stage).forEach((li, i) => { li.classList.toggle('now', i === st.idx); li.classList.toggle('done', i < st.idx); });
    const n = $$('.stage-lines li', stage)[st.idx];
    if (n) n.scrollIntoView({ behavior: smooth(), block: 'center' });
    $('[data-prev]', stage).disabled = st.idx <= 0;
    $('[data-next]', stage).textContent = st.idx >= st.items.length - 1 ? '结束' : '下一段';
  }
  function next() {
    const n = performance.now();
    if (st.idx < 0) { st.t0 = n; st.marks = [0]; st.idx = 0; splitTick(); paintSplit(); return; }
    if (st.idx >= st.items.length - 1) { st.marks[st.items.length] = (n - st.t0) / 1000; finish(); return; }
    st.idx++; st.marks[st.idx] = (n - st.t0) / 1000; st.marks.length = st.idx + 1; paintSplit();
  }
  function prev() { if (st.idx > 0) go(st.idx - 1); }
  function go(i) { st.idx = i; st.marks.length = i + 1; if (st.marks[i] == null) st.marks[i] = (performance.now() - st.t0) / 1000; paintSplit(); }
  function finish() {
    clearTimeout(st.raf);
    const total = st.marks[st.items.length], { lo, hi } = st.d;
    const verdict = total < lo ? `比估读下限快 ${Math.round(lo - total)} 秒。看看是不是哪一处停顿没给够。` : total > hi ? `比估读上限慢 ${Math.round(total - hi)} 秒。先找实际比估读多出最多的那一段。` : '在估读范围以内。';
    const limit = total > D.limit ? ` 超过了三分钟，考场会在 3:00 停止录制。` : '';
    const rows = st.items.map((x, i) => { const real = st.marks[i + 1] - st.marks[i], est = x.seg ? x.seg.dur : 0; const slow = est && real > est * 1.4 && real - est > 3; return `<tr><td>${i + 1}</td><td>${x.text.slice(0, 18)}${x.text.length > 18 ? '……' : ''}</td><td>${est ? clock(est) : ''}</td><td class="${slow ? 'slow' : ''}">${clock(real)}</td></tr>`; }).join('');
    $('.stage-body', stage).innerHTML = `<div class="stage-result"><h3>${clock(total)}</h3><p>估读 ${prime(lo)}–${prime(hi)}。${verdict}${limit}</p><table><thead><tr><th>段</th><th>开头</th><th>估读</th><th>实际</th></tr></thead><tbody>${rows}</tbody></table></div>`;
    $('.stage-body', stage).scrollTop = 0;
    $('.stage-hint', stage).textContent = '';
    $('.stage-bottom', stage).innerHTML = `<button type="button" class="tgl" data-again>再来一遍</button><button type="button" class="go" data-done>回到读稿</button>`;
    $('[data-again]', stage).addEventListener('click', () => { const art = articles.find(a => a.dataset.scriptId === st.id); const o = st.opener; closeStage(); openStage(art, o, 'split'); });
    $('[data-done]', stage).addEventListener('click', closeStage);
    $('[data-done]', stage).focus();
    st.finished = true;
  }
  function closeStage() {
    if (!st) return;
    clearTimeout(st.raf); cancelAnimationFrame(st.raf);
    removeEventListener('resize', placeMark);
    stage.hidden = true; stage.innerHTML = ''; document.body.classList.remove('staged');
    const o = st.opener; st = null; if (o) o.focus();
  }
  document.addEventListener('keydown', e => {
    if (!st || stage.hidden) return;
    if (e.key === 'Escape') { e.preventDefault(); closeStage(); return; }
    if (st.finished) return;
    if (e.target.closest('button,input')) { if (e.key === ' ' || e.key === 'Enter' || e.target.matches('input')) return; }
    if (st.mode === 'prompter') {
      if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); togglePlay(); }
      else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); st.t = Math.max(0, Math.min(st.total, st.t + (e.key === 'ArrowRight' ? 5 : -5))); paintPrompter(true); }
      return;
    }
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

  /* library filters */
  const lib = $('#library');
  const cardsEls = $$('.card', lib);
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

  /* card table: draw from two decks, then a countdown */
  const pools = { m: cardsEls.filter(c => c.dataset.g !== 'M'), t: cardsEls.filter(c => c.dataset.g === 'M') };
  const lastDrawn = { m: null, t: null };
  const pickFrom = k => { const arr = pools[k]; let c; do { c = arr[Math.floor(Math.random() * arr.length)]; } while (arr.length > 1 && c === lastDrawn[k]); lastDrawn[k] = c; return c; };
  function drawnHtml(c, k) {
    const id = c.dataset.id, more = $('.card-more', c);
    const text = k === 't' ? $('.card-fact', more).lastChild.textContent : $('.card-lesson', c).textContent;
    return `<div class="drawn"><p class="d-kind"><span>${k === 'm' ? '做法' : '素材'} · ${id}</span><button type="button" class="d-again" data-again="${k}">换一张</button></p><p class="d-title"><a href="#card-${id}" data-ref="${id}">${$('.card-title', c).textContent}</a></p><p>${text}</p></div>`;
  }
  function draw(k) {
    const slot = $(`[data-slot="${k}"]`), deck = $(`[data-deck="${k}"]`), c = pickFrom(k);
    slot.innerHTML = drawnHtml(c, k);
    const card = $('.drawn', slot);
    if (!reduced.matches && card.animate) {
      const a = deck.getBoundingClientRect(), b = card.getBoundingClientRect();
      card.animate([
        { transform: `translate(${a.left - b.left}px,${a.top - b.top}px) rotateY(180deg) scale(.7)`, opacity: .2 },
        { transform: 'none', opacity: 1 },
      ], { duration: 520, easing: 'cubic-bezier(.2,.7,.2,1)' });
    }
    resetClock();
  }
  $$('[data-deck]').forEach(d => d.addEventListener('click', () => draw(d.dataset.deck)));
  $('[data-felt]').addEventListener('click', e => { const b = e.target.closest('[data-again]'); if (b) draw(b.dataset.again); });
  $('[data-roll]').addEventListener('click', () => { draw('m'); setTimeout(() => draw('t'), reduced.matches ? 0 : 120); });
  const clockEl = $('[data-clock]'), startBtn = $('[data-start]'), bar = $('[data-clock-bar]');
  let len = 60, left = 60, until = 0, timer = 0;
  const showClock = () => { clockEl.textContent = clock(left); clockEl.classList.toggle('zero', left === 0); bar.style.setProperty('--left', (left / len).toFixed(4)); };
  function stopClock(label) { clearInterval(timer); timer = 0; startBtn.textContent = label; }
  function resetClock() { stopClock('开始'); left = len; showClock(); }
  $$('[data-len]').forEach(b => b.addEventListener('click', () => { len = +b.dataset.len; $$('[data-len]').forEach(x => x.setAttribute('aria-pressed', String(x === b))); resetClock(); }));
  $('[data-reset]').addEventListener('click', resetClock);
  startBtn.addEventListener('click', () => {
    if (timer) { stopClock('继续'); return; }
    if (!left) left = len;
    until = Date.now() + left * 1000; startBtn.textContent = '暂停';
    timer = setInterval(() => { left = Math.max(0, (until - Date.now()) / 1000); clockEl.textContent = clock(Math.ceil(left)); bar.style.setProperty('--left', (left / len).toFixed(4)); if (!left) { left = 0; showClock(); stopClock('再来'); } }, 100);
  });
  showClock();

  /* prompt copy */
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
  onScroll();
})();
