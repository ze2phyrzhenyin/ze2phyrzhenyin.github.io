// zhaoyang.fr/guides/ hub: globe, card previews, index, search. See resources/guides-hub/README.md.
(() => {
  'use strict';
  const root = document.documentElement;
  const lang = (root.lang || 'en').slice(0, 2);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;

  // Places the guides are about. Keys are used in the cards' data-place attribute.
  const PLACES = {
    toulouse: [1.444, 43.605, '图卢兹', 'Toulouse', 'Toulouse'],
    pyrenees: [0.75, 42.85, '比利牛斯山', 'Pyrenees', 'Pyrénées'],
    montpellier: [3.877, 43.611, '蒙彼利埃', 'Montpellier', 'Montpellier'],
    prague: [14.42, 50.087, '布拉格', 'Prague', 'Prague'],
    krkonose: [15.61, 50.737, '巨人山脉', 'Krkonoše', 'Monts des Géants'],
    saxony: [14.25, 50.92, '波西米亚·萨克森瑞士', 'Bohemian–Saxon Switzerland', 'Suisse saxonne et de Bohême'],
    accra: [-0.187, 5.604, '阿克拉', 'Accra', 'Accra'],
    kumasi: [-1.624, 6.688, '库马西', 'Kumasi', 'Kumasi'],
    manchester: [-2.244, 53.483, '曼彻斯特', 'Manchester', 'Manchester'],
    barcelona: [2.173, 41.385, '巴塞罗那', 'Barcelona', 'Barcelone'],
    paris: [2.352, 48.857, '巴黎', 'Paris', 'Paris'],
    montreal: [-73.567, 45.501, '蒙特利尔', 'Montreal', 'Montréal'],
    quebec: [-71.208, 46.814, '魁北克城', 'Quebec City', 'Québec'],
    shenzhen: [114.06, 22.543, '深圳', 'Shenzhen', 'Shenzhen'],
    hongkong: [114.17, 22.32, '香港', 'Hong Kong', 'Hong Kong'],
    macau: [113.54, 22.19, '澳门', 'Macau', 'Macao'],
    shanghai: [121.47, 31.23, '上海', 'Shanghai', 'Shanghai'],
    beijing: [116.40, 39.90, '北京', 'Beijing', 'Pékin'],
    auckland: [174.77, -36.85, '奥克兰', 'Auckland', 'Auckland'],
    dunedin: [170.50, -45.87, '达尼丁', 'Dunedin', 'Dunedin'],
    edinburgh: [-3.19, 55.95, '爱丁堡', 'Edinburgh', 'Édimbourg'],
    bradford: [-1.75, 53.79, '布拉德福德', 'Bradford', 'Bradford'],
    sydney: [151.11, -33.77, '悉尼', 'Sydney', 'Sydney'],
    munich: [11.58, 48.14, '慕尼黑', 'Munich', 'Munich'],
    birmingham: [-86.80, 33.50, '伯明翰（阿拉巴马）', 'Birmingham, Alabama', 'Birmingham (Alabama)'],
  };
  const HOME = 'toulouse';
  const placeName = key => PLACES[key][{ zh: 2, en: 3, fr: 4 }[lang] || 3];

  // Land mask: bit i is set when point i of a 24 000-point Fibonacci sphere lies on land (Natural Earth 1:50m).
  const LAND = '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FJCCAlBACApAQREoIAQFoKAAFIGCAlBACIpAQQEoIgUFoIAQFIWCIlBACApAQQEoAgUFoIAQFImCIlBECgpAAQEoCgUFoIAQFICCIlAECgpAESEoCgVFoIgUFICiIlAUCgpAESEoAgVFoIgUFIAiAlAUCopAESEoAgVFoCgUFIAiA1AECopAUQkoAkVEoCgUFIAiAlAEiohAUSgoAkUEoCgUFIGiElAEiohAUSgoAkUEoAgUEYGiEFAEioxAUSggAkUEoAgUEYGiEFAEiohAESgiAkUBoAgUEYGiUEQEiohAESgiAkUhqAgUEYEiUEQEigJQESgiAkUhqAgUEYEiUEQEigJQESgiAkWgiAgUBaEiUEQEigJQESgCQkWgiAgUBaEiUEQEikJRESgCQkWgiAgUBaEiUASEikARESgKQkWgCAgUBaMiUASEikARECgKQkWgCAgUgSMiUASEikARECgCQkSgCAgUgSIgUASEikARECgCRkSgCAgVgSIgUASEiEARECgCRUSgCAgVgSIgUASMiEARECoCRUCgCAgRgSIgUASMiEARECoCRUCgCBgRgSIgUASIgEARECICRUCgCBgRgSIgUASKgEARECICRUCgCBABgSIgRASKgEARMCICRUCgCBABgQIgRASKgEABIAICBUCACBABgQIgBAQKgAABIAICBUCICBQAgQJABAQKgAABIAICBUAICBQAAQJAAAQIgBARIAACBIAACBAAAQBAAAQIgAAAIAACBIAACBAAAQBAAAQIAAEAIAACAIAACBAAAQBAAAQIAAEAIAACAIAACBAAAwBAAAQAAAEAIAAAAIBACBAAAgBAAAQAAAEAIAAEAIBAAAAAAgBAAAAAAIEAAAAEAIAAAAAAAgAAAAAAAIEAAAAEAIAAAAAAAgAAAAgAAAEQAAAEAgAACAAAAgAAAAgAAAAQAAAEAAAAAAAAAgAAAAgEAAAQAAAEAAAAEAgAAAAAAAgAAAAAEAAEAAAAEAgAAAAAAAgAAAAgEAAAAAAAEAAAAAAgAAAAAAAgAAAAAAAAEAAAAEAAAAAAAAAgAAAAAAAAEAAAAEAAAAAAAAAgAAAAAAAAAAAAAEAAAAAAAAAgAAAAgAAAAAAAAEAAAAAAAQAAAAAAgAAAAAAAAEAAAAAAAAAAAAAEgAAAAAAAAAAAAAAAAQAAAAAAgAAAAAAAAAAAAAAAAQAAAAAAgAAAAAAAAAAAAAAAAQAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA';

  const sections = [...document.querySelectorAll('.hub-main .section')];
  const cards = [...document.querySelectorAll('.hub-main a.card')];
  const total = new Set(cards.map(c => c.getAttribute('href'))).size;
  const norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  let globe = null;
  root.classList.add('hub-ready');

  sections.forEach((s, i) => s.querySelector('.stitle')?.setAttribute('data-n', String(i + 1).padStart(2, '0')));

  /* ---------- Cards ---------- */
  cards.forEach(card => {
    const href = card.getAttribute('href');
    card.id = 'g-' + href.replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '');
    const section = card.closest('.section');
    card._text = norm(card.textContent + ' ' + (section?.querySelector('.stitle')?.firstChild?.textContent || '') + ' ' + (card.dataset.place || '').split(' ').filter(k => PLACES[k]).map(k => PLACES[k].slice(2).join(' ')).join(' '));
    const shot = card.querySelector('.card-shot');
    const top = shot?.querySelector('img');
    if (top) {
      top.classList.add('top');
      if (top.complete && top.naturalWidth) top.classList.add('ok');
      else top.addEventListener('load', () => top.classList.add('ok'), { once: true });
      top.addEventListener('error', () => { top.remove(); }, { once: true });
      const url = document.createElement('span');
      url.className = 'card-url';
      url.setAttribute('aria-hidden', 'true');
      const u = new URL(href, location.href);
      url.textContent = 'zhaoyang.fr' + u.pathname.replace(/(zh|en|fr|es)\/$/, '');
      shot.append(url);
    }
    card.addEventListener('pointermove', e => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      card.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
    card.addEventListener('pointerenter', e => {
      if (e.pointerType !== 'mouse') return;
      if (finePointer && !reduce && top) startScroll(card, shot, top);
      globe?.focus(card);
    });
    card.addEventListener('pointerleave', e => {
      if (e.pointerType !== 'mouse') return;
      card.classList.remove('scrolling');
      globe?.release();
    });
    card.addEventListener('focus', () => globe?.focus(card));
    card.addEventListener('blur', () => globe?.release());
  });

  function startScroll(card, shot, top) {
    let tall = shot.querySelector('img.tall');
    const go = () => {
      const travel = tall.offsetHeight - shot.clientHeight;
      if (travel < 30 || !card.matches(':hover')) return;
      card.style.setProperty('--travel', travel + 'px');
      card.style.setProperty('--dur', Math.min(9, Math.max(2.4, travel / 120)).toFixed(2) + 's');
      requestAnimationFrame(() => requestAnimationFrame(() => card.matches(':hover') && card.classList.add('scrolling')));
    };
    if (!tall) {
      tall = document.createElement('img');
      tall.className = 'tall';
      tall.alt = '';
      tall.decoding = 'async';
      tall.addEventListener('load', go, { once: true });
      tall.addEventListener('error', () => tall.remove(), { once: true });
      tall.src = top.currentSrc.replace(/\.webp(\?.*)?$/, '-tall.webp');
      shot.insertBefore(tall, top.nextSibling);
    } else if (tall.complete) go();
  }

  // Cards rise once as they reach the screen.
  if ('IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver(entries => {
      const shown = entries.filter(e => e.isIntersecting).map(e => e.target)
        .sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top || a.getBoundingClientRect().left - b.getBoundingClientRect().left);
      shown.forEach((card, i) => {
        io.unobserve(card);
        const d = Math.min(i, 5) * 80;
        card.style.setProperty('--d', d + 'ms');
        card.classList.add('in');
        setTimeout(() => { card.classList.add('settled'); card.style.removeProperty('--d'); }, d + 950);
      });
    }, { rootMargin: '0px 0px -5% 0px', threshold: 0.08 });
    cards.forEach(c => io.observe(c));
  } else cards.forEach(c => c.classList.add('in', 'settled'));

  // A lone card at the end of a section spans the row.
  function layoutWide() {
    for (const s of sections) {
      const visible = [...s.querySelectorAll('a.card')].filter(c => !c.hidden);
      visible.forEach(c => c.classList.remove('wide'));
      if (visible.length % 2 === 1) visible[visible.length - 1].classList.add('wide');
    }
  }
  layoutWide();

  /* ---------- Index (table of contents) ---------- */
  const toc = document.querySelector('.hub-toc');
  const tocLinks = [];
  if (toc) {
    const ink = document.createElement('span');
    ink.className = 'ink';
    toc.append(ink);
    sections.forEach((s, i) => {
      const a = document.createElement('a');
      a.href = '#' + s.id;
      const name = s.querySelector('.stitle').firstChild.textContent.trim();
      a.innerHTML = `<span class="n">${String(i + 1).padStart(2, '0')}</span><span class="t"></span><span class="c"></span>`;
      a.querySelector('.t').textContent = name;
      toc.append(a);
      tocLinks.push(a);
    });
    let current = -1, ticking = false;
    const spy = () => {
      ticking = false;
      const line = Math.max(140, innerHeight * 0.35);
      let idx = 0;
      sections.forEach((s, i) => { if (!s.hidden && s.getBoundingClientRect().top <= line) idx = i; });
      if (scrollY + innerHeight >= document.documentElement.scrollHeight - 4) {
        for (let i = sections.length - 1; i >= 0; i--) if (!sections[i].hidden) { idx = i; break; }
      }
      if (idx === current) return;
      current = idx;
      tocLinks.forEach((a, i) => a.classList.toggle('on', i === idx));
      const a = tocLinks[idx];
      if (!a) return;
      ink.style.opacity = 1;
      ink.style.transform = `translateY(${a.offsetTop}px)`;
      ink.style.height = a.offsetHeight + 'px';
      if (innerWidth < 1080) toc.scrollTo({ left: a.offsetLeft - 14, behavior: reduce ? 'auto' : 'smooth' });
    };
    addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(spy); } }, { passive: true });
    addEventListener('resize', () => { current = -1; spy(); });
    spy();
    toc._spy = () => { current = -1; spy(); };
  }

  function updateCounts() {
    sections.forEach((s, i) => {
      const n = [...s.querySelectorAll('a.card')].filter(c => !c.hidden).length;
      const sc = s.querySelector('.scount');
      if (sc) sc.textContent = n;
      if (tocLinks[i]) { tocLinks[i].querySelector('.c').textContent = n; tocLinks[i].classList.toggle('empty', n === 0); }
    });
  }
  updateCounts();

  /* ---------- Search ---------- */
  const search = document.querySelector('.hub-search');
  const input = search?.querySelector('input');
  const hintCount = search?.querySelector('.hub-hint .count');
  const empty = document.querySelector('.hub-empty');
  function applySearch(q, animate) {
    const terms = norm(q).split(/\s+/).filter(Boolean);
    const run = () => {
      cards.forEach(c => { c.hidden = terms.length > 0 && !terms.every(t => c._text.includes(t)); });
      sections.forEach(s => { s.hidden = !s.querySelector('a.card:not([hidden])'); });
      const shown = cards.filter(c => !c.hidden);
      shown.forEach(c => c.classList.add('in', 'settled'));
      layoutWide();
      updateCounts();
      empty?.classList.toggle('show', shown.length === 0);
      search.classList.toggle('has-q', terms.length > 0);
      if (hintCount) hintCount.textContent = terms.length ? `${new Set(shown.map(c => c.getAttribute('href'))).size} / ${total}` : '';
      globe?.filter(terms.length ? shown : null);
      toc?._spy?.();
    };
    if (animate && !reduce && document.startViewTransition) {
      cards.forEach((c, i) => { c.style.viewTransitionName = 'hub-card-' + i; });
      const vt = document.startViewTransition(run);
      vt.finished.finally(() => cards.forEach(c => { c.style.viewTransitionName = ''; }));
    } else run();
    const url = new URL(location.href);
    if (terms.length) url.searchParams.set('q', q); else url.searchParams.delete('q');
    history.replaceState(history.state, '', url);
  }
  if (input) {
    let timer;
    input.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(() => applySearch(input.value, true), 90); });
    input.addEventListener('keydown', e => { if (e.key === 'Escape') { input.value = ''; applySearch('', true); input.blur(); } });
    addEventListener('keydown', e => {
      if (e.key === '/' && !e.metaKey && !e.ctrlKey && !e.altKey && !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName) && !document.activeElement?.isContentEditable) {
        e.preventDefault();
        input.focus();
        input.select();
      }
    });
    empty?.querySelector('button')?.addEventListener('click', () => { input.value = ''; applySearch('', true); input.focus(); });
  }

  /* ---------- Globe ---------- */
  globe = (() => {
    const box = document.querySelector('.hub-globe');
    if (!box || !LAND.length || !window.CanvasRenderingContext2D) return null;
    const canvas = document.createElement('canvas');
    canvas.setAttribute('aria-hidden', 'true');
    box.prepend(canvas);
    const ctx = canvas.getContext('2d');
    const tip = document.createElement('div');
    tip.className = 'globe-tip';
    box.append(tip);
    const D = Math.PI / 180;
    const vec = (lon, lat) => [Math.cos(lat * D) * Math.cos(lon * D), Math.cos(lat * D) * Math.sin(lon * D), Math.sin(lat * D)];
    const dot3 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
    const angle = (a, b) => Math.acos(Math.max(-1, Math.min(1, dot3(a, b))));
    const toLL = v => { const l = Math.hypot(v[0], v[1], v[2]); return [Math.atan2(v[1], v[0]) / D, Math.asin(v[2] / l) / D]; };

    // Land dots from the mask.
    const bin = atob(LAND), N = 24000, GA = Math.PI * (3 - Math.sqrt(5));
    const pts = [];
    for (let i = 0; i < N; i++) {
      if (!(bin.charCodeAt(i >> 3) & (1 << (i & 7)))) continue;
      const y = 1 - (i + 0.5) * 2 / N, r = Math.sqrt(1 - y * y), t = i * GA;
      const lat = Math.asin(y), lon = Math.atan2(Math.sin(t) * r, Math.cos(t) * r);
      pts.push(Math.cos(lat) * Math.cos(lon), Math.cos(lat) * Math.sin(lon), Math.sin(lat));
    }
    const P = new Float32Array(pts), NP = P.length / 3;
    const scr = new Float32Array(NP * 2), bucket = new Uint8Array(NP);

    // Pins: one per place, with the cards that mention it.
    const pins = new Map();
    for (const card of cards) {
      for (const key of (card.dataset.place || '').split(/\s+/)) {
        if (!PLACES[key]) continue;
        if (!pins.has(key)) pins.set(key, { key, v: vec(PLACES[key][0], PLACES[key][1]), cards: [], sx: 0, sy: 0, vis: false, dim: false });
        pins.get(key).cards.push(card);
      }
    }
    if (!pins.has(HOME)) pins.set(HOME, { key: HOME, v: vec(PLACES[HOME][0], PLACES[HOME][1]), cards: [], sx: 0, sy: 0, vis: false, dim: false });
    const home = pins.get(HOME);
    const arcs = [...pins.values()].filter(p => p !== home && angle(home.v, p.v) > 3 * D)
      .sort((a, b) => angle(home.v, a.v) - angle(home.v, b.v))
      .map((p, i) => ({ pin: p, w: angle(home.v, p.v), i }));

    let W = 0, H = 0, dpr = 1, colors = {};
    let lon0 = 8, lat0 = 30, zoom = 1;
    let target = null, active = new Set(), hover = null, pinnedTip = false;
    let dragging = null, vx = 0, vy = 0, idleAt = 0, visible = true, raf = 0, last = 0;
    let t0 = performance.now(), intro = !reduce;
    idleAt = intro ? t0 + 2200 : 0;
    try {
      const saved = JSON.parse(sessionStorage.getItem('hub-globe') || 'null');
      if (saved && Date.now() - saved.at < 15000) { lon0 = saved.lon; lat0 = saved.lat; intro = false; }
    } catch { /* No saved view. */ }
    addEventListener('pagehide', () => { try { sessionStorage.setItem('hub-globe', JSON.stringify({ lon: lon0, lat: lat0, at: Date.now() })); } catch { /* fine */ } });

    function readColors() {
      const cs = getComputedStyle(box);
      const dark = root.dataset.theme === 'dark';
      const v = (n, light, darkValue) => cs.getPropertyValue(n).trim() || (dark ? darkValue : light);
      colors = {
        sea: v('--h-sea', '#e8e4d9', '#15181b'), sea2: v('--h-sea2', '#d9d3c5', '#0f1113'), dot: v('--h-dot', '#15140f', '#f1efe9'),
        dotA: parseFloat(v('--h-dot-a', '.62', '.5')) || 0.6, acc: v('--h-acc', '#e0521d', '#ff7441'), bg: v('--h-bg', '#f3f1eb', '#0c0d0e'),
        ink: v('--h-ink', '#15140f', '#f1efe9'), line: v('--h-line2', 'rgba(21,20,15,.2)', 'rgba(241,239,233,.17)'),
        sans: v('--sans', 'system-ui,sans-serif', 'system-ui,sans-serif'), card: v('--h-card', '#fbfaf6', '#141618'),
      };
    }
    addEventListener('load', () => { readColors(); kick(); });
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

    function kick() { if (!raf && visible) { last = performance.now(); raf = requestAnimationFrame(frame); } }
    const io = new IntersectionObserver(e => { visible = e[0].isIntersecting && !document.hidden; if (visible) kick(); });
    io.observe(box);
    document.addEventListener('visibilitychange', () => { visible = !document.hidden; if (visible) kick(); });

    const wrap = d => ((d + 540) % 360) - 180;
    function frame(now) {
      raf = 0;
      const dt = Math.min(0.064, (now - last) / 1000);
      last = now;
      let moving = false;
      if (dragging) moving = true;
      else if (Math.abs(vx) > 0.5 || Math.abs(vy) > 0.5) {
        lon0 -= vx * dt; lat0 = Math.max(-70, Math.min(80, lat0 + vy * dt));
        const f = Math.pow(0.04, dt); vx *= f; vy *= f; moving = true;
      } else if (target) {
        const k = reduce ? 1 : 1 - Math.pow(0.004, dt);
        lon0 += wrap(target.lon - lon0) * k; lat0 += (target.lat - lat0) * k; zoom += (target.zoom - zoom) * k;
        moving = Math.abs(wrap(target.lon - lon0)) + Math.abs(target.lat - lat0) + Math.abs(target.zoom - zoom) * 40 > 0.02;
      } else if (!reduce) {
        const k = 1 - Math.pow(0.25, dt);
        zoom += (1 - zoom) * k; lat0 += (28 - lat0) * k * 0.5;
        if (now > idleAt && !pinnedTip) lon0 -= 4 * dt * Math.min(1, (now - idleAt) / 1500);
        moving = true;
      }
      draw(now);
      const introOn = intro && now - t0 < 4200;
      if (!introOn) intro = false;
      const pulse = active.size > 0 || hover;
      if (visible && (moving || introOn || pulse)) raf = requestAnimationFrame(frame);
    }

    function draw(now) {
      const c = ctx;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      c.clearRect(0, 0, W, H);
      if (!W || !H) return;
      const ti = intro ? Math.min(1, (now - t0) / 1300) : 1;
      const e = 1 - Math.pow(1 - ti, 3);
      const cx = W / 2, cy = H / 2;
      const R = Math.min(W, H) / 2 * 0.9 * zoom * (0.86 + 0.14 * e);
      c.globalAlpha = e;
      // Sea, lit from the upper left.
      // Zoomed in, the globe is seen through a lens the size of the whole globe.
      const R0 = Math.min(W, H) / 2 * 0.9, clipR = zoom <= 1.001 ? Math.hypot(W, H) : R0 * (1 + 0.4 / ((zoom - 1) * 8 + 1));
      const lens = Math.min(R, clipR);
      const g = c.createRadialGradient(cx - lens * 0.35, cy - lens * 0.4, lens * 0.05, cx, cy, lens);
      g.addColorStop(0, colors.sea); g.addColorStop(1, colors.sea2);
      c.save();
      c.beginPath(); c.arc(cx, cy, lens, 0, Math.PI * 2); c.fillStyle = g; c.fill();
      c.lineWidth = 1; c.strokeStyle = colors.line; c.stroke();
      c.beginPath(); c.arc(cx, cy, clipR, 0, Math.PI * 2); c.clip();

      const l = lon0 * D, p = lat0 * D, cl = Math.cos(l), sl = Math.sin(l), cp = Math.cos(p), sp = Math.sin(p);
      const proj = (x, y, z) => { const x1 = x * cl + y * sl, y1 = -x * sl + y * cl; return [cx + R * y1, cy - R * (-x1 * sp + z * cp), x1 * cp + z * sp]; };

      // Land dots, four depth bands.
      const s = Math.max(1.1, Math.min(3.4, R / 125));
      for (let i = 0; i < NP; i++) {
        const x = P[i * 3], y = P[i * 3 + 1], z = P[i * 3 + 2];
        const x1 = x * cl + y * sl;
        const depth = x1 * cp + z * sp;
        if (depth <= 0.02) { bucket[i] = 255; continue; }
        const sx = cx + R * (-x * sl + y * cl), sy = cy - R * (-x1 * sp + z * cp);
        if (sx < -4 || sx > W + 4 || sy < -4 || sy > H + 4) { bucket[i] = 255; continue; }
        scr[i * 2] = sx; scr[i * 2 + 1] = sy;
        bucket[i] = Math.min(3, (depth * 4) | 0);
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

      // Arcs from Toulouse.
      const anyActive = active.size > 0;
      for (const a of arcs) {
        const on = active.has(a.pin.key);
        let prog = 1;
        if (intro) prog = Math.max(0, Math.min(1, (now - t0 - 500 - a.i * 110) / 1100));
        if (prog <= 0) continue;
        prog = 1 - Math.pow(1 - prog, 3);
        const alpha = a.pin.dim ? 0.06 : on ? 1 : anyActive ? 0.12 : 0.34;
        const lift = Math.min(0.36, a.w * 0.3);
        const steps = 64, sw = Math.sin(a.w);
        c.beginPath();
        let pen = false, head = null;
        for (let k = 0; k <= steps * prog; k++) {
          const t = k / steps;
          const f1 = Math.sin((1 - t) * a.w) / sw, f2 = Math.sin(t * a.w) / sw, h = 1 + lift * Math.sin(Math.PI * t);
          const v = [(f1 * home.v[0] + f2 * a.pin.v[0]) * h, (f1 * home.v[1] + f2 * a.pin.v[1]) * h, (f1 * home.v[2] + f2 * a.pin.v[2]) * h];
          const [sx, sy, depth] = proj(v[0], v[1], v[2]);
          const show = depth > 0 || Math.hypot(sx - cx, sy - cy) > R;
          if (show) { if (pen) c.lineTo(sx, sy); else c.moveTo(sx, sy); pen = true; head = [sx, sy]; } else pen = false;
        }
        c.strokeStyle = colors.acc; c.globalAlpha = alpha * e; c.lineWidth = on ? 1.8 : 1.1;
        c.stroke();
        // A light travelling along the active arcs, and the drawing head during the intro.
        if (head && prog < 1) { c.globalAlpha = e; c.fillStyle = colors.acc; c.beginPath(); c.arc(head[0], head[1], 2.2, 0, Math.PI * 2); c.fill(); }
        if (on && !reduce) {
          const t = ((now / 1600) + a.i * 0.17) % 1;
          const f1 = Math.sin((1 - t) * a.w) / sw, f2 = Math.sin(t * a.w) / sw, h = 1 + lift * Math.sin(Math.PI * t);
          const [sx, sy, depth] = proj((f1 * home.v[0] + f2 * a.pin.v[0]) * h, (f1 * home.v[1] + f2 * a.pin.v[1]) * h, (f1 * home.v[2] + f2 * a.pin.v[2]) * h);
          if (depth > 0 || Math.hypot(sx - cx, sy - cy) > R) { c.globalAlpha = 1; c.fillStyle = colors.acc; c.beginPath(); c.arc(sx, sy, 2.4, 0, Math.PI * 2); c.fill(); }
        }
      }
      c.globalAlpha = 1;
      c.restore();

      // Pins.
      const labels = [];
      for (const pin of pins.values()) {
        const [sx, sy, depth] = proj(pin.v[0], pin.v[1], pin.v[2]);
        pin.sx = sx; pin.sy = sy; pin.vis = depth > 0.05 && sx > 0 && sx < W && sy > 0 && sy < H && Math.hypot(sx - cx, sy - cy) < lens + 2;
        if (!pin.vis) continue;
        const on = active.has(pin.key) || hover?.includes(pin);
        let appear = 1;
        if (intro) appear = Math.max(0, Math.min(1, (now - t0 - 700 - (arcs.find(a => a.pin === pin)?.i ?? -3) * 110 - 900) / 400));
        if (appear <= 0) continue;
        const fade = Math.min(1, depth * 3) * appear * (pin.dim ? 0.25 : 1);
        if (on && !reduce) {
          const ph = (now / 1500) % 1;
          c.globalAlpha = (1 - ph) * 0.8 * fade; c.strokeStyle = colors.acc; c.lineWidth = 1.3;
          c.beginPath(); c.arc(sx, sy, 5 + ph * 14, 0, Math.PI * 2); c.stroke();
        }
        c.globalAlpha = fade;
        c.beginPath(); c.arc(sx, sy, (on ? 4.6 : pin === home ? 4 : 3.2) * (0.6 + 0.4 * appear), 0, Math.PI * 2);
        c.fillStyle = colors.acc; c.fill();
        c.lineWidth = 1.6; c.strokeStyle = colors.bg; c.stroke();
        if (pin === home) { c.beginPath(); c.arc(sx, sy, 8, 0, Math.PI * 2); c.lineWidth = 1; c.strokeStyle = colors.acc; c.globalAlpha = fade * 0.6; c.stroke(); }
        if (on) labels.push(pin);
      }
      // Labels for the active places, kept apart from each other.
      c.font = `500 12px ${colors.sans}`;
      c.textBaseline = 'middle';
      const placed = [];
      for (const pin of labels) {
        const text = placeName(pin.key), w = c.measureText(text).width + 14, h = 22;
        let x = pin.sx + 10, y = pin.sy - h / 2;
        if (x + w > W - 4) x = pin.sx - 10 - w;
        for (const r of placed) if (x < r.x + r.w && x + w > r.x && y < r.y + r.h && y + h > r.y) y = r.y + r.h + 3;
        placed.push({ x, y, w, h });
        c.globalAlpha = 0.92; c.fillStyle = colors.card;
        c.beginPath(); c.roundRect ? c.roundRect(x, y, w, h, 6) : c.rect(x, y, w, h); c.fill();
        c.globalAlpha = 1; c.lineWidth = 1; c.strokeStyle = colors.line; c.stroke();
        c.fillStyle = colors.ink; c.fillText(text, x + 7, y + h / 2 + 0.5);
      }
      c.globalAlpha = 1;
    }

    // Camera targets.
    let releaseTimer = 0;
    function focus(card) {
      clearTimeout(releaseTimer);
      const keys = (card.dataset.place || '').split(/\s+/).filter(k => pins.has(k));
      if (!keys.length) { release(); return; }
      active = new Set(keys);
      const vs = keys.map(k => pins.get(k).v);
      const mean = vs.reduce((m, v) => [m[0] + v[0], m[1] + v[1], m[2] + v[2]], [0, 0, 0]);
      const far = Math.max(...vs.map(v => angle(home.v, v)));
      let center, z;
      if (far < 22 * D) {
        const all = [...vs, home.v];
        const m = all.reduce((acc, v) => [acc[0] + v[0], acc[1] + v[1], acc[2] + v[2]], [0, 0, 0]);
        center = toLL(m);
        const cv = vec(center[0], center[1]);
        const spread = Math.max(...all.map(v => angle(cv, v))) / D;
        z = Math.max(1.45, Math.min(2.5, 2.7 - spread * 0.1));
      } else {
        const m = [mean[0] / vs.length + home.v[0], mean[1] / vs.length + home.v[1], mean[2] / vs.length + home.v[2]];
        center = toLL(m);
        z = far > 70 * D ? 0.98 : 1.15;
      }
      target = { lon: center[0], lat: Math.max(-50, Math.min(65, center[1])), zoom: z };
      vx = vy = 0;
      kick();
    }
    function release() {
      clearTimeout(releaseTimer);
      releaseTimer = setTimeout(() => { target = null; active = new Set(); idleAt = performance.now() + 600; kick(); }, 700);
    }
    function filter(shown) {
      for (const pin of pins.values()) pin.dim = !!shown && pin !== home && !pin.cards.some(c => shown.includes(c));
      kick();
    }

    // Pointer: drag to turn, hover or tap a pin for its pages.
    function pinsAt(x, y) {
      let best = null, bd = 15;
      for (const pin of pins.values()) {
        if (!pin.vis || !pin.cards.length) continue;
        const d = Math.hypot(pin.sx - x, pin.sy - y);
        if (d < bd) { bd = d; best = pin; }
      }
      if (!best) return null;
      return [...pins.values()].filter(p => p.vis && p.cards.length && Math.hypot(p.sx - best.sx, p.sy - best.sy) < 12);
    }
    function showTip(group, pinned) {
      tip.textContent = '';
      const b = document.createElement('b');
      b.textContent = group.map(pin => placeName(pin.key)).join(' · ');
      tip.append(b);
      for (const card of new Set(group.flatMap(pin => pin.cards))) {
        if (card.hidden) continue;
        const a = document.createElement('a');
        a.href = '#' + card.id;
        a.textContent = card.querySelector('h3').textContent;
        a.addEventListener('click', ev => { ev.preventDefault(); hideTip(); reveal(card); });
        tip.append(a);
      }
      const p = group[0];
      tip.style.left = Math.max(90, Math.min(W - 90, p.sx)) + 'px';
      tip.style.top = p.sy + 'px';
      tip.classList.add('show');
      tip.classList.toggle('pinned', !!pinned);
      pinnedTip = !!pinned;
    }
    function hideTip() { tip.classList.remove('show', 'pinned'); pinnedTip = false; }
    function reveal(card) {
      card.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
      card.classList.remove('flash'); void card.offsetWidth; card.classList.add('flash');
      setTimeout(() => card.focus({ preventScroll: true }), reduce ? 0 : 500);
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
        if (!dragging.moved && Math.hypot(x - dragging.sx, y - dragging.sy) > 4) {
          dragging.moved = true; canvas.setPointerCapture(e.pointerId); canvas.classList.add('dragging'); hideTip(); target = null;
        }
        if (dragging.moved) {
          const R = Math.min(W, H) / 2 * 0.9 * zoom, k = 180 / Math.PI / R;
          lon0 -= dx * k; lat0 = Math.max(-70, Math.min(80, lat0 + dy * k));
          const now = performance.now(), dtm = Math.max(1, now - dragging.t) / 1000;
          vx = vx * 0.6 + (dx * k / dtm) * 0.4; vy = vy * 0.6 + (dy * k / dtm) * 0.4;
          dragging.t = now; kick();
        }
        dragging.x = x; dragging.y = y;
        return;
      }
      if (e.pointerType !== 'mouse') return;
      const group = pinsAt(x, y);
      const same = group && hover && group.length === hover.length && group.every(p => hover.includes(p));
      if (!same) {
        hover = group;
        canvas.classList.toggle('on-pin', !!group);
        cards.forEach(c => c.classList.remove('is-lit'));
        if (group) { group.forEach(p => p.cards.forEach(c => c.classList.add('is-lit'))); showTip(group, false); idleAt = Infinity; }
        else { if (!pinnedTip) hideTip(); idleAt = performance.now() + 400; }
        kick();
      }
    });
    const end = e => {
      if (!dragging || dragging.id !== e.pointerId) return;
      const d = dragging;
      dragging = null;
      canvas.classList.remove('dragging');
      if (d.moved) { idleAt = performance.now() + 2500; kick(); return; }
      if (e.type === 'pointercancel') return;
      const group = pinsAt(...local(e));
      if (!group) { hideTip(); return; }
      if (d.type === 'mouse') {
        const first = group.flatMap(p => p.cards).find(c => !c.hidden);
        if (first) reveal(first);
      } else showTip(group, true);
    };
    canvas.addEventListener('pointerup', end);
    canvas.addEventListener('pointercancel', end);
    canvas.addEventListener('pointerleave', () => {
      if (hover) { hover = null; cards.forEach(c => c.classList.remove('is-lit')); canvas.classList.remove('on-pin'); if (!pinnedTip) hideTip(); idleAt = performance.now() + 400; kick(); }
    });
    document.addEventListener('pointerdown', e => { if (pinnedTip && !box.contains(e.target)) hideTip(); });

    return { focus, release, filter };
  })();

  const q = input && new URLSearchParams(location.search).get('q');
  if (q) { input.value = q; applySearch(q, false); }
  try { sessionStorage.setItem('hub-seen', '1'); } catch { /* fine */ }
})();
