(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], lang = document.documentElement.lang.slice(0, 2);
  // theme
  const tb = $('[data-theme-toggle]'), tl = tb.dataset.l.split('|');
  const label = () => { const w = tl[document.documentElement.dataset.theme === 'dark' ? 1 : 0]; tb.title = w; tb.setAttribute('aria-label', w); };
  tb.addEventListener('click', () => GuideTheme.toggle()); document.addEventListener('guide-theme-change', label); label();
  $$('.right a[hreflang]').forEach(a => a.addEventListener('click', () => { a.hash = location.hash; }));

  // the doorway through the evening
  const door = JSON.parse($('#door').textContent), frames = $$('.frames img'), go = $$('[data-go]'), play = $('[data-play]'), scrub = $('.scrub');
  let at = 0, timer = 0;
  function show(i) {
    at = i; const d = door[i];
    frames.forEach((f, k) => f.classList.toggle('on', k === i));
    go.forEach((b, k) => { if (k === i) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
    $('[data-time]').textContent = d.t; $('[data-word]').textContent = d.w; $('[data-hear]').textContent = d.hear;
    const li = go[i].parentNode, ol = li.parentNode; if (ol.scrollWidth > ol.clientWidth) ol.scrollTo({ left: li.offsetLeft - ol.offsetLeft - 40, behavior: 'smooth' });
  }
  function stop() { clearInterval(timer); timer = 0; scrub.classList.remove('playing'); play.setAttribute('aria-label', play.dataset.off); }
  function start() { if (at === door.length - 1) show(0); scrub.classList.add('playing'); play.setAttribute('aria-label', play.dataset.on); timer = setInterval(() => { if (at === door.length - 1) return stop(); show(at + 1); }, 2600); }
  play.addEventListener('click', () => timer ? stop() : start());
  go.forEach((b, i) => b.addEventListener('click', () => { stop(); show(i); }));
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) Promise.all(frames.map(f => f.decode().catch(() => 0))).then(() => { if (!timer && at === 0 && scrollY < 300) start(); });

  // where we are in the film
  const strip = new Map($$('.bar34 a').map(a => [a.hash.slice(1), a]));
  const seen = new IntersectionObserver(es => es.forEach(e => strip.get(e.target.id)?.classList.toggle('here', e.isIntersecting)), { rootMargin: '-45% 0px -50% 0px' });
  $$('.board tr[id]').forEach(r => seen.observe(r));

  // pictures, larger
  const dlg = $('.zoom'), inside = $('[data-zoom-in]');
  $$('[data-zoom]').forEach(b => b.addEventListener('click', () => { const r = b.closest('tr'); inside.replaceChildren(...$$('img', b).map(i => { const c = i.cloneNode(); c.loading = 'eager'; return c; })); const p = document.createElement('p'); p.textContent = `${b.dataset.zoom}　${$('.c-see', r).textContent}`; inside.append(p); dlg.showModal(); }));
  dlg.addEventListener('click', e => { if (e.target === dlg || e.target.closest('[data-close]')) dlg.close(); });
  $('[data-print]').addEventListener('click', () => { $$('.board img').forEach(i => { i.loading = 'eager'; }); Promise.all($$('.board img').map(i => i.decode().catch(() => 0))).then(() => print()); });

  // plan and cameras
  const mark = c => $$('[data-cam]').forEach(e => e.classList.toggle('on', e.dataset.cam === c));
  $$('[data-cam]').forEach(e => { for (const k of ['pointerenter', 'focusin', 'click']) e.addEventListener(k, () => mark(e.dataset.cam)); });
  mark('door');

  // what the studio is doing, read from the studio itself
  const box = $('[data-feed]'), base = box.dataset.feed; let after = 0, all = [];
  const word = x => x ? (typeof x === 'string' ? x : x[lang] || x.zh || '') : '', when = t => new Date(t).toLocaleString({ zh: 'zh-CN', en: 'en-GB', fr: 'fr-FR' }[lang], { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' });
  const stages = { 立项: ['Brief', 'Projet'], 故事: ['Story', 'Récit'], 分镜: ['Storyboard', 'Storyboard'], 场景: ['Set', 'Décor'], 灰模: ['Grey model', 'Maquette grise'], 声音: ['Sound', 'Son'], 样片: ['Test frames', 'Essais'], 渲染: ['Render', 'Rendu'], 成片: ['Final film', 'Film fini'] };
  const stage = s => s && lang !== 'zh' && stages[s] ? stages[s][lang === 'en' ? 0 : 1] : s || '';
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
  let full = false; const nowBox = $('[data-now-box]'), planBox = $('[data-plan]'), upd = $('[data-upd]');
  const isDone = w => /^(已经能|Ready|Visible|Disponible)/.test(w);
  function draw() {
    const open = new Map(), list = [];
    for (const e of all) {
      if (e.task && (e.kind === 'start' || e.kind === 'progress')) open.set(e.task, { ...open.get(e.task), ...e });
      if (e.task && e.kind === 'end') open.delete(e.task);
      if (e.stage === '计划' || e.kind === 'film' || e.kind === 'progress' || e.kind === 'verdict' || (e.kind === 'start' && open.has(e.task) === false)) continue;
      if (e.kind === 'start') continue;
      const last = list[list.length - 1];
      if (e.kind === 'artifact' && last && last.pack && last.stage === e.stage) { last.files.push(...(e.files || [])); last.t = e.t; continue; }
      if (e.kind === 'artifact' && e.files && e.files[0] && e.files[0].mime !== 'video/mp4') { list.push({ ...e, pack: true, files: [...e.files] }); continue; }
      if (word(e.text)) list.push(e);
    }
    box.replaceChildren(); nowBox.replaceChildren();
    const plan = all.filter(e => e.stage === '计划' && word(e.text)).pop();
    if (plan) planBox.replaceChildren(...word(plan.text).split('\n').map(x => { const [a, w = ''] = x.split('｜'), li = el('li', isDone(w) ? 'ok' : ''); li.append(el('b', '', a), el('span', '', w)); return li; }));
    if (all.length) upd.textContent = upd.dataset.upd + ' ' + when(all[all.length - 1].t);
    for (const e of open.values()) { const n = el('div', 'now'); n.append(el('span', 'st', nowBox.dataset.now), el('b', '', word(e.text))); if (e.n) { n.append(el('span', '', `${e.n.done}${e.n.total ? ' / ' + e.n.total : ''}`)); if (e.n.total) { const p = el('progress'); p.max = e.n.total; p.value = e.n.done; n.append(p); } } nowBox.append(n); }
    const ul = el('ul'), rows = list.reverse();
    for (const e of full ? rows : rows.slice(0, 8)) {
      const li = el('li'), d = el('div'); li.append(el('time', '', when(e.t)), el('span', 'st', stage(e.stage)), d); d.append(el('p', '', e.pack && e.files.length > 1 && e.stage === '分镜' ? box.dataset.pics : word(e.text)));
      const pics = (e.files || []).filter(f => f.sha256); if (pics.length) { const g = el('div', 'pic'); for (const f of pics) { const v = f.mime === 'video/mp4', m = el(v ? 'video' : 'img'); m.src = `${base.replace(/\/films\/.*/, '')}/blob/${f.sha256}`; if (v) { m.controls = true; m.preload = 'metadata'; } else { m.loading = 'lazy'; m.alt = ''; m.onerror = () => m.remove(); } g.append(m); } d.append(g); }
      ul.append(li);
    }
    box.append(ul);
    if (!full && rows.length > 8) { const b = el('button', 'more', box.dataset.older); b.type = 'button'; b.addEventListener('click', () => { full = true; draw(); }); box.append(b); }
  }
  // a picture redone in the studio replaces the one printed in the page
  function newest() {
    const last = new Map(); for (const e of all) if (e.kind === 'artifact' && e.task && e.task.startsWith('pic:') && e.files && e.files[0] && e.files[0].sha256) last.set(e.task.slice(4), e.files[0].sha256);
    const root = base.replace(/\/films\/.*/, ''); $$('img[data-pic]').forEach(i => { const sha = last.get(i.dataset.pic), u = `${root}/blob/${sha}`; if (!sha || i.getAttribute('src') === u || i.dataset.want === u) return; i.dataset.want = u; const t = new Image(); t.onload = () => { if (i.dataset.want === u) i.src = u; }; t.src = u; });
  }
  async function pull() {
    let more = true, fresh = false;
    while (more) { const r = await fetch(`${base}/events?after=${after}&limit=200`); if (!r.ok) throw r.status; const j = await r.json(), ev = j.events || []; if (ev.length) { after = ev[ev.length - 1].seq; all = all.concat(ev); fresh = true; } more = Boolean(j.more) && ev.length > 0; }
    if (fresh) { newest(); draw(); }
  }
  const tick = () => { if (document.hidden) return; pull().catch(() => { if (!all.length) box.replaceChildren(el('p', '', box.dataset.none)); }); };
  tick(); setInterval(tick, 20000); document.addEventListener('visibilitychange', tick);
})();
