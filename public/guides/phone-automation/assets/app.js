// /guides/phone-automation/ · page behaviour. Static HTML carries the text; this file adds the figures you can move.
const P = JSON.parse(document.getElementById('page-data').textContent);
const L = P.lang, U = P.ui, LOC = L === 'zh' ? 'zh-CN' : L === 'fr' ? 'fr-FR' : 'en-GB';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const fmt = (n, d = 0) => Number(n).toLocaleString(LOC, { minimumFractionDigits: d, maximumFractionDigits: d });
const eur = (n, d = 0) => L === 'fr' ? `${fmt(n, d)} €` : `${n < 0 ? '−' : ''}€${fmt(Math.abs(n), d)}`;
const NS = 'http://www.w3.org/2000/svg';
const svg = (tag, a = {}, parent) => { const e = document.createElementNS(NS, tag); for (const k in a) e.setAttribute(k, a[k]); if (parent) parent.appendChild(e); return e; };
const el = (tag, a = {}, html) => { const e = document.createElement(tag); for (const k in a) { if (k === 'class') e.className = a[k]; else e.setAttribute(k, a[k]); } if (html != null) e.innerHTML = html; return e; };
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const ASSET = `${P.route}/assets/`;
const fetchJSON = (() => { const c = {}; return f => c[f] ||= fetch(ASSET + f + '?' + P.v).then(r => r.json()); })();
const onNear = (node, fn, margin = '600px') => { if (!node) return; const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { io.disconnect(); fn(); } }, { rootMargin: margin }); io.observe(node); };
function range(parent, { id, label, unit = '', value, min, max, step }, on) {
  const wrap = el('div', { class: 'rng' });
  const inp = el('input', { type: 'range', id, min, max, step, value });
  const lab = el('label', { for: id }, esc(label)); const out = el('output', { for: id });
  wrap.append(lab, inp, out);
  const sync = () => { const v = +inp.value; out.textContent = `${fmt(v, step < 1 ? (String(step).split('.')[1] || '').length : 0)}${unit ? ' ' + unit : ''}`; inp.style.setProperty('--v', `${(v - min) / (max - min) * 100}%`); on(v); };
  inp.addEventListener('input', sync); parent.appendChild(wrap); sync._inp = inp; requestAnimationFrame(sync);
  return inp;
}
function seg(parent, items, cur, on, role = 'pressed') {
  const g = el('div', { class: 'seg', role: 'group' });
  items.forEach(([v, t]) => { const b = el('button', { type: 'button', 'aria-pressed': String(v === cur) }, esc(t)); b.onclick = () => { $$('button', g).forEach(x => x.setAttribute('aria-pressed', String(x === b))); on(v); }; g.appendChild(b); });
  parent.appendChild(g); return g;
}

// ---------- theme ----------
const themeBtn = $('.top-theme');
function themeLabel() {
  const dark = document.documentElement.dataset.theme === 'dark';
  themeBtn.textContent = dark ? themeBtn.dataset.textLight : themeBtn.dataset.textDark;
  themeBtn.setAttribute('aria-label', dark ? themeBtn.dataset.labelLight : themeBtn.dataset.labelDark);
  themeBtn.title = themeBtn.getAttribute('aria-label');
}
themeBtn.onclick = () => window.GuideTheme?.toggle();
document.addEventListener('guide-theme-change', () => { themeLabel(); scenes.forEach(s => s.theme?.()); redrawers.forEach(f => f()); });
themeLabel();
const redrawers = [];

// ---------- table of contents, current chapter, progress ----------
const toc = $('#toc'), tocBtn = $('.top-toc'), chs = $$('.ch'), tocLinks = new Map($$('a[href^="#"]', toc).map(a => [a.hash.slice(1), a]));
tocBtn.onclick = e => { e.stopPropagation(); const o = !toc.classList.contains('open'); toc.classList.toggle('open', o); tocBtn.setAttribute('aria-expanded', String(o)); };
document.addEventListener('click', e => { if (toc.classList.contains('open') && !toc.contains(e.target)) { toc.classList.remove('open'); tocBtn.setAttribute('aria-expanded', 'false'); } });
toc.addEventListener('click', e => { if (e.target.closest('a')) { toc.classList.remove('open'); tocBtn.setAttribute('aria-expanded', 'false'); } });
$('[data-current]').textContent = toc.getAttribute('aria-label');
let current = null;
const listeners = [];
function onScroll() {
  const y = innerHeight * 0.38;
  let cur = null;
  for (const c of chs) { const r = c.getBoundingClientRect(); if (r.top <= y) cur = c; else break; }
  if (cur !== current) {
    current = cur;
    let passed = true;
    for (const [id, a] of tocLinks) { if (cur && id === cur.id) { a.setAttribute('aria-current', 'true'); passed = false; a.classList.remove('done'); } else { a.removeAttribute('aria-current'); a.classList.toggle('done', !!cur && passed); } }
    const a = cur && tocLinks.get(cur.id);
    $('[data-current]').textContent = a ? a.textContent.replace(/^(\d\d)/, '$1 ') : toc.getAttribute('aria-label');
    if (a && innerWidth >= 1200) { const t = a.offsetTop - toc.clientHeight / 2; if (Math.abs(toc.scrollTop - t) > toc.clientHeight / 3) toc.scrollTo({ top: t, behavior: 'smooth' }); }
    listeners.forEach(f => f(cur));
  }
  const h = document.documentElement.scrollHeight - innerHeight;
  $('.top-progress i').style.setProperty('--p', h > 0 ? Math.min(1, scrollY / h).toFixed(4) : 0);
}
addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll); onScroll();

// ---------- hero fallback drawing (before or without WebGL) ----------
(() => {
  const s = $('.hero-fallback'); if (!s) return;
  const g = svg('g', { fill: 'none', stroke: 'currentColor', 'stroke-width': 1.2, opacity: .55 }, s);
  svg('rect', { x: 230, y: 170, width: 321, height: 155, rx: 22 }, g);
  svg('rect', { x: 240, y: 180, width: 301, height: 135, rx: 15, 'stroke-dasharray': '4 4' }, g);
  svg('path', { d: 'M230 140v-12M551 140v-12M230 134h321M590 170h12M590 325h12M596 170v155' }, g);
  svg('path', { d: 'M120 247h96M196 240h20v14h-20z' }, g);
  const t = svg('g', { fill: 'currentColor', 'font-family': 'ui-monospace, monospace', 'font-size': 13, opacity: .6 }, s);
  svg('text', { x: 360, y: 126 }, t).textContent = '160.7';
  svg('text', { x: 608, y: 252 }, t).textContent = '77.6';
})();

// ---------- run log ----------
const runlog = $('.runlog');
runlog.classList.add('live');
const runSteps = $$('li', runlog), runEnd = $('.rl-end', runlog), replay = $('.rl-replay', runlog);
const runUI = {
  reset() { runSteps.forEach(li => li.classList.remove('on')); runEnd.classList.remove('on'); replay.hidden = true; },
  step(k) { const li = runSteps.find(l => l.dataset.step === k); li?.classList.add('on'); },
  end() { runSteps.forEach(li => li.classList.add('on')); runEnd.classList.add('on'); replay.hidden = false; },
};
function showStaticRun() { runUI.end(); replay.hidden = true; }

// ---------- 3D scenes: one canvas each, moved between slots ----------
const scenes = [];
const webgl = (() => { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch { return false; } })();
const desktopDock = matchMedia('(min-width: 1100px)');
// every chapter inside a dock gets a mobile slot under its heading
$$('.dock .ch').forEach(c => { const s = el('div', { class: 'ch-slot', 'data-slot': 'm-' + c.id }); c.querySelector('h2').after(s); });
function slotManager(scene, slots, modeFor) {
  const visible = new Map();
  const io = new IntersectionObserver(es => { es.forEach(e => visible.set(e.target, e.intersectionRatio)); pick(); }, { threshold: [0, .05, .2, .5] });
  slots.forEach(s => io.observe(s));
  let active = null;
  function pick() {
    const cands = slots.filter(s => (visible.get(s) || 0) > 0 && s.offsetParent !== null);
    let best = null;
    if (cands.includes(slots[0]) && (visible.get(slots[0]) || 0) >= .2) best = slots[0];
    else if (cands.length) best = cands.sort((a, b) => (visible.get(b) || 0) - (visible.get(a) || 0))[0];
    if (best !== active) { active = best; if (best) { scene.attach(best); scene.mode(modeFor(best)); } else scene.detach(); }
    else if (best) scene.mode(modeFor(best));
  }
  listeners.push(() => active && scene.mode(modeFor(active)));
  desktopDock.addEventListener('change', pick);
  return { pick };
}
function startScenes() {
  if (!webgl) { $('.hero-slot').insertAdjacentHTML('beforeend', `<p class="scene-msg">${esc(U.no3d)}</p>`); showStaticRun(); return; }
  import(`./scenes.js?${P.v}`).then(m => {
    const st = m.createStation({ strings: { ...P.hero, scene: P.w.scene }, run: runUI, reduced: reduce, mono: getComputedStyle(document.documentElement).getPropertyValue('--mono') });
    scenes.push(st);
    replay.onclick = () => st.runL014();
    const hero = $('.hero-slot');
    $('.hero-fallback')?.remove();
    const stationSlots = [hero, $('[data-slot="station-dock"]'), ...$$('.dock-station .ch-slot')];
    slotManager(st, stationSlots, s => {
      if (s === hero) return 'hero';
      const ch = s.closest('.ch') || (current?.closest('.dock-station') ? current : null);
      return ch?.dataset.cam || 'overview';
    }).pick();
    const armDock = $('.dock-arm');
    onNear(armDock, () => {
      const arm = m.createArm({ strings: P.w.torque, base: ASSET + 'models/', v: P.v, reduced: reduce, names: Object.fromEntries(P.w.beds.parts.map(([id, n]) => [id, n])) });
      scenes.push(arm); window.__arm = arm;
      const slots = [$('[data-slot="arm-dock"]'), ...$$('.dock-arm .ch-slot')];
      const mgr = slotManager(arm, slots, s => {
        const ch = s.closest('.ch') || (current?.closest('.dock-arm') ? current : null);
        return ch?.dataset.arm || 'reach';
      });
      mgr.pick();
      armHooks.forEach(f => f(arm));
    }, '900px');
  }).catch(err => { console.error(err); showStaticRun(); });
}
const armHooks = [];
const withArm = f => window.__arm ? f(window.__arm) : armHooks.push(f);
if (document.readyState === 'complete') (window.requestIdleCallback || setTimeout)(startScenes, { timeout: 800 });
else addEventListener('load', () => (window.requestIdleCallback || setTimeout)(startScenes, { timeout: 800 }));

// ---------- widgets ----------
const W = {};

W.insert = root => {
  const T = P.w.insert, top = $('.ins-top', root), cv = $('.ins-curve', root), ctl = $('.ins-ctl', root), out = $('.ins-out', root);
  let dy = 0.1, ang = 0.3, head = 0, anim = null;
  const sliders = el('div', { class: 'ins-sl' }); ctl.appendChild(sliders);
  range(sliders, { id: 'ins-dy', label: T.offset, unit: 'mm', value: dy, min: 0, max: 1.2, step: 0.05 }, v => { dy = v; draw(0); });
  range(sliders, { id: 'ins-ang', label: T.angle, unit: '°', value: ang, min: 0, max: 3, step: 0.1 }, v => { ang = v; draw(0); });
  const acts = el('div', { class: 'acts' }); ctl.appendChild(acts);
  seg(acts, T.heads.map((h, i) => [i, h]), 0, v => { head = v; draw(0); });
  const go = el('button', { type: 'button', class: 'btn' }, esc(T.go)); acts.appendChild(go);
  const rs = el('button', { type: 'button', class: 'btn-line' }, esc(T.reset)); acts.appendChild(rs);
  function outcome() {
    const comp = head ? { dy: 0.7, a: 1.0 } : { dy: 0, a: 0 };
    const rdy = Math.max(0, dy - comp.dy), ra = Math.max(0, ang - comp.a);
    if (rdy <= 0.25 && ra <= 0.6) return head && (dy > 0.25 || ang > 0.6) ? 'floated' : 'seated';
    if (rdy <= 0.6 && ra <= 1.6) return 'side';
    return 'early';
  }
  const txt = (p, a, s) => { const t = svg('text', a, p); t.textContent = s; return t; };
  function draw(t) {
    top.innerHTML = ''; cv.innerHTML = '';
    const res = outcome(), stopAt = res === 'early' ? 0.86 : res === 'side' ? 0.93 : 1, p = Math.min(t, stopAt);
    const EDGE = 430, CY = 96, py = CY + dy * 22;
    // phone edge, running off the right side
    svg('rect', { x: EDGE, y: 18, width: 260, height: 156, rx: 30, fill: 'var(--paper2)', stroke: 'var(--ink)', 'stroke-width': 1.5 }, top);
    svg('rect', { x: EDGE - 1, y: py - 12, width: 60, height: 24, rx: 5, fill: 'var(--panel)', stroke: 'var(--ink2)' }, top);
    svg('rect', { x: EDGE + 14, y: py - 3, width: 44, height: 6, rx: 2, fill: 'var(--ink)' }, top);
    txt(top, { x: EDGE + 70, y: 192, 'font-size': 13, fill: 'var(--mute)' }, T.port);
    if (dy > 0) { svg('line', { x1: EDGE - 30, x2: EDGE - 6, y1: CY, y2: CY, stroke: 'var(--mute)', 'stroke-dasharray': '3 3' }, top); }
    // plug: travels along the slide axis (y = CY); the port sits dy away
    const tipX = 120 + (EDGE + 56 - 120) * p;
    const g = svg('g', { transform: `rotate(${ang * 5} ${tipX} ${CY})` }, top);
    svg('path', { d: `M${tipX - 170} ${CY} C ${tipX - 230} ${CY} ${tipX - 250} ${CY + 60} ${tipX - 330} ${CY + 64}`, fill: 'none', stroke: 'var(--ink2)', 'stroke-width': 9, 'stroke-linecap': 'round' }, g);
    svg('rect', { x: tipX - 172, y: CY - 22, width: 126, height: 44, rx: 9, fill: head ? 'var(--acc)' : 'var(--ink)' }, g);
    svg('rect', { x: tipX - 48, y: CY - 7, width: 48, height: 14, rx: 3, fill: '#c9c9c4', stroke: 'var(--ink)', 'stroke-width': 1 }, g);
    txt(top, { x: Math.max(8, tipX - 172), y: 30, 'font-size': 13, fill: 'var(--mute)' }, T.plug);
    svg('line', { x1: 0, x2: EDGE - 20, y1: 170, y2: 170, stroke: 'var(--line2)', 'stroke-width': 5, 'stroke-linecap': 'round' }, top);
    const stopped = t > 0 && p >= stopAt && stopAt < 1;
    if (stopped) txt(top, { x: tipX + 6, y: CY - 26, 'font-size': 14, 'font-weight': 700, fill: 'var(--fail)', 'font-family': 'ui-monospace, monospace' }, 'STOP');
    // force against travel, shape only
    const X = u => 40 + u * 580, Y = f => 150 - Math.min(130, f);
    svg('line', { x1: 40, y1: 150, x2: 620, y2: 150, stroke: 'var(--line2)' }, cv);
    svg('line', { x1: 40, y1: 14, x2: 40, y2: 150, stroke: 'var(--line2)' }, cv);
    txt(cv, { x: 620, y: 168, 'text-anchor': 'end', 'font-size': 13, fill: 'var(--mute)' }, T.travel);
    txt(cv, { x: 48, y: 22, 'font-size': 13, fill: 'var(--mute)' }, T.force);
    svg('path', { d: `M${X(0)} ${Y(12)} L${X(0.55)} ${Y(18)} L${X(0.7)} ${Y(62)} L${X(0.8)} ${Y(40)} L${X(0.97)} ${Y(42)} L${X(1)} ${Y(120)}`, fill: 'none', stroke: 'var(--line2)', 'stroke-width': 10, 'stroke-linejoin': 'round', opacity: 0.6 }, cv);
    const f = u => {
      if (res === 'early') return u < 0.8 ? 4 + u * 8 : 10 + (u - 0.8) * 1800;
      if (res === 'side') return u < 0.55 ? 4 + u * 8 : u < 0.7 ? 9 + (u - 0.55) * 340 : 60 + (u - 0.7) * 400;
      return u < 0.55 ? 4 + u * 8 : u < 0.7 ? 9 + (u - 0.55) * 320 : u < 0.8 ? 57 - (u - 0.7) * 170 : u < 0.97 ? 40 + (u - 0.8) * 10 : 42 + (u - 0.97) * 2600;
    };
    let d = '';
    for (let i = 0; i <= 120; i++) { const u = i / 120 * p; d += (i ? 'L' : 'M') + X(u).toFixed(1) + ' ' + Y(f(u)).toFixed(1); }
    if (p > 0) svg('path', { d, fill: 'none', stroke: res === 'seated' || res === 'floated' ? 'var(--ink)' : 'var(--fail)', 'stroke-width': 2.2 }, cv);
    if (t >= 1 || stopped) {
      const ok = res === 'seated' || res === 'floated';
      out.innerHTML = `<code class="rc ${ok ? 'rc-PASS' : 'rc-FAIL'}">${ok ? 'connect PASS' : 'STOP'}</code> ${esc(T[res])}`;
    } else if (!t) out.textContent = '';
  }
  go.onclick = () => { cancelAnimationFrame(anim); const t0 = performance.now(), dur = reduce ? 1 : 1600; const tick = now => { const t = Math.min(1, (now - t0) / dur); draw(t); if (t < 1) anim = requestAnimationFrame(tick); }; anim = requestAnimationFrame(tick); };
  rs.onclick = () => { cancelAnimationFrame(anim); draw(0); };
  draw(0); root.insertAdjacentHTML('beforeend', `<p class="ins-note">${esc(T.note)}</p>`);
};

W.hold = root => {
  const T = P.w.hold, st = $('.hold-stage', root);
  st.innerHTML = `<div class="hold-phone"><div class="scr"><div class="logo"></div></div><span class="hold-btn-hw"></span></div>
  <div class="hold-main"><p style="margin:0;font-size:13px;color:var(--mute)">${esc(T.state)}</p><button type="button" class="btn hold-press">${esc(T.press)}</button>
  <div class="hold-tl"></div><ol class="hold-stamps">${T.stamps.map(s => `<li><code>–</code>${esc(s)}</li>`).join('')}</ol><p class="hold-msg">${esc(T.hint)}</p></div>`;
  const ph = $('.hold-phone', st), btn = $('.hold-press', st), tl = $('.hold-tl', st), stamps = $$('.hold-stamps li', st), msg = $('.hold-msg', st);
  const SPAN = 12, LOGO = 2.6, OK = 1.6, READY = 5.5, SOS = 8;
  for (let s = 0; s <= SPAN; s += 2) { const t = el('span', { class: 'tick' }, `<b>${s} s</b>`); t.style.left = s / SPAN * 100 + '%'; tl.appendChild(t); }
  const bar = el('span', { class: 'bar' }); tl.appendChild(bar);
  let t0 = 0, raf = 0, down = false, logoAt = null, relAt = null, timers = [];
  const mark = (t, c) => { const m = el('span', { class: 'mk' }); m.style.left = Math.min(100, t / SPAN * 100) + '%'; if (c) m.style.background = c; tl.appendChild(m); };
  const stamp = (i, t) => { stamps[i].classList.add('on'); $('code', stamps[i]).textContent = `${fmt(t, 2)} s`; };
  function reset() { timers.forEach(clearTimeout); timers = []; $$('.mk', tl).forEach(m => m.remove()); bar.style.width = 0; stamps.forEach(s => { s.classList.remove('on'); $('code', s).textContent = '–'; }); ph.className = 'hold-phone'; logoAt = relAt = null; }
  function frame() { const t = (performance.now() - t0) / 1000; bar.style.width = Math.min(100, t / SPAN * 100) + '%';
    if (down && logoAt == null && t >= LOGO) { logoAt = t; ph.classList.add('logo'); stamp(2, t); mark(t, 'var(--acc)'); }
    if (down && logoAt != null && t > logoAt + OK) msg.textContent = t > SOS ? T.sos : T.long;
    if (down) raf = requestAnimationFrame(frame); }
  function press(e) { if (down) return; e?.preventDefault(); reset(); down = true; t0 = performance.now(); ph.classList.add('down'); btn.classList.add('down'); stamp(0, 0); mark(0); msg.textContent = ''; raf = requestAnimationFrame(frame); }
  function release() { if (!down) return; down = false; cancelAnimationFrame(raf); ph.classList.remove('down'); btn.classList.remove('down'); relAt = (performance.now() - t0) / 1000; mark(relAt);
    timers.push(setTimeout(() => stamp(1, relAt + 0.3), 300));
    if (logoAt == null) { msg.textContent = T.early; return; }
    if (relAt > logoAt + OK) { msg.textContent = relAt > SOS ? T.sos : T.long; return; }
    const rt = logoAt + READY; timers.push(setTimeout(() => { ph.classList.add('ready'); ph.classList.remove('logo'); stamp(3, rt); mark(rt, 'var(--pass)'); msg.textContent = T.ok; bar.style.width = rt / SPAN * 100 + '%'; }, Math.max(0, (rt - relAt) * (reduce ? 0 : 1000) / 4)));
  }
  btn.addEventListener('pointerdown', e => { btn.setPointerCapture?.(e.pointerId); press(e); });
  btn.addEventListener('pointerup', release); btn.addEventListener('pointercancel', release); btn.addEventListener('lostpointercapture', release);
  btn.addEventListener('keydown', e => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) press(e); });
  btn.addEventListener('keyup', e => { if (e.key === ' ' || e.key === 'Enter') release(); });
  btn.addEventListener('contextmenu', e => e.preventDefault());
};

W.touch = root => {
  const T = P.w.touch, st = $('.tc-stage', root);
  st.innerHTML = `<div class="tc-phone"><canvas></canvas></div><div class="tc-side"><div class="tc-modes"></div><div style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="btn tc-run">${esc(T.run)}</button><button type="button" class="btn-line tc-clear">${esc(T.clear)}</button></div>
  <dl class="tc-stats"><div><dt>${esc(T.cover)}</dt><dd data-k="cover">0 / 45</dd></div><div><dt>${esc(T.hits)}</dt><dd data-k="hits">0</dd></div><div><dt>${esc(T.dead)}</dt><dd data-k="dead">0</dd></div></dl>
  <p class="tc-msg"></p><p class="tc-note">${esc(T.grid)} · ${esc(T.note)}</p></div>`;
  const cvs = $('canvas', st), ctx = cvs.getContext('2d'), msg = $('.tc-msg', st);
  const C = 5, R = 9; let mode = 1, touched = new Set(), path = [], runRaf = 0;
  const row = [1, 2, 3, 5, 6, 7][Math.floor(Math.random() * 6)], c0 = Math.floor(Math.random() * 2), c1 = c0 + 2 + Math.floor(Math.random() * 2);
  const dead = new Set(); for (let c = c0; c <= Math.min(C - 1, c1); c++) dead.add(row * C + c);
  let W_ = 0, H_ = 0, dpr = 1;
  function size() { const r = cvs.getBoundingClientRect(); dpr = Math.min(2, devicePixelRatio || 1); W_ = r.width; H_ = r.height; cvs.width = W_ * dpr; cvs.height = H_ * dpr; draw(); }
  const cellAt = (x, y) => { const c = Math.floor(x / W_ * C), r = Math.floor(y / H_ * R); return c >= 0 && c < C && r >= 0 && r < R ? r * C + c : -1; };
  function draw(pen) {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.fillStyle = '#0b0d10'; ctx.fillRect(0, 0, W_, H_);
    const cw = W_ / C, chh = H_ / R;
    for (let i = 0; i < C * R; i++) { const x = (i % C) * cw, y = Math.floor(i / C) * chh;
      if (touched.has(i)) { ctx.fillStyle = dead.has(i) ? 'rgba(207,54,38,.28)' : 'rgba(46,170,110,.55)'; ctx.fillRect(x + 1, y + 1, cw - 2, chh - 2);
        if (dead.has(i)) { ctx.strokeStyle = '#ff6b5b'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(x + 8, y + 8); ctx.lineTo(x + cw - 8, y + chh - 8); ctx.moveTo(x + cw - 8, y + 8); ctx.lineTo(x + 8, y + chh - 8); ctx.stroke(); } } }
    ctx.strokeStyle = 'rgba(255,255,255,.14)'; ctx.lineWidth = 1;
    for (let c = 1; c < C; c++) { ctx.beginPath(); ctx.moveTo(c * cw, 0); ctx.lineTo(c * cw, H_); ctx.stroke(); }
    for (let r = 1; r < R; r++) { ctx.beginPath(); ctx.moveTo(0, r * chh); ctx.lineTo(W_, r * chh); ctx.stroke(); }
    if (path.length > 1) { ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = 1.6; ctx.lineJoin = 'round'; ctx.beginPath(); path.forEach(([x, y, m], i) => (i && !m) ? ctx.lineTo(x * W_, y * H_) : ctx.moveTo(x * W_, y * H_)); ctx.stroke(); }
    path.filter(p => p[2]).forEach(([x, y]) => { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x * W_, y * H_, 3, 0, 7); ctx.fill(); });
    if (pen) { ctx.strokeStyle = '#ff6a3d'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(pen[0] * W_, pen[1] * H_, 9, 0, 7); ctx.stroke(); }
    stats();
  }
  function stats() {
    const hitN = [...touched].filter(i => !dead.has(i)).length, deadN = [...touched].filter(i => dead.has(i)).length;
    $('[data-k=cover]', st).textContent = `${touched.size} / 45`; $('[data-k=hits]', st).textContent = hitN; $('[data-k=dead]', st).textContent = deadN;
  }
  const touch = (x, y, jump) => { path.push([x, y, jump]); const i = cellAt(x * W_, y * H_); if (i >= 0) touched.add(i); };
  function verdict() { const deadN = [...touched].filter(i => dead.has(i)).length; msg.textContent = deadN ? T.found : (mode === 0 ? T.missed : ''); }
  function script(m) {
    const pts = [];
    const cx = c => (c + .5) / C, cy = r => (r + .5) / R;
    if (m === 0) [[0, 0], [4, 0], [0, 8], [4, 8], [2, 4], [2, 0], [2, 8], [0, 4], [4, 4]].forEach(([c, r]) => pts.push([cx(c), cy(r), true]));
    else for (let r = 0; r < R; r++) { const cs = [...Array(C).keys()]; if (r % 2) cs.reverse(); cs.forEach((c, k) => { const a = [cx(c), cy(r), r === 0 && k === 0]; pts.push(a); }); }
    return pts;
  }
  function run() {
    cancelAnimationFrame(runRaf); touched.clear(); path = []; msg.textContent = '';
    const pts = script(mode); let i = 0, t = 0, last = performance.now();
    const step = now => {
      const dt = (now - last) / 1000; last = now; t += dt * (mode === 0 ? 2.2 : 7);
      while (i < pts.length && i <= t) { const [x, y, j] = pts[i]; if (mode === 1 && i > 0) { const [px, py] = pts[i - 1]; for (let s = 1; s <= 8; s++) touch(px + (x - px) * s / 8, py + (y - py) * s / 8, false); } else touch(x, y, j || mode === 0); i++; }
      const pen = pts[Math.min(i, pts.length - 1)]; draw(pen);
      if (i < pts.length && !reduce) runRaf = requestAnimationFrame(step); else { if (reduce) { while (i < pts.length) { touch(...pts[i]); i++; } } draw(); verdict(); }
    };
    runRaf = requestAnimationFrame(step);
  }
  const modes = el('div'); $('.tc-modes', st).appendChild(modes);
  seg(modes, T.modes.map((m, i) => [i, m]), 1, v => { mode = v; touched.clear(); path = []; draw(); msg.textContent = v === 2 ? T.draw : ''; $('.tc-run', st).hidden = v === 2; });
  $('.tc-run', st).onclick = run;
  $('.tc-clear', st).onclick = () => { cancelAnimationFrame(runRaf); touched.clear(); path = []; msg.textContent = ''; draw(); };
  let drawing = false;
  const pos = e => { const r = cvs.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; };
  cvs.addEventListener('pointerdown', e => { if (mode !== 2) { mode = 2; $$('.tc-modes button', st).forEach((b, i) => b.setAttribute('aria-pressed', String(i === 2))); $('.tc-run', st).hidden = true; } drawing = true; cvs.setPointerCapture(e.pointerId); const [x, y] = pos(e); touch(x, y, true); draw([x, y]); });
  cvs.addEventListener('pointermove', e => { if (!drawing) return; const [x, y] = pos(e); touch(x, y, false); draw([x, y]); });
  const end = () => { if (drawing) { drawing = false; draw(); verdict(); } };
  cvs.addEventListener('pointerup', end); cvs.addEventListener('pointercancel', end);
  new ResizeObserver(size).observe(cvs);
};

W.lines = root => $$('.line-viz', root).forEach(v => { const n = +(v.dataset.rate || v.dataset.count); if (v.dataset.count) v.classList.add('box'); v.innerHTML = '<i></i>'.repeat(n); });

W.calendar = root => {
  const T = P.w.calendar;
  const today = new Date(new Date().toLocaleString('en-US', { timeZone: 'Europe/Paris' })); today.setHours(0, 0, 0, 0);
  $$('.cal', root).forEach(c => { const d = new Date(c.dataset.date + 'T00:00:00'), n = Math.round((d - today) / 864e5);
    $('.cal-left', c).textContent = n > 0 ? T.left.replace('{d}', n) : n === 0 ? T.today : T.past.replace('{d}', -n); c.classList.toggle('past', n < 0); });
};

W.dots = root => {
  const cv = $('canvas', root), n = +root.dataset.n, cols = 1000, rows = Math.ceil(n / cols);
  function draw() {
    cv.width = cols; cv.height = rows; const ctx = cv.getContext('2d'); const img = ctx.createImageData(cols, rows);
    const cs = getComputedStyle(document.documentElement);
    const dark = document.documentElement.dataset.theme === 'dark';
    const a = dark ? [236, 235, 230] : [20, 21, 23], b = dark ? [255, 106, 61] : [255, 79, 26];
    const perYear = 75 * 220;
    for (let i = 0; i < n; i++) {
      const x = i % cols, y = Math.floor(i / cols); // fill column-major so years read left to right
      const k = (x * rows + y), year = Math.floor(k / perYear), p = (y * cols + x) * 4;
      const c = year === 0 ? b : a; img.data[p] = c[0]; img.data[p + 1] = c[1]; img.data[p + 2] = c[2]; img.data[p + 3] = year === 0 ? 255 : (year % 2 ? 150 : 95);
    }
    ctx.putImageData(img, 0, 0); cv.style.aspectRatio = `${cols} / ${rows}`; cv.style.imageRendering = 'pixelated';
  }
  draw(); redrawers.push(draw);
};

W.roi = root => {
  const R = P.w.roi, inp = $('.roi-in', root), outEl = $('.roi-out', root), chart = $('.roi-chart', root), tbl = $('.roi-table', root);
  const v = Object.fromEntries(R.inputs.map(([k, , , d]) => [k, d]));
  const fixed = { days: 220, hrs: 7, up: .8, sec: 150, before: 210, after: 60, exc: 10, extra: 180, fee: .18, loss: 150, opex: 2000, capex: 12000 };
  function solve(vol, s = v) {
    const cap = Math.floor(fixed.hrs * 3600 * fixed.up / fixed.sec), daily = Math.min(vol * s.share / 100, cap);
    const secs = fixed.before - fixed.after - fixed.exc * fixed.extra / 100;
    const unit = s.wage * secs / 3600 * (s.real / 100) - fixed.fee - s.damage * fixed.loss / 100;
    const net = daily * fixed.days * unit - fixed.opex, pay = net > 0 ? fixed.capex * 12 / net : null;
    const req = unit > 0 ? (fixed.opex + fixed.capex * 12 / 24) / fixed.days / unit : Infinity;
    const need = req <= cap ? Math.ceil(req * 100 / s.share - 1e-8) : null;
    return { cap, daily, unit, net, pay, need };
  }
  R.inputs.forEach(([k, lab, unit, d, mn, mx, st]) => range(inp, { id: 'roi-' + k, label: lab, unit, value: d, min: mn, max: mx, step: st }, x => { v[k] = x; render(); }));
  function render() {
    const s = solve(v.volume), O = R.out;
    outEl.innerHTML = `<div class="${s.unit < 0 ? 'neg' : ''}"><dt>${esc(O.unit)}</dt><dd>${eur(s.unit, 3)}</dd></div><div><dt>${esc(O.eff)}</dt><dd>${fmt(s.daily, 1)}</dd></div><div class="${s.net < 0 ? 'neg' : ''}"><dt>${esc(O.net)}</dt><dd>${eur(Math.round(s.net))}</dd></div><div class="hl"><dt>${esc(O.pay)}</dt><dd>${s.pay ? fmt(s.pay, 1) + ' ' + esc(U.months) : esc(U.none)}</dd></div>`;
    const need = s.need ? `${esc(O.need)}: <b>${fmt(s.need)}</b> ${esc(U.perDay)}` : `${esc(O.need)}: –`;
    outEl.insertAdjacentHTML('beforeend', `<p style="grid-column:1/-1;margin:0;font-size:13.5px;color:var(--ink2)">${need} · ${esc(O.cap)}</p>`);
    // chart: payback months against daily incoming
    chart.innerHTML = ''; const x0 = 48, x1 = 620, y0 = 230, y1 = 16, X = q => x0 + (q - 10) / 290 * (x1 - x0), Y = m => y0 - Math.min(120, m) / 120 * (y0 - y1);
    svg('line', { class: 'ax', x1: x0, y1: y0, x2: x1, y2: y0 }, chart); svg('line', { class: 'ax', x1: x0, y1: y1, x2: x0, y2: y0 }, chart);
    for (const m of [0, 24, 48, 72, 96, 120]) { svg('line', { class: 'ax', x1: x0, x2: x1, y1: Y(m), y2: Y(m), 'stroke-dasharray': '1 4' }, chart); svg('text', { x: x0 - 6, y: Y(m) + 4, 'text-anchor': 'end' }, chart).textContent = m; }
    for (const q of [10, 50, 100, 150, 200, 250, 300]) svg('text', { x: X(q), y: y0 + 16, 'text-anchor': 'middle' }, chart).textContent = q;
    svg('text', { x: x1, y: y0 - 6, 'text-anchor': 'end' }, chart).textContent = U.perDay;
    svg('text', { x: x0 + 6, y: y1 + 4 }, chart).textContent = U.months;
    svg('line', { class: 'ln2', x1: x0, x2: x1, y1: Y(24), y2: Y(24) }, chart);
    let d = ''; for (let q = 10; q <= 300; q += 2) { const r = solve(q); if (!r.pay) continue; d += (d ? 'L' : 'M') + X(q).toFixed(1) + ' ' + Y(r.pay).toFixed(1); }
    if (d) svg('path', { class: 'ln', d }, chart);
    if (s.pay) { const g = svg('g', { class: 'now' }, chart); svg('circle', { cx: X(v.volume), cy: Y(s.pay), r: 5 }, g); svg('text', { x: X(v.volume) + 8, y: Y(s.pay) - 8 }, g).textContent = `${fmt(s.pay, 1)}`; }
    const vols = [...new Set([40, 80, 100, 150, 200, v.volume])].sort((a, b) => a - b);
    tbl.innerHTML = `<table><thead><tr>${R.table.head.map(h => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${vols.map(q => { const r = solve(q); return `<tr class="${q === v.volume ? 'cur' : ''}"><th scope="row" data-label="${esc(R.table.head[0])}">${fmt(q)}</th><td class="mono" data-label="${esc(R.table.head[1])}">${fmt(r.daily, 1)}${r.daily >= r.cap ? ' ·' : ''}</td><td class="mono" data-label="${esc(R.table.head[2])}">${eur(Math.round(r.net))}</td><td class="mono" data-label="${esc(R.table.head[3])}">${r.pay ? fmt(r.pay, 1) + ' ' + esc(U.months) : esc(U.none)}</td></tr>`; }).join('')}</tbody></table>`;
  }
  render();
};

W.bound = root => {
  const B = P.w.bound, s = $('svg', root), out = $('.bd-out', root), ctl = $('.bd-ctl', root);
  const x0 = 50, x1 = 620, y0 = 190, y1 = 14, lx = n => x0 + Math.log10(n) / Math.log10(5000) * (x1 - x0), ly = p => y0 - (Math.log10(p) + 2) / 4 * (y0 - y1);
  let n = 299;
  const inp = range(ctl, { id: 'bd-n', label: B.slider, value: Math.log10(299), min: 0, max: Math.log10(5000), step: 0.001 }, v => { n = Math.max(1, Math.round(10 ** v)); draw(); });
  function draw() {
    $('.rng output', ctl).textContent = `n = ${fmt(n)}`;
    s.innerHTML = '';
    svg('line', { class: 'ax', x1: x0, y1: y0, x2: x1, y2: y0 }, s); svg('line', { class: 'ax', x1: x0, y1: y1, x2: x0, y2: y0 }, s);
    for (const p of [0.01, 0.1, 1, 10, 100]) { svg('line', { class: 'ax', x1: x0, x2: x1, y1: ly(p), y2: ly(p), 'stroke-dasharray': '1 4' }, s); svg('text', { x: x0 - 6, y: ly(p) + 4, 'text-anchor': 'end' }, s).textContent = p + '%'; }
    for (const q of [1, 10, 100, 1000]) svg('text', { x: lx(q), y: y0 + 16, 'text-anchor': 'middle' }, s).textContent = fmt(q);
    let d = '', d3 = ''; for (let i = 0; i <= 200; i++) { const q = 10 ** (i / 200 * Math.log10(5000)); const ub = (1 - 0.05 ** (1 / q)) * 100; d += (i ? 'L' : 'M') + lx(q).toFixed(1) + ' ' + ly(Math.max(0.01, ub)).toFixed(1); if (q >= 3) d3 += (d3 ? 'L' : 'M') + lx(q).toFixed(1) + ' ' + ly(Math.min(100, 300 / q)).toFixed(1); }
    svg('path', { class: 'ln3', d: d3 }, s); svg('path', { class: 'ln', d }, s);
    for (const q of B.marks) { const ub = (1 - 0.05 ** (1 / q)) * 100; svg('circle', { cx: lx(q), cy: ly(ub), r: 3, fill: 'var(--ink)' }, s); }
    const ub = (1 - 0.05 ** (1 / n)) * 100, g = svg('g', { class: 'mk' }, s);
    svg('circle', { cx: lx(n), cy: ly(Math.max(.01, ub)), r: 6 }, g); svg('text', { x: lx(n) + 10, y: ly(Math.max(.01, ub)) - 8 }, g).textContent = `${fmt(ub, ub < 1 ? 2 : 1)}%`;
    out.innerHTML = `${esc(B.zero)}, n = ${fmt(n)}: ${esc(B.upper)} <b>${fmt(ub, ub < 1 ? 2 : 1)}%</b> · ${esc(B.rule)} ≈ ${fmt(Math.min(100, 300 / n), 300 / n < 1 ? 2 : 1)}%`;
  }
  draw();
};

W.torque = root => {
  const T = P.w.torque, ctl = $('.tq-ctl', root), g = $('.tq-gauge', root);
  let r = 25, m = 0.24, k = false;
  range(ctl, { id: 'tq-r', label: T.reach, unit: 'cm', value: 25, min: 10, max: 35, step: 1 }, v => { r = v; draw(); });
  const row = el('div', { style: 'display:flex;gap:12px;flex-wrap:wrap;align-items:center' }); ctl.appendChild(row);
  seg(row, [[0.24, T.phone], [0.34, T.plus]], 0.24, v => { m = v; draw(); });
  const fb = el('label', { style: 'font-size:13.5px;display:flex;gap:6px;align-items:center' }, `<input type="checkbox"> ${esc(T.factor)}`); row.appendChild(fb);
  $('input', fb).onchange = e => { k = e.target.checked; draw(); };
  const MAX = 32, servos = [[T.v7, 5, 19.5], [T.v12, 10, 30]];
  g.innerHTML = `<p class="tq-big"></p>${servos.map(([n, rt, sl]) => `<div class="tq-row"><span>${esc(n)}</span><div class="tq-scale"><span class="zone r" style="left:0;width:${rt / MAX * 100}%"></span><span class="zone s" style="left:${rt / MAX * 100}%;width:${(sl - rt) / MAX * 100}%"></span><span class="zone x" style="left:${sl / MAX * 100}%;right:0"></span><span class="lim" style="left:${rt / MAX * 100}%"><b>${esc(T.rated)} ${rt}</b></span><span class="lim" style="left:${sl / MAX * 100}%"><b>${esc(T.stall)} ${sl}</b></span><span class="ndl"></span></div></div>`).join('')}<p class="tq-verdict"></p>`;
  function draw() {
    const t = m * r * (k ? 1.5 : 1);
    $('.tq-big', g).innerHTML = `${fmt(t, 2)}<small>kgf·cm · ${fmt(t * 0.09807, 2)} N·m · ${esc(T.moment)}</small>`;
    $$('.ndl', g).forEach(n => n.style.left = Math.min(100, t / MAX * 100) + '%');
    $('.tq-verdict', g).innerHTML = servos.map(([n, rt, sl]) => `${esc(n)} <code class="rc ${t <= rt ? 'rc-PASS' : t <= sl ? 'rc-BLOCKED' : 'rc-FAIL'}">${t <= rt ? '≤' : '>'} ${esc(T.rated)} ${rt}</code>`).join(' &nbsp; ');
    withArm(a => a.setReach?.(r, m, k ? 1.5 : 1));
  }
  draw();
};

W.bed = root => {
  const ch = P.w.beds, s = $('svg', root), txt = $('.bed-text', root);
  let outlines = null, cur = 2;
  fetchJSON('models/outlines.json').then(o => { outlines = o; draw(); });
  $$('.bed-ctl button', root).forEach(b => b.onclick = () => { cur = +b.dataset.bed; $$('.bed-ctl button', root).forEach(x => x.setAttribute('aria-selected', String(x === b))); draw(); });
  function draw() {
    const [k, w, h, fit, adv] = ch.beds[cur];
    s.innerHTML = '';
    const defs = svg('defs', {}, s), cp = svg('clipPath', { id: 'bedclip' }, defs); svg('rect', { x: -w / 2, y: -h / 2, width: w, height: h }, cp);
    svg('rect', { class: 'bedr', x: -w / 2, y: -h / 2, width: w, height: h }, s);
    for (let x = -w / 2 + 16; x < w / 2; x += 16) svg('line', { class: 'bedg', x1: x, x2: x, y1: -h / 2, y2: h / 2 }, s);
    for (let y = -h / 2 + 16; y < h / 2; y += 16) svg('line', { class: 'bedg', y1: y, y2: y, x1: -w / 2, x2: w / 2 }, s);
    if (outlines) {
      const e = outlines.Ender_Follower_SO101, p = outlines.Prusa_Follower_SO101;
      svg('path', { d: e.d, class: 'over', 'fill-rule': 'evenodd' }, s);
      svg('path', { d: e.d, class: 'ender', 'fill-rule': 'evenodd', 'clip-path': 'url(#bedclip)' }, s);
      svg('rect', { class: 'prusa', x: -p.extent[0] / 2, y: -p.extent[1] / 2, width: p.extent[0], height: p.extent[1] }, s);
    }
    svg('text', { x: -w / 2, y: -h / 2 - 4 }, s).textContent = `${w} × ${h} mm`;
    txt.innerHTML = `<p class="k">${esc(k)}</p><p>${esc(fit)}</p><p>${esc(adv)}</p><p class="lg"><i></i>${esc(ch.bedLabels.ender)}<br><i class="p"></i>${esc(ch.bedLabels.prusa)}</p>`;
  }
  draw();
};

W.slice = root => {
  const S = P.w.slice, D = P.w.sliceData, ctl = $('.sl-ctl', root), mass = $('.sl-mass', root);
  let scen = 'S0', layer = 435, playing = false, raf = 0;
  const frac = l => D.frac[Math.max(0, Math.min(435, Math.round(l)))];
  ctl.innerHTML = `<button type="button" class="btn sl-play">${esc(S.play)}</button><div class="sl-r"></div><div class="sl-read"></div>`;
  const inp = range($('.sl-r', ctl), { id: 'sl-layer', label: S.layer, value: 435, min: 0, max: 435, step: 1 }, v => { layer = v; read(); withArm(a => a.setLayer?.(layer)); });
  const rows = $$('tbody tr', root);
  const est = k => D.estimates.find(e => e.name === k);
  rows.forEach(r => { const e = est(r.dataset.scen); $('[data-g]', r).textContent = `${fmt(e.grams, 2)} g`; $('[data-h]', r).textContent = `${fmt(e.hours, 2)} h`; $('[data-s]', r).textContent = `${fmt(e.by_type_g.SUPPORT || 0, 2)} g`; r.onclick = () => { scen = r.dataset.scen; sel(); read(); bars(); }; });
  const sel = () => rows.forEach(r => r.classList.toggle('sel', r.dataset.scen === scen));
  function read() {
    const e = est(scen), f = frac(layer);
    $('.sl-read', ctl).innerHTML = `<span><b>${layer}</b>${esc(S.of)} · ${fmt(layer * 0.2, 1)} mm</span><span><b>${fmt(e.grams * f, 1)}</b>${esc(S.grams)}</span><span><b>${fmt(e.hours * f, 1)}</b>${esc(S.hours)}</span><span style="color:var(--mute)">${esc(S.simNote)}</span>`;
  }
  const COL = { 'WALL-OUTER': 'var(--ink)', 'WALL-INNER': '#5a5b5f', SKIN: '#9a6b52', FILL: 'var(--acc)', SUPPORT: '#a9a8a2' };
  function bars() {
    const e = est(scen), tot = 415.53;
    mass.innerHTML = `<div class="sl-bar" style="width:${e.grams / tot * 100}%">${Object.entries(COL).filter(([k]) => e.by_type_g[k]).map(([k, c]) => `<span style="--g:${e.by_type_g[k]};--c:${c}" title="${esc(S.types[k])}">${fmt(e.by_type_g[k], 0)}</span>`).join('')}</div>
    <div class="sl-leg">${Object.entries(COL).map(([k, c]) => `<span><i style="--c:${c}"></i>${esc(S.types[k])}</span>`).join('')}</div>
    <div class="sl-bar wrong" style="width:${106 / tot * 100}%"><span style="--g:1">≈ 106 g</span></div><p class="sl-wrong">${esc(S.wrong)}: ${esc(S.wrongNote)}</p>`;
  }
  const playBtn = $('.sl-play', ctl);
  playBtn.onclick = () => { playing = !playing; playBtn.textContent = playing ? S.pause : S.play; if (playing) { if (layer >= 435) layer = 0; let last = performance.now(); const tick = now => { layer = Math.min(435, layer + (now - last) / 1000 * 60); last = now; inp.value = Math.round(layer); inp.dispatchEvent(new Event('input')); if (layer < 435 && playing) raf = requestAnimationFrame(tick); else { playing = false; playBtn.textContent = S.play; } }; raf = requestAnimationFrame(tick); } else cancelAnimationFrame(raf); };
  sel(); read(); bars();
};

W.printers = root => {
  const pr = P.w.printers, s = $('.pr-viz', root), rows = $$('tbody tr', root);
  let cur = 1, outlines = null;
  fetchJSON('models/outlines.json').then(o => { outlines = o; draw(); });
  function draw() {
    s.innerHTML = '';
    const seen = new Set();
    pr.forEach(([n, x, y], i) => { const key = x + 'x' + y; const r = svg('rect', { x: -x / 2, y: -y / 2, width: x, height: y, class: i === cur ? 'sel' : '' }, s); if (!seen.has(key) || i === cur) { seen.add(key); } });
    const [n, x, y] = pr[cur]; svg('text', { x: -x / 2, y: -y / 2 - 4 }, s).textContent = `${n} · ${x} × ${y}`;
    if (outlines) svg('path', { d: outlines.Ender_Follower_SO101.d, 'fill-rule': 'evenodd' }, s);
  }
  rows.forEach(r => { const f = () => { cur = +r.dataset.pr; rows.forEach(x => x.classList.toggle('sel', x === r)); draw(); }; r.onclick = f; r.onmouseenter = f; r.onfocus = f; });
  rows[cur].classList.add('sel'); draw();
};

W.breakeven = root => {
  const B = P.w.be, ctl = $('.be-ctl', root), s = $('svg', root), out = $('.be-out', root);
  const v = Object.fromEntries(B.inputs.map(([k, , , d]) => [k, d]));
  B.inputs.forEach(([k, lab, unit, d, mn, mx, st]) => range(ctl, { id: 'be-' + k, label: lab, unit, value: d, min: mn, max: mx, step: st }, x => { v[k] = x; draw(); }));
  const self = (0.36285 * 19.99 + 0.12 * 32.361 * 0.22) * 1.15 + 1, FIX = 259, LEARN = 70, HAND = 17.5;
  function draw() {
    const outP = 5.5 + 0.25 * 32.361 + 0.055 * 362.85 + v.shipping + v.wait;
    const f = { out: n => n * outP, cash: n => FIX + n * self, labor: n => FIX + LEARN + n * (self + HAND) };
    const be = (fix, d) => d > 0 ? Math.max(1, Math.ceil(fix / d - 1e-10)) : null;
    const xc = be(FIX, outP - self), xl = be(FIX + LEARN, outP - self - HAND);
    const N = 60, maxY = Math.max(f.out(N), f.labor(N)), x0 = 56, x1 = 620, y0 = 262, y1 = 14, X = n => x0 + n / N * (x1 - x0), Y = e => y0 - e / maxY * (y0 - y1);
    s.innerHTML = '';
    svg('line', { class: 'ax', x1: x0, y1: y0, x2: x1, y2: y0 }, s); svg('line', { class: 'ax', x1: x0, y1: y1, x2: x0, y2: y0 }, s);
    const step = maxY > 2500 ? 1000 : 500;
    for (let e = 0; e <= maxY; e += step) { svg('line', { class: 'ax', x1: x0, x2: x1, y1: Y(e), y2: Y(e), 'stroke-dasharray': '1 4' }, s); svg('text', { x: x0 - 6, y: Y(e) + 4, 'text-anchor': 'end' }, s).textContent = eur(e); }
    for (let n = 0; n <= N; n += 10) svg('text', { x: X(n), y: y0 + 16, 'text-anchor': 'middle' }, s).textContent = n;
    svg('text', { x: x1, y: y0 - 6, 'text-anchor': 'end' }, s).textContent = B.plates;
    for (const [k, cls] of [['out', 'l-out'], ['cash', 'l-cash'], ['labor', 'l-labor']]) svg('path', { class: cls, d: `M${X(0)} ${Y(f[k](0))} L${X(N)} ${Y(f[k](N))}` }, s);
    for (const [n, k] of [[xc, 'cash'], [xl, 'labor']]) if (n && n <= N) { const g = svg('g', { class: 'x' }, s); svg('circle', { cx: X(n), cy: Y(f[k](n)), r: 5 }, g); svg('text', { x: X(n) + 8, y: Y(f[k](n)) + 16 }, g).textContent = `${B.cross} ${n}`; }
    const lg = svg('g', { class: 'lg' }, s); [['l-out', B.lines.out], ['l-cash', B.lines.cash], ['l-labor', B.lines.labor]].forEach(([c, t], i) => { svg('line', { class: c, x1: x0 + 14, x2: x0 + 40, y1: y1 + 8 + i * 18, y2: y1 + 8 + i * 18 }, lg); svg('text', { x: x0 + 48, y: y1 + 12 + i * 18 }, lg).textContent = t; });
    const ns = [...new Set([1, 5, 10, 20, 31, v.plates])].sort((a, b) => a - b);
    out.innerHTML = `<table><thead><tr>${B.table.map(h => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${ns.map(n => `<tr class="${n === v.plates ? 'cur' : ''}"><th scope="row" data-label="${esc(B.table[0])}">${n}</th><td class="mono" data-label="${esc(B.table[1])}">${eur(f.out(n), 2)}</td><td class="mono" data-label="${esc(B.table[2])}">${eur(f.cash(n), 2)}</td><td class="mono" data-label="${esc(B.table[3])}">${eur(f.labor(n), 2)}</td></tr>`).join('')}</tbody></table>`;
  }
  draw();
};

W.parts = root => {
  $$('tbody tr', root).forEach(tr => { const f = () => { $$('tbody tr', root).forEach(x => x.classList.toggle('sel', x === tr)); withArm(a => a.select?.(tr.dataset.part)); }; tr.onclick = f; tr.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f(); } }; });
  withArm(a => a.onSelect?.(id => $$('tbody tr', root).forEach(x => x.classList.toggle('sel', x.dataset.part === id))));
};

W.letters = root => {
  const Lt = P.w.letters, body = $('.lt-body', root);
  function show(k) {
    $$('.lt-tabs button', root).forEach(b => b.setAttribute('aria-selected', String(b.dataset.letter === k)));
    const x = Lt[k];
    body.innerHTML = `<p class="lt-subj" lang="${['en', 'es', 'de', 'it'].includes(k) ? k : 'fr'}">${esc(x.subject)}</p><pre lang="${['en', 'es', 'de', 'it'].includes(k) ? k : 'fr'}">${esc(x.body)}</pre><button type="button" class="btn-line">${esc(U.copy)}</button>`;
    $('button', body).onclick = e => navigator.clipboard?.writeText(`${x.subject}\n\n${x.body}`).then(() => { e.target.textContent = U.copied; setTimeout(() => e.target.textContent = U.copy, 1600); });
  }
  $$('.lt-tabs button', root).forEach(b => b.onclick = () => show(b.dataset.letter));
  show('fr');
};

// ---------- map of the 64 channels ----------
W.map = root => {
  const T = P.w.map;
  onNear(root, async () => {
    const [map, data] = await Promise.all([fetchJSON('map.json'), fetchJSON(`data.${L}.json`)]);
    const orgs = data.sets.org, coords = P.w.coords, home = P.w.home;
    const wrap = $('.map-svg', root), panel = $('.map-panel', root); panel.hidden = false; const cap = $('.map-cap', root), ctl = $('.map-ctl', root);
    const s = svg('svg', { viewBox: `0 0 ${map.w} ${map.h}`, role: 'img', 'aria-label': P.w.mapLabel }, wrap);
    svg('rect', { class: 'sea', x: -50, y: -50, width: map.w + 100, height: map.h + 100 }, s);
    map.graticule.filter(Boolean).forEach(d => svg('path', { class: 'grat', d }, s));
    map.countries.forEach(c => svg('path', { class: 'land' + (c.study ? ' study' : ''), d: c.d }, s));
    const NAMES = P.w.countryLabels;
    Object.entries(P.w.countryPos).forEach(([k, [x, y]]) => svg('text', { class: 'ctry', x, y }, s).textContent = NAMES[k]);
    const arcs = svg('g', {}, s), pts = svg('g', {}, s);
    const h = svg('g', { class: 'home' }, s); svg('circle', { cx: home[0], cy: home[1], r: 9 }, h); svg('text', { x: home[0] + 12, y: home[1] - 10 }, h).textContent = 'Toulouse';
    const prio = [...new Set(orgs.map(o => o.priority))], countries = [...new Set(orgs.map(o => o.country))];
    const first = prio[0], hist = orgs.find(o => o.key === P.w.histKey)?.priority;
    const nodes = orgs.map((o, i) => {
      const c = coords[o.key]; if (!c) return null;
      const same = orgs.filter(x => coords[x.key] && coords[x.key][0] === c[0] && coords[x.key][1] === c[1]); const j = same.indexOf(o);
      const ang = j * 2.4, rad = same.length > 1 ? 5 + 4.2 * Math.sqrt(j) : 0, x = c[0] + Math.cos(ang) * rad, y = c[1] + Math.sin(ang) * rad;
      const mx = (home[0] + x) / 2, my = (home[1] + y) / 2 - Math.hypot(x - home[0], y - home[1]) * 0.18;
      const arc = svg('path', { class: 'arc', d: `M${home[0]} ${home[1]} Q${mx} ${my} ${x} ${y}` }, arcs);
      const g = svg('g', { class: 'pt' + (o.priority === first ? ' p1' : '') + (o.priority === hist ? ' hist' : ''), tabindex: 0, role: 'button', 'aria-label': o.name }, pts);
      svg('circle', { cx: x, cy: y, r: o.priority === first ? 5.5 : 4 }, g);
      g.onclick = () => select(i); g.onkeydown = e => { if (e.key === 'Enter') select(i); };
      return { o, g, arc, x, y, km: Math.round(Math.hypot(c[0] - home[0], c[1] - home[1]) / map.pxPerKm) };
    });
    let fP = null, fC = null, sel = -1, vb = [0, 0, map.w, map.h], anim = 0;
    const toVB = (t, dur = 600) => { cancelAnimationFrame(anim); const a = vb.slice(), t0 = performance.now(); const tick = now => { const k = reduce ? 1 : Math.min(1, (now - t0) / dur), e = 1 - (1 - k) ** 3; vb = a.map((v, i) => v + (t[i] - v) * e); s.setAttribute('viewBox', vb.join(' ')); if (k < 1) anim = requestAnimationFrame(tick); }; anim = requestAnimationFrame(tick); };
    function filter() {
      nodes.forEach(n => { if (!n) return; const on = (!fP || n.o.priority === fP) && (!fC || n.o.country === fC); n.g.classList.toggle('dim', !on); n.arc.style.display = on ? '' : 'none'; });
      list();
    }
    const fields = ['type', 'fit', 'access', 'equipment', 'contact', 'cost', 'limits', 'evidence'];
    function select(i) {
      sel = i; nodes.forEach((n, j) => n?.g.classList.toggle('sel', j === i));
      const n = nodes[i], o = n.o;
      panel.innerHTML = `<p class="mp-meta"><code>${esc(o.key)}</code> · ${esc(o.country)} · ${esc(o.city)} · ${esc(T.from)} ≈ ${fmt(n.km)} ${esc(T.km)}</p><h4>${esc(o.name)}</h4><p class="mp-meta">${esc(o.priority)} · ${esc(o.category)} · ${esc(o.basis)}</p><dl>${fields.filter(f => o[f]).map(f => `<dt>${esc(data.labels[f])}</dt><dd>${esc(o[f])}</dd>`).join('')}</dl><p style="margin-top:10px;display:flex;gap:12px;flex-wrap:wrap;font-size:13px">${[o.url, o.url2].filter(Boolean).map((u, k) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(k ? U.secondary : U.primary)}</a>`).join('')}<a href="#library" data-open="${esc(o.key)}">${esc(T.open)}</a></p><button type="button" class="btn-line" data-back style="margin-top:8px">${esc(T.whole)}</button>`;
      $('[data-back]', panel).onclick = () => { sel = -1; nodes.forEach(n => n?.g.classList.remove('sel')); list(); };
      $('[data-open]', panel).onclick = e => { e.preventDefault(); openRecord('org', o.key); };
    }
    function list() {
      if (sel >= 0) return;
      const vis = nodes.filter(n => n && !n.g.classList.contains('dim'));
      panel.innerHTML = `<p class="mp-meta">${fmt(vis.length)} ${esc(T.count)} · ${esc(T.pick)}</p><ul class="mp-list">${vis.sort((a, b) => a.km - b.km).map(n => `<li data-i="${nodes.indexOf(n)}"><code>${esc(n.o.key)}</code><span>${esc(n.o.name)}<br><small style="color:var(--mute)">${esc(n.o.city)} · ${fmt(n.km)} km</small></span></li>`).join('')}</ul>`;
      $$('li', panel).forEach(li => li.onclick = () => select(+li.dataset.i));
    }
    seg(ctl, [[null, T.all], ...prio.map(p => [p, p])], null, v => { fP = v; filter(); });
    seg(ctl, [[null, T.all], ...countries.map(c => [c, c])], null, v => { fC = v; filter(); });
    const z = el('button', { type: 'button', class: 'btn-line' }, esc(T.zoom)); ctl.appendChild(z);
    let zoomed = false; z.onclick = () => { zoomed = !zoomed; z.textContent = zoomed ? T.whole : T.zoom; toVB(zoomed ? [home[0] - 40, home[1] - 30, 80, 60] : [0, 0, map.w, map.h]); };
    const online = orgs.filter(o => !coords[o.key]).map(o => o.name);
    cap.innerHTML = `<span><i class="p1"></i>${esc(first)}</span><span><i></i>${esc(prio.filter(p => p !== first && p !== hist).join(' · '))}</span><span><i class="hist"></i>${esc(hist)}</span>${online.length ? `<span>${esc(T.online)}: ${esc(online.join(', '))}</span>` : ''}<span>Natural Earth 1:50m</span>`;
    filter();
  });
};

// ---------- directory of all records ----------
let openRecord = () => {};
W.directory = root => {
  const S = P.w.sets, tabs = $$('.dir-tabs button', root), list = $('.dir-list', root), count = $('.dir-count', root), q = $('.dir-q input', root);
  const selC = $('[data-f=country]', root), selK = $('[data-f=category]', root), selP = $('[data-f=priority]', root);
  const CFG = {
    org: { tag: 'priority', id: 'key', where: ['country', 'city', 'type'], lead: ['fit', 'cost', 'contact'], more: ['category', 'basis', 'equipment', 'access', 'evidence'], cat: 'category' },
    case: { tag: 'source_type', id: 'date', where: ['region', 'task'], lead: ['claim', 'lesson'], more: [], cat: 'source_type' },
    tech: { tag: 'source_type', id: 'date', where: ['task'], lead: ['claim', 'lesson'], more: [], cat: 'source_type' },
    aid: { tag: 'status', where: ['region'], lead: ['timing', 'eligibility', 'benefit'], more: ['action'], cat: 'status' },
    arms: { tag: 'kind', where: [], lead: ['capacity', 'cost', 'fit'], more: ['hardware', 'printing', 'license'], cat: null },
    hcases: { tag: 'source_type', id: 'date', where: ['task'], lead: ['claim', 'lesson'], more: [], cat: 'source_type' },
    machines: { tag: 'seller', where: ['build'], lead: ['price_eu', 'price_cn', 'fit'], more: ['materials', 'extras'], cat: null },
    kits: { tag: 'region', where: [], lead: ['contents', 'price', 'missing', 'fit'], more: [], cat: 'region' },
    eu: { tag: 'kind', where: ['region'], lead: ['capacity', 'price', 'timing', 'contact', 'fit'], more: [], cat: null },
    cn: { tag: 'kind', where: ['region'], lead: ['capacity', 'price', 'timing', 'contact', 'fit'], more: [], cat: null },
  };
  let data = null, set = 'org', shown = [];
  const norm = s => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const opts = (sel, label, vals) => { sel.innerHTML = `<option value="">${esc(label)}</option>` + [...new Set(vals.filter(Boolean))].map(v => `<option>${esc(v)}</option>`).join(''); };
  function setup() {
    const c = CFG[set], rows = data.sets[set];
    tabs.forEach(b => b.setAttribute('aria-selected', String(b.dataset.set === set)));
    selC.hidden = set !== 'org'; selP.hidden = set !== 'org'; selK.hidden = !c.cat;
    if (set === 'org') { opts(selC, S.filters.country, rows.map(r => r.country)); opts(selP, S.filters.priority, rows.map(r => r.priority)); }
    if (c.cat) opts(selK, S.filters.category, rows.map(r => r[c.cat]));
    render();
  }
  function render() {
    const c = CFG[set], rows = data.sets[set], L_ = data.labels, n = norm(q.value.trim());
    shown = rows.filter(r => (!n || norm(Object.values(r).join(' ')).includes(n)) && (selC.hidden || !selC.value || r.country === selC.value) && (selP.hidden || !selP.value || r.priority === selP.value) && (selK.hidden || !selK.value || r[c.cat] === selK.value));
    count.textContent = `${fmt(shown.length)} / ${fmt(rows.length)} ${U.results}`;
    const p = (k, cls = '') => shown && k ? `<p class="${cls}"><b>${esc(L_[k] || k)}</b>${esc(k)}</p>` : '';
    list.innerHTML = shown.map(r => {
      const tag = r[c.tag] || '', old = /历史|过|排除|Histor|histor|passé|closed|Clos|expired|excluded|exclu/.test(tag);
      const f = k => r[k] ? `<p${k === 'limits' ? ' class="lim"' : ''}><b>${esc(L_[k] || k)}</b>${esc(r[k])}</p>` : '';
      const links = ['url', 'url2', 'url3'].filter(k => /^https?:/.test(r[k] || '')).map((k, i) => `<a href="${esc(r[k])}" target="_blank" rel="noopener">${esc([U.primary, U.secondary, U.other][i])}</a>`).join('');
      const more = c.more.filter(k => r[k]);
      return `<article class="rec" data-key="${esc(r.key || r.name)}"><header><span class="tag${r.priority && r.priority === data.sets.org[0].priority ? ' p1' : ''}${old ? ' old' : ''}">${esc(tag)}</span>${c.id && r[c.id] ? `<code>${esc(r[c.id])}</code>` : ''}</header><h4>${esc(r.name)}</h4>${c.where.length ? `<p class="where">${c.where.map(k => r[k]).filter(Boolean).map(esc).join(' · ')}</p>` : ''}${c.lead.map(f).join('')}${f('limits')}${more.length ? `<details><summary>${esc(U.moreFields)}</summary>${more.map(f).join('')}</details>` : ''}<div class="links">${links}</div></article>`;
    }).join('') || `<p style="background:var(--paper);padding:16px;margin:0">${esc(U.noMatch)}</p>`;
  }
  function csv() {
    const keys = [...new Set(shown.flatMap(r => Object.keys(r)))], qv = v => `"${String(v ?? '').replace(/"/g, '""').replace(/^([=+@-])/, "'$1")}"`;
    const body = '﻿' + [keys.map(k => qv(data.labels[k] || k)).join(','), ...shown.map(r => keys.map(k => qv(r[k])).join(','))].join('\r\n');
    const a = el('a', { href: URL.createObjectURL(new Blob([body], { type: 'text/csv;charset=utf-8' })), download: `phone-automation-${set}-${L}.csv` }); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 3000);
  }
  const load = () => data ? Promise.resolve() : fetchJSON(`data.${L}.json`).then(d => { data = d; tabs.forEach(b => $('span', b).textContent = d.sets[b.dataset.set].length); setup(); });
  onNear(root, load, '1200px');
  tabs.forEach(b => b.onclick = () => load().then(() => { set = b.dataset.set; q.value = ''; setup(); }));
  [q, selC, selK, selP].forEach(x => x.addEventListener('input', () => data && render()));
  $('[data-csv]', root).onclick = () => data && csv();
  openRecord = (k, key) => load().then(() => { set = k; q.value = key; setup(); root.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }); const a = $('.rec', list); a?.classList.add('hit'); });
};

// ---------- start the widgets that exist on the page ----------
const map = { insert: '.w-insert', hold: '.w-hold', touch: '.w-touch', lines: '.w-lines', calendar: '.w-cal', dots: '.w-dots', roi: '.w-roi', bound: '.w-bound', torque: '.w-torque', bed: '.w-bed', slice: '.w-slice', printers: '.w-printers', breakeven: '.w-be', parts: '.w-parts', letters: '.w-letters', map: '.w-map', directory: '.w-dir' };
for (const [k, sel] of Object.entries(map)) $$(sel).forEach(r => { try { W[k](r); } catch (e) { console.error(k, e); } });
document.dispatchEvent(new Event('guide-ready'));
