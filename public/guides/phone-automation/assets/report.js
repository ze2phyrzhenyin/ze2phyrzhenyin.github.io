// Page behaviour of the two later reports (touch gantry, AirPods station). The text is in the HTML, this file moves the figures.
import { plan, section, LIMITS, PHONE } from './draw.js';
const P = JSON.parse(document.getElementById('page-data').textContent), T = P.w, L = P.lang;
const LOC = L === 'zh' ? 'zh-CN' : L === 'fr' ? 'fr-FR' : 'en-GB';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const fmt = (n, d = 0) => (Object.is(n, -0) || Math.abs(n) < .5 * 10 ** -d ? 0 : +n).toLocaleString(LOC, { minimumFractionDigits: d, maximumFractionDigits: d }).replace('-', '−');
const sgn = (n, d = 1) => (n > .5 * 10 ** -d ? '+' : '') + fmt(n, d);
const eur = n => L === 'fr' ? `${fmt(n, 2)} €` : `€${fmt(n, 2)}`;
const fill = (s, o) => s.replace(/\{(\w+)\}/g, (_, k) => o[k]);
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const out = (r, k, v) => { const e = $(`[data-o="${k}"]`, r); if (e) e.textContent = v; };
let uid = 0;
function slider(parent, { label, min, max, step, value, show }, on) {
  const id = 'r' + ++uid, w = document.createElement('div'); w.className = 'rng'; w.innerHTML = `<label for="${id}"></label><input id="${id}" type="range" min="${min}" max="${max}" step="${step}"><output for="${id}"></output>`;
  const i = $('input', w), o = $('output', w); $('label', w).textContent = label; i.value = value; parent.append(w);
  const sync = fire => { o.textContent = show(+i.value); i.style.setProperty('--v', `${(i.value - min) / (max - min) * 100}%`); if (fire) on(+i.value); };
  i.addEventListener('input', () => sync(true)); sync(false);
  return { get v() { return +i.value; }, set v(x) { i.value = x; sync(false); } };
}
const press = (g, b) => $$('button', g).forEach(x => x.setAttribute('aria-pressed', String(x === b)));
function save(name, text, type) { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); }

// ---------- theme, contents, progress ----------
const themeBtn = $('.top-theme');
function themeLabel() { const d = document.documentElement.dataset.theme === 'dark', b = themeBtn.dataset; themeBtn.textContent = d ? b.textLight : b.textDark; themeBtn.title = d ? b.labelLight : b.labelDark; themeBtn.setAttribute('aria-label', themeBtn.title); }
let scene = null; const onScene = []; const withScene = f => scene ? f(scene) : onScene.push(f);
themeBtn.onclick = () => window.GuideTheme?.toggle();
document.addEventListener('guide-theme-change', () => { themeLabel(); scene?.theme?.(); }); themeLabel();
const toc = $('#toc'), tocBtn = $('.top-toc'), chs = $$('.ch'), links = new Map($$('a[href^="#"]', toc).map(a => [a.hash.slice(1), a]));
const openToc = o => { toc.classList.toggle('open', o); tocBtn.setAttribute('aria-expanded', String(o)); };
tocBtn.onclick = e => { e.stopPropagation(); openToc(!toc.classList.contains('open')); };
document.addEventListener('click', e => { if (toc.classList.contains('open') && !toc.contains(e.target)) openToc(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') openToc(false); });
toc.addEventListener('click', e => { if (e.target.closest('a')) openToc(false); });
$('[data-current]').textContent = toc.getAttribute('aria-label'); let current = null; const listeners = [];
function onScroll() {
  let cur = null; for (const c of chs) if (c.getBoundingClientRect().top <= innerHeight * .38) cur = c; else break;
  if (cur !== current) {
    current = cur; let passed = true;
    for (const [id, a] of links) { const me = cur?.id === id; if (me) passed = false; a.toggleAttribute('aria-current', me); if (me) a.setAttribute('aria-current', 'true'); a.classList.toggle('done', !!cur && passed); }
    const a = cur && links.get(cur.id); $('[data-current]').textContent = a ? a.textContent.replace(/^(\d\d)/, '$1 ') : toc.getAttribute('aria-label');
    if (a && innerWidth >= 1200) { const t = a.offsetTop - toc.clientHeight / 2; if (Math.abs(toc.scrollTop - t) > toc.clientHeight / 3) toc.scrollTo({ top: t, behavior: 'smooth' }); }
    listeners.forEach(f => f());
  }
  const h = document.documentElement.scrollHeight - innerHeight; $('.top-progress i').style.setProperty('--p', h > 0 ? Math.min(1, scrollY / h).toFixed(4) : 0);
}
addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll);

// ---------- run panel ----------
const panel = $('.runlog'), replay = $('.rl-replay'), runEnd = $('.rl-end'), cellsUI = $$('.rl-grid i'), steps = $$('li[data-step]', panel);
const run = {
  reset() { steps.forEach(x => x.classList.remove('on')); cellsUI.forEach(x => x.className = ''); runEnd.classList.remove('on'); replay.hidden = true; out(panel, 'n', '0 / 45'); },
  step(k) { if (cellsUI.length) { cellsUI.forEach((c, i) => c.className = i < k ? (i === k - 1 ? 'on now' : 'on') : ''); out(panel, 'n', `${k} / 45`); } else steps.find(x => x.dataset.step === k)?.classList.add('on'); },
  end() { steps.forEach(x => x.classList.add('on')); cellsUI.forEach(x => x.className = 'on'); out(panel, 'n', '45 / 45'); runEnd.classList.add('on'); replay.hidden = false; },
};
const onHead = p => { if (!cellsUI.length) return; out(panel, 'x', `${fmt(p.x, 1)} mm`); out(panel, 'y', `${fmt(p.y, 1)} mm`); out(panel, 'a', `${fmt((p.x + p.y) * 9)}°`); out(panel, 'b', `${fmt((p.x - p.y) * 9)}°`); };

// ---------- 3D: one canvas, moved to the slot in view ----------
$$('.dock .ch').forEach(c => { if (!c.dataset.mode) return; const s = document.createElement('div'); s.className = 'ch-slot'; $('h2', c).after(s); });
const hero = $('.hero-slot');
function still(msg) { run.end(); $('.rl45 dl')?.remove(); replay.hidden = true; if (msg) { hero.insertAdjacentHTML('beforeend', '<p class="scene-msg"></p>'); $('.scene-msg', hero).textContent = msg; $('.hero-how').hidden = true; } $$('.ch-slot,.dock-view').forEach(x => x.hidden = true); $$('.dock').forEach(d => d.style.display = 'block'); }
function start() {
  let gl = false; try { const c = document.createElement('canvas'); gl = !!c.getContext('webgl2'); } catch { /* no WebGL */ }
  if (!gl || !('DecompressionStream' in window)) return still(P.ui.no3d);
  import(`./${P.scene}?${P.v}`).then(m => (m.createGantry || m.createAirpods)({ strings: { tags: T.tags, mm: v => fmt(v, 2) }, reduced, base: P.base + 'models/', v: P.v, run, onHead })).then(s => {
    scene = s; $('.hero-fallback')?.remove();
    const slots = [hero, ...$$('.dock-sticky,.ch-slot')], seen = new Map(); let active = null, played = false;
    const modeOf = s => s === hero ? 'hero' : (s.closest('.ch') || (current?.closest('.dock') === s.closest('.dock') ? current : $('.ch', s.closest('.dock')))).dataset.mode;
    const play = () => { const f = P.report === 'gantry' ? s.run45 : s.runAll; if (reduced) { s.stopRun?.(true); run.end(); replay.hidden = true; } else f(); };
    const pick = () => {
      const c = slots.filter(x => (seen.get(x) || 0) > 0 && x.offsetParent !== null);
      const best = c.includes(hero) && seen.get(hero) >= .2 ? hero : c.sort((a, b) => seen.get(b) - seen.get(a))[0] || null;
      if (best !== active) { active = best; if (best) { s.attach(best); s.mode(modeOf(best)); if (best === hero && !played) { played = true; play(); } } else s.detach(); } else if (best) s.mode(modeOf(best));
    };
    const io = new IntersectionObserver(es => { es.forEach(e => seen.set(e.target, e.intersectionRatio)); pick(); }, { threshold: [0, .05, .2, .5] }); slots.forEach(x => io.observe(x));
    listeners.push(() => active && s.mode(modeOf(active))); replay.onclick = play;
    onScene.splice(0).forEach(f => f(s));
  }).catch(e => { console.error(e); still(P.ui.no3d); });
}

// ---------- figures ----------
const W = {
  groups(r) {
    const ex = $('#gr-ex', r), list = $$('.gr-list button', r), o = $('output', r);
    const show = g => list.forEach((b, i) => b.setAttribute('aria-pressed', String(i === g)));
    ex.style.setProperty('--v', '0%'); ex.oninput = () => { o.textContent = ex.value + ' %'; ex.style.setProperty('--v', ex.value + '%'); scene?.explode(ex.value / 100); };
    list.forEach((b, i) => b.onclick = () => { const g = b.getAttribute('aria-pressed') === 'true' ? -1 : i; show(g); scene?.select(g); });
    $$('[data-view]', r).forEach(b => b.onclick = () => { press(b.parentNode, b); scene?.view(b.dataset.view); });
    withScene(s => { s.onSelect = show; });
  },
  corexy(r) {
    const svg = $('svg', r); let x = 0, y = 0, raf = 0, drag = false; const cl = (v, a, b) => Math.min(b, Math.max(a, v));
    const draw = () => { raf = 0; svg.innerHTML = plan(x, y); out(r, 'x', `${fmt(x, 1)} mm`); out(r, 'y', `${fmt(y, 1)} mm`); out(r, 'a', `${fmt((x + y) * 9)}°`); out(r, 'b', `${fmt((x - y) * 9)}°`); scene?.setHead(x, y); };
    const set = (a, b) => { x = cl(a, LIMITS.x0, LIMITS.x1); y = cl(b, LIMITS.y0, LIMITS.y1); raf ||= requestAnimationFrame(draw); };
    const at = e => { const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse()); return [p.x, -p.y + 7.5]; };
    svg.addEventListener('pointerdown', e => { const [a, b] = at(e); if (e.pointerType !== 'mouse' && Math.hypot(a - x, b - y) > 22) return; drag = true; svg.setPointerCapture(e.pointerId); set(a, b); });
    svg.addEventListener('pointermove', e => drag && set(...at(e))); for (const n of ['pointerup', 'pointercancel']) svg.addEventListener(n, () => { drag = false; });
    svg.addEventListener('touchstart', e => { const [a, b] = at(e.touches[0]); if (Math.hypot(a - x, b - y) <= 22) e.preventDefault(); }, { passive: false });
    // 10 mm of belt: A only, B only, same direction, opposite
    const D = [[5, 5], [5, -5], [10, 0], [0, 10]]; let id = 0;
    const glide = (a, b) => { const x0 = x, y0 = y, t0 = performance.now(), me = ++id; if (reduced) return set(a, b); const f = t => { const k = Math.min(1, (t - t0) / 260); if (me !== id) return; set(x0 + (a - x0) * k, y0 + (b - y0) * k); if (k < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); };
    $$('[data-move]', r).forEach(b => b.onclick = () => { const [a, c] = D[b.dataset.move], s = +b.dataset.s; let k = 1; for (const [v, d, lo, hi] of [[x, a * s, LIMITS.x0, LIMITS.x1], [y, c * s, LIMITS.y0, LIMITS.y1]]) if (d) k = Math.min(k, d > 0 ? (hi - v) / d : (lo - v) / d); k = Math.max(0, k); glide(x + a * s * k, y + c * s * k); });
    $('[data-home]', r).onclick = () => glide(0, 0); draw(); withScene(s => s.setHead(x, y));
  },
  stackfig(r) {
    const S = T.stack, svg = $('svg', r), msg = $('.rp-out', r); let bump, lift;
    const draw = () => {
      const k = 12, base = 258, r1 = base - 4 * k, r3 = r1 - .5 * k, top = r3 - 7.8 * k, gap = 4.7 + lift.v, left = 4.5 - bump.v, tip = top - gap * k, x0 = 120, x1 = 470;
      const row = (y, h, t) => `<text x="${x0 - 12}" y="${y + h / 2 + 4}" text-anchor="end">${t}</text>`;
      svg.innerHTML = `<path d="M${x0 - 30} ${base}H${x1 + 30}v22H${x0 - 30}z" fill="var(--paper2)" stroke="var(--line2)"/>${row(base, 22, S.bed)}<path d="M${x0} ${base}v${-4 * k - 34}h10v34H${x1 - 130}v${4 * k}z" fill="#2aa198"/>${row(r1, 4 * k, S.r1)}<rect x="${x0 + 12}" y="${r3}" width="${x1 - 142 - x0}" height="${.5 * k}" fill="var(--acc)"/>${row(r3 - 12, 10, S.r3)}<rect x="${x0 + 14}" y="${top}" width="${x1 - x0}" height="${7.8 * k}" rx="16" fill="var(--panel)" stroke="var(--ink)" stroke-width="2"/>${row(top, 6 * k, S.phone)}
<rect x="${x1 - 96}" y="${r3 + .5 * k}" width="76" height="${Math.max(0, bump.v * k)}" rx="5" fill="${left < .5 ? 'var(--fail)' : 'var(--ink)'}"/><text x="${x1 - 58}" y="${r3 - 8}" text-anchor="middle">${S.cam}</text><path d="M${290 - 11} ${tip - 30}h22v19q0 11 -11 11t-11 -11z" fill="var(--ink)"/><path class="dm" d="M${330} ${tip}V${top}M324 ${tip}h12M324 ${top}h12"/><text x="342" y="${(tip + top) / 2 + 5}">${S.gap} ${fmt(gap, 1)} mm</text><path class="dm" d="M520 ${top}V${base}M512 ${top}h16M512 ${base}h16"/><text class="big" x="534" y="${(top + base) / 2 + 2}">${fmt(12.3, 1)} mm</text><text x="534" y="${(top + base) / 2 + 22}">${S.rise}</text>`;
      msg.innerHTML = `<b class="${left < .5 ? 'neg' : ''}">${S.left} ${fmt(left, 1)} mm</b><br>${left < .5 ? S.bad : S.ok}`;
    };
    const p = $('.rp-sl', r); bump = slider(p, { label: S.bump, min: 0, max: 6, step: .1, value: 3.5, show: v => fmt(v, 1) + ' mm' }, draw); lift = slider(p, { label: S.lift, min: -4, max: 5, step: 1, value: 0, show: v => sgn(v, 0) + ' mm' }, draw); draw();
  },
  travel(r) {
    const S = T.travel, p = $('.rp-sl', r), s = {}, msg = $('.rp-out', r), sides = [...$$('.tv-n>div', r)];
    const draw = () => {
      const cx = PHONE.cx + s.dx.v, cy = PHONE.cy + s.dy.v, w = s.w.v, h = s.h.v, m = [cx - w / 2 - LIMITS.x0, LIMITS.x1 - cx - w / 2, cy - h / 2 - (LIMITS.y0 - 7.5), LIMITS.y1 - 7.5 - cy - h / 2], lo = Math.min(...m), i = m.indexOf(lo);
      sides.forEach((d, j) => { $('b', d).textContent = fmt(m[j], 2); d.className = m[j] < 0 ? 'bad' : j === i ? 'min' : ''; });
      msg.textContent = lo < 0 ? fill(S.bad, { side: [S.l, S.r, S.f, S.b][i], n: fmt(-lo, 2) }) : fill(S.ok, { n: fmt(lo, 2) }); msg.classList.toggle('neg', lo < 0);
      scene?.setPhoneRect(cx, cy, w, h, m);
    };
    const mm = (d = 1) => v => fmt(v, d) + ' mm';
    s.dx = slider(p, { label: S.dx, min: -30, max: 30, step: .5, value: 0, show: v => sgn(v) + ' mm' }, draw); s.dy = slider(p, { label: S.dy, min: -55, max: 30, step: .5, value: 0, show: v => sgn(v) + ' mm' }, draw);
    s.w = slider(p, { label: S.w, min: 60, max: 85, step: .1, value: PHONE.w, show: mm() }, draw); s.h = slider(p, { label: S.h, min: 130, max: 175, step: .1, value: PHONE.h, show: mm() }, draw);
    $('[data-reset]', r).onclick = () => { s.dx.v = s.dy.v = 0; s.w.v = PHONE.w; s.h.v = PHONE.h; draw(); }; draw(); withScene(draw);
  },
  duty(r) {
    const S = T.duty, bar = $('.dt-bar', r), cap = $('[data-o="cap"]', r), note = cap.textContent, t = ms => ms < 1000 ? `${fmt(ms)} ms` : ms < 60000 ? `${fmt(ms / 1000, ms % 1000 ? 1 : 0)} s` : `${fmt(ms / 60000, 1)} min`;
    const ms = v => { const x = 20 * Math.pow(1500, v / 100); return x < 200 ? Math.round(x / 5) * 5 : x < 2000 ? Math.round(x / 50) * 50 : Math.round(x / 500) * 500; };
    const draw = v => { const on = ms(v); out(r, 'on', t(on)); out(r, 'off', '≥ ' + t(on * 9)); out(r, 'cyc', t(on * 10)); out(r, 'page', t(on * 450)); const n = on >= 2000 ? 1 : on >= 500 ? 2 : on >= 200 ? 4 : on >= 60 ? 6 : 10; bar.innerHTML = '<b></b><i></i>'.repeat(n); cap.textContent = on >= 30000 ? `${S.cap}. ${note}`.replace('. ', L === 'zh' ? '。' : '. ') : note; };
    const v0 = Math.log(100 / 20) / Math.log(1500) * 100; slider($('.rp-sl', r), { label: S.on, min: 0, max: 100, step: .5, value: v0, show: v => t(ms(v)) }, draw); draw(v0);
  },
  touch45(r) {
    const S = T.touch, box = $('.t45', r), grid = $('.t45-gr', r), cells = $$('i', grid), msg = $('.rp-out', r), go = $('[data-go]', r), sv = $('[data-save]', r), gate = $$('.t45-gate i', r); let rec = null; const live = new Map();
    const show = () => { const n = rec.cells.filter(c => c.taps).length; out(r, 'n', `${n} / 45`); out(r, 'hit', n); out(r, 'rep', rec.taps - n); out(r, 'bad', rec.events.length - rec.taps); gate.slice(0, 45).forEach((g, i) => g.classList.toggle('on', !!rec.cells[i].taps)); return n; };
    go.onclick = () => { live.clear(); cells.forEach(c => { c.className = ''; $('em', c).textContent = ''; }); rec = { test: 'REX45-web', unit: 'CSS px', max_ms: 450, max_move: 8, taps: 0, events: [], cells: cells.map((_, i) => ({ id: String(i + 1).padStart(2, '0'), taps: 0 })) }; box.classList.add('on'); go.textContent = S.again; sv.disabled = false; msg.textContent = S.live; show(); };
    grid.addEventListener('pointerdown', e => { if (!rec) return; e.preventDefault(); grid.setPointerCapture(e.pointerId); const b = grid.getBoundingClientRect(), w = b.width / 5, h = b.height / 9, c = Math.floor((e.clientX - b.left) / w), o = Math.floor((e.clientY - b.top) / h); if (c < 0 || c > 4 || o < 0 || o > 8) return; live.forEach(v => { v.multi = true; }); live.set(e.pointerId, { i: o * 5 + c, cx: b.left + (c + .5) * w, cy: b.top + (o + .5) * h, R: .3 * Math.min(w, h), x: e.clientX, y: e.clientY, t: e.timeStamp, max: 0, multi: live.size > 0 }); });
    grid.addEventListener('pointermove', e => { const c = live.get(e.pointerId); if (c) c.max = Math.max(c.max, Math.hypot(e.clientX - c.x, e.clientY - c.y)); });
    const end = e => {
      const c = live.get(e.pointerId); if (!c) return; live.delete(e.pointerId); const ms = Math.round(e.timeStamp - c.t), p = rec.cells[c.i]; c.max = Math.max(c.max, Math.hypot(e.clientX - c.x, e.clientY - c.y));
      const k = e.type !== 'pointerup' ? 'cancel' : c.multi ? 'multi' : c.max > 8 ? 'slide' : ms > 450 ? 'hold' : Math.max(Math.hypot(c.x - c.cx, c.y - c.cy), Math.hypot(e.clientX - c.cx, e.clientY - c.cy)) > c.R ? 'off' : p.taps ? 'repeat' : 'first';
      rec.events.push({ id: p.id, kind: k, ms, max_move: +c.max.toFixed(2) }); if (k === 'first' || k === 'repeat') { if (!p.taps) p.first_event = rec.events.length; p.taps++; rec.taps++; cells[c.i].className = p.taps > 1 ? 'rep' : 'ok'; $('em', cells[c.i]).textContent = p.taps; }
      const n = show(); msg.textContent = n === 45 ? S.full : `${p.id} · ${S.kinds[k]} · ${ms} ms`;
    };
    for (const n of ['pointerup', 'pointercancel']) grid.addEventListener(n, end); sv.onclick = () => save('REX45-web.json', JSON.stringify(rec, null, 1), 'application/json');
  },
  takt(r) {
    const S = T.takt, p = $('.rp-sl', r), s = {}, draw = () => { const per = s.h.v * 3600 * s.u.v / 100 / s.n.v; out(r, 'per', `${fmt(per)} ${S.sec}`); out(r, 'st', fmt(Math.ceil(s.m.v / per - 1e-9))); };
    s.n = slider(p, { label: S.n, min: 20, max: 600, step: 10, value: 120, show: v => fmt(v) }, draw); s.h = slider(p, { label: S.h, min: 4, max: 16, step: .5, value: 8, show: v => `${fmt(v, v % 1 ? 1 : 0)} h` }, draw); s.u = slider(p, { label: S.u, min: 40, max: 100, step: 5, value: 80, show: v => `${v} %` }, draw); s.m = slider(p, { label: S.m, min: 30, max: 900, step: 10, value: 180, show: v => `${fmt(v)} ${S.sec}` }, draw); draw();
  },
  bom(r) {
    const S = T.bom, R = T.rows.map(([id, cn, inn, fr, q, name, qty, unit, uc, uf, group]) => ({ id, cn, inn, fr, q, name, qty, unit, uc, uf, group })), by = Object.fromEntries(R.map(x => [x.id, x])), el = Object.fromEntries($$('.bm', r).map(x => [x.dataset.id, x])), inp = Object.fromEntries($$('[data-i]', r).map(x => [x.dataset.i, x])); let scope = 'first';
    const preset = k => R.forEach(x => { x.src = k === 'fr' ? 'fr' : k === 'cn' ? 'cn' : ['M15', 'M16'].includes(x.id) ? 'fr' : 'cn'; }); preset('mix');
    const inS = x => x.id[0] === 'R' ? scope === 'kit' && x.id <= 'R3' : scope === 'all' || x.id <= 'M57', n = k => Math.max(0, parseFloat(inp[k].value) || 0);
    const draw = () => {
      let cn = 0, fr = 0, q = 0, qn = 0; R.forEach(x => { const e = el[x.id], on = inS(x); e.classList.toggle('out', !on); $$('.bm-p', e).forEach(b => b.setAttribute('aria-pressed', String(on && b.dataset.src === x.src))); if (!on) return; if (x.src === 'cn') cn += x.cn || 0; else { fr += x.fr; if (x.q) { q += x.fr; qn++; } } });
      const rate = n('rate'); out(r, 'cn', L === 'fr' ? `${fmt(cn)} ¥` : `¥${fmt(cn)}`); out(r, 'fr', eur(fr)); out(r, 'ask', eur(q)); $('[data-o="ask"]', r).title = fill(S.askN, { n: qn }); out(r, 'sum', rate ? eur(cn / rate + fr + n('shipCn') + n('shipFr') + n('tax')) : '·');
    };
    const fills = $('[data-fill]', r);
    $$('.bm', r).forEach(e => {
      const x = by[e.dataset.id], b = $('.bm-n', e), root = x.inn || x.id; b.onclick = () => { const m = $('.bm-more', e); m.hidden = !m.hidden; b.setAttribute('aria-expanded', String(!m.hidden)); };
      $$('.bm-p', e).forEach(p => p.onclick = () => { if (!inS(x)) return; R.filter(y => y.id === root || y.inn === root).forEach(y => { y.src = p.dataset.src; }); press(fills, null); draw(); });
    });
    $$('[data-scope] button', r).forEach(b => b.onclick = () => { scope = b.dataset.v; press(b.parentNode, b); draw(); }); $$('button', fills).forEach(b => b.onclick = () => { preset(b.dataset.v); press(fills, b); draw(); });
    Object.values(inp).forEach(i => i.addEventListener('input', draw));
    const none = $('[data-none]', r.parentNode) || $('[data-none]');
    $('#bm-q', r).oninput = e => { const q = e.target.value.trim().toLowerCase(); let any = 0; $$('.bm', r).forEach(x => { x.hidden = !!q && !x.textContent.toLowerCase().includes(q); any += !x.hidden; }); $$('.bm-g', r).forEach(g => { g.hidden = !$$('.bm', g).some(x => !x.hidden); }); none.hidden = any > 0; };
    $('[data-csv]', r).onclick = () => { const q = v => `"${String(v ?? '').replace(/"/g, '""')}"`; save('REX-corexy-parts.csv', '\uFEFF' + [['#', S.qty, '', '', S.shop, '¥', '€', 'URL'], ...R.filter(inS).map(x => [x.id, x.qty, x.unit, x.name, S[x.src], x.src === 'cn' ? x.cn ?? fill(S.incl, { id: x.inn }) : '', x.src === 'fr' ? x.fr : '', x.src === 'cn' ? x.uc : x.uf])].map(a => a.map(q).join(',')).join('\r\n'), 'text/csv'); };
    draw();
  },
  quote(r) {
    const tabs = $$('[role=tab]', r), pres = $$('pre', r), cp = $('[data-copy]', r), t = cp.textContent; tabs.forEach(b => b.onclick = () => { tabs.forEach(x => x.setAttribute('aria-selected', String(x === b))); pres.forEach(p => { p.hidden = p.dataset.q !== b.dataset.q; }); });
    cp.onclick = async () => { const p = pres.find(x => !x.hidden); try { await navigator.clipboard.writeText(p.textContent); } catch { const s = getSelection(); s.selectAllChildren(p); document.execCommand('copy'); s.removeAllRanges(); } cp.textContent = cp.dataset.ok; setTimeout(() => { cp.textContent = t; }, 1600); };
  },
  unknowns(r) {
    const S = T.unknowns, p = $('.rp-sl', r), s = {}, rows = $$('.un-r>div', r), msg = $('.rp-out', r);
    const draw = () => { const d = s.m.v - s.s.v; rows.forEach(x => { $('b', x).textContent = sgn(d) + ' dB'; $('i', x).style.setProperty('--x', `${50 + d * 2.4}%`); }); msg.textContent = Math.abs(d) < .05 ? (s.s.v ? S.same : S.base) : fill(S.diff, { n: sgn(d) }); };
    s.s = slider(p, { label: S.s, min: 0, max: 12, step: .5, value: 8, show: v => `−${fmt(v, 1)} dB` }, draw); s.m = slider(p, { label: S.m, min: -12, max: 12, step: .5, value: 8, show: v => `${sgn(v)} dB` }, draw);
    $('[data-cancel]', r).onclick = () => { if (!s.s.v) s.s.v = 8; s.m.v = s.s.v; draw(); }; $('[data-reset]', r).onclick = () => { s.s.v = s.m.v = 0; draw(); }; draw();
  },
  section(r) {
    const S = T.section, svg = $('svg', r), p = $('.rp-sl', r), msg = $('.rp-out', r), s = {}, draw = () => { const g = s.t.v - 2.4 - s.h.v; svg.innerHTML = section(s.h.v, s.t.v, S, n => fmt(n, 1)); msg.innerHTML = `<b class="${g < .499 ? 'neg' : ''}">${S.g} g = ${fmt(g, 1)} mm</b><br>${g < .499 ? S.bad : S.ok}`; };
    s.h = slider(p, { label: S.h + ' h', min: 0, max: 3, step: .1, value: 1, show: v => fmt(v, 1) + ' mm' }, draw); s.t = slider(p, { label: S.t, min: 3, max: 8, step: .1, value: 5, show: v => fmt(v, 1) + ' mm' }, draw); draw();
  },
  direction(r) {
    const S = T.direction, EX = { expected_reversal: [[-34, -41, -40.5, -34.5], [-42, -35, -35.5, -41.5]], same_side: [[-34, -41, -40.5, -34.5], [-34.5, -41, -41, -34]], reversed_labels: [[-41, -34, -34.5, -40.5], [-35, -42, -41.5, -35.5]], uncertain: [[-37, -38.5, -38, -37], [-42, -35, -35.5, -41.5]], invalid: [[-34, -41, -40.5, -40], [-42, -35, -35.5, -41.5]] }, recs = $$('[data-r]', r), inp = recs.map(x => $$('input', x)), exs = $$('[data-ex]', r);
    const draw = () => {
      const res = inp.map((q, k) => { const [a, b, c, d] = q.map(i => { const v = +i.value; i.style.setProperty('--v', `${(v + 60) / 40 * 100}%`); i.parentNode.lastElementChild.textContent = fmt(v, 1); return v; }), p = [a - b, d - c], D = (p[0] + p[1]) / 2; $('.dr-d b', recs[k]).textContent = `${sgn(D)} dB`; return { bad: Math.max(Math.abs(a - d), Math.abs(b - c)) > 3 || (Math.min(...p) * Math.max(...p) < 0 && Math.max(...p.map(Math.abs)) >= 3), dir: D >= 3 && Math.min(...p) > 0 ? 1 : D <= -3 && Math.max(...p) < 0 ? -1 : 0 }; });
      const [l, q] = res.map(x => x.dir), st = res.some(x => x.bad) ? 'invalid' : !l || !q ? 'uncertain' : l === q ? 'same_side' : l < 0 ? 'reversed_labels' : 'expected_reversal';
      $('.dr-v code', r).textContent = st; $('.dr-v h4', r).textContent = S.names[st]; $('.dr-v p', r).textContent = S.why[st];
    };
    const load = k => { EX[k].forEach((v, a) => v.forEach((x, b) => { inp[a][b].value = x; })); exs.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.ex === k))); draw(); };
    exs.forEach(b => b.onclick = () => load(b.dataset.ex)); inp.flat().forEach(i => i.oninput = () => { exs.forEach(b => b.setAttribute('aria-pressed', 'false')); draw(); }); load('expected_reversal');
  },
  baseline(r) {
    const S = T.baseline, I = Object.fromEntries($$('input', r).map(i => [i.dataset.i, i])), msg = $('.rp-out', r), v = k => +I[k].value || 0;
    const draw = () => { const dl = v('testL') - v('refL'), dr = v('testR') - v('refR'), c = dl - dr, low = side => side === 'L' ? S.l : S.r, lc = s => L === 'zh' ? s : s.toLowerCase(); [['raw', v('testL') - v('testR')], ['dl', dl], ['dr', dr], ['corr', c]].forEach(([k, x]) => out(r, k, `${sgn(x, x % 1 ? 1 : 0)} dB`)); msg.textContent = Math.abs(c) >= 3 ? fill(S.msg.side, { side: lc(low(c < 0 ? 'L' : 'R')), n: fmt(Math.abs(c), c % 1 ? 1 : 0) }) : dl <= -6 && dr <= -6 ? fill(S.msg.both, { n: 6 }) : Math.min(dl, dr) <= -6 ? fill(S.msg.one, { side: lc(low(dl < dr ? 'L' : 'R')) }) : S.msg.ok; };
    Object.values(I).forEach(i => i.addEventListener('input', draw)); $$('[data-set]', r).forEach(b => b.onclick = () => { b.dataset.set.split(',').forEach((x, i) => { I[['refL', 'refR', 'testL', 'testR'][i]].value = x; }); draw(); }); draw();
  },
  bound(r) {
    const S = T.bound, svg = $('svg', r), msg = $('.rp-out', r), ub = n => 1 - Math.pow(.05, 1 / n), pc = p => `${fmt(p * 100, p < .1 ? 1 : 0)}${L === 'fr' ? ' ' : ''}%`, X = n => 50 + (n - 1) / 119 * 560, Y = p => 190 - p / .65 * 170;
    const line = Array.from({ length: 116 }, (_, i) => i + 4).map((n, i) => `${i ? 'L' : 'M'}${X(n).toFixed(1)} ${Y(Math.min(.65, ub(n))).toFixed(1)}`).join('');
    const draw = n => { const p = ub(n), left = X(n) > 480; svg.innerHTML = `<path class="ax" d="M50 12V190H610" fill="none"/><path class="ln3" d="M50 ${Y(.05)}H610"/><text x="614" y="${Y(.05) + 4}">5%</text><path class="ln" d="${line}"/>${[5, 20, 59, 100].map(k => `<text x="${X(k)}" y="206" text-anchor="middle">${k}</text>`).join('')}<text x="610" y="219" text-anchor="end">${S.ax}</text><g class="mk"><circle cx="${X(n)}" cy="${Y(Math.min(.65, p))}" r="6"/><text x="${X(n) + (left ? -10 : 10)}" y="${Y(Math.min(.65, p)) - 10}" text-anchor="${left ? 'end' : 'start'}">${n} · ${pc(p)}</text></g>`; const tgt = [.02, .05, .1, .2].find(t => t < p) ? [.2, .1, .05, .02].find(t => t < p) : .02; msg.innerHTML = `<b>${fill(S.out, { p: pc(p) })}</b><br>${fill(S.need, { p: pc(tgt).replace(/[.,]0/, ''), n: Math.ceil(Math.log(.05) / Math.log(1 - tgt)) })}`; };
    slider($('.rp-sl', r), { label: S.n, min: 5, max: 120, step: 1, value: 59, show: v => v }, draw); draw(59);
  },
  result(r) {
    const S = T.result, b = $$('[data-k]', r), all = $('.rs-all', r);
    const draw = () => { const s = b.map(x => +x.dataset.s); b.forEach((x, i) => { $('b', x).textContent = S.states[s[i]]; $('small', x).textContent = s[i] === 1 || s[i] === 2 ? S.sample[i] : ''; }); const k = s.includes(3) ? 3 : s.includes(2) ? 2 : s.includes(1) ? 1 : 0; all.dataset.s = k; all.textContent = [S.overall.pass, S.overall.review, S.overall.fault, S.overall.invalid][k]; };
    b.forEach(x => x.onclick = () => { x.dataset.s = (+x.dataset.s + 1) % 4; draw(); }); b[0].dataset.s = 1; draw();
  },
};
$$('[data-w]').forEach(r => { const f = W[r.dataset.w]; if (f) try { f(r); } catch (e) { console.error(r.dataset.w, e); } });
onScroll();
const boot = () => (window.requestIdleCallback || setTimeout)(start, { timeout: 800 });
if (document.readyState === 'complete') boot(); else addEventListener('load', boot);
