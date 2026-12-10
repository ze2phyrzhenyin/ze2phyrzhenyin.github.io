/* 00-core.js */
// Animated explainers (page /animations/): the shared kit. Each scene file calls
// JA.register('name', (fig, kit) => {...}); the figure <figure class="anim" data-anim="name"> is filled when it
// comes near the screen. Text is given in both languages: kit.T('中文', 'français').
(() => {
  'use strict';
  const lang = (window.GP && window.GP.lang) || 'zh';
  // French typography: thin no-break space before ; : ? ! and no-break inside « »
  const typo = s => String(s).replace(/ ([;:?!])/g, '\u202f$1').replace(/« /g, '«\u00a0').replace(/ »/g, '\u00a0»');
  const T = (zh, fr) => (lang === 'fr' ? typo(fr) : zh);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const NS = 'http://www.w3.org/2000/svg';
  const SVG = new Set(['svg', 'path', 'g', 'circle', 'rect', 'line', 'polyline', 'polygon', 'text', 'defs', 'marker', 'tspan']);

  // h('div.a.b', {text, html, class, style: {}, onclick, attr: value}, ...children)
  function h(tag, props, ...kids) {
    const [t, ...cls] = tag.split('.');
    const el = SVG.has(t) ? document.createElementNS(NS, t) : document.createElement(t || 'div');
    if (cls.length) el.setAttribute('class', cls.join(' '));
    if (props) for (const [k, v] of Object.entries(props)) {
      if (v == null || v === false) continue;
      if (k === 'text') el.textContent = v;
      else if (k === 'html') el.innerHTML = v;
      else if (k === 'class') el.setAttribute('class', `${el.getAttribute('class') || ''} ${v}`.trim());
      else if (k === 'style' && typeof v === 'object') Object.assign(el.style, v);
      else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v === true ? '' : v);
    }
    for (const k of kids.flat(9)) if (k != null && k !== false) el.append(k.nodeType ? k : document.createTextNode(String(k)));
    return el;
  }
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  // rich text: {code} in the code font, **bold**, [[x]] a coloured key word
  const rich = s => esc(s).replace(/\{([^{}]*)\}/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/\[\[([^\]]+)\]\]/g, '<em class="a-key">$1</em>');
  const wait = ms => new Promise(r => setTimeout(r, reduce ? 0 : ms));
  const restart = (el, cls) => { el.classList.remove(cls); void el.getBoundingClientRect(); el.classList.add(cls); };

  // Java colouring, same classes as the static code blocks
  const KW = new Set(('abstract boolean break byte case catch char class continue default do double else enum extends final finally float for '
    + 'if implements import instanceof int interface long new null package private protected public record return short static super switch '
    + 'this throw throws true false try var void while yield').split(' '));
  function java(src) {
    const re = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\\n])*")|('(?:\\.|[^'\\\n])+')|(@\w+)|(\b\d[\d_]*(?:\.\d+)?[dDfFlL]?\b)|(\b[A-Za-z_]\w*\b)/g;
    let out = '', last = 0, m;
    while ((m = re.exec(src))) {
      out += esc(src.slice(last, m.index));
      const [t, com, str, ch, ann, num, id] = m;
      if (com) out += `<span class="c">${esc(t)}</span>`;
      else if (str || ch) out += `<span class="s">${esc(t)}</span>`;
      else if (ann) out += `<span class="a">${esc(t)}</span>`;
      else if (num) out += `<span class="n">${esc(t)}</span>`;
      else if (KW.has(id)) out += `<span class="k">${t}</span>`;
      else if (/^[A-Z]/.test(id)) out += `<span class="t">${t}</span>`;
      else out += t;
      last = m.index + t.length;
    }
    return out + esc(src.slice(last));
  }

  // A code listing whose lines can be lit: code(src).focus(2) / focus('text of a line') / focus([1, 2]) / focus(null)
  function code(src, opt = {}) {
    const lines = src.replace(/^\n+|\s+$/g, '').split('\n');
    const pre = h('pre.a-code', {lang: 'en', translate: 'no', class: opt.class});
    const c = h('code');
    pre.append(c);
    const els = lines.map(l => { const s = h('span.ln'); s.innerHTML = java(l) || ' '; c.append(s); return s; });
    const idx = w => {
      if (typeof w === 'number') return w;
      const all = lines.map((l, i) => (l.includes(w) ? i : -1)).filter(i => i >= 0);
      if (all.length !== 1) console.warn('code line not found once:', w);
      return all[0] ?? -1;
    };
    const api = {
      el: pre, lines: els,
      focus(w, cls = 'on') {
        for (const e of els) e.classList.remove('on', 'err', 'ok');
        if (w == null) return api;
        const list = (Array.isArray(w) ? w : [w]).map(idx).filter(i => i >= 0);
        list.forEach(i => els[i].classList.add(cls));
        const first = els[list[0]];
        if (first && pre.scrollHeight > pre.clientHeight + 2) {
          const top = first.offsetTop - pre.clientHeight / 3;
          pre.scrollTo({top: Math.max(0, top), behavior: reduce ? 'auto' : 'smooth'});
        }
        return api;
      },
      set(src2) { c.innerHTML = ''; return code(src2, opt); },
    };
    return api;
  }

  // Step player. steps: [{say: '中文' | {zh, fr} ...}], render(step, i, dir). Returns {go, i}.
  function player(fig, steps, render, opt = {}) {
    const say = h('p.a-say', {'aria-live': 'polite'});
    const reset = h('button.a-b', {type: 'button', text: T('重来', 'Reprendre')});
    const prev = h('button.a-b', {type: 'button', text: T('上一步', 'Précédent')});
    const next = h('button.a-b.a-main', {type: 'button', text: T('下一步', 'Suivant')});
    const auto = h('button.a-b', {type: 'button', text: T('自动播放', 'Lecture auto'), 'aria-pressed': 'false'});
    const dots = h('div.a-dots');
    const cnt = h('span.a-cnt');
    const bar = h('div.a-ctl', null, reset, prev, next, auto, cnt);
    let i = -1, timer = null;
    steps.forEach((s, k) => dots.append(h('button.a-dot', {type: 'button', 'aria-label': `${k + 1}`, onclick: () => { stop(); go(k); }})));
    function go(n) {
      n = Math.max(0, Math.min(steps.length - 1, n));
      const dir = n >= i ? 1 : -1;
      i = n;
      const s = steps[i];
      say.innerHTML = rich(typeof s.say === 'object' ? s.say[lang] || s.say.zh : s.say || '');
      restart(say, 'in');
      render(s, i, dir);
      prev.disabled = i === 0; next.disabled = i === steps.length - 1;
      cnt.textContent = `${i + 1} / ${steps.length}`;
      [...dots.children].forEach((d, k) => { d.classList.toggle('on', k === i); d.classList.toggle('done', k < i); });
      if (i === steps.length - 1) stop();
    }
    function stop() { clearInterval(timer); timer = null; auto.setAttribute('aria-pressed', 'false'); auto.textContent = T('自动播放', 'Lecture auto'); }
    reset.onclick = () => { stop(); go(0); };
    prev.onclick = () => { stop(); go(i - 1); };
    next.onclick = () => { stop(); go(i + 1); };
    auto.onclick = () => {
      if (timer) return stop();
      if (i === steps.length - 1) go(0);
      auto.setAttribute('aria-pressed', 'true'); auto.textContent = T('暂停', 'Pause');
      timer = setInterval(() => go(i + 1), opt.every || 2600);
    };
    fig.addEventListener('keydown', e => {
      if (!bar.isConnected || e.target.closest('input,select,textarea')) return;
      if (e.key === 'ArrowRight') { e.preventDefault(); stop(); go(i + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); stop(); go(i - 1); }
    });
    return {say, bar, dots, go, stop, get i() { return i; }, get n() { return steps.length; }};
  }

  // Arrows drawn over a positioned container, between two elements; they follow the boxes while they move.
  function arrows(host) {
    const id = uid++;
    const svg = h('svg.a-arrows', {'aria-hidden': 'true'});
    const defs = h('defs');
    for (const k of ['', 'red', 'green', 'muted', 'amber']) {
      defs.append(h('marker', {id: `ah${k}-${id}`, viewBox: '0 0 10 10', refX: 8.5, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto-start-reverse'},
        h('path', {d: 'M0,1 L9,5 L0,9 z', class: `a-head ${k}`})));
    }
    svg.append(defs);
    host.append(svg);
    const links = new Map();
    let raf = 0, until = 0;
    function pathFor(a, b, o) {
      const H = host.getBoundingClientRect();
      const ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect();
      if (!ra.width || !rb.width) return '';
      let x1, y1, x2, y2;
      const side = o.side || 'auto';
      if (side === 'down' || (side === 'auto' && rb.top > ra.bottom + 8 && Math.abs((rb.left + rb.right) / 2 - (ra.left + ra.right) / 2) < rb.width)) {
        x1 = (ra.left + ra.right) / 2 - H.left; y1 = ra.bottom - H.top;
        x2 = Math.min(Math.max(x1 + H.left, rb.left + 10), rb.right - 10) - H.left; y2 = rb.top - H.top - 2;
        const dy = Math.max(20, (y2 - y1) / 2);
        return `M${x1},${y1} C${x1},${y1 + dy} ${x2},${y2 - dy} ${x2},${y2}`;
      }
      const right = (rb.left + rb.right) / 2 >= (ra.left + ra.right) / 2;
      x1 = (right ? ra.right : ra.left) - H.left - (right ? 4 : -4); y1 = (ra.top + ra.bottom) / 2 - H.top;
      x2 = (right ? rb.left - 2 : rb.right + 2) - H.left;
      y2 = Math.min(Math.max(y1 + H.top, rb.top + 12), rb.bottom - 12) - H.top;
      if (rb.height < 28) y2 = (rb.top + rb.bottom) / 2 - H.top;
      const dx = Math.max(24, Math.abs(x2 - x1) / 2) * (right ? 1 : -1);
      return `M${x1},${y1} C${x1 + dx},${y1} ${x2 - dx},${y2} ${x2},${y2}`;
    }
    function draw() {
      for (const L of links.values()) {
        const d = pathFor(L.a, L.b, L.o);
        L.p.setAttribute('d', d);
        if (L.fresh && d) {
          L.fresh = false;
          if (!reduce) {
            const len = L.p.getTotalLength();
            L.p.style.transition = 'none';
            L.p.style.strokeDasharray = `${len} ${len}`; L.p.style.strokeDashoffset = len;
            L.p.getBoundingClientRect();
            L.p.style.transition = 'stroke-dashoffset .55s ease';
            L.p.style.strokeDashoffset = 0;
            setTimeout(() => { L.p.style.strokeDasharray = L.o.dash ? '5 4' : ''; }, 600);
          }
        }
      }
    }
    function loop() { draw(); if (performance.now() < until) raf = requestAnimationFrame(loop); else raf = 0; }
    const api = {
      svg,
      // link(key, fromEl, toEl, {cls: 'red'|'green'|'muted'|'amber', dash, side: 'auto'|'down'})
      link(key, a, b, o = {}) {
        let L = links.get(key);
        if (L && (L.a !== a || L.b !== b || L.cls !== (o.cls || ''))) { L.p.remove(); links.delete(key); L = null; }
        if (!L) {
          const p = h('path', {class: `a-arrow ${o.cls || ''}`, 'marker-end': `url(#ah${o.cls || ''}-${id})`});
          if (o.dash) p.style.strokeDasharray = '5 4';
          svg.append(p);
          L = {p, a, b, o, cls: o.cls || '', fresh: true};
          links.set(key, L);
        }
        return api;
      },
      keep(keys) { for (const [k, L] of links) if (!keys.has(k)) { L.p.remove(); links.delete(k); } return api; },
      clear() { for (const L of links.values()) L.p.remove(); links.clear(); return api; },
      follow(ms = 750) { until = performance.now() + ms; if (!raf) raf = requestAnimationFrame(loop); return api; },
      draw,
    };
    new ResizeObserver(() => draw()).observe(host);
    return api;
  }
  let uid = 1;

  // FLIP: rects = measure(els); …change the DOM…; flip(rects)
  const measure = els => new Map([...els].map(e => [e, e.getBoundingClientRect()]));
  function flip(rects, ms = 450) {
    if (reduce) return;
    for (const [e, r] of rects) {
      if (!e.isConnected) continue;
      const n = e.getBoundingClientRect();
      const dx = r.left - n.left, dy = r.top - n.top;
      if (Math.abs(dx) < 1 && Math.abs(dy) < 1) continue;
      e.animate([{transform: `translate(${dx}px,${dy}px)`}, {transform: 'none'}], {duration: ms, easing: 'cubic-bezier(.2,.7,.2,1)'});
    }
  }

  // Memory picture: variables (stack frames) on the left, objects (heap) on the right, references as arrows.
  // state = {frames: [{id, name, vars: [{n, t, v | ref}]}], objs: [{id, cls, fields: [{n, v | ref}], born, note, lock}],
  //          statics: [{cls, fields: [{n, v}]}], hi: [keys], bad: [keys], gc: false}
  // keys: var 'frame.n', field 'obj.n', object 'obj', static field 'Cls.n'
  function memory(host, opt = {}) {
    const wrap = h('div.a-mem');
    const left = h('div.a-col', null, h('p.a-colh', {text: opt.leftTitle || T('变量', 'Variables')}));
    const right = h('div.a-col', null, h('p.a-colh', {text: opt.rightTitle || T('对象（在堆里）', 'Objets (dans le tas)')}));
    const stack = h('div.a-stack'), statics = h('div.a-statics'), heap = h('div.a-heap');
    left.append(stack); right.append(statics, heap);
    wrap.append(left, right);
    host.append(wrap);
    const ar = arrows(wrap);
    const els = new Map(); // key -> element (frames 'F:id', objs 'O:id', slots by key)
    const cell = (key, f) => {
      const row = h('div.a-row', {'data-k': key}, h('span.a-n', null, f.t ? h('span.a-t', {text: f.t + ' '}) : null, f.n), h('span.a-v'));
      return row;
    };
    function setVal(row, f) {
      const v = row.querySelector('.a-v');
      const val = f.ref !== undefined ? (f.ref === null ? 'null' : '•') : String(f.v);
      const kind = f.ref !== undefined ? (f.ref === null ? 'null' : 'ref') : 'val';
      if (v.dataset.v !== val + kind) {
        const had = v.dataset.v !== undefined;
        v.dataset.v = val + kind;
        v.className = `a-v ${kind}`;
        v.textContent = kind === 'ref' ? '' : val;
        if (kind === 'ref') v.append(h('span.a-dotref'));
        if (had) restart(row, 'chg');
      }
      row.classList.toggle('final', !!f.final);
    }
    function syncList(parent, items, keyOf, make, update) {
      const want = items.map(keyOf);
      const have = new Map([...parent.children].filter(c => c.dataset.key).map(c => [c.dataset.key, c]));
      for (const [k, el] of have) if (!want.includes(k) && !el.classList.contains('leave')) {
        el.classList.add('leave');
        if (reduce) el.remove(); else setTimeout(() => el.remove(), 380);
      }
      let prevEl = null;
      items.forEach((it, i) => {
        const k = want[i];
        let el = have.get(k);
        if (!el || el.classList.contains('leave')) { el = make(it); el.dataset.key = k; el.classList.add('enter'); setTimeout(() => el.classList.remove('enter'), 500); }
        update(el, it);
        const after = prevEl ? prevEl.nextSibling : parent.firstChild;
        if (el !== after) parent.insertBefore(el, after);
        prevEl = el;
      });
    }
    function render(s) {
      const movers = measure(wrap.querySelectorAll('.a-frame,.a-obj,.a-sbox'));
      const fields = [];
      // statics
      syncList(statics, s.statics || [], x => 'S:' + x.cls,
        x => h('div.a-sbox', null, h('p.a-oh', null, h('span.a-k', {text: 'class '}), x.cls, h('span.a-st', {text: x.tag ?? ' static'})), h('div.a-rows')),
        (el, x) => {
          syncList(el.querySelector('.a-rows'), x.fields, f => x.cls + '.' + f.n, f => cell(x.cls + '.' + f.n, f), (r, f) => { setVal(r, f); fields.push([x.cls + '.' + f.n, r, f]); });
          els.set('S:' + x.cls, el);
        });
      // frames
      syncList(stack, s.frames || [], x => 'F:' + x.id,
        x => h('div.a-frame', null, h('p.a-fh'), h('div.a-rows')),
        (el, x) => {
          el.querySelector('.a-fh').textContent = x.name;
          syncList(el.querySelector('.a-rows'), x.vars, f => x.id + '.' + f.n, f => cell(x.id + '.' + f.n, f), (r, f) => { setVal(r, f); fields.push([x.id + '.' + f.n, r, f]); });
          el.classList.toggle('top', x === s.frames[s.frames.length - 1] && s.frames.length > 1);
          els.set('F:' + x.id, el);
        });
      // objects
      syncList(heap, s.objs || [], x => 'O:' + x.id,
        x => h('div.a-obj', null, h('p.a-oh'), h('div.a-rows'), h('p.a-note')),
        (el, x) => {
          const head = el.querySelector('.a-oh');
          head.innerHTML = '';
          head.append(h('span.a-cls', {text: x.cls}));
          if (x.lock) head.append(h('span.a-lock', {text: x.lock}));
          syncList(el.querySelector('.a-rows'), x.fields || [], f => x.id + '.' + f.n, f => cell(x.id + '.' + f.n, f), (r, f) => { setVal(r, f); fields.push([x.id + '.' + f.n, r, f]); });
          el.querySelector('.a-note').textContent = x.note || '';
          el.classList.toggle('imm', !!x.imm);
          els.set('O:' + x.id, el);
          if (x.born && el.classList.contains('enter') && !reduce) {
            const from = wrap.querySelector(`[data-key="S:${x.born}"]`) || wrap.querySelector(`[data-key="O:${x.born}"]`);
            if (from) {
              const a = from.getBoundingClientRect(), b = el.getBoundingClientRect();
              el.animate([{transform: `translate(${a.left - b.left}px,${a.top - b.top}px) scale(.4)`, opacity: 0}, {transform: 'none', opacity: 1}], {duration: 650, easing: 'cubic-bezier(.2,.8,.2,1)'});
            }
          }
        });
      // reachability: objects nobody points to are greyed and labelled
      const live = new Set();
      const refsFrom = new Map();
      for (const o of s.objs || []) refsFrom.set(o.id, (o.fields || []).filter(f => f.ref).map(f => f.ref));
      const visit = id => { if (!id || live.has(id)) return; live.add(id); (refsFrom.get(id) || []).forEach(visit); };
      for (const f of s.frames || []) for (const v of f.vars) visit(v.ref);
      for (const c of s.statics || []) for (const v of c.fields) visit(v.ref);
      for (const o of s.objs || []) {
        const el = els.get('O:' + o.id);
        const dead = s.gc !== false && !live.has(o.id);
        el.classList.toggle('dead', dead);
        if (dead && !o.note) el.querySelector('.a-note').textContent = T('没有变量指向它了：等着被垃圾回收', 'Plus aucune référence : le ramasse-miettes le libérera');
      }
      // highlight
      wrap.querySelectorAll('.hi,.bad').forEach(e => e.classList.remove('hi', 'bad'));
      const find = k => wrap.querySelector(`[data-k="${k}"]`) || wrap.querySelector(`[data-key="O:${k}"]`) || wrap.querySelector(`[data-key="F:${k}"]`) || wrap.querySelector(`[data-key="S:${k}"]`);
      for (const k of s.hi || []) find(k)?.classList.add('hi');
      for (const k of s.bad || []) find(k)?.classList.add('bad');
      // arrows
      const keys = new Set();
      for (const [k, row, f] of fields) {
        if (!f.ref) continue;
        const to = wrap.querySelector(`[data-key="O:${f.ref}"]`);
        if (!to) continue;
        keys.add(k);
        ar.link(k, row.querySelector('.a-v'), to, {cls: (s.bad || []).includes(k) ? 'red' : (s.hi || []).includes(k) ? 'amber' : ''});
      }
      ar.keep(keys);
      flip(movers);
      ar.follow(800);
    }
    return {el: wrap, render, arrows: ar};
  }

  // Standard frame of a scene: how-to line, code beside the stage, narration, controls.
  // layout(fig, {how, code, stage}) -> {how, codeBox, stage, foot}
  function layout(fig, o = {}) {
    fig.innerHTML = '';
    const how = h('p.a-how', {html: rich(o.how || T('点「下一步」一步一步看，也可以用键盘的左右方向键。', 'Avancez avec « Suivant », ou avec les flèches du clavier.'))});
    const body = h('div.a-body' + (o.code ? '' : '.solo'));
    const codeBox = h('div.a-codebox');
    const stage = h('div.a-stage');
    if (o.code) body.append(codeBox);
    body.append(stage);
    const foot = h('div.a-foot');
    fig.append(how, body, foot);
    if (!fig.hasAttribute('tabindex')) fig.tabIndex = -1;
    return {how, body, codeBox, stage, foot};
  }

  // A row of toggle buttons: seg([{k, label}], current, onchange)
  function seg(items, cur, on, label) {
    const box = h('div.a-seg', {role: 'group', 'aria-label': label || ''});
    const paint = () => [...box.children].forEach(b => b.setAttribute('aria-pressed', String(b.dataset.k === cur)));
    for (const it of items) box.append(h('button.a-b', {type: 'button', 'data-k': it.k, html: rich(it.label), onclick: () => { cur = it.k; paint(); on(cur); }}));
    paint();
    return box;
  }

  // A pill over the stage: banner(stage) -> show(text, 'bad'|'ok'|'info') / hide()
  function banner(stage) {
    const b = h('div.a-banner', {role: 'status'});
    const slot = h('div.a-bslot', null, b);
    stage.prepend(slot);
    return {el: b, show(t, k = 'info') { slot.classList.add('on'); b.className = `a-banner ${k} show`; b.innerHTML = rich(t); }, hide() { slot.classList.remove('on'); b.classList.remove('show'); }};
  }

  const scenes = {};
  const JA = {lang, T, h, rich, esc, java, code, player, arrows, memory, layout, seg, banner, wait, restart, measure, flip, reduce,
    register(name, fn) { scenes[name] = fn; }};
  window.JA = JA;

  function boot() {
    const figs = [...document.querySelectorAll('figure.anim[data-anim]')];
    const start = fig => {
      if (fig.dataset.ready) return;
      fig.dataset.ready = '1';
      const fn = scenes[fig.dataset.anim];
      if (!fn) { console.error('no scene', fig.dataset.anim); return; }
      try { fn(fig, JA); fig.classList.add('ready'); } catch (e) { console.error(e); }
    };
    if (!('IntersectionObserver' in window)) return figs.forEach(start);
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); start(e.target); } }), {rootMargin: '600px 0px'});
    figs.forEach(f => io.observe(f));
    // a link to a section starts that scene at once
    if (location.hash) { const f = document.querySelector(location.hash)?.nextElementSibling; if (f?.matches?.('figure.anim')) start(f); }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else setTimeout(boot);
})();

/* 10-objet.js */
// Classe, objet, référence: new, the constructor filling the fields, two variables on one object, null, garbage,
// and the default constructor that disappears.
JA.register('objet', (fig, {T, code, player, memory, layout, banner}) => {
  const src = `public class Etudiant {
    private String nom;
    private int age;

    public Etudiant(String nom, int age) {
        this.nom = nom;
        this.age = age;
    }
    public void setAge(int age) { this.age = age; }
}

Etudiant a = new Etudiant("Lina", 20);
Etudiant b = a;
b.setAge(21);
Etudiant c = new Etudiant("Lina", 21);
a = null;
b = c;
Etudiant d = new Etudiant();`;
  const L = layout(fig, {code: true});
  const cd = code(src, {class: 'dim'});
  L.codeBox.append(cd.el);
  const mem = memory(L.stage, {rightTitle: T('类和对象', 'Classe et objets')});
  const ban = banner(L.stage);
  const cls = {cls: 'Etudiant', tag: T(' 模板', ' modèle'), fields: [{n: 'nom', t: 'String', v: '…'}, {n: 'age', t: 'int', v: '…'}]};
  const o1 = (nom, age) => ({id: 'o1', cls: 'Etudiant', born: 'Etudiant', fields: [{n: 'nom', v: nom}, {n: 'age', v: age}]});
  const o2 = {id: 'o2', cls: 'Etudiant', born: 'Etudiant', fields: [{n: 'nom', v: '"Lina"'}, {n: 'age', v: 21}]};
  const main = vars => ({id: 'main', name: 'main', vars});
  const ctor = (nom, age) => ({id: 'ctor', name: 'Etudiant(…)', vars: [{n: 'this', ref: 'o1'}, {n: 'nom', v: nom}, {n: 'age', v: age}]});
  const A = {n: 'a', t: 'Etudiant', ref: 'o1'}, B = {n: 'b', t: 'Etudiant', ref: 'o1'};
  const steps = [
    {at: [0, 1, 2, 9], s: {statics: [cls], frames: [main([])], hi: ['S:Etudiant'] },
      say: T('**类是模板**：它只说明每个 Etudiant 有一个 {nom} 和一个 {age}。现在内存里还没有任何对象。', '**La classe est un modèle** : elle dit seulement que chaque Etudiant a un {nom} et un {age}. Aucun objet n\'existe encore.')},
    {at: 'Etudiant a = new', s: {statics: [cls], frames: [main([])], objs: [o1('null', 0)], hi: ['o1']},
      say: T('{new} 先在堆里**分配一个新对象**，属性先放默认值：引用是 {null}，{int} 是 {0}。', '{new} **réserve un objet** dans le tas ; les propriétés ont d\'abord leur valeur par défaut : {null}, {0}.')},
    {at: 'this.nom = nom;', s: {statics: [cls], frames: [main([]), ctor('"Lina"', 20)], objs: [o1('"Lina"', 0)], hi: ['o1.nom', 'ctor.this']},
      say: T('然后执行**构造器**。{this} 指向刚分配的那个对象；{this.nom = nom} 把参数抄进属性。', 'Puis le **constructeur** s\'exécute. {this} désigne l\'objet qui vient d\'être réservé ; {this.nom = nom} copie le paramètre dans la propriété.')},
    {at: 6, s: {statics: [cls], frames: [main([]), ctor('"Lina"', 20)], objs: [o1('"Lina"', 20)], hi: ['o1.age']},
      say: T('构造器的工作就是**初始化**：它没有返回类型，连 {void} 都不写。', 'Le constructeur **initialise** l\'objet : il n\'a pas de type de retour, pas même {void}.')},
    {at: 'Etudiant a = new', s: {statics: [cls], frames: [main([A])], objs: [o1('"Lina"', 20)], hi: ['main.a']},
      say: T('构造器结束，{new} 的结果是一个**引用**，存进变量 {a}。箭头就是引用：{a} 里放的不是对象本身。', 'Le constructeur a fini ; {new} rend une **référence**, rangée dans {a}. La flèche est la référence : {a} ne contient pas l\'objet.')},
    {at: 'Etudiant b = a;', s: {statics: [cls], frames: [main([A, B])], objs: [o1('"Lina"', 20)], hi: ['main.b', 'o1']},
      say: T('{b = a} 只复制**引用**：现在两支箭头指向**同一个对象**，堆里还是只有一个 Etudiant。', '{b = a} copie la **référence** : deux flèches vers **le même objet**. Il n\'y a toujours qu\'un Etudiant.')},
    {at: 'b.setAge(21);', s: {statics: [cls], frames: [main([A, B]), {id: 'set', name: 'setAge(…)', vars: [{n: 'this', ref: 'o1'}, {n: 'age', v: 21}]}], objs: [o1('"Lina"', 21)], hi: ['o1.age', 'set.this']},
      say: T('调用方法时，{this} 就是点号前面那个对象。通过 {b} 改了 {age}……', 'Dans une méthode, {this} est l\'objet avant le point. On change {age} en passant par {b}…')},
    {at: 'b.setAge(21);', s: {statics: [cls], frames: [main([A, B])], objs: [o1('"Lina"', 21)], hi: ['main.a', 'o1.age']},
      say: T('……从 {a} 看也是 21，因为 {a} 和 {b} 是同一个对象的两个名字。', '… et {a} voit aussi 21 : {a} et {b} sont deux noms du même objet.')},
    {at: 'Etudiant c = new', s: {statics: [cls], frames: [main([A, B, {n: 'c', t: 'Etudiant', ref: 'o2'}])], objs: [o1('"Lina"', 21), o2], hi: ['o2']},
      say: T('又一个 {new}：**另一个对象**。内容和第一个完全一样，但它是第二个对象，{a == c} 是 {false}。', 'Un autre {new} : **un deuxième objet**. Même contenu, mais un autre objet : {a == c} vaut {false}.')},
    {at: 'a = null;', s: {statics: [cls], frames: [main([{n: 'a', t: 'Etudiant', ref: null}, B, {n: 'c', t: 'Etudiant', ref: 'o2'}])], objs: [o1('"Lina"', 21), o2], hi: ['main.a']},
      say: T('{a = null}：{a} 不再指向任何对象。这时再写 {a.setAge(3)}，运行时会抛 {NullPointerException}。对象还在，{b} 还指着它。', '{a = null} : {a} ne désigne plus rien ; {a.setAge(3)} lèverait {NullPointerException}. L\'objet existe toujours, {b} le désigne.')},
    {at: 'b = c;', s: {statics: [cls], frames: [main([{n: 'a', t: 'Etudiant', ref: null}, {n: 'b', t: 'Etudiant', ref: 'o2'}, {n: 'c', t: 'Etudiant', ref: 'o2'}])], objs: [o1('"Lina"', 21), o2], hi: ['main.b']},
      say: T('{b = c} 之后，第一个对象**没有任何变量指向它**了：程序再也拿不到它，垃圾回收器会把它收走。', 'Après {b = c}, plus aucune variable ne désigne le premier objet : le **ramasse-miettes** le libérera.')},
    {at: 'Etudiant d = new Etudiant();', err: true, s: {statics: [cls], frames: [main([{n: 'a', t: 'Etudiant', ref: null}, {n: 'b', t: 'Etudiant', ref: 'o2'}, {n: 'c', t: 'Etudiant', ref: 'o2'}])], objs: [o2], hi: ['S:Etudiant']},
      ban: T('编译错误：没有 Etudiant() 这个构造器', 'Erreur de compilation : pas de constructeur Etudiant()'),
      say: T('类里**写了**一个带参数的构造器，编译器就**不再提供默认构造器**，{new Etudiant()} 编译不过。只有一个构造器都没写时，编译器才补一个无参的默认构造器。', 'La classe **déclare** un constructeur avec paramètres : il n\'y a **plus de constructeur par défaut**, {new Etudiant()} ne compile pas. Java n\'en fournit un que si la classe n\'en déclare aucun.')},
  ];
  const P = player(fig, steps, st => {
    cd.focus(st.at, st.err ? 'err' : 'on');
    mem.render(st.s);
    if (st.ban) ban.show(st.ban, 'bad'); else ban.hide();
  });
  L.foot.append(P.say, P.dots, P.bar);
  P.go(0);
});

/* 12-valeur.js */
// Passage par valeur: an int is copied; a reference is copied (the object is shared); reassigning the parameter
// leaves the caller's variable alone.
JA.register('valeur', (fig, {T, code, player, memory, layout, banner}) => {
  const src = `static void changerInt(int n) {
    n = 99;
}
static void changerAge(Etudiant e) {
    e.setAge(99);
}
static void remplacer(Etudiant e) {
    e = new Etudiant("Max", 30);
}

int x = 5;
Etudiant lina = new Etudiant("Lina", 20);
changerInt(x);
changerAge(lina);
remplacer(lina);`;
  const L = layout(fig, {code: true});
  const cd = code(src, {class: 'dim'});
  L.codeBox.append(cd.el);
  const mem = memory(L.stage);
  const ban = banner(L.stage);
  const lina = age => ({id: 'o1', cls: 'Etudiant', fields: [{n: 'nom', v: '"Lina"'}, {n: 'age', v: age}]});
  const max = {id: 'o2', cls: 'Etudiant', fields: [{n: 'nom', v: '"Max"'}, {n: 'age', v: 30}]};
  const X = {n: 'x', t: 'int', v: 5}, LI = {n: 'lina', t: 'Etudiant', ref: 'o1'};
  const main = {id: 'main', name: 'main', vars: [X, LI]};
  const fr = (id, name, vars) => ({id, name, vars});
  const steps = [
    {at: [11, 12], s: {frames: [main], objs: [lina(20)]},
      say: T('两个变量：{x} 里直接放着数 5；{lina} 里放的是一个**引用**，指向堆里的对象。', 'Deux variables : {x} contient le nombre 5 ; {lina} contient une **référence** vers un objet du tas.')},
    {at: 'changerInt(x);', s: {frames: [main, fr('f1', 'changerInt', [{n: 'n', t: 'int', v: 5}])], objs: [lina(20)], hi: ['main.x', 'f1.n']},
      ban: T('实参 x 的值被复制进形参 n', 'La valeur de l\'argument x est copiée dans le paramètre n'),
      say: T('调用时，**实参** {x} 的**值**被复制进**形参** {n}。{n} 是方法自己的变量，和 {x} 是两个格子。', 'À l\'appel, la **valeur** de l\'**argument** {x} est copiée dans le **paramètre** {n}. {n} est une variable de la méthode, une autre case que {x}.')},
    {at: '    n = 99;', s: {frames: [main, fr('f1', 'changerInt', [{n: 'n', t: 'int', v: 99}])], objs: [lina(20)], hi: ['f1.n']},
      say: T('{n = 99} 只改了方法里的那一格。', '{n = 99} ne change que la case de la méthode.')},
    {at: 'changerInt(x);', s: {frames: [main], objs: [lina(20)], hi: ['main.x']},
      say: T('方法返回，它的变量一起消失。{x} 还是 **5**。', 'La méthode se termine, ses variables disparaissent. {x} vaut toujours **5**.')},
    {at: 'changerAge(lina);', s: {frames: [main, fr('f2', 'changerAge', [{n: 'e', t: 'Etudiant', ref: 'o1'}])], objs: [lina(20)], hi: ['f2.e', 'main.lina']},
      ban: T('复制的是引用：两支箭头，一个对象', 'On copie la référence : deux flèches, un seul objet'),
      say: T('这次实参是 {lina}。复制的还是**值**，只不过这个值是**引用**：{e} 和 {lina} 指向同一个对象。', 'Cette fois l\'argument est {lina}. On copie toujours la **valeur**, mais cette valeur est une **référence** : {e} et {lina} désignent le même objet.')},
    {at: '    e.setAge(99);', s: {frames: [main, fr('f2', 'changerAge', [{n: 'e', t: 'Etudiant', ref: 'o1'}])], objs: [lina(99)], hi: ['o1.age']},
      say: T('{e.setAge(99)} 顺着箭头改了**对象**。', '{e.setAge(99)} suit la flèche et modifie **l\'objet**.')},
    {at: 'changerAge(lina);', s: {frames: [main], objs: [lina(99)], hi: ['main.lina', 'o1.age']},
      say: T('方法返回后，从 {lina} 看过去 {age} 是 99：对象是共享的，方法能改它。', 'Après le retour, {lina} voit {age} à 99 : l\'objet est partagé, la méthode peut le modifier.')},
    {at: 'remplacer(lina);', s: {frames: [main, fr('f3', 'remplacer', [{n: 'e', t: 'Etudiant', ref: 'o1'}])], objs: [lina(99)], hi: ['f3.e']},
      say: T('第三个方法：{e} 又拿到一份引用的拷贝。', 'Troisième méthode : {e} reçoit à nouveau une copie de la référence.')},
    {at: '    e = new Etudiant("Max", 30);', s: {frames: [main, fr('f3', 'remplacer', [{n: 'e', t: 'Etudiant', ref: 'o2'}])], objs: [lina(99), max], hi: ['f3.e', 'main.lina']},
      say: T('{e = new …} 让**形参** {e} 指向一个新对象。{lina} 的箭头一动不动。', '{e = new …} fait pointer le **paramètre** {e} vers un nouvel objet. La flèche de {lina} ne bouge pas.')},
    {at: 'remplacer(lina);', s: {frames: [main], objs: [lina(99), max], hi: ['main.lina']},
      ban: T('调用者的变量没变', 'La variable de l\'appelant n\'a pas changé'),
      say: T('方法返回：{lina} 还指着 Lina，Max 没人引用了。**Java 只按值传递**：方法能改对象，改不了调用者的变量。', 'Retour : {lina} désigne toujours Lina, Max n\'est plus référencé. **Java passe tout par valeur** : une méthode peut modifier l\'objet, pas la variable de l\'appelant.')},
  ];
  const P = player(fig, steps, st => {
    cd.focus(st.at);
    mem.render(st.s);
    if (st.ban) ban.show(st.ban, 'info'); else ban.hide();
  });
  L.foot.append(P.say, P.dots, P.bar);
  P.go(0);
});

/* 14-static.js */
// Membres d'instance et membres static: one counter in the class, one nom/numero per object; a static method has no this.
JA.register('static', (fig, {T, code, player, memory, layout, banner}) => {
  const src = `public class Etudiant {
    private static int compteur = 0;
    private String nom;
    private int numero;

    public Etudiant(String nom) {
        this.nom = nom;
        compteur++;
        this.numero = compteur;
    }
    public static int getCompteur() { return compteur; }
    public static String getNom() { return this.nom; }
}

Etudiant a = new Etudiant("Lina");
Etudiant b = new Etudiant("Max");
Etudiant c = new Etudiant("Zoé");
int n = Etudiant.getCompteur();`;
  const L = layout(fig, {code: true});
  const cd = code(src, {class: 'dim'});
  L.codeBox.append(cd.el);
  const mem = memory(L.stage, {rightTitle: T('类和对象', 'Classe et objets')});
  const ban = banner(L.stage);
  const S = k => ({cls: 'Etudiant', fields: [{n: 'compteur', t: 'int', v: k}]});
  const O = (id, nom, num) => ({id, cls: 'Etudiant', born: 'Etudiant', fields: [{n: 'nom', v: `"${nom}"`}, {n: 'numero', v: num}]});
  const v = (n, ref) => ({n, t: 'Etudiant', ref});
  const ctor = (nom, id) => ({id: 'ctor' + id, name: 'Etudiant(…)', vars: [{n: 'this', ref: id}, {n: 'nom', v: `"${nom}"`}]});
  const steps = [
    {at: 'private static int compteur = 0;', s: {statics: [S(0)], frames: [{id: 'main', name: 'main', vars: []}], hi: ['Etudiant.compteur']},
      say: T('{static} 属性属于**类**：只有一份，第一个对象出现之前它就在了。', 'Une propriété {static} appartient à **la classe** : il n\'y en a qu\'une, elle existe avant le premier objet.')},
    {at: 'this.nom = nom;', s: {statics: [S(0)], frames: [{id: 'main', name: 'main', vars: []}, ctor('Lina', 'o1')], objs: [O('o1', 'Lina', 0)], hi: ['o1.nom']},
      say: T('{new} 造出第一个对象。{nom} 和 {numero} 是**实例属性**：放在对象里面。', '{new} crée le premier objet. {nom} et {numero} sont des **propriétés d\'instance** : elles sont dans l\'objet.')},
    {at: '        compteur++;', s: {statics: [S(1)], frames: [{id: 'main', name: 'main', vars: []}, ctor('Lina', 'o1')], objs: [O('o1', 'Lina', 0)], hi: ['Etudiant.compteur']},
      say: T('{compteur++} 改的是类里那**唯一一份**。', '{compteur++} modifie **l\'unique** compteur de la classe.')},
    {at: 'this.numero = compteur;', s: {statics: [S(1)], frames: [{id: 'main', name: 'main', vars: [v('a', 'o1')]}], objs: [O('o1', 'Lina', 1)], hi: ['o1.numero']},
      say: T('对象记下自己的编号 1，变量 {a} 拿到引用。', 'L\'objet garde son numéro 1 ; {a} reçoit la référence.')},
    {at: 'Etudiant b = new', s: {statics: [S(2)], frames: [{id: 'main', name: 'main', vars: [v('a', 'o1'), v('b', 'o2')]}], objs: [O('o1', 'Lina', 1), O('o2', 'Max', 2)], hi: ['Etudiant.compteur', 'o2.numero']},
      say: T('第二个对象有**自己的** {nom} 和 {numero}，计数器还是同一个，变成 2。', 'Le deuxième objet a **ses propres** {nom} et {numero} ; le compteur est le même, il passe à 2.')},
    {at: 'Etudiant c = new', s: {statics: [S(3)], frames: [{id: 'main', name: 'main', vars: [v('a', 'o1'), v('b', 'o2'), v('c', 'o3')]}], objs: [O('o1', 'Lina', 1), O('o2', 'Max', 2), O('o3', 'Zoé', 3)], hi: ['Etudiant.compteur', 'o3.numero']},
      say: T('三个对象，三份 {nom}，三份 {numero}；{compteur} 只有一份，是 3。', 'Trois objets : trois {nom}, trois {numero} ; un seul {compteur}, qui vaut 3.')},
    {at: 'int n = Etudiant.getCompteur();', s: {statics: [S(3)], frames: [{id: 'main', name: 'main', vars: [v('a', 'o1'), v('b', 'o2'), v('c', 'o3'), {n: 'n', t: 'int', v: 3}]}, {id: 'gc', name: 'getCompteur()', vars: [{n: 'this', v: T('没有', 'aucun')}]}], objs: [O('o1', 'Lina', 1), O('o2', 'Max', 2), O('o3', 'Zoé', 3)], hi: ['Etudiant.compteur', 'main.n'], bad: ['gc.this']},
      say: T('{static} 方法用**类名**调用：{Etudiant.getCompteur()}。调用时没有点号前面的对象，所以**没有 {this}**。', 'Une méthode {static} s\'appelle avec **le nom de la classe** : {Etudiant.getCompteur()}. Il n\'y a pas d\'objet devant le point, donc **pas de {this}**.')},
    {at: 'public static String getNom()', err: true, s: {statics: [S(3)], frames: [{id: 'main', name: 'main', vars: [v('a', 'o1'), v('b', 'o2'), v('c', 'o3'), {n: 'n', t: 'int', v: 3}]}], objs: [O('o1', 'Lina', 1), O('o2', 'Max', 2), O('o3', 'Zoé', 3)], hi: ['o1.nom', 'o2.nom', 'o3.nom']},
      ban: T('编译错误：static 方法里不能用 this', 'Erreur de compilation : pas de this dans une méthode static'),
      say: T('所以 {static} 方法里写 {this.nom} 编译不过：有三个 {nom}，它不知道要哪一个。', 'D\'où l\'erreur : {this.nom} dans une méthode {static} ne compile pas. Il y a trois {nom}, laquelle prendre ?')},
  ];
  const P = player(fig, steps, st => {
    cd.focus(st.at, st.err ? 'err' : 'on');
    mem.render(st.s);
    if (st.ban) ban.show(st.ban, 'bad'); else ban.hide();
  });
  L.foot.append(P.say, P.dots, P.bar);
  P.go(0);
});

/* 16-final.js */
// final: the reference is fixed, the object is not. Then a private array handed out by the getter (reference leak)
// against the defensive copy; the reader switches between the two versions of the class.
JA.register('final', (fig, {T, h, code, player, memory, layout, banner, seg}) => {
  const head = `final List<String> noms = new ArrayList<>();
noms.add("Lina");
noms.add("Max");
noms = new ArrayList<>();`;
  const cls = {
    leak: `public class Etudiant {
    private final int[] notes;
    public Etudiant(int[] notes) {
        this.notes = notes;
    }
    public int[] getNotes() {
        return this.notes;
    }
}`,
    copy: `public class Etudiant {
    private final int[] notes;
    public Etudiant(int[] notes) {
        this.notes = Arrays.copyOf(notes, notes.length);
    }
    public int[] getNotes() {
        return Arrays.copyOf(this.notes, this.notes.length);
    }
}`,
  };
  const tail = `
int[] t = {12, 15};
Etudiant e = new Etudiant(t);
t[0] = 0;
e.getNotes()[1] = 0;`;
  let mode = 'leak';
  const L = layout(fig, {code: true, how: T('点「下一步」一步一步看。到第二部分时，用上面两个按钮切换类的两种写法，对比同一步的结果。', 'Avancez avec « Suivant ». Dans la deuxième partie, changez de version de la classe avec les deux boutons et comparez la même étape.')});
  const codes = {leak: code(head + '\n\n' + cls.leak + '\n' + tail, {class: 'dim'}), copy: code(head + '\n\n' + cls.copy + '\n' + tail, {class: 'dim'})};
  const pick = seg([{k: 'leak', label: T('直接存引用', 'Référence gardée telle quelle')}, {k: 'copy', label: T('防御性拷贝', 'Copie défensive')}], mode, k => { mode = k; show(); P.go(P.i); }, T('类的写法', 'Version de la classe'));
  L.codeBox.append(pick, codes.leak.el, codes.copy.el);
  const show = () => { codes.leak.el.hidden = mode !== 'leak'; codes.copy.el.hidden = mode !== 'copy'; };
  show();
  const mem = memory(L.stage);
  const ban = banner(L.stage);
  const list = items => ({id: 'l1', cls: 'ArrayList<String>', fields: items.map((x, i) => ({n: `[${i}]`, v: `"${x}"`})), note: items.length ? '' : T('空列表', 'liste vide')});
  const NOMS = {n: 'noms', t: 'List', ref: 'l1', final: true};
  const arr = (id, a, b, born) => ({id, cls: 'int[]', born, fields: [{n: '[0]', v: a}, {n: '[1]', v: b}]});
  const etu = ref => ({id: 'e1', cls: 'Etudiant', fields: [{n: 'notes', ref, final: true}]});
  const main = vars => ({id: 'main', name: 'main', vars});
  const T_ = {n: 't', t: 'int[]', ref: 'a1'}, E = {n: 'e', t: 'Etudiant', ref: 'e1'};
  // part 2 states for both versions
  const two = {
    ctor: m => m === 'leak'
      ? {frames: [main([T_, E])], objs: [arr('a1', 12, 15), etu('a1')], hi: ['e1.notes', 'a1']}
      : {frames: [main([T_, E])], objs: [arr('a1', 12, 15), arr('a2', 12, 15, 'a1'), etu('a2')], hi: ['e1.notes', 'a2']},
    t0: m => m === 'leak'
      ? {frames: [main([T_, E])], objs: [arr('a1', 0, 15), etu('a1')], hi: ['a1.[0]'], bad: ['e1']}
      : {frames: [main([T_, E])], objs: [arr('a1', 0, 15), arr('a2', 12, 15), etu('a2')], hi: ['a1.[0]', 'a2']},
    get: m => m === 'leak'
      ? {frames: [main([T_, E])], objs: [arr('a1', 0, 0), etu('a1')], hi: ['a1.[1]'], bad: ['e1']}
      : {frames: [main([T_, E])], objs: [arr('a1', 0, 15), arr('a2', 12, 15), etu('a2'), arr('a3', 12, 0, 'a2')], hi: ['a3.[1]', 'a2']},
  };
  const steps = [
    {at: 'final List<String> noms', s: () => ({frames: [main([NOMS])], objs: [list([])], hi: ['main.noms']}),
      say: T('{noms} 是 {final}：这个**变量**只能赋值一次。它指向一个空列表。', '{noms} est {final} : cette **variable** ne peut être affectée qu\'une fois. Elle désigne une liste vide.')},
    {at: 'noms.add("Lina");', s: () => ({frames: [main([NOMS])], objs: [list(['Lina'])], hi: ['l1']}),
      say: T('{add} 改的是**对象**，变量里的引用没动，{final} 不管这个。', '{add} modifie **l\'objet** ; la référence ne change pas, {final} ne l\'interdit pas.')},
    {at: 'noms.add("Max");', s: () => ({frames: [main([NOMS])], objs: [list(['Lina', 'Max'])], hi: ['l1']}),
      say: T('列表照样变长。{final} 引用不等于不可变对象。', 'La liste grandit encore. Une référence {final} ne rend pas l\'objet immuable.')},
    {at: 3, err: true, ban: T('编译错误：final 变量不能再赋值', 'Erreur de compilation : variable final déjà affectée'),
      s: () => ({frames: [main([NOMS])], objs: [list(['Lina', 'Max'])], bad: ['main.noms']}),
      say: T('想让 {noms} 指向**另一个**对象：这才是 {final} 拦住的事。', 'Faire désigner **un autre** objet à {noms} : c\'est cela que {final} interdit.')},
    {at: 'int[] t = {12, 15};', part: 2, s: () => ({frames: [main([T_])], objs: [arr('a1', 12, 15)], hi: ['main.t']}),
      say: T('第二部分：类里有一个 {private final int[] notes}。先在外面建一个数组 {t}。', 'Deuxième partie : la classe a un {private final int[] notes}. On crée d\'abord un tableau {t} dehors.')},
    {at: 'Etudiant e = new Etudiant(t);', part: 2, s: m => two.ctor(m),
      sayBy: {
        leak: T('构造器把**同一个数组**的引用存了进去：外面的 {t} 和对象里的 {notes} 指着同一个数组。', 'Le constructeur garde la référence du **même tableau** : {t} dehors et {notes} dedans désignent le même tableau.'),
        copy: T('构造器存的是一份**拷贝**：{notes} 指向自己的数组，和 {t} 无关。', 'Le constructeur garde **une copie** : {notes} désigne son propre tableau, sans lien avec {t}.')}},
    {at: 't[0] = 0;', part: 2, s: m => two.t0(m),
      sayBy: {
        leak: T('外面改 {t[0]}，对象里面的成绩也跟着变了：{private} 没挡住。', 'On modifie {t[0]} dehors, et la note dans l\'objet change aussi : {private} n\'a rien protégé.'),
        copy: T('外面改 {t[0]}，对象里的数组不受影响。', 'On modifie {t[0]} dehors ; le tableau de l\'objet ne bouge pas.')}},
    {at: 'e.getNotes()[1] = 0;', part: 2, s: m => two.get(m),
      sayBy: {
        leak: T('getter 把内部数组的引用交了出去，外面就能直接改：这叫**引用泄漏**。切换到「防御性拷贝」再看这一步。', 'Le getter livre la référence du tableau interne, on peut le modifier dehors : c\'est une **fuite de référence**. Passez en « Copie défensive » et revoyez cette étape.'),
        copy: T('getter 交出去的是又一份拷贝，改的是拷贝，内部的 {notes} 还是 12 和 15。这就是**防御性拷贝**。', 'Le getter rend une autre copie ; on modifie la copie, {notes} garde 12 et 15. C\'est la **copie défensive**.')}},
  ];
  for (const st of steps) if (st.sayBy) st.say = {zh: '', fr: ''};
  const P = player(fig, steps, st => {
    const cd = codes[mode];
    cd.focus(st.at, st.err ? 'err' : 'on');
    mem.render(st.s(mode));
    pick.classList.toggle('a-pulse', st.part === 2);
    if (st.sayBy) P.say.innerHTML = JA.rich(st.sayBy[mode]);
    if (st.ban) ban.show(st.ban, 'bad');
    else if (st.part === 2 && st.at !== 'int[] t = {12, 15};') ban.show(mode === 'leak' ? T('内部数组被外面改了', 'Le tableau interne a été modifié dehors') : T('内部数组没被碰到', 'Le tableau interne est intact'), mode === 'leak' ? 'bad' : 'ok');
    else ban.hide();
  });
  L.foot.append(P.say, P.dots, P.bar);
  P.go(0);
});

/* 20-liaison.js */
// Surcharge, redéfinition, liaison dynamique. Three modes:
// 1. a lab: declared type, real object and call are picked; the compiler searches from the declared type, the JVM
//    from the real type, both climbing the hierarchy; 2. overload chosen at compile time by the argument's type;
// 3. upcast, downcast without and with a cast, ClassCastException.
JA.register('liaison', (fig, kit) => {
  const {T, h, rich, code, player, layout, seg, banner, wait, memory, arrows} = kit;
  const L = layout(fig, {code: true});
  const modes = {};
  let cur = null;

  // ---------- mode 1: the lab
  {
    const src = `public class Vehicule {
    public String getNumero() { … }
    public double calculerCharge() { … }
}
public class Bus extends Vehicule {
    @Override
    public double calculerCharge() { … }
    public int getNbPassagers() { … }
}
public class Voiture extends Vehicule {
    @Override
    public double calculerCharge() { … }
}`;
    const cd = code(src);
    const line = {Vehicule: {getNumero: 1, calculerCharge: 2, _: 0}, Bus: {calculerCharge: 6, getNbPassagers: 7, _: 4}, Voiture: {calculerCharge: 11, _: 9}};
    const parent = {Vehicule: null, Bus: 'Vehicule', Voiture: 'Vehicule'};
    const methods = {Vehicule: ['getNumero', 'calculerCharge'], Bus: ['calculerCharge', 'getNbPassagers'], Voiture: ['calculerCharge']};
    const overrides = {Bus: ['calculerCharge'], Voiture: ['calculerCharge']};
    const isA = (c, d) => c === d || (!!parent[c] && isA(parent[c], d));
    const st = {d: 'Vehicule', r: 'Bus', m: 'calculerCharge'};

    const stage = h('div.lz-lab');
    const pick = (lab, items, key) => {
      const box = seg(items, st[key], v => { st[key] = v; P.stop(); run(); }, lab);
      return {row: h('div.lz-pick', null, h('span.lz-pl', {text: lab}), box), box};
    };
    const pd = pick(T('声明类型', 'Type déclaré'), [{k: 'Vehicule', label: '{Vehicule}'}, {k: 'Bus', label: '{Bus}'}], 'd');
    const pr = pick(T('实际对象', 'Objet réel'), [{k: 'Vehicule', label: '{new Vehicule(…)}'}, {k: 'Bus', label: '{new Bus(…)}'}, {k: 'Voiture', label: '{new Voiture(…)}'}], 'r');
    const pm = pick(T('调用', 'Appel'), [{k: 'getNumero', label: '{getNumero()}'}, {k: 'calculerCharge', label: '{calculerCharge()}'}, {k: 'getNbPassagers', label: '{getNbPassagers()}'}], 'm');
    const stmt = h('pre.lz-stmt', {lang: 'en', translate: 'no'});
    const tree = h('div.lz-tree');
    const boxes = {};
    const mk = c => {
      const rows = methods[c].map(m => h('div.lz-m', {'data-m': m}, (overrides[c] || []).includes(m) ? h('span.lz-ovr', {text: '@Override'}) : null, h('span', {text: m + '()'})));
      const b = h('div.lz-cls', {'data-c': c}, h('p.lz-ch', null, h('span.k', {text: 'class '}), c, parent[c] ? h('span.lz-ext', {text: 'extends ' + parent[c]}) : null), rows);
      boxes[c] = b;
      return b;
    };
    const lines = h('svg.lz-lines', {'aria-hidden': 'true'});
    const tagC = h('span.lz-tag.cmp', {text: T('编译器', 'Compilateur')});
    const tagR = h('span.lz-tag.run', {text: T('运行时 JVM', 'Exécution (JVM)')});
    tree.append(lines, h('div.lz-top', null, mk('Vehicule')), h('div.lz-bot', null, mk('Bus'), mk('Voiture')), tagC, tagR);
    const res = h('div.lz-res');
    stage.append(h('div.lz-picks', null, pd.row, pr.row, pm.row), stmt, tree, res);
    const ban = banner(stage);

    function drawLines() {
      const T0 = tree.getBoundingClientRect();
      if (!T0.width) return;
      const p = boxes.Vehicule.getBoundingClientRect();
      const px = (p.left + p.right) / 2 - T0.left, py = p.bottom - T0.top;
      let d = '';
      for (const c of ['Bus', 'Voiture']) {
        const r = boxes[c].getBoundingClientRect();
        const cx = (r.left + r.right) / 2 - T0.left, cy = r.top - T0.top;
        const my = (py + cy) / 2 + 4;
        d += `M${cx},${cy} V${my} H${px} V${py + 11} `;
      }
      lines.innerHTML = `<path class="lz-l" d="${d}"/><path class="lz-tri" d="M${px},${py + 1} l-7,10 h14 z"/>`;
    }
    new ResizeObserver(drawLines).observe(tree);

    function place(tag, c, k) {
      const b = boxes[c];
      tag.style.left = `${b.offsetLeft + (k ? b.offsetWidth - tag.offsetWidth + 6 : -6)}px`;
      tag.style.top = `${b.offsetTop - tag.offsetHeight + 4}px`;
      tag.classList.add('show');
    }
    const tok = (c, s) => `<span class="${c}">${s}</span>`;
    function showStmt() {
      stmt.innerHTML = `${tok('t lz-d', st.d)} v = ${tok('k', 'new')} ${tok('t lz-r', st.r)}(…);\nv.${tok('lz-c', st.m)}();`;
    }
    const sayIt = s => { P.say.innerHTML = rich(s); kit.restart(P.say, 'in'); };
    const pill = (txt, k) => h('span.a-badge.' + k, {html: rich(txt)});
    let runId = 0;

    async function run() {
      const id = ++runId;
      const alive = () => id === runId;
      tree.querySelectorAll('.look,.cfound,.rfound,.miss,.bad').forEach(e => e.classList.remove('look', 'cfound', 'rfound', 'miss', 'bad'));
      stmt.classList.remove('bad', 'ok');
      tagC.classList.remove('show'); tagR.classList.remove('show');
      res.innerHTML = ''; ban.hide(); cd.focus(null);
      showStmt();
      const {d, r, m} = st;
      // compile time: the assignment
      stmt.querySelector('.lz-d').classList.add('lit');
      place(tagC, d, 0);
      boxes[d].classList.add('look');
      cd.focus(line[d]._);
      sayIt(T(`**编译时**：编译器只看变量的**声明类型** {${d}}。`, `**À la compilation**, le compilateur ne regarde que le **type déclaré** {${d}}.`));
      await wait(900); if (!alive()) return;
      if (!isA(r, d)) {
        boxes[r].classList.add('bad'); stmt.classList.add('bad');
        ban.show(T(`编译错误：${r} 不是一种 ${d}`, `Erreur de compilation : un ${r} n'est pas un ${d}`), 'bad');
        cd.focus([line[r]._, line[d]._], 'err');
        res.append(pill(T('编译不通过', 'Ne compile pas'), 'bad'));
        sayIt(T(`{${d} v = new ${r}(…)} 编译不过：变量的声明类型必须是对象的类，或者它的父类。一个 ${r} 不一定是 ${d}。`,
          `{${d} v = new ${r}(…)} ne compile pas : le type déclaré doit être la classe de l'objet ou une classe parente. Un ${r} n'est pas un ${d}.`));
        return;
      }
      // compile time: is the method known for the declared type? climb from d
      let c = d, found = null;
      while (c) {
        boxes[c].classList.add('look');
        place(tagC, c, 0);
        await wait(650); if (!alive()) return;
        const row = boxes[c].querySelector(`[data-m="${m}"]`);
        if (row) { row.classList.add('cfound'); found = c; break; }
        boxes[c].classList.add('miss');
        c = parent[c];
      }
      if (!found) {
        stmt.classList.add('bad');
        ban.show(T(`编译错误：${d} 里没有 ${m}()`, `Erreur de compilation : ${m}() n'existe pas dans ${d}`), 'bad');
        cd.focus(line[d]._, 'err');
        res.append(pill(T('编译不通过', 'Ne compile pas'), 'bad'));
        const also = methods[r].includes(m)
          ? T(`对象其实是 ${r}，${r} 也确实有 {${m}()}，可编译器只认声明类型。要调用，得把声明类型写成 {${r}}，或者先强制转换。`, `L'objet est bien un ${r}, qui a {${m}()}, mais le compilateur ne connaît que le type déclaré. Il faut déclarer {${r} v} ou transtyper.`)
          : '';
        sayIt(T(`编译器在 {${d}} 和它的父类里都没找到 {${m}()}：编译错误。`, `Le compilateur ne trouve {${m}()} ni dans {${d}} ni dans ses classes parentes : erreur de compilation.`) + ' ' + also);
        return;
      }
      cd.focus(line[found][m]);
      res.append(pill(T('编译通过', 'Compile'), 'ok'));
      sayIt(T(`编译器在 {${found}} 里找到了 {${m}()}：**编译通过**。至于运行哪一个方法体，编译器不决定。`, `Le compilateur trouve {${m}()} dans {${found}} : **ça compile**. Quel corps sera exécuté, il ne le décide pas.`));
      await wait(1300); if (!alive()) return;
      // run time: the JVM starts from the real class and climbs
      stmt.querySelector('.lz-d').classList.remove('lit');
      stmt.querySelector('.lz-r').classList.add('lit');
      tree.querySelectorAll('.look,.miss').forEach(e => e.classList.remove('look', 'miss'));
      tagC.classList.remove('show');
      let k = r, path = [];
      while (k) {
        boxes[k].classList.add('look');
        place(tagR, k, 1);
        await wait(700); if (!alive()) return;
        const row = boxes[k].querySelector(`[data-m="${m}"]`);
        path.push(k);
        if (row) { row.classList.add('rfound'); break; }
        boxes[k].classList.add('miss');
        k = parent[k];
      }
      cd.focus(line[k][m], 'ok');
      stmt.classList.add('ok');
      res.append(pill(T(`运行：${k}.${m}()`, `Exécute : ${k}.${m}()`), 'acc'));
      let s;
      if (path.length > 1) s = T(`运行时，JVM 从**实际类型** {${r}} 开始找。{${r}} 没有自己的 {${m}()}，就往上到父类 {${k}}：执行的是**继承来的**方法。`,
        `À l'exécution, la JVM part du **type réel** {${r}}. {${r}} n'a pas sa propre {${m}()} : elle remonte à {${k}} et exécute la méthode **héritée**.`);
      else if (r !== d) s = T(`运行时，JVM 从**实际类型** {${r}} 开始找，{${r}} 重写了 {${m}()}，执行的是 {${r}} 的版本。变量写的是 {${d}}，跑的却是 {${r}} 的代码：这就是**动态绑定**。`,
        `À l'exécution, la JVM part du **type réel** {${r}}, qui redéfinit {${m}()} : c'est la version de {${r}} qui s'exécute, alors que la variable est déclarée {${d}}. C'est la **liaison dynamique**.`);
      else s = T(`声明类型和实际类型都是 {${r}}，JVM 直接在 {${r}} 里找到 {${m}()}。换成 {Vehicule v = new Bus(…)} 再看一次。`,
        `Type déclaré et type réel sont tous deux {${r}} : la JVM trouve {${m}()} dans {${r}}. Essayez {Vehicule v = new Bus(…)}.`);
      sayIt(s);
    }
    const sync = () => {
      for (const [box, key] of [[pd.box, 'd'], [pr.box, 'r'], [pm.box, 'm']]) [...box.children].forEach(b => b.setAttribute('aria-pressed', String(b.dataset.k === st[key])));
    };
    const steps = [
      {d: 'Vehicule', r: 'Bus', m: 'calculerCharge'},
      {d: 'Vehicule', r: 'Voiture', m: 'calculerCharge'},
      {d: 'Vehicule', r: 'Bus', m: 'getNumero'},
      {d: 'Vehicule', r: 'Bus', m: 'getNbPassagers'},
      {d: 'Bus', r: 'Bus', m: 'getNbPassagers'},
      {d: 'Bus', r: 'Vehicule', m: 'calculerCharge'},
    ].map(x => ({...x, say: ''}));
    const P = player(h('div'), steps, s => { st.d = s.d; st.r = s.r; st.m = s.m; sync(); run(); }, {every: 5200});
    modes.lab = {code: cd, stage, P, how: T('先看下面六个例子（点「下一步」），也可以自己选**声明类型**、**实际对象**和**调用**：橙色标签是编译器查找的地方，绿色标签是运行时 JVM 查找的地方。',
      'Suivez les six exemples avec « Suivant », ou choisissez vous-même le **type déclaré**, l\'**objet réel** et l\'**appel** : l\'étiquette orange montre où cherche le compilateur, la verte où cherche la JVM à l\'exécution.'),
    after: drawLines};
  }

  // ---------- mode 2: overload
  {
    const src = `static void afficher(int x)    { System.out.println("entier " + x); }
static void afficher(double x) { System.out.println("réel " + x); }
static void afficher(String s) { System.out.println("texte " + s); }`;
    const cd = code(src);
    const stage = h('div.lz-ov');
    const call = h('div.lz-call');
    const cards = h('div.lz-cards');
    const sig = [{t: 'int', n: 'x'}, {t: 'double', n: 'x'}, {t: 'String', n: 's'}];
    const cardEls = sig.map((s, i) => h('div.lz-card', {'data-i': i}, h('code', {html: kit.java(`afficher(${s.t} ${s.n})`)}), h('span.lz-why')));
    cards.append(...cardEls);
    const out = h('p.a-out');
    stage.append(call, cards, out);
    const ar = arrows(stage);
    const ban = banner(stage);
    const args = [
      {a: '5', t: 'int', pick: 0, out: 'entier 5'},
      {a: '2.5', t: 'double', pick: 1, out: 'réel 2.5'},
      {a: '"Bus"', t: 'String', pick: 2, out: 'texte Bus'},
      {a: '5 + 2.5', t: 'double', pick: 1, out: 'réel 7.5'},
      {a: 'true', t: 'boolean', pick: -1},
      {dup: true},
    ];
    let runId = 0;
    async function show(x) {
      const id = ++runId;
      cards.querySelectorAll('.lz-card').forEach(c => c.classList.remove('yes', 'no', 'test', 'clash'));
      cards.querySelectorAll('.lz-why').forEach(w => { w.textContent = ''; });
      ar.clear(); ban.hide(); out.textContent = ''; cd.focus(null);
      if (x.dup) {
        call.innerHTML = '';
        const nw = h('span.lz-arg.dupc', null, h('code', {html: kit.java('static int afficher(int x)')}), h('span.lz-at', {text: T('新加的方法', 'méthode ajoutée')}));
        call.append(nw);
        await wait(450); if (id !== runId) return;
        cardEls[0].classList.add('clash');
        cardEls[0].querySelector('.lz-why').textContent = T('参数列表一样：(int x)', 'mêmes paramètres : (int x)');
        ban.show(T('编译错误：afficher(int) 已经定义过了', 'Erreur de compilation : afficher(int) est déjà défini'), 'bad');
        cd.focus(0, 'err');
        return;
      }
      call.innerHTML = '';
      const chip = h('span.lz-arg', null, h('code', {html: kit.java(x.a)}), h('span.lz-at', {text: x.t}));
      call.append(h('code.lz-fn', {text: 'afficher('}), chip, h('code.lz-fn', {text: ');'}));
      for (let i = 0; i < 3; i++) {
        cardEls[i].classList.add('test');
        await wait(420); if (id !== runId) return;
        cardEls[i].classList.remove('test');
        const ok = i === x.pick;
        cardEls[i].classList.add(ok ? 'yes' : 'no');
        cardEls[i].querySelector('.lz-why').textContent = ok ? T(`参数类型 ${x.t} 对得上`, `le type ${x.t} correspond`) : T(`要 ${sig[i].t}，给的是 ${x.t}`, `attend ${sig[i].t}, reçoit ${x.t}`);
      }
      if (x.pick < 0) {
        ban.show(T(`编译错误：没有 afficher(${x.t})`, `Erreur de compilation : pas de afficher(${x.t})`), 'bad');
        return;
      }
      ar.link('pick', chip, cardEls[x.pick], {cls: 'green'}).follow(900);
      cd.focus(x.pick, 'ok');
      await wait(500); if (id !== runId) return;
      out.textContent = x.out;
    }
    const steps = args.map(x => ({...x, say: x.dup
      ? T('**只改返回类型不算重载**：{int afficher(int x)} 和 {void afficher(int x)} 参数列表相同，编译器分不出来，编译错误。', '**Changer seulement le type de retour n\'est pas une surcharge** : {int afficher(int x)} et {void afficher(int x)} ont les mêmes paramètres, le compilateur refuse.')
      : x.pick < 0 ? T(`三个 {afficher} 都不收 {${x.t}}：**编译时**就报错，程序根本跑不起来。`, `Aucune {afficher} ne prend un {${x.t}} : erreur **dès la compilation**.`)
      : x.a === '5 + 2.5' ? T('表达式 {5 + 2.5} 的类型是 {double}，所以选 {afficher(double x)}。看的是**类型**，不是值。', 'L\'expression {5 + 2.5} est de type {double} : c\'est {afficher(double x)}. On regarde le **type**, pas la valeur.')
      : T(`三个方法**同名**，**参数类型不同**：这是**重载**。实参 {${x.a}} 的类型是 {${x.t}}，编译器在**编译时**就选定了 {afficher(${x.t} …)}。`, `Trois méthodes de **même nom**, aux **paramètres différents** : c'est la **surcharge**. L'argument {${x.a}} est de type {${x.t}} : le compilateur choisit {afficher(${x.t} …)} **à la compilation**.`)}));
    const P = player(h('div'), steps, s => show(s), {every: 3600});
    modes.ov = {code: cd, stage, P, how: T('点「下一步」：每次换一个实参，看编译器挑哪一个 {afficher}。', 'Avancez avec « Suivant » : à chaque argument, le compilateur choisit une {afficher}.')};
  }

  // ---------- mode 3: declared type and casts
  {
    const src = `Vehicule v = new Bus("B12", 3.4, 9000, 40, 500);
Bus b = v;
Bus b = (Bus) v;
int n = b.getNbPassagers();
Voiture w = (Voiture) v;`;
    const cd = code(src);
    const stage = h('div.lz-cast');
    const mem = memory(stage);
    const ban = banner(stage);
    const bus = {id: 'o1', cls: 'Bus', fields: [{n: 'numero', v: '"B12"'}, {n: 'nbPassagers', v: 40}]};
    const V = {n: 'v', t: 'Vehicule', ref: 'o1'};
    const steps = [
      {at: 0, s: {frames: [{id: 'm', name: 'main', vars: [V]}], objs: [bus], hi: ['m.v']},
        say: T('**向上转型**是自动的：Bus 是一种 Vehicule。变量 {v} 的**声明类型**是 {Vehicule}，它指向的对象的**实际类型**是 {Bus}。', 'Le **surclassement** est automatique : un Bus est un Vehicule. {v} a pour **type déclaré** {Vehicule} ; l\'objet a pour **type réel** {Bus}.')},
      {at: 1, err: true, ban: [T('编译错误：类型不兼容', 'Erreur de compilation : types incompatibles'), 'bad'], s: {frames: [{id: 'm', name: 'main', vars: [V]}], objs: [bus], bad: ['m.v']},
        say: T('编译器只知道 {v} 是 {Vehicule}，而一个 Vehicule 不一定是 Bus：反方向赋值编译不过，必须写强制转换。', 'Le compilateur sait seulement que {v} est un {Vehicule}, et un Vehicule n\'est pas forcément un Bus : il faut un transtypage.')},
      {at: 2, ban: [T('运行时检查通过：对象确实是 Bus', 'Vérifié à l\'exécution : l\'objet est bien un Bus'), 'ok'], s: {frames: [{id: 'm', name: 'main', vars: [V, {n: 'b', t: 'Bus', ref: 'o1'}]}], objs: [bus], hi: ['m.b']},
        say: T('{(Bus) v} 是**向下转型**。编译通过；运行时 JVM 检查实际类型，确实是 Bus，于是 {b} 指向**同一个对象**。对象本身没变，变的只是看它的类型。', '{(Bus) v} est un **sous-classement** (cast). La JVM vérifie le type réel : c\'est bien un Bus, {b} désigne **le même objet**. Seul le type par lequel on le regarde change.')},
      {at: 3, s: {frames: [{id: 'm', name: 'main', vars: [V, {n: 'b', t: 'Bus', ref: 'o1'}, {n: 'n', t: 'int', v: 40}]}], objs: [bus], hi: ['m.n', 'o1.nbPassagers']},
        say: T('声明类型是 {Bus} 了，{getNbPassagers()} 编译通过，得到 40。', 'Avec le type déclaré {Bus}, {getNbPassagers()} compile et rend 40.')},
      {at: 4, err: true, ban: [T('运行时异常：ClassCastException', 'Exception à l\'exécution : ClassCastException'), 'bad'], s: {frames: [{id: 'm', name: 'main', vars: [V, {n: 'b', t: 'Bus', ref: 'o1'}, {n: 'n', t: 'int', v: 40}]}], objs: [bus], bad: ['o1']},
        say: T('{(Voiture) v} **编译通过**：Voiture 是 Vehicule 的子类，编译器觉得有可能。**运行时** JVM 一查，对象是 Bus 不是 Voiture，抛出 {ClassCastException}。', '{(Voiture) v} **compile** : une Voiture est un Vehicule, c\'est possible. **À l\'exécution**, la JVM voit un Bus et lève {ClassCastException}.')},
    ];
    const P = player(h('div'), steps, s => {
      cd.focus(s.at, s.err ? 'err' : 'on');
      mem.render(s.s);
      if (s.ban) ban.show(...s.ban); else ban.hide();
    });
    modes.cast = {code: cd, stage, P, how: T('点「下一步」：同一个 Bus 对象，用不同的声明类型去看它。', 'Avancez avec « Suivant » : un même objet Bus, vu à travers différents types déclarés.')};
  }

  // ---------- mode switch
  const tabs = seg([
    {k: 'lab', label: T('重写和动态绑定', 'Redéfinition, liaison dynamique')},
    {k: 'ov', label: T('重载', 'Surcharge')},
    {k: 'cast', label: T('声明类型和转型', 'Type déclaré, transtypage')},
  ], 'lab', k => show(k), T('模式', 'Mode'));
  tabs.classList.add('lz-modes');
  fig.insertBefore(tabs, L.how);
  function show(k) {
    if (cur) cur.P.stop();
    cur = modes[k];
    L.how.innerHTML = rich(cur.how);
    L.codeBox.replaceChildren(cur.code.el);
    L.stage.replaceChildren(cur.stage);
    L.foot.replaceChildren(cur.P.say, cur.P.dots, cur.P.bar);
    fig.dataset.mode = k;
    if (!cur.started) { cur.started = true; requestAnimationFrame(() => { cur.after?.(); cur.P.go(0); }); }
    else cur.after?.();
  }
  fig.addEventListener('keydown', e => {
    if (!cur || e.target.closest('input,select,textarea')) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); cur.P.stop(); cur.P.go(cur.P.i + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); cur.P.stop(); cur.P.go(cur.P.i - 1); }
  });
  show('lab');
});

/* 22-heritage.js */
// Héritage et composition. Part 1: new Bus(…) builds one object in two layers, super(…) fills the Vehicule layer
// first; private fields are in the object but reached through the getter; constructors are not inherited.
// Part 2: a Parking « possède » a list of vehicles of different subclasses.
JA.register('heritage', (fig, kit) => {
  const {T, h, code, player, layout, banner, arrows, restart} = kit;
  const L = layout(fig, {code: true});
  const srcA = `public class Vehicule {
    private String numero;
    private double poidsAVide;

    public Vehicule(String numero, double poids) {
        this.numero = numero;
        this.poidsAVide = poids;
    }
    public String getNumero() { return this.numero; }
}
public class Bus extends Vehicule {
    private int nbPassagers;

    public Bus(String numero, double poids, int nb) {
        super(numero, poids);
        this.nbPassagers = nb;
    }
    public String etiquette() {
        // this.numero : erreur, numero est private dans Vehicule
        return "Bus " + this.getNumero();
    }
}

Bus b = new Bus("B12", 9000, 40);
Bus c = new Bus("B13", 9000);`;
  const srcB = `public class Parking {
    private List<Vehicule> vehicules = new ArrayList<>();

    public boolean entrer(Vehicule v) {
        return this.vehicules.add(v);
    }
}

Parking p = new Parking();
p.entrer(new Bus("B12", 9000, 40));
p.entrer(new Voiture("V7", 1200, 4));
p.entrer(new Bus("B13", 9500, 52));`;
  const cdA = code(srcA), cdB = code(srcB);

  // ---- part 1 stage: frames on the left, the layered object on the right
  const one = h('div.hz-one');
  const left = h('div.a-col', null, h('p.a-colh', {text: T('变量', 'Variables')}));
  const stack = h('div.a-stack');
  left.append(stack);
  const right = h('div.a-col', null, h('p.a-colh', {text: T('一个对象', 'Un seul objet')}));
  const row = (n, k, tag) => h('div.a-row.hz-r', {'data-f': k}, h('span.a-n', null, n, tag ? h('span.hz-priv', {text: tag}) : null), h('span.a-v', {text: '…'}));
  const meth = (n, k) => h('div.hz-m', {'data-m': k}, n);
  const bandV = h('div.hz-band.veh', null, h('p.hz-bl', {text: T('继承自 Vehicule 的部分', 'Partie héritée de Vehicule')}),
    row('numero', 'numero', 'private'), row('poidsAVide', 'poidsAVide', 'private'), meth('getNumero()', 'getNumero'));
  const bandB = h('div.hz-band.bus', null, h('p.hz-bl', {text: T('Bus 自己定义的部分', 'Partie définie dans Bus')}),
    row('nbPassagers', 'nbPassagers', 'private'), meth('etiquette()', 'etiquette'));
  const obj = h('div.hz-obj', null, h('p.a-oh', null, h('span.a-cls', {text: 'Bus'})), bandV, bandB);
  right.append(obj);
  const mem1 = h('div.a-mem.hz-mem', null, left, right);
  one.append(mem1);
  const ar = arrows(mem1);
  const ban = banner(one);

  // ---- part 2 stage: p, the Parking, its list in a row of cells, one vehicle under each cell
  const two = h('div.hz-two');
  const pVar = h('div.a-frame.hz-pv', null, h('p.a-fh', {text: 'main'}), h('div.a-row', null, h('span.a-n', null, h('span.a-t', {text: 'Parking '}), 'p'), h('span.a-v.ref', null, h('span.a-dotref'))));
  const pkRow = h('div.a-row', null, h('span.a-n', {text: 'vehicules'}), h('span.a-v.ref', null, h('span.a-dotref')));
  const pk = h('div.a-obj.hz-pk', null, h('p.a-oh', null, h('span.a-cls', {text: 'Parking'}), h('span.hz-has', {text: T('拥有', 'possède')})), h('div.a-rows', null, pkRow));
  const cells = h('div.hz-cells');
  const list = h('div.a-obj.hz-list', null, h('p.a-oh', null, h('span.a-cls', {text: 'ArrayList<Vehicule>'})), cells);
  const vs = h('div.hz-vs');
  two.append(h('div.hz-r1', null, pVar, pk), list, vs);
  const ar2 = arrows(two);
  const cellEls = [], vEls = [];
  for (let i = 0; i < 3; i++) {
    cellEls.push(h('div.hz-cell', null, h('span', {text: `[${i}]`}), h('span.a-v.ref', null, h('span.a-dotref'))));
    vEls.push(h('div.a-obj.hz-v', null, h('p.a-oh', null, h('span.a-cls')), h('div.a-rows', null, h('div.a-row', null, h('span.a-n', {text: 'numero'}), h('span.a-v'))), h('p.hz-isa', {text: T('是一种 Vehicule', 'est un Vehicule')})));
  }
  const mem2 = {render(s) {
    const n = s.items.length;
    cells.replaceChildren(...cellEls.slice(0, n));
    vs.replaceChildren(...vEls.slice(0, n));
    cells.classList.toggle('empty', !n);
    list.querySelector('.a-oh').dataset.empty = n ? '' : T('空列表', 'liste vide');
    s.items.forEach((x, i) => {
      const v = vEls[i];
      if (v.dataset.id !== x.id) { v.dataset.id = x.id; kit.restart(v, 'enter'); kit.restart(cellEls[i], 'enter'); }
      v.querySelector('.a-cls').textContent = x.cls;
      v.querySelector('.a-v').textContent = `"${x.num}"`;
    });
    two.classList.toggle('isa', !!s.notes);
    two.querySelectorAll('.hi').forEach(e => e.classList.remove('hi'));
    if (s.hiCell !== undefined) { cellEls[s.hiCell].classList.add('hi'); vEls[s.hiCell].classList.add('hi'); }
    if (s.hiPk) pk.classList.add('hi');
    const keys = new Set(['p', 'l']);
    ar2.link('p', pVar.querySelector('.a-v'), pk);
    ar2.link('l', pkRow.querySelector('.a-v'), list, {side: 'down'});
    s.items.forEach((x, i) => { keys.add('c' + i); ar2.link('c' + i, cellEls[i].querySelector('.a-v'), vEls[i], {side: 'down', cls: s.hiCell === i ? 'amber' : ''}); });
    ar2.keep(keys).follow(800);
  }};

  L.stage.append(one, two);
  let part = 0;

  const fr = (id, name, vars) => ({id, name, vars});
  const V0 = {numero: 'null', poidsAVide: '0.0', nbPassagers: '0'};
  function render1(s) {
    // object
    obj.classList.toggle('plan', !!s.plan);
    for (const [k, v] of Object.entries(s.vals || {numero: '…', poidsAVide: '…', nbPassagers: '…'})) {
      const r = obj.querySelector(`[data-f="${k}"]`), cell = r.querySelector('.a-v');
      if (cell.textContent !== v) { cell.textContent = v; if (!s.plan && v !== V0[k]) restart(r, 'chg'); }
    }
    obj.querySelectorAll('.hi,.bad,.good').forEach(e => e.classList.remove('hi', 'bad', 'good'));
    for (const k of s.hi || []) obj.querySelector(`[data-f="${k}"],[data-m="${k}"],.hz-band.${k}`)?.classList.add('hi');
    for (const k of s.bad || []) obj.querySelector(`[data-f="${k}"],[data-m="${k}"]`)?.classList.add('bad');
    for (const k of s.good || []) obj.querySelector(`[data-m="${k}"]`)?.classList.add('good');
    // frames, rebuilt; a new one pops in
    const old = new Set([...stack.children].map(e => e.dataset.key));
    stack.innerHTML = '';
    const keys = new Set();
    for (const f of s.frames) {
      const el = h('div.a-frame', {'data-key': f.id}, h('p.a-fh', {text: f.name}), h('div.a-rows', null, f.vars.map(v => {
        const r = h('div.a-row', null, h('span.a-n', {text: v.n}), h('span.a-v' + (v.ref ? '.ref' : ''), null, v.ref ? h('span.a-dotref') : v.v));
        if (v.ref) { keys.add(f.id + v.n); r.dataset.ref = '1'; }
        return r;
      })));
      if (!old.has(f.id)) el.classList.add('enter');
      if (f === s.frames[s.frames.length - 1] && s.frames.length > 1) el.classList.add('top');
      stack.append(el);
      f.vars.forEach((v, i) => { if (v.ref) ar.link(f.id + v.n, el.querySelectorAll('.a-row')[i].querySelector('.a-v'), obj, {cls: v.hot ? 'amber' : ''}); });
    }
    if (s.call) obj.querySelector('[data-m="etiquette"]').classList.add('hi');
    ar.keep(keys);
    ar.follow(800);
    if (s.ban) ban.show(...s.ban); else ban.hide();
  }

  const main = vars => fr('main', 'main', vars);
  const busF = fr('bus', 'Bus(…)', [{n: 'this', ref: 1}, {n: 'numero', v: '"B12"'}, {n: 'poids', v: '9000.0'}, {n: 'nb', v: '40'}]);
  const vehF = fr('veh', 'Vehicule(…)', [{n: 'this', ref: 1, hot: true}, {n: 'numero', v: '"B12"'}, {n: 'poids', v: '9000.0'}]);
  const full = {numero: '"B12"', poidsAVide: '9000.0', nbPassagers: '40'};
  const B = {n: 'b', ref: 1};
  const steps = [
    {p: 0, at: [0, 10], s: {plan: true, frames: [main([])]},
      say: T('{Bus extends Vehicule}：Bus 继承 Vehicule 的属性和方法，**构造器除外**。右边是一个 Bus 对象将来的样子：它有两部分。', '{Bus extends Vehicule} : Bus hérite des propriétés et des méthodes de Vehicule, **sauf des constructeurs**. À droite, la forme d\'un futur objet Bus : deux parties.')},
    {p: 0, at: 'Bus b = new Bus', s: {vals: V0, frames: [main([])], hi: ['veh', 'bus']},
      say: T('{new Bus(…)} 只分配**一个**对象，里面既有 Vehicule 定义的属性，也有 Bus 定义的属性，先都是默认值。', '{new Bus(…)} réserve **un seul** objet, qui contient les propriétés définies dans Vehicule et celles de Bus, d\'abord à leur valeur par défaut.')},
    {p: 0, at: 'public Bus(String numero', s: {vals: V0, frames: [main([]), busF]},
      say: T('开始执行 **Bus 的构造器**，{this} 指向这个新对象。', 'Le **constructeur de Bus** commence ; {this} désigne le nouvel objet.')},
    {p: 0, at: 'super(numero, poids);', s: {vals: V0, frames: [main([]), busF], hi: ['veh']},
      say: T('构造器第一行是 {super(numero, poids)}：**先**让父类把它那一部分初始化好。Bus 不能自己写 {this.numero = …}，因为 {numero} 是 Vehicule 的 private 属性。', 'Première ligne : {super(numero, poids)}. La partie Vehicule est initialisée **d\'abord**. Bus ne peut pas écrire {this.numero = …} : {numero} est private dans Vehicule.')},
    {p: 0, at: 'public Vehicule(String numero', s: {vals: V0, frames: [main([]), busF, vehF], hi: ['veh']},
      say: T('{super(…)} 调用 **Vehicule 的构造器**。注意 {this} 还是**同一个对象**，没有另外造一个 Vehicule。', '{super(…)} appelle le **constructeur de Vehicule**. {this} est **le même objet** : aucun autre Vehicule n\'est créé.')},
    {p: 0, at: 'this.numero = numero;', s: {vals: {...V0, numero: '"B12"'}, frames: [main([]), busF, vehF], hi: ['numero']},
      say: T('Vehicule 的构造器填自己的属性 {numero}……', 'Le constructeur de Vehicule remplit {numero}…')},
    {p: 0, at: 'this.poidsAVide = poids;', s: {vals: {...V0, numero: '"B12"', poidsAVide: '9000.0'}, frames: [main([]), busF, vehF], hi: ['poidsAVide']},
      say: T('……和 {poidsAVide}。父类那部分完成了。', '… et {poidsAVide}. La partie héritée est prête.')},
    {p: 0, at: 'this.nbPassagers = nb;', s: {vals: full, frames: [main([]), busF], hi: ['nbPassagers', 'bus']},
      say: T('回到 Bus 的构造器，再初始化 **Bus 自己的**属性 {nbPassagers}。顺序永远是：先父类，后子类。', 'Retour dans le constructeur de Bus, qui initialise **sa propre** propriété {nbPassagers}. Toujours la classe parente d\'abord, puis la sous-classe.')},
    {p: 0, at: 'Bus b = new Bus', s: {vals: full, frames: [main([B])]},
      say: T('构造结束，{b} 指向这个对象：**一个对象，两层**，没有一个单独的 Vehicule 对象。', 'Fin de la construction : {b} désigne l\'objet. **Un objet, deux parties** ; il n\'y a pas d\'objet Vehicule à part.')},
    {p: 0, at: 'return "Bus " + this.getNumero();', s: {vals: full, frames: [main([B]), fr('eti', 'etiquette()', [{n: 'this', ref: 1}])], bad: ['numero'], good: ['getNumero'], call: true,
      ban: [T('this.numero 在 Bus 里编译不过', 'this.numero ne compile pas dans Bus'), 'bad']},
      say: T('{numero} **在**这个对象里，但它是 Vehicule 的 **private** 属性：Bus 的代码不能直接写 {this.numero}，要通过继承来的 public 方法 {getNumero()}。', '{numero} est **dans** l\'objet, mais il est **private** dans Vehicule : le code de Bus ne peut pas écrire {this.numero}, il passe par la méthode publique héritée {getNumero()}.')},
    {p: 0, at: 'Bus c = new Bus("B13", 9000);', err: true, s: {vals: full, frames: [main([B])],
      ban: [T('编译错误：Bus 没有 Bus(String, double)', 'Erreur de compilation : pas de Bus(String, double)'), 'bad']},
      say: T('**构造器不继承**：Vehicule 有两个参数的构造器，Bus 并不因此就有。Bus 只有自己写的 {Bus(String, double, int)}。', '**Les constructeurs ne s\'héritent pas** : Vehicule a un constructeur à deux paramètres, Bus non. Bus n\'a que {Bus(String, double, int)}.')},
    // part 2
    {p: 1, at: 'Parking p = new Parking();', s: {items: [], hiPk: true},
      say: T('换一种关系：**组合**。Parking 不是一种 Vehicule，它**拥有**一个列表，列表里放的是对车辆的引用。', 'Autre relation : la **composition**. Un Parking n\'est pas un Vehicule ; il **possède** une liste de références vers des véhicules.')},
  ];
  const park = (items, extra = {}) => ({items, notes: extra.notes, hiCell: extra.hi, hiPk: extra.notes});
  const v1 = {id: 'b1', cls: 'Bus', num: 'B12'}, v2 = {id: 'v1', cls: 'Voiture', num: 'V7'}, v3 = {id: 'b2', cls: 'Bus', num: 'B13'};
  steps.push(
    {p: 1, at: 'p.entrer(new Bus("B12"', s: park([v1], {hi: 0}),
      say: T('{entrer(Vehicule v)} 的参数类型是 {Vehicule}，传一个 Bus 没问题：Bus **是一种** Vehicule。', 'Le paramètre de {entrer} est un {Vehicule} : on peut donner un Bus, qui **est un** Vehicule.')},
    {p: 1, at: 'p.entrer(new Voiture', s: park([v1, v2], {hi: 1}),
      say: T('Voiture 也是 Vehicule，放进同一个 {List<Vehicule>}。', 'Une Voiture aussi est un Vehicule : même {List<Vehicule>}.')},
    {p: 1, at: 'p.entrer(new Bus("B13"', s: park([v1, v2, v3], {hi: 2}),
      say: T('列表里的每一项都只是一个**引用**，指向各自独立的对象。', 'Chaque case de la liste n\'est qu\'une **référence** vers un objet distinct.')},
    {p: 1, at: [8, 9, 10, 11], s: park([v1, v2, v3], {notes: true}),
      say: T('两种关系放在一起看：**继承**是「是一种」（Bus 是一种 Vehicule，一个对象里有两层）；**组合**是「拥有」（Parking 有一个属性，指向别的对象）。', 'Les deux relations : l\'**héritage**, c\'est « **est un** » (un Bus est un Vehicule, un objet en deux parties) ; la **composition**, c\'est « **possède** » (une propriété du Parking désigne d\'autres objets).')},
  );

  const P = player(fig, steps, s => {
    if (s.p !== part || !L.codeBox.firstChild) {
      part = s.p;
      L.codeBox.replaceChildren((part ? cdB : cdA).el);
      one.hidden = !!part; two.hidden = !part;
      fig.dataset.part = part;
    }
    (part ? cdB : cdA).focus(s.at, s.err ? 'err' : 'on');
    if (part) mem2.render(s.s);
    else render1({...s.s, ban: s.s.ban || (s.err ? s.ban : null)});
  }, {every: 3200});
  L.how.innerHTML = kit.rich(T('点「下一步」：先看 {new Bus(…)} 怎样一层一层搭出一个对象，再看「是一种」和「拥有」的区别。', 'Avancez avec « Suivant » : comment {new Bus(…)} construit un objet couche par couche, puis la différence entre « est un » et « possède ».'));
  L.foot.append(P.say, P.dots, P.bar);
  P.go(0);
});

/* 24-abstrait.js */
// Classe abstraite, interface, interface fonctionnelle: a matrix filled row by row; each row comes with one Java
// line per column that compiles (green) or not (red).
JA.register('abstrait', (fig, kit) => {
  const {T, h, rich, player, layout, java} = kit;
  const L = layout(fig, {how: T('点「下一步」一行一行地看，也可以直接点左边的某一行。每一行下面是三行代码：绿色的能编译，红色的编译不过。', 'Avancez ligne par ligne avec « Suivant », ou touchez une ligne du tableau. Sous le tableau, une ligne de code par colonne : en vert elle compile, en rouge non.')});
  const cols = [
    {k: 'A', name: T('抽象类', 'Classe abstraite'), ex: 'Enseignant'},
    {k: 'I', name: T('接口', 'Interface'), ex: 'FormeGeometrique'},
    {k: 'F', name: T('函数式接口', 'Interface fonctionnelle'), ex: 'Convertisseur<E,S>'},
  ];
  const Y = (t, f) => ({v: 'yes', t: T(t || '可以', f || 'oui')});
  const N = (t, f) => ({v: 'no', t: T(t || '不行', f || 'non')});
  const M = (t, f) => ({v: 'mid', t: T(t, f)});
  const rows = [
    {lab: T('实例属性', 'Propriétés d\'instance'),
      c: [Y(), N(), N()],
      p: [['private String nom;', 1], ['private double rayon;', 0], ['private double taux;', 0]],
      say: T('抽象类可以有**实例属性**，比如每个教师的 {nom}。接口**没有实例属性**：接口里写的字段自动是 {public static final} 常量，必须当场赋值。', 'Une classe abstraite a des **propriétés d\'instance**, comme le {nom} de chaque enseignant. Une interface **n\'en a pas** : ses champs sont des constantes {public static final}, initialisées tout de suite.')},
    {lab: T('构造器', 'Constructeur'),
      c: [Y(), N(), N()],
      p: [['public Enseignant(String nom, int nbHeures) { … }', 1], ['public FormeGeometrique() { }', 0], ['public Convertisseur() { }', 0]],
      say: T('抽象类**有构造器**，虽然不能 {new}：子类用 {super(nom, nbHeures)} 调它，初始化共同的属性。接口没有属性要初始化，也就**没有构造器**。', 'Une classe abstraite **a des constructeurs**, même sans {new} : les sous-classes l\'appellent par {super(nom, nbHeures)}. Une interface n\'a rien à initialiser : **pas de constructeur**.')},
    {lab: T('抽象方法', 'Méthodes abstraites'),
      c: [Y(T('可以有', 'oui'), 'oui'), Y(), M('正好一个', 'une seule')],
      p: [['public abstract double calculSalaireAnnuel();', 1], ['public double calculerSurface();', 1], ['public S convertir(E e);', 1]],
      say: T('三者都能声明**没有方法体**的方法。接口里的方法不写 {abstract} 也是抽象的。函数式接口的定义就是：**正好一个**抽象方法。', 'Les trois peuvent déclarer des méthodes **sans corps**. Dans une interface, elles sont abstraites même sans {abstract}. Une interface fonctionnelle en a **exactement une**.')},
    {lab: T('带方法体的方法', 'Méthodes avec un corps'),
      c: [Y(), M('default、static', 'default, static'), M('default、static', 'default, static')],
      p: [['public String getNom() { return this.nom; }', 1], ['default double demiSurface() { return calculerSurface() / 2; }', 1], ['default void afficher(E e) { System.out.println(convertir(e)); }', 1]],
      say: T('抽象类的普通方法可以用属性，比如 {this.nom}。接口里带方法体的只能是 {default} 或 {static} 方法，它们只能调用别的方法，用不了对象的状态。{default} 方法不算抽象方法，所以 Convertisseur 仍然是函数式接口。', 'Une classe abstraite a des méthodes ordinaires qui utilisent les propriétés ({this.nom}). Dans une interface, seules les méthodes {default} et {static} ont un corps ; elles appellent d\'autres méthodes, sans état. Une {default} ne compte pas comme abstraite : Convertisseur reste fonctionnelle.')},
    {lab: T('直接 new', 'Instancier avec new'),
      c: [N(), N(), N()],
      p: [['new Enseignant("Ada", 192)', 0], ['new FormeGeometrique()', 0], ['new Convertisseur<Double,Double>()', 0]],
      say: T('三者都**不能实例化**：它们都缺方法体。要有对象，得 {new} 一个具体的子类或实现类，比如 {new Vacataire(…)}、{new Cercle(2.0)}。', 'Aucune des trois ne **s\'instancie** : il manque des corps de méthode. On crée un objet d\'une classe concrète : {new Vacataire(…)}, {new Cercle(2.0)}.')},
    {lab: T('一个类能用几个', 'Combien par classe'),
      c: [M('一个 extends', 'une, extends'), M('多个 implements', 'plusieurs'), M('多个 implements', 'plusieurs')],
      p: [['class Vacataire extends Enseignant', 1], ['class Cercle implements FormeGeometrique, Comparable<Cercle>', 1], ['class EurosEnDollars implements Convertisseur<Double,Double>', 1]],
      say: T('一个类**只能继承一个类**（{extends}），却可以**实现多个接口**（{implements}，用逗号隔开）。所以接口用来给一个类加上好几种行为。', 'Une classe hérite d\'**une seule** classe ({extends}) mais implémente **plusieurs** interfaces ({implements}, séparées par des virgules). Les interfaces ajoutent des comportements.')},
    {lab: T('能写成 lambda', 'Cible d\'une lambda'),
      c: [N(), N(T('两个抽象方法', 'deux abstraites'), 'deux abstraites'), Y()],
      p: [['Enseignant e = () -> 0.0;', 0], ['FormeGeometrique f = () -> 3.0;', 0], ['Convertisseur<Double,Double> enDollars = e -> e * 1.08;', 1]],
      say: T('lambda 只给**一个**方法写了方法体，所以只能赋给**函数式接口**。{FormeGeometrique} 有两个抽象方法，lambda 不知道实现哪一个；抽象类不行，因为它是类。', 'Une lambda donne le corps d\'**une seule** méthode : elle ne peut viser qu\'une **interface fonctionnelle**. {FormeGeometrique} a deux méthodes abstraites ; une classe abstraite n\'est pas une interface.')},
    {lab: T('用来做什么', 'À quoi ça sert'),
      c: [M('共同的模型', 'un modèle commun'), M('一份契约', 'un contrat'), M('一个行为', 'un comportement')],
      p: [['public abstract class Enseignant { … }', 1], ['public interface FormeGeometrique { … }', 1], ['public interface Convertisseur<E,S> { … }', 1]],
      say: T('抽象类把子类**共同的状态和代码**放在一起（教师都有 {nom}、{nbHeuresAn}）。接口是**契约**，只说能做什么。函数式接口是只有一个方法的契约，用 lambda 就能写出一个实现。', 'La classe abstraite regroupe l\'**état et le code communs** (tout enseignant a {nom} et {nbHeuresAn}). L\'interface est un **contrat** : ce que l\'objet sait faire. L\'interface fonctionnelle est un contrat d\'une seule méthode, qu\'une lambda réalise.')},
  ];

  const grid = h('div.ab-grid', {role: 'table'});
  grid.append(h('div.ab-corner'), ...cols.map(c => h('div.ab-ch', {role: 'columnheader'}, h('span.ab-cn', {text: c.name}), h('code.ab-cx', {text: c.ex}))));
  const rowEls = rows.map((r, i) => {
    const lab = h('button.ab-lab', {type: 'button', text: r.lab, onclick: () => { P.stop(); P.go(i); }});
    const cells = r.c.map(() => h('div.ab-cell', {role: 'cell'}, h('span.ab-q', {text: '?'})));
    grid.append(lab, ...cells);
    return {lab, cells};
  });
  const proof = h('div.ab-proofs');
  L.stage.append(h('div.ab-wrap', null, grid), proof);

  let shown = -1;
  function render(r, i) {
    rowEls.forEach((re, k) => {
      re.lab.classList.toggle('cur', k === i);
      re.cells.forEach((c, j) => {
        c.classList.toggle('cur', k === i);
        const want = k <= i ? rows[k].c[j] : null;
        const key = want ? want.v + want.t : '';
        if (c.dataset.key === key) return;
        c.dataset.key = key;
        c.innerHTML = '';
        if (!want) { c.append(h('span.ab-q', {text: '?'})); return; }
        const pill = h('span.ab-pill.' + want.v, {text: want.t});
        if (k === i && i > shown) pill.style.animationDelay = `${j * 160}ms`;
        c.append(pill);
      });
    });
    shown = Math.max(shown, i);
    proof.innerHTML = '';
    r.p.forEach(([src, ok], j) => {
      const line = h('div.ab-line.' + (ok ? 'ok' : 'bad'), {style: {animationDelay: `${150 + j * 180}ms`}},
        h('span.ab-who', {text: cols[j].name}),
        h('code.ab-src', {html: java(src)}),
        h('span.a-badge.' + (ok ? 'ok' : 'bad'), {text: ok ? T('编译通过', 'compile') : T('编译错误', 'ne compile pas')}));
      proof.append(line);
    });
  }
  const P = player(fig, rows, render, {every: 4200});
  L.foot.append(P.say, P.dots, P.bar);
  P.go(0);
});

/* 30-generique.js */
// Généricité: Paire<T> (course names first/second). A type dropped between the chevrons rewrites the class;
// labels point at the parts (generic class, type parameter, parameterized type, type argument, raw type);
// int refused, type safety, erasure, generic method with a bound.
JA.register('generique', (fig, {T, h, rich, java, player, layout, arrows, banner, reduce}) => {
  const L = layout(fig, {code: true, how: T('点一个类型，或者把它拖进 {Paire<…>} 的尖括号；也可以点「下一步」按顺序看。', 'Cliquez sur un type ou faites-le glisser entre les chevrons de {Paire<…>} ; « Suivant » suit l\'ordre du cours.')});
  fig.classList.add('g-fig');

  // ---- code: «X» marks a replaced type
  const pre = h('pre.a-code.dim', {lang: 'en', translate: 'no'});
  const codeEl = h('code');
  pre.append(codeEl);
  L.codeBox.append(pre);
  const mk = (line, cls) => line.split(/«([^»]*)»/).map((p, i) => (i % 2 ? `<mark class="g-m ${cls}">${java(p)}</mark>` : java(p))).join('') || ' ';
  function showCode(lines, on = [], err = [], cls = '') {
    codeEl.innerHTML = '';
    lines.forEach((l, i) => {
      const s = h('span.ln');
      s.innerHTML = mk(l, cls);
      if (on.includes(i)) s.classList.add('on');
      if (err.includes(i)) s.classList.add('err');
      codeEl.append(s);
    });
    const first = codeEl.children[(err[0] ?? on[0])];
    if (first && pre.scrollHeight > pre.clientHeight + 2) pre.scrollTo({top: Math.max(0, first.offsetTop - pre.clientHeight / 3), behavior: reduce ? 'auto' : 'smooth'});
  }
  const classLines = (x, head) => [
    `public class Paire<«T»> {${head ? '   // ' + head : ''}`,
    `    private «${x}» first;`,
    `    private «${x}» second;`,
    `    public Paire(«${x}» frt, «${x}» scd) {`,
    '        this.first = frt;',
    '        this.second = scd;',
    '    }',
    `    public «${x}» getFirst() { return this.first; }`,
    `    public void setFirst(«${x}» frt) { this.first = frt; }`,
    '}',
  ];

  // ---- stage: palette, declaration with labels, the object, erasure panel
  const pal = h('div.g-pal', {role: 'group', 'aria-label': T('类型', 'Types')});
  const decl = h('div.g-decl');
  const labels = h('div.g-labels');
  const declBox = h('div.g-declbox', null, labels, decl);
  const card = h('div.g-card');
  const er = h('div.g-er');
  L.stage.append(pal, declBox, card, er);
  const ar = arrows(L.stage);
  const ban = banner(L.stage);

  const chips = [
    {k: 'Integer', step: 1}, {k: 'String', step: 2}, {k: 'Etudiant', step: 3},
    {k: 'int', step: 5}, {k: 'raw', step: 6, label: T('不写', 'rien')},
  ];
  let slotEl = null;
  for (const c of chips) {
    const b = h('button.a-b.g-chip', {type: 'button', 'data-k': c.k, text: c.label || c.k});
    pal.append(b);
    // click or drag into the slot
    let start = null, ghost = null, moved = false;
    b.addEventListener('pointerdown', e => { start = [e.clientX, e.clientY]; moved = false; b.setPointerCapture(e.pointerId); });
    b.addEventListener('pointermove', e => {
      if (!start) return;
      if (!moved && Math.hypot(e.clientX - start[0], e.clientY - start[1]) > 6) {
        moved = true;
        ghost = h('div.g-ghost', {text: b.textContent});
        document.body.append(ghost);
        slotEl?.classList.add('want');
      }
      if (ghost) { ghost.style.left = `${e.clientX}px`; ghost.style.top = `${e.clientY}px`; }
    });
    const end = e => {
      if (!start) return;
      start = null;
      slotEl?.classList.remove('want');
      if (ghost) {
        ghost.remove(); ghost = null;
        const r = (slotEl || decl).getBoundingClientRect();
        const near = e.clientX > r.left - 40 && e.clientX < r.right + 40 && e.clientY > r.top - 40 && e.clientY < r.bottom + 40;
        if (near) { P.stop(); P.go(c.step); }
      }
    };
    b.addEventListener('pointerup', end);
    b.addEventListener('pointercancel', () => { start = null; ghost?.remove(); ghost = null; slotEl?.classList.remove('want'); });
    b.addEventListener('click', () => { if (!moved) { P.stop(); P.go(c.step); } });
  }

  // declaration: parts = [text | {t, k: 'grp'|'cls'|'slot'|'bound', kids}]
  function drawDecl(parts, labs, mode) {
    decl.innerHTML = '';
    const targets = {};
    const build = (list, host) => list.forEach(p => {
      if (typeof p === 'string') { host.append(h('span.g-rest', {html: java(p)})); return; }
      const el = h(`span.g-${p.k}`, {class: p.c});
      if (p.t !== undefined) el.innerHTML = java(p.t);
      if (p.kids) build(p.kids, el);
      targets[p.k] = el;
      host.append(el);
    });
    build(parts, decl);
    slotEl = targets.slot || null;
    decl.className = `g-decl ${mode || ''}`;
    labels.innerHTML = '';
    const keys = new Set();
    labs.forEach((l, i) => {
      const lab = h(`span.g-lab.${l.c || 'acc'}`, {html: rich(l.t)});
      labels.append(lab);
      if (targets[l.to]) { ar.link('l' + i, lab, targets[l.to], {side: 'down', cls: l.c === 'bad' ? 'red' : l.c === 'amb' ? 'amber' : l.c === 'mut' ? 'muted' : ''}); keys.add('l' + i); }
    });
    ar.keep(keys);
    ar.follow(500);
  }
  const typeDecl = (x, rest, slotC) => [{k: 'grp', kids: [{k: 'cls', t: 'Paire'}, '<', {k: 'slot', t: x, c: slotC}, '>']}, rest];

  // the object built from the declaration
  function drawCard(o) {
    if (!o) { card.className = 'g-card off'; return; }
    const was = card.dataset.sig;
    const sig = JSON.stringify(o);
    if (was === sig) return;
    card.dataset.sig = sig;
    card.className = `g-card ${o.c || ''}`;
    card.innerHTML = '';
    card.append(h('p.a-oh', null, h('span.a-cls', {text: o.title})),
      ...o.rows.map(r => h('div.a-row', null, h('span.a-n', null, h('span.a-t', {text: r.t + ' '}), r.n), h('span.a-v', {text: r.v, class: r.bad ? 'g-badv' : ''}))));
    if (o.note) card.append(h('p.a-note', {text: o.note}));
    if (!reduce) card.animate([{opacity: 0, transform: 'scale(.94)'}, {opacity: 1, transform: 'none'}], {duration: 380, easing: 'cubic-bezier(.2,.8,.2,1)'});
  }

  // erasure: two compile-time classes slide together into one run-time class
  let erTimer = null;
  function drawErasure(on) {
    clearTimeout(erTimer);
    er.innerHTML = '';
    er.classList.toggle('on', !!on);
    if (!on) return;
    const c1 = h('div.g-ec', null, h('p.g-et', {text: T('编译时', 'À la compilation')}), h('p.g-en', {html: java('Paire<String>')}));
    const c2 = h('div.g-ec', null, h('p.g-et', {text: T('编译时', 'À la compilation')}), h('p.g-en', {html: java('Paire<Integer>')}));
    const one = h('div.g-ec.g-one', null, h('p.g-et', {text: T('运行时', 'À l\'exécution')}), h('p.g-en', {html: java('Paire')}), h('p.g-ef', {html: java('Object first; Object second;')}));
    const row = h('div.g-erow', null, c1, c2);
    er.append(row, one);
    const go = () => {
      const r1 = c1.getBoundingClientRect(), r2 = c2.getBoundingClientRect(), ro = one.getBoundingClientRect();
      const cx = ro.left + ro.width / 2, cy = ro.top + ro.height / 2;
      const opt = {duration: 800, easing: 'cubic-bezier(.5,0,.2,1)'};
      setTimeout(() => row.classList.add('done'), 800);
      c1.animate([{transform: 'none', opacity: 1}, {transform: `translate(${cx - (r1.left + r1.width / 2)}px,${cy - (r1.top + r1.height / 2)}px) scale(.8)`, opacity: 0}], opt);
      c2.animate([{transform: 'none', opacity: 1}, {transform: `translate(${cx - (r2.left + r2.width / 2)}px,${cy - (r2.top + r2.height / 2)}px) scale(.8)`, opacity: 0}], opt);
      one.classList.add('show');
      one.animate([{opacity: 0, transform: 'scale(.7)'}, {opacity: 1, transform: 'scale(1.06)', offset: .8}, {opacity: 1, transform: 'none'}], {duration: 700, delay: 550, easing: 'ease-out', fill: 'backwards'});
    };
    if (reduce) { row.classList.add('done'); one.classList.add('show'); } else erTimer = setTimeout(go, 700);
  }

  const lab = {
    gen: {t: T('泛型类', 'classe générique'), to: 'grp'},
    par: {t: T('类型参数', 'paramètre de type'), to: 'slot'},
    typ: {t: T('参数化类型', 'type paramétré'), to: 'grp'},
    arg: {t: T('类型实参', 'argument de type'), to: 'slot'},
  };
  const use = {
    Integer: ['Paire<«Integer»> p = new Paire<>(3, 7);', '«Integer» a = p.getFirst();      // pas de cast'],
    String: ['Paire<«String»> p = new Paire<>("Lina", "Max");', '«String» s = p.getFirst();'],
    Etudiant: ['Paire<«Etudiant»> p = new Paire<>(lina, max);', '«Etudiant» e = p.getFirst();'],
  };
  const concrete = (x, vals) => ({
    code: () => { const c = classLines(x, `T = ${x}`); showCode([...c, '', ...use[x]], [c.length + 1, c.length + 2]); },
    decl: () => drawDecl(typeDecl(x, ' p'), [lab.typ, lab.arg]),
    card: {title: `Paire<${x}>`, rows: [{t: x, n: 'first', v: vals[0]}, {t: x, n: 'second', v: vals[1]}]},
  });
  const S = {
    Integer: concrete('Integer', ['3', '7']),
    String: concrete('String', ['"Lina"', '"Max"']),
    Etudiant: concrete('Etudiant', ['Lina', 'Max']),
  };

  const steps = [
    {k: 'T', say: T('这是**泛型类** {Paire<T>}：尖括号里的 {T} 是**类型参数**，代表一个还没定下来的类型。属性、构造器、方法里的每个 {T} 都是它。点上面一个类型，或者把它拖进尖括号。',
      'Voici une **classe générique** {Paire<T>} : {T} entre chevrons est le **paramètre de type**, un type pas encore fixé. Chaque {T} des propriétés, du constructeur et des méthodes le désigne. Cliquez sur un type ou faites-le glisser entre les chevrons.'),
    run() { showCode(classLines('T'), [0]); drawDecl([{k: 'grp', kids: [{k: 'kw', t: 'class '}, {k: 'cls', t: 'Paire'}, '<', {k: 'slot', t: 'T', c: 'empty'}, '>']}], [lab.gen, lab.par]); drawCard(null); }},
    {k: 'Integer', say: T('写 {Paire<Integer>}：{Integer} 是**类型实参**，整个 {Paire<Integer>} 叫**参数化类型**。编译器把每个 {T} 都当成 {Integer}，所以 {getFirst()} 直接返回 {Integer}，不用强制转换。',
      'Dans {Paire<Integer>}, {Integer} est l\'**argument de type** et {Paire<Integer>} un **type paramétré**. Le compilateur lit chaque {T} comme {Integer} : {getFirst()} rend un {Integer}, sans transtypage.'),
    run() { S.Integer.code(); S.Integer.decl(); drawCard(S.Integer.card); }},
    {k: 'String', say: T('换成 {String}：还是同一个类，代码只写了一次，现在每个 {T} 都是 {String}。泛型的用处就在这里：不用为每种类型各写一个 Paire。',
      'Avec {String} : la même classe, écrite une seule fois ; chaque {T} vaut maintenant {String}. C\'est l\'intérêt de la généricité : pas une classe Paire par type.'),
    run() { S.String.code(); S.String.decl(); drawCard(S.String.card); }},
    {k: 'Etudiant', say: T('自己写的类也可以：{Paire<Etudiant>} 装两个学生。类型实参可以是任何**对象类型**。',
      'Une classe écrite par nous convient aussi : {Paire<Etudiant>} contient deux étudiants. L\'argument de type peut être n\'importe quel **type objet**.'),
    run() { S.Etudiant.code(); S.Etudiant.decl(); drawCard(S.Etudiant.card); }},
    {k: 'Integer', say: T('**类型安全**：{p} 是 {Paire<Integer>}，{setFirst} 要的是 {Integer}。传 {"x"} 在**编译时**就报错，用不着等到运行。',
      '**Sécurité des types** : {p} est une {Paire<Integer>}, {setFirst} attend un {Integer}. {"x"} est refusé **dès la compilation**, sans attendre l\'exécution.'),
    ban: [T('编译错误：要 Integer，给了 String', 'Ne compile pas : String au lieu d\'Integer'), 'bad'],
    run() {
      const c = classLines('Integer', 'T = Integer');
      showCode([...c, '', ...use.Integer, 'p.setFirst("x");                 // ne compile pas'], [8], [c.length + 3]);
      drawDecl(typeDecl('Integer', ' p'), [lab.arg]);
      drawCard({title: 'Paire<Integer>', c: 'shake', rows: [{t: 'Integer', n: 'first', v: '"x" ?', bad: true}, {t: 'Integer', n: 'second', v: '7'}]});
    }},
    {k: 'int', say: T('{int} 放不进去：类型实参只能是**对象类型**，{int}、{double} 这样的基本类型不行。要用**包装类** {Integer}；写 {new Paire<>(3, 7)} 时，{3} 会**自动装箱**成 {Integer}。',
      '{int} est refusé : un argument de type est un **type objet**, jamais un type primitif comme {int} ou {double}. On prend la **classe enveloppe** {Integer} ; dans {new Paire<>(3, 7)}, {3} est **autoboxé** en {Integer}.'),
    ban: [T('编译错误：int 是基本类型', 'Ne compile pas : int est primitif'), 'bad'],
    run() {
      const c = classLines('int', 'T = int ?');
      showCode([...c, '', 'Paire<«int»> p = new Paire<>(3, 7);       // ne compile pas', 'Paire<Integer> p = new Paire<>(3, 7);   // 3 devient un Integer'], [c.length + 2], [c.length + 1], 'bad');
      drawDecl(typeDecl('int', ' p', 'bad'), [{t: T('基本类型：不行', 'type primitif : refusé'), to: 'slot', c: 'bad'}], 'shake');
      drawCard({title: T('改用 Paire<Integer>', 'Avec Paire<Integer>'), rows: [{t: 'Integer', n: 'first', v: '3'}, {t: 'Integer', n: 'second', v: '7'}], note: T('3 和 7 自动装箱成 Integer', '3 et 7 autoboxés en Integer')});
    }},
    {k: 'raw', say: T('尖括号整个不写，{Paire} 就是**原始类型**：编译器只给一个警告，每个 {T} 都当成 {Object}。什么都能放进去，取出来要自己强制转换，类型不对要到运行时才抛 {ClassCastException}。',
      'Sans chevrons, {Paire} est un **type brut** : un simple avertissement, et chaque {T} devient {Object}. On peut y mettre n\'importe quoi, mais il faut transtyper à la lecture, et une erreur de type n\'apparaît qu\'à l\'exécution ({ClassCastException}).'),
    ban: [T('警告：使用了原始类型', 'Avertissement : type brut'), 'amb'],
    run() {
      const c = classLines('Object', 'T = Object');
      showCode([...c, '', 'Paire p = new Paire(3, "x");               // avertissement', 'Integer a = (Integer) p.getFirst();', 'Integer b = (Integer) p.getSecond();  // ClassCastException'], [c.length + 1, c.length + 2], [c.length + 3], 'raw');
      drawDecl([{k: 'grp', kids: [{k: 'cls', t: 'Paire'}]}, ' p'], [{t: T('原始类型', 'type brut'), to: 'grp', c: 'amb'}]);
      drawCard({title: 'Paire', c: 'raw', rows: [{t: 'Object', n: 'first', v: '3'}, {t: 'Object', n: 'second', v: '"x"', bad: true}], note: T('一个 Integer，一个 String：编译器拦不住', 'Un Integer et un String : le compilateur ne dit rien')});
    }},
    {k: 'er', say: T('**类型擦除**：类型实参只在编译时检查。运行时 {Paire<String>} 和 {Paire<Integer>} 用的是**同一个** {Paire} 类，{T} 换成了 {Object}，所以 {p1.getClass() == p2.getClass()} 是 {true}。不能写 {new T()}，原因也在这里：运行时已经不知道 {T} 是什么。',
      '**Effacement des types** : les arguments de type ne servent qu\'à la compilation. À l\'exécution, {Paire<String>} et {Paire<Integer>} sont **la même** classe {Paire}, où {T} est devenu {Object} : {p1.getClass() == p2.getClass()} vaut {true}. D\'où l\'interdiction de {new T()} : à l\'exécution, {T} n\'est plus connu.'),
    run() {
      showCode([...classLines('Object', 'après effacement'), '', 'Paire<String> p1 = new Paire<>("Lina", "Max");', 'Paire<Integer> p2 = new Paire<>(3, 7);', 'p1.getClass() == p2.getClass()     // true'], [13], [], 'raw');
      drawDecl([{k: 'grp', kids: [{k: 'cls', t: 'Paire'}, '<', {k: 'slot', t: 'T', c: 'empty'}, '>']}], [{t: T('运行时 T 被擦掉', 'T effacé à l\'exécution'), to: 'slot', c: 'mut'}]);
      drawCard(null);
    }},
    {k: 'm', say: T('**泛型方法**自己声明类型参数，{<T>} 写在返回类型前面。{extends Comparable<T>} 是**上界**：{T} 必须能用 {compareTo} 比较。调用时不用写类型，编译器从实参推出来：{max(3, 7)} 里 {T} 是 {Integer}。',
      'Une **méthode générique** déclare son propre paramètre de type, {<T>} avant le type de retour. {extends Comparable<T>} est une **borne supérieure** : {T} doit savoir se comparer avec {compareTo}. À l\'appel, le compilateur déduit {T} des arguments : dans {max(3, 7)}, {T} vaut {Integer}.'),
    run() {
      showCode(['public static <«T» extends Comparable<T>> T max(T a, T b) {', '    return a.compareTo(b) >= 0 ? a : b;', '}', '', 'String s = max("Lina", "Max");    // T = String', 'Integer n = max(3, 7);            // T = Integer'], [0, 4, 5]);
      drawDecl(['static ', {k: 'grp', kids: ['<', {k: 'slot', t: 'T'}, {k: 'bound', t: ' extends Comparable<T>'}, '>']}, ' T max(T a, T b)'],
        [{t: T('泛型方法', 'méthode générique'), to: 'grp'}, {t: T('上界', 'borne supérieure'), to: 'bound', c: 'amb'}], 'small');
      drawCard(null);
    }},
  ];
  const P = player(fig, steps, st => {
    [...pal.children].forEach(b => b.setAttribute('aria-pressed', String(b.dataset.k === st.k)));
    st.run();
    if (st.ban) ban.show(st.ban[0], st.ban[1] === 'amb' ? 'info g-amb' : st.ban[1]); else ban.hide();
    drawErasure(st.k === 'er');
    pal.classList.toggle('off', st.k === 'm' || st.k === 'er');
  });
  L.foot.append(P.say, P.dots, P.bar);
  P.go(0);
});

/* 32-collections.js */
// Collections: the same names fed into List, Set, Map, a Deque used as a queue (FIFO) and as a stack (LIFO),
// the circular array of TP3 (FileAttente), and a four-question guide to pick a structure.
JA.register('collections', (fig, {T, h, rich, code, player, layout, measure, flip, restart, reduce}) => {
  const L = layout(fig, {code: true, how: T('先选一种结构，再点「下一步」看同一串名字放进去会怎样；最后一项「怎么选」用四个问题帮你挑结构。', 'Choisissez une structure, puis « Suivant » pour y ranger les mêmes noms ; « Lequel choisir » donne la structure en quatre questions.')});
  fig.classList.add('c-fig');

  // ---- stage: incoming lane, the structure, the value returned, what came out
  const inLane = h('div.c-lane.c-in');
  const box = h('div.c-box');
  const ret = h('p.a-out.c-ret');
  const outLane = h('div.c-lane.c-outl');
  L.stage.append(inLane, box, ret, outLane);
  const chips = new Map();
  const chip = (id, label) => {
    let e = chips.get(id);
    if (!e) { e = h('span.c-chip', {text: label, 'data-id': id}); chips.set(id, e); e.classList.add('enter'); setTimeout(() => e.classList.remove('enter'), 500); }
    return e;
  };
  const lab = t => h('span.c-lab', {text: t});
  let lastVals = {};

  function draw(mode, st) {
    const movers = measure([...chips.values(), ...L.stage.querySelectorAll('.c-mark')].filter(e => e.isConnected));
    inLane.replaceChildren(lab(T('下一个', 'À ajouter')), ...(st.in || []).map(c => { const e = chip(c.id, c.v); e.classList.toggle('rej', !!c.rej); if (c.rej) restart(e, 'rej'); return e; }));
    inLane.classList.toggle('empty', !(st.in || []).length);
    outLane.replaceChildren(lab(T('取出', 'Sortis')), ...(st.out || []).map(c => chip(c.id, c.v)));
    outLane.classList.toggle('empty', !(st.out || []).length);
    if (st.ret) { const [x, v] = st.ret.split('  '); ret.replaceChildren(h('span', {text: x}), h('span.c-rv', {text: v})); restart(ret, 'in'); } else ret.innerHTML = '&nbsp;';
    ret.classList.toggle('blank', !st.ret);
    for (const e of chips.values()) e.classList.remove('hi', 'dup');
    box.className = `c-box c-${mode}`;
    const items = st.items || [];
    if (mode === 'list') {
      box.replaceChildren(...items.map((c, i) => h('div.c-slot', null, chip(c.id, c.v), h('span.c-idx', {text: `[${i}]`}))),
        ...(items.length ? [] : [h('span.c-empty', {text: T('空列表', 'liste vide')})]));
    } else if (mode === 'set') {
      box.replaceChildren(...items.map(c => chip(c.id, c.v)), ...(items.length ? [] : [h('span.c-empty', {text: T('空集合', 'ensemble vide')})]));
    } else if (mode === 'map') {
      const vals = {};
      box.replaceChildren(...items.map(c => {
        vals[c.v] = c.n;
        const v = h('span.c-val', {text: c.n});
        if (lastVals[c.v] !== undefined && lastVals[c.v] !== c.n) restart(v, 'chg');
        return h('div.c-entry', {'data-k': c.v}, chip(c.id, c.v), h('span.c-eq', {text: '='}), v);
      }), ...(items.length ? [] : [h('span.c-empty', {text: T('空映射', 'table vide')})]));
      lastVals = vals;
    } else if (mode === 'file') {
      box.replaceChildren(h('span.c-end.c-head', {text: T('头：poll 从这里出', 'tête : poll')}), h('div.c-row', null, ...items.map(c => chip(c.id, c.v))), h('span.c-end.c-tail', {text: T('尾：offer 从这里进', 'queue : offer')}));
    } else if (mode === 'pile') {
      box.replaceChildren(h('span.c-end', {text: T('栈顶：push 和 pop 都在这里', 'sommet : push et pop')}), h('div.c-col', null, ...[...items].reverse().map(c => chip(c.id, c.v))), h('span.c-floor'));
    } else if (mode === 'ring') {
      const cells = [0, 1, 2, 3].map(i => {
        const c = items.find(x => x.at === i);
        return h('div.c-cell', {'data-i': i, class: st.wrap && i === 0 ? 'wrap' : ''}, c ? chip(c.id, c.v) : h('span.c-null', {text: 'null'}), h('span.c-idx', {text: `[${i}]`}));
      });
      const marks = h('div.c-marks', null, ...[0, 1, 2, 3].map(i => h('div.c-mcell', {'data-i': i})));
      const tm = ringMarks.tete, fm = ringMarks.fin;
      marks.children[st.tete].append(tm);
      if (st.nb < 4) marks.children[(st.tete + st.nb) % 4].append(fm);
      fm.style.display = st.nb < 4 ? '' : 'none';
      const ringRow = h('div.c-cells', null, ...cells);
      const svg = h('svg.c-arc', {'aria-hidden': 'true'}, h('path', {class: st.wrap ? 'on' : ''}));
      const counters = h('p.c-count', {html: rich(`{tete = ${st.tete}}   {nb = ${st.nb}}`)});
      box.replaceChildren(h('div.c-ringwrap', null, svg, ringRow, marks), counters);
      requestAnimationFrame(() => drawArc(svg, ringRow));
    }
    for (const id of st.hi || []) chips.get(id)?.classList.add('hi');
    for (const id of st.dup || []) chips.get(id)?.classList.add('dup');
    flip(movers);
  }
  const ringMarks = {tete: h('span.c-mark.c-tete', {text: 'tete'}), fin: h('span.c-mark.c-fin', {text: T('下一个写这里', 'prochain ajout')})};
  function drawArc(svg, row) {
    const W = row.getBoundingClientRect(), c0 = row.children[0].getBoundingClientRect(), c3 = row.children[3].getBoundingClientRect();
    const x0 = c0.left + c0.width / 2 - W.left, x3 = c3.left + c3.width / 2 - W.left;
    svg.setAttribute('viewBox', `0 0 ${W.width} 34`);
    svg.querySelector('path').setAttribute('d', `M${x3},32 C${x3},2 ${x0},2 ${x0},30`);
  }

  // ---- the six structures
  const N = [['e1', 'Lina'], ['e2', 'Max'], ['e3', 'Lina'], ['e4', 'Zoé']].map(([id, v]) => ({id, v}));
  const [a, b, c, d] = N;
  const M = {
    list: {
      label: 'List',
      code: `List<String> liste = new ArrayList<>();
liste.add("Lina");          // indice 0
liste.add("Max");           // indice 1
liste.add("Lina");          // doublon gardé
liste.add("Zoé");
liste.get(2);               // "Lina"
liste.remove(0);            // les suivants avancent`,
      steps: [
        {at: 0, s: {in: [a], items: []}, say: T('{ArrayList} 是 {List} 最常用的实现。列表里的元素**有位置**，下标从 {0} 开始。', '{ArrayList} est l\'implémentation de {List} la plus courante. Chaque élément a une **position**, à partir de l\'indice {0}.')},
        {at: 1, s: {in: [b], items: [a], ret: 'add("Lina")  true'}, say: T('{add} 放到末尾：下标 {0}。', '{add} ajoute à la fin : indice {0}.')},
        {at: 2, s: {in: [c], items: [a, b], ret: 'add("Max")  true'}, say: T('下一个排在后面：下标 {1}。', 'Le suivant se range derrière : indice {1}.')},
        {at: 3, s: {in: [d], items: [a, b, c], dup: ['e1', 'e3'], ret: 'add("Lina")  true'}, say: T('又来一个 {"Lina"}：List **允许重复**，照样收下，下标 {2}。', 'Encore {"Lina"} : une liste **accepte les doublons**, il va à l\'indice {2}.')},
        {at: 4, s: {items: [a, b, c, d], ret: 'add("Zoé")  true'}, say: T('四个元素，顺序就是加入的顺序。', 'Quatre éléments, dans l\'ordre d\'ajout.')},
        {at: 5, s: {items: [a, b, c, d], hi: ['e3'], ret: 'get(2)  "Lina"'}, say: T('{get(2)} 按**下标**直接取：第三个元素 {"Lina"}。', '{get(2)} lit par **indice** : le troisième élément, {"Lina"}.')},
        {at: 6, s: {items: [b, c, d], out: [a], ret: 'remove(0)  "Lina"'}, say: T('{remove(0)} 拿走第一个，后面的元素都往前挪一格，**下标跟着变**。', '{remove(0)} retire le premier ; les suivants avancent d\'une case et **changent d\'indice**.')},
      ],
    },
    set: {
      label: 'Set',
      code: `Set<String> ens = new HashSet<>();
ens.add("Lina");            // true
ens.add("Max");             // true
ens.add("Lina");            // false : déjà présent
ens.add("Zoé");             // true
ens.contains("Max");        // true`,
      steps: [
        {at: 0, s: {in: [a], items: []}, say: T('{HashSet} 是 {Set} 的常用实现。集合**不保存重复元素**，也没有下标。', '{HashSet} est l\'implémentation courante de {Set}. Un ensemble **ne garde pas de doublons** et n\'a pas d\'indices.')},
        {at: 1, s: {in: [b], items: [a], ret: 'add("Lina")  true'}, say: T('{add("Lina")} 返回 {true}：加进去了。', '{add("Lina")} renvoie {true} : l\'élément est ajouté.')},
        {at: 2, s: {in: [c], items: [a, b], ret: 'add("Max")  true'}, say: T('{"Max"} 也加进去。', '{"Max"} est ajouté aussi.')},
        {at: 3, s: {in: [{...c, rej: true}], items: [a, b], hi: ['e1'], ret: 'add("Lina")  false'}, say: T('第二个 {"Lina"} 被弹回：集合里已经有一个和它 {equals} 的元素，{add} 返回 {false}。', 'Le second {"Lina"} est refusé : l\'ensemble contient déjà un élément égal au sens d\'{equals}, {add} renvoie {false}.')},
        {at: 4, s: {items: [a, b, d], ret: 'add("Zoé")  true'}, say: T('最后剩三个元素。{HashSet} 不保证顺序，打印出来的顺序可能和加入的顺序不一样。', 'Il reste trois éléments. {HashSet} ne garantit aucun ordre : l\'affichage peut différer de l\'ordre d\'ajout.')},
        {at: 5, s: {items: [a, b, d], hi: ['e2'], ret: 'contains("Max")  true'}, say: T('集合最擅长回答「在不在里面」：{contains("Max")} 是 {true}。', 'Un ensemble sert surtout à savoir si un élément est dedans : {contains("Max")} vaut {true}.')},
      ],
    },
    map: {
      label: 'Map',
      code: `Map<String, Integer> notes = new HashMap<>();
notes.put("Lina", 12);      // null
notes.put("Max", 15);       // null
notes.put("Lina", 17);      // 12 : valeur remplacée
notes.put("Zoé", 9);        // null
notes.get("Lina");          // 17`,
      steps: (() => {
        const ka = {id: 'k1', v: 'Lina'}, kb = {id: 'k2', v: 'Max'}, kd = {id: 'k4', v: 'Zoé'};
        const inc = (id, v, n) => [{id, v: `${v}, ${n}`}];
        return [
          {at: 0, s: {in: inc('m1', 'Lina', 12), items: []}, say: T('{Map<K,V>} 把**键**和**值**配成一对：这里键是名字（{String}），值是分数（{Integer}）。', '{Map<K,V>} associe une **clé** à une **valeur** : ici la clé est un nom ({String}), la valeur une note ({Integer}).')},
          {at: 1, s: {in: inc('m2', 'Max', 15), items: [{...ka, n: 12}], ret: 'put("Lina", 12)  null'}, say: T('{put("Lina", 12)}：新键，存进去，返回 {null}，因为以前没有值。', '{put("Lina", 12)} : nouvelle clé ; renvoie {null}, il n\'y avait pas de valeur.')},
          {at: 2, s: {in: inc('m3', 'Lina', 17), items: [{...ka, n: 12}, {...kb, n: 15}], ret: 'put("Max", 15)  null'}, say: T('{"Max"} 对应 {15}。', '{"Max"} donne {15}.')},
          {at: 3, s: {in: inc('m4', 'Zoé', 9), items: [{...ka, n: 17}, {...kb, n: 15}], hi: ['k1'], ret: 'put("Lina", 17)  12'}, say: T('同一个键 {"Lina"} 再 {put} 一次：**不会多出一行**，旧值 {12} 换成 {17}，{put} 返回旧值 {12}。键不能重复，值可以重复。', 'Même clé {"Lina"} : **pas de nouvelle ligne**, la valeur {12} est remplacée par {17} et {put} renvoie {12}. Les clés sont uniques, les valeurs non.')},
          {at: 4, s: {items: [{...ka, n: 17}, {...kb, n: 15}, {...kd, n: 9}], ret: 'put("Zoé", 9)  null'}, say: T('{"Zoé"} 对应 {9}。一共三个键。', '{"Zoé"} donne {9}. Trois clés en tout.')},
          {at: 5, s: {items: [{...ka, n: 17}, {...kb, n: 15}, {...kd, n: 9}], hi: ['k1'], ret: 'get("Lina")  17'}, say: T('{get("Lina")} **按键查值**，得到 {17}。', '{get("Lina")} **cherche par clé** : {17}.')},
        ];
      })(),
    },
    file: {
      label: T('队列 FIFO', 'File FIFO'),
      code: `Deque<String> file = new ArrayDeque<>();
file.offer("Lina");         // entre en queue
file.offer("Max");
file.offer("Lina");
file.offer("Zoé");
file.poll();                // "Lina" : premier entré
file.poll();                // "Max"`,
      steps: [
        {at: 0, s: {in: [a], items: []}, say: T('{ArrayDeque} 两头都能进出。当**队列**用：从尾部 {offer} 进，从头部 {poll} 出。', '{ArrayDeque} s\'utilise par les deux bouts. En **file** : on entre en queue avec {offer}, on sort en tête avec {poll}.')},
        {at: 1, s: {in: [b], items: [a]}, say: T('{"Lina"} 排进队尾。', '{"Lina"} se place en queue.')},
        {at: 2, s: {in: [c], items: [a, b]}, say: T('{"Max"} 排在后面。', '{"Max"} se place derrière.')},
        {at: 3, s: {in: [d], items: [a, b, c]}, say: T('{"Lina"} 再来也照样排队：队列允许重复。', '{"Lina"} revient : une file accepte les doublons.')},
        {at: 4, s: {items: [a, b, c, d]}, say: T('{"Zoé"} 排在最后。', '{"Zoé"} ferme la marche.')},
        {at: 5, s: {items: [b, c, d], out: [a], ret: 'poll()  "Lina"'}, say: T('{poll()} 从头部取出**最先来的** {"Lina"}：**先进先出**，FIFO。', '{poll()} sort la tête, **le premier arrivé**, {"Lina"} : **premier entré, premier sorti** (FIFO).')},
        {at: 6, s: {items: [c, d], out: [a, b], ret: 'poll()  "Max"'}, say: T('再 {poll()} 一次，出来的是 {"Max"}。', 'Un autre {poll()} : {"Max"}.')},
      ],
    },
    pile: {
      label: T('栈 LIFO', 'Pile LIFO'),
      code: `Deque<String> pile = new ArrayDeque<>();
pile.push("Lina");          // posé au sommet
pile.push("Max");
pile.push("Lina");
pile.push("Zoé");
pile.pop();                 // "Zoé" : dernier entré
pile.pop();                 // "Lina"`,
      steps: [
        {at: 0, s: {in: [a], items: []}, say: T('同一个 {ArrayDeque} 当**栈**用：{push} 放到顶上，{pop} 从顶上拿。', 'La même {ArrayDeque} en **pile** : {push} pose au sommet, {pop} retire du sommet.')},
        {at: 1, s: {in: [b], items: [a]}, say: T('{"Lina"} 在最底下。', '{"Lina"} est en bas.')},
        {at: 2, s: {in: [c], items: [a, b]}, say: T('{"Max"} 压在上面。', '{"Max"} se pose dessus.')},
        {at: 3, s: {in: [d], items: [a, b, c]}, say: T('{"Lina"} 再压一层。', '{"Lina"} encore par-dessus.')},
        {at: 4, s: {items: [a, b, c, d]}, say: T('{"Zoé"} 在最顶上。', '{"Zoé"} est au sommet.')},
        {at: 5, s: {items: [a, b, c], out: [d], ret: 'pop()  "Zoé"'}, say: T('{pop()} 拿走**最后放上去的** {"Zoé"}：**后进先出**，LIFO。', '{pop()} retire **le dernier posé**, {"Zoé"} : **dernier entré, premier sorti** (LIFO).')},
        {at: 6, s: {items: [a, b], out: [d, c], ret: 'pop()  "Lina"'}, say: T('再 {pop()}，出来的是第二个 {"Lina"}；最先放进去的 {"Lina"} 要到最后才出来。', 'Puis {pop()} donne le second {"Lina"} ; le premier posé sortira en dernier.')},
      ],
    },
    ring: {
      label: T('循环数组', 'Tableau circulaire'),
      code: `noms[(tete + nb) % noms.length] = nom;   // dans ajouter
tete = (tete + 1) % noms.length;          // dans mettreEnLigne

FileAttente f = new FileAttente(4);
f.ajouter("Lina");
f.ajouter("Max");
f.ajouter("Lina");
f.mettreEnLigne();          // "Lina"
f.ajouter("Zoé");           // (1 + 2) % 4 = 3
f.ajouter("Paul");          // (1 + 3) % 4 = 0
f.ajouter("Ana");           // pleine : false
f.mettreEnLigne();          // "Max"`,
      steps: (() => {
        const e = {id: 'r5', v: 'Zoé'}, p = {id: 'r6', v: 'Paul'}, an = {id: 'r7', v: 'Ana'};
        const A = {...a, at: 0}, B = {...b, at: 1}, C = {...c, at: 2}, E = {...e, at: 3}, P = {...p, at: 0};
        return [
          {at: 3, s: {in: [a], items: [], tete: 0, nb: 0}, say: T('TP3 的等待队列：一个容量固定为 {4} 的数组。{tete} 是第一个人的下标，{nb} 是排队的人数。', 'La file d\'attente du TP3 : un tableau de capacité {4}. {tete} est l\'indice du premier, {nb} le nombre de personnes.')},
          {at: [0, 4], s: {in: [b], items: [A], tete: 0, nb: 1, ret: 'ajouter("Lina")  true'}, say: T('{ajouter} 写到 {(tete + nb) % 4}，也就是 {0}。', '{ajouter} écrit en {(tete + nb) % 4}, soit {0}.')},
          {at: [0, 5], s: {in: [c], items: [A, B], tete: 0, nb: 2, ret: 'ajouter("Max")  true'}, say: T('下一个写到 {1}。', 'Le suivant va en {1}.')},
          {at: [0, 6], s: {in: [e], items: [A, B, C], tete: 0, nb: 3, ret: 'ajouter("Lina")  true'}, say: T('再一个写到 {2}。', 'Puis en {2}.')},
          {at: [1, 7], s: {in: [e], items: [B, C], out: [a], tete: 1, nb: 2, ret: 'mettreEnLigne()  "Lina"'}, say: T('{mettreEnLigne} 取出 {tete} 处的 {"Lina"}。**其他元素一个都不挪**，只是 {tete} 往前走一格，变成 {1}。', '{mettreEnLigne} sort {"Lina"}, à l\'indice {tete}. **Rien ne se décale** : seul {tete} avance, il vaut {1}.')},
          {at: [0, 8], s: {in: [p], items: [B, C, E], out: [a], tete: 1, nb: 3, ret: 'ajouter("Zoé")  true'}, say: T('{"Zoé"} 写到 {(1 + 2) % 4}，也就是 {3}，数组的最后一格。', '{"Zoé"} va en {(1 + 2) % 4}, soit {3}, la dernière case.')},
          {at: [0, 9], s: {in: [an], items: [P, B, C, E], out: [a], tete: 1, nb: 4, wrap: true, hi: ['r6'], ret: 'ajouter("Paul")  true'}, say: T('{"Paul"}：{(1 + 3) % 4} 等于 {0}，**绕回数组开头**，用上刚空出来的格子。这就是循环数组。', '{"Paul"} : {(1 + 3) % 4} vaut {0}, **retour au début** du tableau, dans la case libérée. C\'est le tableau circulaire.')},
          {at: 10, s: {in: [{...an, rej: true}], items: [P, B, C, E], out: [a], tete: 1, nb: 4, ret: 'ajouter("Ana")  false'}, say: T('{nb} 等于 {4}，满了：{ajouter("Ana")} 返回 {false}，什么都不写。', '{nb} vaut {4}, la file est pleine : {ajouter("Ana")} renvoie {false} sans rien écrire.')},
          {at: [1, 11], s: {items: [P, C, E], out: [a, b], tete: 2, nb: 3, ret: 'mettreEnLigne()  "Max"'}, say: T('再 {mettreEnLigne}：出来的是 {"Max"}，{tete} 变成 {2}。先来的人还是先出去。', 'Nouveau {mettreEnLigne} : {"Max"} sort, {tete} vaut {2}. Le premier arrivé sort toujours le premier.')},
        ];
      })(),
    },
  };

  // ---- choosing: four questions
  const quiz = h('div.c-quiz');
  const Q = {
    q1: {q: T('要用一个**键**去找一个值吗？比如用名字查分数。', 'Faut-il retrouver une valeur à partir d\'une **clé** ? Un nom donne une note, par exemple.'), yes: 'map', no: 'q2'},
    q2: {q: T('只从**某一头**放进去、取出来吗？', 'Entre-t-on et sort-on seulement **par un bout** ?'), yes: 'q3', no: 'q4'},
    q3: {q: T('**先来的先出去**吗？', 'Le **premier arrivé** sort-il le premier ?'), yes: 'file', no: 'pile'},
    q4: {q: T('允许**重复**、要按**下标**取吗？', 'Doublons permis, accès par **indice** ?'), yes: 'list', no: 'set'},
  };
  const R = {
    map: [`Map<String, Integer> m = new HashMap<>();`, T('键不重复；对同一个键再 {put}，旧值被替换。', 'Clés uniques ; un {put} sur une clé déjà présente remplace la valeur.')],
    file: [`Deque<String> file = new ArrayDeque<>();`, T('队列：{offer} 进队尾，{poll} 出队头，先进先出。', 'File : {offer} en queue, {poll} en tête, premier entré, premier sorti.')],
    pile: [`Deque<String> pile = new ArrayDeque<>();`, T('栈：{push} 和 {pop} 都在栈顶，后进先出。', 'Pile : {push} et {pop} au sommet, dernier entré, premier sorti.')],
    list: [`List<String> liste = new ArrayList<>();`, T('有顺序，按下标 {get(i)}，允许重复。', 'Ordre gardé, accès par {get(i)}, doublons permis.')],
    set: [`Set<String> ens = new HashSet<>();`, T('不重复，{add} 一个已有的元素返回 {false}。', 'Pas de doublons : {add} d\'un élément déjà présent renvoie {false}.')],
  };
  function ask(path) {
    const cur = path[path.length - 1];
    const done = path.slice(0, -1);
    quiz.replaceChildren(...done.map(p => h('p.c-qdone', {html: rich(Q[p.k].q) + ` <b>${p.a ? T('是', 'Oui') : T('否', 'Non')}</b>`})));
    if (Q[cur.k]) {
      const yes = h('button.a-b.a-main', {type: 'button', text: T('是', 'Oui'), onclick: () => { cur.a = true; next(Q[cur.k].yes); }});
      const no = h('button.a-b', {type: 'button', text: T('否', 'Non'), onclick: () => { cur.a = false; next(Q[cur.k].no); }});
      const card = h('div.c-q', null, h('p', {html: rich(Q[cur.k].q)}), h('div.c-qb', null, yes, no));
      quiz.append(card);
    } else {
      const [line, note] = R[cur.k];
      const pre = code(line);
      quiz.append(h('div.c-res', null, h('p.c-rest', {text: T('就用它：', 'Prenez :')}), pre.el, h('p', {html: rich(note)}),
        h('div.c-qb', null, h('button.a-b.a-main', {type: 'button', text: T('看这一种的动画', 'Voir son animation'), onclick: () => setMode(cur.k)}),
          h('button.a-b', {type: 'button', text: T('重新选', 'Recommencer'), onclick: () => ask([{k: 'q1'}])}))));
    }
    function next(k) { ask([...path, {k}]); }
    restart(quiz.lastElementChild, 'enter');
  }

  // ---- switching structure: a new code listing and a new player
  const items = [...Object.entries(M).map(([k, m]) => ({k, label: m.label})), {k: 'quiz', label: T('怎么选', 'Lequel choisir')}];
  const segBox = h('div.a-seg.c-seg', {role: 'group', 'aria-label': T('结构', 'Structure')});
  for (const it of items) segBox.append(h('button.a-b', {type: 'button', 'data-k': it.k, text: it.label, onclick: () => setMode(it.k)}));
  fig.insertBefore(segBox, L.body);
  let P = null, mode = null;
  function setMode(k) {
    P?.stop();
    mode = k;
    [...segBox.children].forEach(b => b.setAttribute('aria-pressed', String(b.dataset.k === k)));
    chips.clear(); lastVals = {};
    L.codeBox.replaceChildren();
    L.foot.replaceChildren();
    const isQuiz = k === 'quiz';
    L.body.classList.toggle('solo', isQuiz);
    L.codeBox.hidden = isQuiz;
    inLane.hidden = box.hidden = ret.hidden = outLane.hidden = isQuiz;
    if (isQuiz) { P = null; L.stage.append(quiz); quiz.hidden = false; ask([{k: 'q1'}]); return; }
    quiz.hidden = true;
    const m = M[k];
    const cd = code(m.code, {class: 'dim'});
    L.codeBox.append(cd.el);
    P = player(h('div'), m.steps, st => { cd.focus(st.at); draw(k, st.s); });
    L.foot.append(P.say, P.dots, P.bar);
    P.go(0);
  }
  fig.addEventListener('keydown', e => {
    if (!P || e.target.closest('input,select,textarea')) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); P.stop(); P.go(P.i + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); P.stop(); P.go(P.i - 1); }
  });
  window.addEventListener('resize', () => { const s = box.querySelector('.c-arc'); if (s) drawArc(s, box.querySelector('.c-cells')); });
  setMode('list');
});

/* 40-egalite.js */
// Égalité: == compares references (do the arrows land on the same box), equals() follows the class's rule,
// hashCode() picks the bucket of a HashSet. Two switches redefine equals() and hashCode() and replay the set.
JA.register('egalite', (fig, {T, h, rich, code, player, memory, layout, measure, flip, reduce}) => {
  const L = layout(fig, {code: true, how: T(
    '先点「下一步」走一遍。然后打开或关上上面两个开关（重写 {equals()}、重写 {hashCode()}），看 {HashSet} 的结果怎么变。',
    'Avancez avec « Suivant ». Puis activez ou non les deux interrupteurs (redéfinir {equals()}, redéfinir {hashCode()}) et regardez ce que devient le {HashSet}.')});
  let eq = false, hc = false;
  const tog = (label, get, set) => {
    const b = h('button.a-b.eg-tog', {type: 'button', 'aria-pressed': 'false'}, h('span.eg-sw'), h('span', {html: rich(label)}));
    b.onclick = () => { set(!get()); b.setAttribute('aria-pressed', String(get())); rebuild(true); };
    return b;
  };
  const togs = h('div.a-seg.eg-togs', {role: 'group', 'aria-label': T('重写哪些方法', 'Méthodes redéfinies')},
    tog(T('重写 {equals()}', 'Redéfinir {equals()}'), () => eq, v => { eq = v; }),
    tog(T('重写 {hashCode()}', 'Redéfinir {hashCode()}'), () => hc, v => { hc = v; }));
  L.body.before(togs);

  const srcOf = () => [
    'public class Point {',
    '    private int x, y;',
    '    public Point(int x, int y) { this.x = x; this.y = y; }',
    ...(eq ? ['    @Override',
      '    public boolean equals(Object o) {',
      '        return o instanceof Point p && this.x == p.x && this.y == p.y;',
      '    }'] : [T('    // equals() 没重写：用 Object 的，等于 ==', '    // equals() non redéfinie : celle d\'Object, comme ==')]),
    ...(hc ? ['    @Override',
      '    public int hashCode() { return 31 * this.x + this.y; }'] : [T('    // hashCode() 没重写：JVM 给每个对象一个数', '    // hashCode() non redéfinie : un nombre propre à chaque objet')]),
    '}',
    '',
    'Point p1 = new Point(2, 3);',
    'Point p2 = new Point(2, 3);',
    'Point p3 = p1;',
    'boolean b1 = p1 == p3;',
    'boolean b2 = p1 == p2;',
    'boolean b3 = p1.equals(p2);',
    'Set<Point> set = new HashSet<>();',
    'set.add(p1);',
    'set.add(p2);',
    'int n = set.size();',
    'String s1 = "abc";',
    'String s2 = new String("abc");',
    'boolean b4 = s1 == s2;',
    'boolean b5 = s1.equals(s2);',
  ].join('\n');

  // stage: memory picture, the value of the expression, the HashSet with its eight buckets
  const memHost = h('div.eg-mem');
  const res = h('p.eg-res');
  const setBox = h('div.eg-set');
  L.stage.append(memHost, res, setBox);
  const mem = memory(memHost);
  const sizeB = h('span.a-badge.eg-size');
  setBox.append(h('p.eg-seth', null, h('code', {text: 'HashSet<Point> set'}), sizeB));
  const dock = h('div.eg-dock', null, h('span.eg-dl', {text: T('待加入', 'à ajouter')}));
  const calc = h('p.eg-calc');
  const bks = h('div.eg-bks');
  const bucket = [];
  for (let k = 0; k < 8; k++) { const inn = h('div.eg-in'); bks.append(h('div.eg-bk', null, h('span.eg-bn', {text: String(k)}), inn)); bucket.push(inn); }
  setBox.append(dock, calc, bks, h('p.eg-leg', {text: T('简化画法：桶号 = hashCode() % 8。', 'Schéma simplifié : numéro de case = hashCode() % 8.')}));
  const chip = n => h('span.eg-chip', {'data-n': n}, h('b', {text: n}), h('small', {text: '(2,3)'}));
  const c1 = chip('p1'), c2 = chip('p2');
  dock.append(c1, c2);

  // identity hash codes: any numbers, different for each object
  const ID = {p1: 460141958, p2: 1163157884};
  const hash = n => (hc ? 31 * 2 + 3 : ID[n]);
  const bk = n => hash(n) % 8;
  const sameBucket = () => bk('p1') === bk('p2');
  const rejected = () => sameBucket() && eq;

  const P1 = {n: 'p1', t: 'Point', ref: 'o1'}, P2 = {n: 'p2', t: 'Point', ref: 'o2'}, P3 = {n: 'p3', t: 'Point', ref: 'o1'};
  const pt = id => ({id, cls: 'Point', fields: [{n: 'x', v: 2}, {n: 'y', v: 3}]});
  const pts = vars => ({frames: [{id: 'main', name: 'main', vars}], objs: vars.some(v => v.ref === 'o2') ? [pt('o1'), pt('o2')] : [pt('o1')]});
  const strs = {frames: [{id: 'main', name: 'main', vars: [{n: 's1', t: 'String', ref: 'sa'}, {n: 's2', t: 'String', ref: 'sb'}]}],
    objs: [{id: 'sa', cls: 'String', fields: [{n: T('内容', 'texte'), v: '"abc"'}]}, {id: 'sb', cls: 'String', fields: [{n: T('内容', 'texte'), v: '"abc"'}]}]};
  const all = [P1, P2, P3];

  const verdictSize = () => (rejected() ? 1 : 2);
  // each step: line, memory, expression shown, set state, narration (a function: it depends on the switches)
  const steps = [
    {at: 'Point p1 = new', m: () => pts([P1]), say: () => T('{p1} 指向一个点 (2, 3)。', '{p1} désigne un point (2, 3).')},
    {at: 'Point p2 = new', m: () => pts([P1, P2]), say: () => T('又一个 {new}：第二个对象，坐标一样。', 'Un autre {new} : un deuxième objet, mêmes coordonnées.')},
    {at: 'Point p3 = p1;', m: () => pts(all), hi: ['main.p3'], say: () => T('{p3 = p1} 只复制引用：{p3} 和 {p1} 指向同一个盒子。', '{p3 = p1} copie la référence : {p3} et {p1} désignent la même boîte.')},
    {at: 'boolean b1', m: () => pts(all), hi: ['main.p1', 'main.p3', 'o1'], ex: ['p1 == p3', true],
      say: () => T('{==} 只看**两支箭头是不是落在同一个盒子上**。{p1} 和 {p3} 是同一个对象：{true}。', '{==} regarde seulement **si les deux flèches arrivent sur la même boîte**. {p1} et {p3} : même objet, {true}.')},
    {at: 'boolean b2', m: () => pts(all), hi: ['main.p1', 'main.p2'], bad: ['main.p2'], ex: ['p1 == p2', false],
      say: () => T('{p1} 和 {p2} 内容一样，但是**两个盒子**：{p1 == p2} 是 {false}。', '{p1} et {p2} ont le même contenu mais ce sont **deux boîtes** : {p1 == p2} vaut {false}.')},
    {at: 'boolean b3', m: () => pts(all), hi: ['o1', 'o2'], ex: () => ['p1.equals(p2)', eq],
      say: () => (eq
        ? T('重写了 {equals()}：按 {x} 和 {y} 比，两个点相等，{true}。', '{equals()} redéfinie : on compare {x} et {y}, les deux points sont égaux, {true}.')
        : T('没重写 {equals()}，用的是 {Object} 的版本，它就是 {==}：{false}。打开上面「重写 {equals()}」试试。', '{equals()} n\'est pas redéfinie : celle d\'{Object} fait comme {==}, {false}. Activez « Redéfinir {equals()} » ci-dessus.'))},
    {at: 'Set<Point> set', m: () => pts(all), set: 0,
      say: () => T('{HashSet} 把元素分到一排**桶**里。放一个元素：先用 {hashCode()} 算出桶号，再只在这个桶里用 {equals()} 找有没有相等的。', 'Un {HashSet} range ses éléments dans des **cases**. Pour ajouter : {hashCode()} donne la case, puis {equals()} cherche un élément égal dans cette case seulement.')},
    {at: 'set.add(p1);', m: () => pts(all), hi: ['main.p1'], set: 1, fly: 1,
      say: () => (hc
        ? T('{p1.hashCode()} 按坐标算：{31 * 2 + 3 = 65}，{65 % 8 = 1}，放进 1 号桶。', '{p1.hashCode()} se calcule avec les coordonnées : {31 * 2 + 3 = 65}, {65 % 8 = 1}, case 1.')
        : T('没重写 {hashCode()}：JVM 给每个对象一个自己的数，{p1} 落进 {' + bk('p1') + '} 号桶。', '{hashCode()} non redéfinie : chaque objet a son propre nombre, {p1} tombe dans la case {' + bk('p1') + '}.'))},
    {at: 'set.add(p2);', m: () => pts(all), hi: ['main.p2'], set: 2, fly: 2,
      say: () => (!hc
        ? T('{p2} 是另一个对象，它的 {hashCode()} 是另一个数，落进 {' + bk('p2') + '} 号桶。这个桶是空的，{equals()} 根本没被调用，{p2} 被加进去。', '{p2} est un autre objet, son {hashCode()} est un autre nombre : case {' + bk('p2') + '}. La case est vide, {equals()} n\'est même pas appelée, {p2} est ajouté.')
        : eq
          ? T('{p2} 也算出 65，同一个 1 号桶。桶里已有 {p1}，{p2.equals(p1)} 是 {true}：**不加入**，{add} 返回 {false}。', '{p2} donne aussi 65 : même case 1. Elle contient {p1} et {p2.equals(p1)} vaut {true} : **refusé**, {add} renvoie {false}.')
          : T('同一个 1 号桶，但 {equals()} 没重写，{p2.equals(p1)} 是 {false}：两个都留在桶里。', 'Même case 1, mais {equals()} n\'est pas redéfinie : {p2.equals(p1)} vaut {false}, les deux restent dans la case.'))},
    {at: 'int n = set.size();', m: () => pts(all), set: 2, ex: () => ['set.size()', verdictSize()],
      say: () => (eq && hc
        ? T('两个都重写了：相等的点只存一次，{size()} 是 1。这就是规则：**{equals()} 相等的两个对象，{hashCode()} 必须相同**。', 'Les deux redéfinies : un point égal n\'est rangé qu\'une fois, {size()} vaut 1. La règle : **deux objets égaux pour {equals()} ont le même {hashCode()}**.')
        : eq
          ? T('**这就是那个错误**：{p1.equals(p2)} 是 {true}，集合里却有两个。只重写 {equals()} 不重写 {hashCode()}，相等的对象落进不同的桶，{equals()} 根本用不上。', '**Voilà l\'erreur** : {p1.equals(p2)} vaut {true} et l\'ensemble en garde deux. {equals()} sans {hashCode()} : deux objets égaux tombent dans des cases différentes et {equals()} ne sert jamais.')
          : hc
            ? T('只重写 {hashCode()}：两个点进了同一个桶，但 {equals()} 还是 {==}，所以还是两个。', 'Seulement {hashCode()} : même case, mais {equals()} reste {==}, donc deux éléments.')
            : T('都没重写：{p1} 和 {p2} 被当成两个不同的对象，{size()} 是 2，和 {equals()} 的结果一致。打开两个开关再看一遍。', 'Rien de redéfini : {p1} et {p2} sont deux objets différents, {size()} vaut 2, comme le dit {equals()}. Activez les deux interrupteurs et regardez à nouveau.'))},
    {at: 'String s2', m: () => strs, set: 2,
      say: () => T('{String} 也一样：字面量 {"abc"} 和 {new String("abc")} 是两个对象。', 'Même chose pour {String} : le littéral {"abc"} et {new String("abc")} sont deux objets.')},
    {at: 'boolean b4', m: () => strs, hi: ['main.s1', 'main.s2'], bad: ['main.s2'], ex: ['s1 == s2', false], set: 2,
      say: () => T('{s1 == s2} 比的是引用：{false}。所以比较字符串**不要用 {==}**。', '{s1 == s2} compare les références : {false}. On ne compare donc **jamais** deux chaînes avec {==}.')},
    {at: 'boolean b5', m: () => strs, hi: ['sa', 'sb'], ex: ['s1.equals(s2)', true], set: 2,
      say: () => T('{String} 重写了 {equals()}（和 {hashCode()}），按字符比：{true}。', '{String} redéfinit {equals()} (et {hashCode()}) : on compare les caractères, {true}.')},
  ];
  steps.forEach(s => { s.text = s.say; s.say = ''; });

  let cd = null, P = null, token = 0, cur = null;
  const putIn = (c, parent, anim) => {
    c.getAnimations().forEach(a => a.cancel());
    if (c.parentNode === parent) return;
    const r = c.getBoundingClientRect();
    parent.append(c);
    if (!anim || reduce || !r.width) return;
    const n = c.getBoundingClientRect();
    const dx = r.left - n.left, dy = r.top - n.top;
    c.animate([{transform: `translate(${dx}px,${dy}px)`}, {transform: `translate(${dx / 2}px,${dy / 2 - 46}px) scale(1.18)`, offset: .5}, {transform: 'none'}],
      {duration: 700, easing: 'cubic-bezier(.35,.6,.25,1)'});
  };
  // static picture of the set after `n` additions
  function place(n, anim) {
    c1.classList.toggle('no', false); c2.classList.toggle('no', false);
    putIn(c1, n >= 1 ? bucket[bk('p1')] : dock, anim);
    if (n >= 2 && rejected()) { putIn(c2, dock, anim); c2.classList.add('no'); } else putIn(c2, n >= 2 ? bucket[bk('p2')] : dock, anim);
    bucket.forEach((b, k) => b.parentNode.classList.toggle('lit', false));
    const size = n === 0 ? 0 : n === 1 ? 1 : verdictSize();
    sizeB.textContent = `size() = ${size}`;
    sizeB.className = 'a-badge eg-size ' + (n === 2 && eq && !hc ? 'bad' : n === 2 && eq && hc ? 'ok' : '');
  }
  const pause = ms => new Promise(r => setTimeout(r, reduce ? 0 : ms));
  async function fly(n) {
    const my = ++token;
    const name = n === 1 ? 'p1' : 'p2', c = n === 1 ? c1 : c2;
    place(n - 1, false);
    const b = bk(name);
    calc.innerHTML = rich(`{${name}.hashCode()} = {${hash(name)}}  ·  {${hash(name)} % 8 = ${b}}`);
    bucket[b].parentNode.classList.add('lit');
    await pause(350); if (my !== token) return;
    putIn(c, bucket[b], true);
    await pause(720); if (my !== token) return;
    if (n === 2 && sameBucket()) {
      calc.innerHTML = rich(T(`桶 ${b} 里有 {p1}：{p2.equals(p1)} = {${eq}}`, `Case ${b} : {p1} y est déjà, {p2.equals(p1)} = {${eq}}`));
      c1.classList.add('cmp'); c2.classList.add('cmp');
      await pause(500); if (my !== token) return;
      c1.classList.remove('cmp'); c2.classList.remove('cmp');
      if (eq) {
        c2.classList.add('no');
        c2.animate([{transform: 'translateX(0)'}, {transform: 'translateX(-5px)'}, {transform: 'translateX(5px)'}, {transform: 'translateX(-3px)'}, {transform: 'none'}], {duration: 420});
        await pause(460); if (my !== token) return;
        putIn(c2, dock, true);
        c2.classList.add('no');
      }
    }
    bucket[b].parentNode.classList.remove('lit');
    sizeB.textContent = `size() = ${n === 1 ? 1 : verdictSize()}`;
  }
  function render(st, i, dir) {
    cur = i;
    token++;
    cd.focus(st.at);
    const m = st.m();
    mem.render({...m, hi: st.hi || [], bad: st.bad || []});
    const ex = typeof st.ex === 'function' ? st.ex() : st.ex;
    if (ex) {
      const [e, v] = ex;
      res.innerHTML = '';
      res.append(h('code', {text: e}), h('span.a-badge.' + (v === true ? 'ok' : v === false ? 'bad' : 'acc'), {text: String(v)}));
      res.classList.remove('empty'); JA.restart(res, 'pop');
    } else { res.innerHTML = ''; res.append(h('code', {text: ' '})); res.classList.add('empty'); }
    setBox.classList.toggle('off', st.set === undefined);
    calc.innerHTML = '';
    const n = st.set || 0;
    if (st.fly && dir > 0) fly(st.fly);
    else {
      place(n, true);
      if (st.fly) calc.innerHTML = rich(`{${st.fly === 1 ? 'p1' : 'p2'}.hashCode()} = {${hash(st.fly === 1 ? 'p1' : 'p2')}}  ·  % 8 = ${bk(st.fly === 1 ? 'p1' : 'p2')}`);
    }
    P.say.innerHTML = rich(st.text());
  }
  function rebuild(replay) {
    const box = cd && cd.el;
    cd = code(srcOf(), {class: 'dim'});
    if (box) box.replaceWith(cd.el); else L.codeBox.append(cd.el);
    if (replay && P) render(steps[cur], cur, steps[cur].fly ? 1 : 0);
  }
  rebuild(false);
  P = player(fig, steps, render);
  L.foot.append(P.say, P.dots, P.bar);
  P.go(0);
});

/* 42-tri.js */
// Trier: the same five students sorted by insertion with five rules. Each step is one call to compareTo / compare:
// the int it returns, its sign, and the swap it causes. Comparable lives in the class, Comparator outside.
JA.register('tri', (fig, {T, h, rich, code, player, layout, seg, measure, flip, reduce}) => {
  const L = layout(fig, {code: true, how: T(
    '先选一种排序规则，再点「下一步」：每一步是一次比较，看它返回的 {int} 和两张卡片怎么动。',
    'Choisissez un ordre, puis « Suivant » : chaque étape est une comparaison ; regardez l\'{int} renvoyé et ce que font les deux cartes.')});
  const people = [
    {v: 'lina', nom: 'Lina', age: 20, moy: 14.5},
    {v: 'hugo', nom: 'Hugo', age: 19, moy: 12.0},
    {v: 'sami', nom: 'Sami', age: 21, moy: 14.5},
    {v: 'emma', nom: 'Emma', age: 19, moy: 16.0},
    {v: 'noe', nom: 'Noé', age: 22, moy: 9.5},
  ];
  const jstr = (a, b) => { for (let i = 0; i < Math.min(a.length, b.length); i++) if (a.charCodeAt(i) !== b.charCodeAt(i)) return a.charCodeAt(i) - b.charCodeAt(i); return a.length - b.length; };
  const icmp = (a, b) => (a < b ? -1 : a > b ? 1 : 0);
  const f1 = x => x.toFixed(1);
  const firstDiff = (a, b) => { let i = 0; while (i < Math.min(a.length, b.length) && a[i] === b[i]) i++; return i; };
  const R = {
    nat: {label: T('{compareTo}：按名字', '{compareTo} : nom'), keys: ['nom'], comparable: true,
      src: `public class Etudiant implements Comparable<Etudiant> {
    private String nom;
    private int age;
    // constructeur, getters, moyenne()

    @Override
    public int compareTo(Etudiant autre) {
        return this.nom.compareTo(autre.nom);
    }
}

Collections.sort(liste);`,
      decl: [0, 5, 6], body: 'return this.nom', sort: 'Collections.sort',
      cmp: (a, b) => jstr(a.nom, b.nom), call: (a, b) => `${a.v}.compareTo(${b.v})`,
      why: (a, b) => { const i = firstDiff(a.nom, b.nom); return i < Math.min(a.nom.length, b.nom.length) ? `'${a.nom[i]}' - '${b.nom[i]}' = ${jstr(a.nom, b.nom)}` : ''; },
      intro: T('{Etudiant implements Comparable<Etudiant>}：比较规则写在**类里面**，方法是 {compareTo(Etudiant autre)}，拿当前对象 {this} 和另一个比。一个类只有这**一种**自然顺序，{Collections.sort(liste)} 用的就是它。这里按名字排。',
        '{Etudiant implements Comparable<Etudiant>} : la règle est **dans la classe**, méthode {compareTo(Etudiant autre)}, qui compare {this} à un autre. Une classe n\'a qu\'**un** ordre naturel ; {Collections.sort(liste)} l\'utilise. Ici, par nom.')},
    age: {label: T('按年龄', 'Âge'), keys: ['age'],
      src: `// la classe Etudiant ne change pas

Comparator<Etudiant> parAge =
    (a, b) -> a.getAge() - b.getAge();

liste.sort(parAge);`,
      decl: [2, 3], body: '(a, b) ->', sort: 'liste.sort',
      cmp: (a, b) => a.age - b.age, call: (a, b) => `parAge.compare(${a.v}, ${b.v})`, why: (a, b) => `${a.age} - ${b.age} = ${a.age - b.age}`,
      intro: T('{Comparator} 写在**类外面**，{Etudiant} 一行都不用改。这个 lambda 就是一个比较器，方法是 {compare(a, b)}，两个对象都从参数进来。想要几种顺序，就写几个比较器。',
        'Un {Comparator} s\'écrit **en dehors de la classe** : {Etudiant} ne change pas. Cette lambda est un comparateur, méthode {compare(a, b)}, les deux objets arrivent en paramètres. Autant d\'ordres que de comparateurs.')},
    moy: {label: T('平均分从高到低', 'Moyenne décroissante'), keys: ['moy'],
      src: `// b avant a : ordre décroissant
Comparator<Etudiant> parMoyenne =
    (a, b) -> Double.compare(b.moyenne(), a.moyenne());

liste.sort(parMoyenne);`,
      decl: [1, 2], body: '(a, b) ->', sort: 'liste.sort',
      cmp: (a, b) => icmp(b.moy, a.moy), call: (a, b) => `parMoyenne.compare(${a.v}, ${b.v})`, why: (a, b) => `Double.compare(${f1(b.moy)}, ${f1(a.moy)}) = ${icmp(b.moy, a.moy)}`,
      intro: T('从高到低：把 {b} 写在 {a} 前面，{Double.compare(b.moyenne(), a.moyenne())}。平均分是 {double}，不能直接相减当结果，因为 {compare} 要返回 {int}。',
        'Du plus grand au plus petit : on écrit {b} avant {a}, {Double.compare(b.moyenne(), a.moyenne())}. La moyenne est un {double} : pas de soustraction, {compare} doit rendre un {int}.')},
    ageNom: {label: T('年龄，再按名字', 'Âge puis nom'), keys: ['age', 'nom'],
      src: `Comparator<Etudiant> parAgeNom =
    Comparator.comparing(Etudiant::getAge)
              .thenComparing(Etudiant::getNom);

liste.sort(parAgeNom);`,
      decl: [0, 1, 2], body: 'Comparator.comparing', tie: '.thenComparing', sort: 'liste.sort',
      cmp: (a, b) => icmp(a.age, b.age) || jstr(a.nom, b.nom), call: (a, b) => `parAgeNom.compare(${a.v}, ${b.v})`,
      why: (a, b) => (a.age !== b.age ? `Integer.compare(${a.age}, ${b.age}) = ${icmp(a.age, b.age)}` : `Integer.compare(${a.age}, ${b.age}) = 0 ; "${a.nom}".compareTo("${b.nom}") = ${jstr(a.nom, b.nom)}`),
      intro: T('{Comparator.comparing(Etudiant::getAge)} 先比年龄；年龄一样（结果是 0）的时候，{thenComparing(Etudiant::getNom)} 再比名字。Hugo 和 Emma 都是 19 岁，看它们怎么分先后。',
        '{Comparator.comparing(Etudiant::getAge)} compare d\'abord l\'âge ; à âge égal (résultat 0), {thenComparing(Etudiant::getNom)} compare le nom. Hugo et Emma ont 19 ans : regardez qui passe devant.')},
    rev: {label: T('{reversed()}：年龄倒序', '{reversed()} : âge'), keys: ['age'],
      src: `Comparator<Etudiant> parAgeDesc =
    Comparator.comparing(Etudiant::getAge).reversed();

liste.sort(parAgeDesc);`,
      decl: [0, 1], body: '.reversed()', sort: 'liste.sort',
      cmp: (a, b) => icmp(b.age, a.age), call: (a, b) => `parAgeDesc.compare(${a.v}, ${b.v})`, why: (a, b) => `-Integer.compare(${a.age}, ${b.age}) = ${icmp(b.age, a.age)}`,
      intro: T('{reversed()} 把比较器的结果**反个号**：原来是负数的变成正数，于是年龄从大到小。',
        '{reversed()} **change le signe** du résultat : ce qui était négatif devient positif, donc les âges vont du plus grand au plus petit.')},
  };
  let rule = 'nat';
  const pick = seg(Object.entries(R).map(([k, r]) => ({k, label: r.label})), rule, k => { rule = k; setup(); }, T('排序规则', 'Ordre'));
  L.body.before(pick);

  // stage: which interface, the cards, the comparison
  const legend = h('div.tr-leg');
  const lc = h('div.tr-lc', null, h('b', {text: 'Comparable<T>'}), h('span', {html: rich(T('写在类**里面**', '**dans** la classe'))}), h('code', {text: 'int compareTo(T autre)'}), h('span', {text: T('一种自然顺序', 'un seul ordre naturel')}));
  const lr = h('div.tr-lc', null, h('b', {text: 'Comparator<T>'}), h('span', {html: rich(T('写在类**外面**', '**en dehors** de la classe'))}), h('code', {text: 'int compare(T a, T b)'}), h('span', {text: T('想要几种写几种', 'autant d\'ordres qu\'on veut')}));
  legend.append(lc, lr);
  const row = h('div.tr-row');
  const cards = new Map();
  const fieldName = {nom: T('名字', 'nom'), age: T('年龄', 'âge'), moy: T('平均分', 'moyenne')};
  for (const p of people) {
    const c = h('div.tr-card', {'data-k': p.v},
      h('span.tr-f.tr-nom', {'data-f': 'nom', text: p.nom}),
      h('span.tr-f', {'data-f': 'age'}, h('small', {text: fieldName.age}), h('b', {text: String(p.age)})),
      h('span.tr-f', {'data-f': 'moy'}, h('small', {text: fieldName.moy}), h('b', {text: f1(p.moy)})));
    cards.set(p.v, c);
    row.append(c);
  }
  const out = h('div.tr-cmp');
  L.stage.append(legend, h('p.tr-lst', null, h('code', {text: 'List<Etudiant> liste'})), row, out);

  const steps = [];
  function build() {
    const r = R[rule];
    steps.length = 0;
    const ord = people.slice();
    steps.push({kind: 'intro', before: ord.slice(), at: r.decl});
    for (let i = 1; i < ord.length; i++) {
      for (let j = i; j > 0; j--) {
        const a = ord[j - 1], b = ord[j], v = r.cmp(a, b);
        const before = ord.slice();
        if (v > 0) { ord[j - 1] = b; ord[j] = a; }
        steps.push({kind: 'cmp', before, after: ord.slice(), a, b, v, at: r.tie && a.age === b.age ? r.tie : r.body});
        if (v <= 0) break;
      }
    }
    steps.push({kind: 'end', before: ord.slice(), at: r.sort});
    steps.forEach(s => { s.say = ''; });
  }

  let cd = null, P = null, token = 0;
  const arrange = (ord, anim) => {
    const rects = anim ? measure(cards.values()) : null;
    ord.forEach(p => row.append(cards.get(p.v)));
    if (anim) flip(rects, 520);
  };
  const sign = v => (v < 0 ? 'neg' : v > 0 ? 'pos' : 'zero');
  function render(st, i) {
    const r = R[rule], my = ++token;
    cd.focus(st.at);
    lc.classList.toggle('on', !!r.comparable); lr.classList.toggle('on', !r.comparable);
    row.querySelectorAll('.tr-f').forEach(f => f.classList.toggle('key', r.keys.includes(f.dataset.f)));
    cards.forEach(c => c.classList.remove('a', 'b', 'done', 'swap'));
    arrange(st.before, true);
    out.innerHTML = '';
    let say = '';
    if (st.kind === 'intro') {
      say = r.intro;
      out.append(h('p.tr-hint', {html: rich(T('每次比较两张相邻的卡片 {a}（左）和 {b}（右）。', 'On compare deux cartes voisines, {a} à gauche et {b} à droite.'))}));
    } else if (st.kind === 'cmp') {
      const {a, b, v} = st, s = sign(v);
      cards.get(a.v).classList.add('a'); cards.get(b.v).classList.add('b');
      const meaning = {
        neg: T(`负数：${a.nom} 排在 ${b.nom} 前面，不动`, `négatif : ${a.nom} passe avant ${b.nom}, rien ne bouge`),
        zero: T(`零：同一个名次，不动，原来的先后保留`, `zéro : même rang, rien ne bouge, l'ordre de départ est gardé`),
        pos: T(`正数：${a.nom} 排在 ${b.nom} 后面，交换`, `positif : ${a.nom} passe après ${b.nom}, on échange`),
      }[s];
      out.append(
        h('p.tr-call', null, h('code', {text: r.call(a, b)}), h('span.tr-eq', {text: '='}), h('span.tr-v.' + s, {text: String(v)})),
        h('p.tr-why', null, h('code', {text: r.why(a, b)})),
        h('p.tr-mean.' + s, {text: meaning}));
      say = v > 0
        ? T(`返回 {${v}}，是**正数**：${a.nom} 应该排在 ${b.nom} 后面，两张卡片交换。`, `Résultat {${v}}, **positif** : ${a.nom} doit passer après ${b.nom}, les deux cartes s'échangent.`)
        : v < 0
          ? T(`返回 {${v}}，是**负数**：${a.nom} 已经在 ${b.nom} 前面，不动。这张卡片插好了。`, `Résultat {${v}}, **négatif** : ${a.nom} est déjà avant ${b.nom}, rien ne bouge. Cette carte est à sa place.`)
          : T(`返回 {0}：按这个规则两人**一样**，不动。{List.sort} 是稳定的，原来的先后保留。`, `Résultat {0} : pour cet ordre, ils sont **à égalité**, rien ne bouge. {List.sort} est stable : l'ordre de départ est gardé.`);
      if (v > 0) {
        setTimeout(() => { if (my !== token) return; cards.get(a.v).classList.replace('a', 'swap'); cards.get(b.v).classList.replace('b', 'swap'); arrange(st.after, true); }, reduce ? 0 : 650);
      }
    } else {
      cards.forEach(c => c.classList.add('done'));
      const names = st.before.map(p => p.nom).join(', ');
      say = T(`排好了：${names}。记住：{compare} 和 {compareTo} 返回的是 {int}，只看正负号，不是 {boolean}。`, `Trié : ${names}. À retenir : {compare} et {compareTo} rendent un {int}, seul le signe compte ; pas un {boolean}.`);
      out.append(h('p.tr-hint', {html: rich(T('{< 0} 前面，{0} 并列，{> 0} 后面。', '{< 0} avant, {0} à égalité, {> 0} après.'))}));
    }
    P.say.innerHTML = rich(say);
  }
  function setup() {
    token++;
    build();
    const box = cd && cd.el;
    cd = code(R[rule].src, {class: 'dim'});
    if (box) box.replaceWith(cd.el); else L.codeBox.append(cd.el);
    if (P) {
      P.stop();
      P.dots.innerHTML = '';
      steps.forEach((s, k) => P.dots.append(h('button.a-dot', {type: 'button', 'aria-label': `${k + 1}`, onclick: () => { P.stop(); P.go(k); }})));
      P.go(0);
    }
  }
  setup();
  P = player(fig, steps, render, {every: 2300});
  L.foot.append(P.say, P.dots, P.bar);
  P.go(0);
});

/* 50-fonctions.js */
// Interfaces fonctionnelles: each interface is a machine (inputs in, one result out, or nothing out), a quiz
// « how many inputs, what output », f.andThen(g) against f.compose(g), and the capture of a local variable.
JA.register('fonctions', (fig, {T, h, rich, code, player, layout, seg, banner, reduce, lang}) => {
  const L = layout(fig, {how: T('点「下一步」看九个接口一个一个工作；也可以直接点接口名，换一个输入，再点「调用」。下面还有选接口小测、{andThen} 和 {compose} 的顺序。',
    'Avancez avec « Suivant » pour voir les neuf interfaces au travail, ou choisissez une interface, une entrée, puis « Appeler ». Plus bas : un quiz, puis l\'ordre de {andThen} et {compose}.')});
  L.body.classList.add('solo');
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const q = s => `"${s}"`;

  // ---- the machines: inputs, the method called, the output kind
  const M = [
    {k: 'Predicate', decl: 'Predicate<Integer> positif = n -> n > 0;', sig: 'boolean test(T t)', name: 'positif', m: 'test',
      ins: ['Integer'], out: 'boolean', kind: 'lamp', samples: [[-3], [0], [5]], f: n => n > 0,
      say: T('{Predicate<T>}：**一个输入，返回 boolean**。调用的方法是 {test}。用来做判断、过滤。', '{Predicate<T>} : **une entrée, un boolean en sortie**. La méthode s\'appelle {test}. Sert à tester, à filtrer.')},
    {k: 'Function', decl: 'Function<String,Integer> longueur = s -> s.length();', sig: 'R apply(T t)', name: 'longueur', m: 'apply',
      ins: ['String'], out: 'Integer', samples: [['java'], ['lambda'], ['']], f: s => s.length, fmtIn: q,
      say: T('{Function<T,R>}：**一个输入，一个输出，类型可以变**：进去 {String}，出来 {Integer}。方法是 {apply}。', '{Function<T,R>} : **une entrée, une sortie, le type peut changer** : un {String} entre, un {Integer} sort. Méthode {apply}.')},
    {k: 'Consumer', decl: 'Consumer<String> affiche = s -> System.out.println(s);', sig: 'void accept(T t)', name: 'affiche', m: 'accept',
      ins: ['String'], out: 'void', kind: 'void', samples: [['bonjour'], ['java']], f: s => s, fmtIn: q,
      say: T('{Consumer<T>}：**吃进一个值，什么都不返回**（{void}），只产生效果，比如打印。方法是 {accept}。', '{Consumer<T>} : **consomme une valeur et ne rend rien** ({void}) ; il produit un effet, ici un affichage. Méthode {accept}.')},
    {k: 'Supplier', decl: 'Supplier<Integer> de = () -> (int) (Math.random() * 6) + 1;', sig: 'T get()', name: 'de', m: 'get',
      ins: [], out: 'Integer', samples: [[]], f: () => 1 + Math.floor(Math.random() * 6),
      say: T('{Supplier<T>}：**没有输入，交出一个值**。lambda 写成 {() -> …}，方法是 {get}。再点一次「调用」，骰子换一个数。', '{Supplier<T>} : **aucune entrée, il fournit une valeur**. La lambda commence par {() ->}, la méthode est {get}. Rappelez-le : le dé change.')},
    {k: 'BiPredicate', decl: 'BiPredicate<Integer,Integer> divise = (a, b) -> b % a == 0;', sig: 'boolean test(T t, U u)', name: 'divise', m: 'test',
      ins: ['Integer', 'Integer'], out: 'boolean', kind: 'lamp', samples: [[3, 12], [5, 12], [4, 20]], f: (a, b) => b % a === 0,
      say: T('前缀 {Bi} 就是**两个输入**。{BiPredicate<T,U>}：两个输入，返回 boolean，方法还是 {test}。', 'Le préfixe {Bi} veut dire **deux entrées**. {BiPredicate<T,U>} : deux entrées, un boolean, toujours {test}.')},
    {k: 'BiFunction', decl: 'BiFunction<String,Integer,String> repete = (s, n) -> s.repeat(n);', sig: 'R apply(T t, U u)', name: 'repete', m: 'apply',
      ins: ['String', 'Integer'], out: 'String', samples: [['ab', 3], ['ha', 2]], f: (s, n) => s.repeat(n), fmtIn: (v, i) => (i === 0 ? q(v) : v), fmtOut: q,
      say: T('{BiFunction<T,U,R>}：两个输入，一个输出。尖括号里**最后一个类型是返回类型**。', '{BiFunction<T,U,R>} : deux entrées, une sortie. Entre les chevrons, **le dernier type est celui du résultat**.')},
    {k: 'UnaryOperator', decl: 'UnaryOperator<String> maj = s -> s.toUpperCase();', sig: 'T apply(T t)', name: 'maj', m: 'apply',
      ins: ['String'], out: 'String', samples: [['java'], ['objet']], f: s => s.toUpperCase(), fmtIn: q, fmtOut: q,
      say: T('{UnaryOperator<T>} 是**输入输出同一个类型**的 {Function<T,T>}。只写一个类型参数。', '{UnaryOperator<T>} est une {Function<T,T>} : **entrée et sortie du même type**. Un seul paramètre de type.')},
    {k: 'BinaryOperator', decl: 'BinaryOperator<Integer> max = (a, b) -> a > b ? a : b;', sig: 'T apply(T t1, T t2)', name: 'max', m: 'apply',
      ins: ['Integer', 'Integer'], out: 'Integer', samples: [[4, 9], [7, 2]], f: (a, b) => (a > b ? a : b),
      say: T('{BinaryOperator<T>}：**两个同类型的输入，返回同一类型**，就是 {BiFunction<T,T,T>}。{reduce} 要的就是它。', '{BinaryOperator<T>} : **deux entrées du même type, une sortie de ce type**, c\'est une {BiFunction<T,T,T>}. C\'est ce que demande {reduce}.')},
    {k: 'Comparator', decl: 'Comparator<String> parLongueur = (s1, s2) -> s1.length() - s2.length();', sig: 'int compare(T o1, T o2)', name: 'parLongueur', m: 'compare',
      ins: ['String', 'String'], out: 'int', kind: 'cmp', samples: [['ab', 'abc'], ['java', 'ab'], ['abc', 'xyz']], f: (a, b) => a.length - b.length, fmtIn: q,
      say: T('{Comparator<T>} 也是函数式接口：**两个输入，返回 int**。负数：第一个排前；0：一样；正数：第一个排后。', '{Comparator<T>} est aussi une interface fonctionnelle : **deux entrées, un int**. Négatif : le premier avant ; 0 : égaux ; positif : le premier après.')},
  ];
  const fmtIn = (m, v, i) => (m.fmtIn ? m.fmtIn(v, i) : String(v));
  const fmtOut = (m, v) => (m.fmtOut ? m.fmtOut(v) : String(v));

  // ---- part 1: one machine
  const p1 = h('div.fx-part');
  let cur = 0, sample = 0, gen = 0;
  const segBox = h('div');
  const decl = h('div.fx-decl');
  const ins = h('div.fx-ins');
  const box = h('div.fx-box', null, h('p.fx-bn'), h('p.fx-sig'));
  const outSlot = h('div.fx-out');
  const mach = h('div.fx-mach', null, ins, box, outSlot);
  const stageM = h('div.fx-stage', null, mach);
  const samples = h('div.fx-samples');
  const callBtn = h('button.a-b.fx-call', {type: 'button', text: T('调用', 'Appeler')});
  const callLine = h('p.fx-line');
  const cons = h('p.a-out.fx-cons');
  p1.append(segBox, decl, stageM, h('div.fx-row', null, samples, callBtn), callLine, cons);

  const slot = (type, label) => h('div.fx-slot', null, h('span.fx-ty', {text: type}), h('span.fx-tok', {text: label}));
  function paintMachine() {
    gen++;
    stageM.querySelectorAll('.fx-fly').forEach(e => e.remove());
    box.classList.remove('run');
    const m = M[cur];
    decl.innerHTML = '';
    decl.append(code(m.decl).el);
    ins.innerHTML = '';
    if (!m.ins.length) ins.append(h('div.fx-slot.none', null, h('span.fx-ty', {text: '( )'}), h('span.fx-none', {text: T('没有输入', 'aucune entrée')})));
    m.ins.forEach((t, i) => ins.append(slot(t, fmtIn(m, m.samples[sample][i], i))));
    box.querySelector('.fx-bn').textContent = `${m.k}${m.ins.length ? '' : ''}`;
    box.querySelector('.fx-sig').textContent = m.sig;
    box.dataset.n = m.ins.length;
    outSlot.innerHTML = '';
    outSlot.className = `fx-out ${m.kind || ''}`;
    outSlot.append(h('span.fx-ty', {text: m.out}), m.kind === 'void' ? h('span.fx-void', {text: T('不返回', 'rien')}) : m.kind === 'lamp' ? h('span.fx-lamp', {text: '?'}) : h('span.fx-tok.empty', {text: '?'}));
    samples.innerHTML = '';
    if (m.samples.length > 1) m.samples.forEach((s, k) => samples.append(h('button.a-b.fx-s', {type: 'button', 'aria-pressed': String(k === sample), text: s.map((v, i) => fmtIn(m, v, i)).join(', '),
      onclick: () => { sample = k; paintMachine(); call(); }})));
    else if (!m.ins.length) samples.append(h('span.fx-hint', {text: T('骰子：每次结果不同', 'Un dé : un résultat différent à chaque appel')}));
    callLine.innerHTML = rich(`{${m.name}.${m.m}(${m.samples[sample].map((v, i) => fmtIn(m, v, i)).join(', ')})}`);
    segBox.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.k === m.k)));
  }
  const center = (el, ref) => { const a = el.getBoundingClientRect(), r = ref.getBoundingClientRect(); return [a.left + a.width / 2 - r.left, a.top + a.height / 2 - r.top]; };
  function flyToken(text, from, to, cls = '') {
    const t = h('span.fx-fly' + (cls ? '.' + cls : ''), {text});
    stageM.append(t);
    const [x1, y1] = center(from, stageM), [x2, y2] = center(to, stageM);
    t.style.left = '0px'; t.style.top = '0px';
    const tw = t.offsetWidth / 2, th = t.offsetHeight / 2;
    const an = t.animate([{transform: `translate(${x1 - tw}px,${y1 - th}px) scale(1)`, opacity: 1}, {transform: `translate(${x2 - tw}px,${y2 - th}px) scale(.85)`, opacity: 1}],
      {duration: reduce ? 0 : 520, easing: 'cubic-bezier(.4,.1,.2,1)', fill: 'forwards'});
    return an.finished.then(() => t.remove(), () => t.remove());
  }
  async function call() {
    const g = ++gen;
    const m = M[cur];
    const args = m.samples[sample];
    const res = m.f(...args);
    stageM.querySelectorAll('.fx-fly').forEach(e => e.remove());
    const outEl = outSlot.lastElementChild;
    outEl.classList.remove('t', 'f', 'show');
    if (m.kind === 'lamp') outEl.textContent = '?';
    else if (m.kind !== 'void') { outEl.textContent = '?'; outEl.classList.add('empty'); }
    box.classList.remove('run');
    // inputs fly into the machine
    const toks = [...ins.querySelectorAll('.fx-tok')];
    await Promise.all(toks.map((tk, i) => { tk.classList.add('gone'); return flyToken(tk.textContent, tk, box); }));
    if (g !== gen) return;
    box.classList.add('run');
    await new Promise(r => setTimeout(r, reduce ? 0 : 380));
    if (g !== gen) return;
    toks.forEach(tk => tk.classList.remove('gone'));
    const line = `{${m.name}.${m.m}(${args.map((v, i) => fmtIn(m, v, i)).join(', ')})}`;
    if (m.kind === 'void') {
      box.classList.remove('run');
      cons.textContent = res;
      JA.restart(cons, 'type');
      outEl.classList.add('show');
      callLine.innerHTML = rich(`${line}  ${T('没有返回值；屏幕上打印了', 'ne rend rien ; à l\'écran :')} {${res}}`);
      return;
    }
    await flyToken(m.kind === 'lamp' ? String(res) : fmtOut(m, res), box, outEl, m.kind === 'lamp' ? (res ? 't' : 'f') : '');
    if (g !== gen) return;
    box.classList.remove('run');
    outEl.textContent = m.kind === 'lamp' ? String(res) : fmtOut(m, res);
    outEl.classList.remove('empty');
    if (m.kind === 'lamp') outEl.classList.add(res ? 't' : 'f');
    JA.restart(outEl, 'show');
    let extra = '';
    if (m.kind === 'cmp') extra = res < 0 ? T('负数：第一个排前面', 'négatif : le premier passe avant') : res > 0 ? T('正数：第一个排后面', 'positif : le premier passe après') : T('0：按这个规则一样长', '0 : égaux pour cette règle');
    callLine.innerHTML = rich(`${line} = {${m.kind === 'lamp' ? res : fmtOut(m, res)}}${extra ? '  ' + extra : ''}`);
  }
  callBtn.onclick = () => { P.stop(); call(); };

  // the guided tour of part 1: one step per machine, then the rule
  const order = ['Predicate', 'Function', 'Consumer', 'Supplier', 'BiPredicate', 'BiFunction', 'UnaryOperator', 'BinaryOperator', 'Comparator'];
  const steps = order.map(k => ({k, say: M.find(m => m.k === k).say}));
  steps.push({k: 'Function', end: true, say: T('选接口只看两件事：**几个输入**（0、1、2），**返回什么**（boolean、另一个类型、同一个类型、int、什么都不返回）。下面的小测就是练这个。',
    'Pour choisir l\'interface, deux questions : **combien d\'entrées** (0, 1, 2) et **quelle sortie** (boolean, un autre type, le même type, int, rien). Le quiz ci-dessous entraîne à cela.')});
  segBox.append(seg(M.map(m => ({k: m.k, label: m.k})), M[cur].k, k => { P.stop(); const i = steps.findIndex(s => s.k === k && !s.end); P.go(i); }, T('接口', 'Interface')));
  const P = player(fig, steps, st => {
    cur = M.findIndex(m => m.k === st.k);
    sample = 0;
    paintMachine();
    cons.textContent = '';
    if (st.end) { callLine.innerHTML = rich(T('{0 个输入：Supplier · 1 个：Predicate、Function、Consumer、UnaryOperator · 2 个：Bi…、BinaryOperator、Comparator}', '{0 entrée : Supplier · 1 : Predicate, Function, Consumer, UnaryOperator · 2 : Bi…, BinaryOperator, Comparator}')); return; }
    setTimeout(call, reduce ? 0 : 250);
  }, {every: 3200});

  // ---- part 2: the quiz
  const Q = [
    {zh: '接收一个整数列表，返回它们的总和', fr: 'Reçoit une liste d\'entiers et rend leur somme', ok: ['Function'], ans: 'Function<List<Integer>,Integer>', m: 'apply',
      why: T('输入：一个 {List<Integer>}，一个列表也只算**一个输入**。输出：{Integer}，类型变了。', 'Entrée : une {List<Integer>}, une liste reste **une seule entrée**. Sortie : un {Integer}, un autre type.')},
    {zh: '判断一个学生是否及格（note >= 10）', fr: 'Dit si un étudiant a la moyenne (note >= 10)', ok: ['Predicate'], ans: 'Predicate<Etudiant>', m: 'test',
      why: T('一个输入 {Etudiant}，输出 {boolean}。', 'Une entrée, un {Etudiant} ; sortie : un {boolean}.')},
    {zh: '把一个字符串打印出来', fr: 'Affiche une chaîne', ok: ['Consumer'], ans: 'Consumer<String>', m: 'accept',
      why: T('一个输入，**不返回**，只打印。', 'Une entrée, **rien en retour**, seulement un affichage.')},
    {zh: '每次调用给出一个 1 到 6 的随机整数', fr: 'Donne un entier au hasard entre 1 et 6 à chaque appel', ok: ['Supplier'], ans: 'Supplier<Integer>', m: 'get',
      why: T('**没有输入**，交出一个 {Integer}。', '**Aucune entrée**, il fournit un {Integer}.')},
    {zh: '两个整数，返回较大的那个', fr: 'Deux entiers, rend le plus grand', ok: ['BinaryOperator', 'BiFunction'], ans: 'BinaryOperator<Integer>', m: 'apply',
      why: T('两个输入、输出都是 {Integer}：{BinaryOperator<Integer>}；写成 {BiFunction<Integer,Integer,Integer>} 也对。', 'Deux entrées et la sortie sont des {Integer} : {BinaryOperator<Integer>} ; {BiFunction<Integer,Integer,Integer>} est juste aussi.')},
    {zh: '把一个字符串变成大写', fr: 'Met une chaîne en majuscules', ok: ['UnaryOperator', 'Function'], ans: 'UnaryOperator<String>', m: 'apply',
      why: T('一个输入，输出同一类型：{UnaryOperator<String>}；{Function<String,String>} 也对。', 'Une entrée, sortie du même type : {UnaryOperator<String>} ; {Function<String,String>} est juste aussi.')},
    {zh: '两个字符串，判断第一个是否包含第二个', fr: 'Deux chaînes : la première contient-elle la seconde ?', ok: ['BiPredicate'], ans: 'BiPredicate<String,String>', m: 'test',
      why: T('两个输入，输出 {boolean}。', 'Deux entrées, un {boolean}.')},
    {zh: '按年龄比较两个学生，用来排序', fr: 'Compare deux étudiants par âge, pour trier', ok: ['Comparator'], ans: 'Comparator<Etudiant>', m: 'compare',
      why: T('两个同类型输入，输出 {int} 的正负号。', 'Deux entrées du même type, un {int} dont le signe donne l\'ordre.')},
  ];
  const p2 = h('div.fx-part.fx-quiz');
  let qi = 0, score = 0, answered = false;
  const qText = h('p.fx-q');
  const qOpts = h('div.fx-opts');
  const qFb = h('p.fx-fb');
  const qNext = h('button.a-b', {type: 'button', text: T('下一题', 'Question suivante')});
  const qScore = h('span.a-cnt');
  p2.append(h('p.fx-lab', {text: T('小测：该用哪个接口', 'Quiz : quelle interface ?')}), qText, qOpts, qFb, h('div.a-ctl', null, qNext, qScore));
  function paintQ() {
    const x = Q[qi];
    answered = false;
    qText.innerHTML = rich(`${qi + 1}. ${T(x.zh, x.fr)}`);
    qOpts.innerHTML = '';
    for (const k of ['Predicate', 'Function', 'Consumer', 'Supplier', 'BiPredicate', 'BiFunction', 'UnaryOperator', 'BinaryOperator', 'Comparator']) {
      qOpts.append(h('button.a-b.fx-o', {type: 'button', text: k, onclick: e => {
        if (answered) return;
        answered = true;
        const good = x.ok.includes(k);
        if (good) score++;
        e.currentTarget.classList.add(good ? 'ok' : 'no');
        if (!good) qOpts.querySelectorAll('.fx-o').forEach(b => { if (b.textContent === x.ok[0]) b.classList.add('ok'); });
        qFb.className = `fx-fb show ${good ? 'ok' : 'no'}`;
        qFb.innerHTML = rich(lang === 'fr'
          ? `**${good ? 'Juste' : 'Non'}.** ${x.why} On écrit {${x.ans}}, méthode {${x.m}}.`
          : `**${good ? '对' : '不对'}。**${x.why}写成 {${x.ans}}，调用 {${x.m}}。`);
        qScore.textContent = `${score} / ${qi + 1}`;
      }}));
    }
    qFb.className = 'fx-fb';
    qFb.textContent = T('先数输入个数，再看输出类型。', 'Comptez d\'abord les entrées, puis regardez la sortie.');
    qNext.textContent = qi === Q.length - 1 ? T('再来一遍', 'Recommencer') : T('下一题', 'Question suivante');
  }
  qNext.onclick = () => { if (qi === Q.length - 1) { qi = 0; score = 0; qScore.textContent = ''; } else qi++; paintQ(); };

  // ---- part 3: andThen against compose
  const p3 = h('div.fx-part.fx-chain');
  const chainCode = h('div');
  const fBox = h('div.fx-box.small', null, h('p.fx-bn', {text: 'f'}), h('p.fx-sig', {text: 'x -> x + 1'}));
  const gBox = h('div.fx-box.small', null, h('p.fx-bn', {text: 'g'}), h('p.fx-sig', {text: 'x -> x * 2'}));
  const cIn = h('div.fx-slot', null, h('span.fx-ty', {text: 'x'}), h('span.fx-tok', {text: '3'}));
  const cOut = h('div.fx-slot', null, h('span.fx-ty', {text: 'r'}), h('span.fx-tok.empty', {text: '?'}));
  const chainStage = h('div.fx-stage.fx-cst', null, h('div.fx-chainrow', null, cIn, fBox, gBox, cOut));
  const chainLine = h('p.fx-line');
  let mode = 'andThen', cgen = 0;
  const runBtn = h('button.a-b.fx-call', {type: 'button', text: T('运行', 'Exécuter')});
  p3.append(h('p.fx-lab', {text: T('组合：andThen 和 compose 的顺序', 'Composer : l\'ordre de andThen et de compose')}),
    seg([{k: 'andThen', label: '{f.andThen(g)}'}, {k: 'compose', label: '{f.compose(g)}'}], mode, k => { mode = k; paintChain(); runChain(); }),
    chainCode, chainStage, h('div.fx-row', null, runBtn), chainLine);
  function paintChain() {
    chainCode.innerHTML = '';
    chainCode.append(code(`Function<Integer,Integer> f = x -> x + 1;\nFunction<Integer,Integer> g = x -> x * 2;\nint r = f.${mode}(g).apply(3);`).el);
    const o = cOut.querySelector('.fx-tok'); o.textContent = '?'; o.classList.add('empty');
    chainLine.innerHTML = rich(mode === 'andThen' ? T('{f.andThen(g)}：**先 f，再 g**，即 {g(f(x))}。', '{f.andThen(g)} : **f d\'abord, puis g**, soit {g(f(x))}.') : T('{f.compose(g)}：**先 g，再 f**，即 {f(g(x))}。', '{f.compose(g)} : **g d\'abord, puis f**, soit {f(g(x))}.'));
    fBox.classList.remove('run', 'done'); gBox.classList.remove('run', 'done');
  }
  async function hop(text, from, to) {
    const t = h('span.fx-fly', {text});
    chainStage.append(t);
    const [x1, y1] = center(from, chainStage), [x2, y2] = center(to, chainStage);
    const tw = t.offsetWidth / 2, th = t.offsetHeight / 2;
    const arc = Math.abs(x2 - x1) > 140 ? -34 : -14;
    const an = t.animate([{transform: `translate(${x1 - tw}px,${y1 - th}px)`}, {transform: `translate(${(x1 + x2) / 2 - tw}px,${(y1 + y2) / 2 - th + arc}px)`}, {transform: `translate(${x2 - tw}px,${y2 - th}px)`}],
      {duration: reduce ? 0 : 620, easing: 'ease-in-out', fill: 'forwards'});
    await an.finished.catch(() => {});
    t.remove();
  }
  async function runChain() {
    const g = ++cgen;
    chainStage.querySelectorAll('.fx-fly').forEach(e => e.remove());
    paintChain();
    const first = mode === 'andThen' ? [fBox, x => x + 1, 'f'] : [gBox, x => x * 2, 'g'];
    const second = mode === 'andThen' ? [gBox, x => x * 2, 'g'] : [fBox, x => x + 1, 'f'];
    let v = 3;
    await hop(String(v), cIn, first[0]);
    if (g !== cgen) return;
    first[0].classList.add('run');
    v = first[1](v);
    await new Promise(r => setTimeout(r, reduce ? 0 : 300));
    if (g !== cgen) return;
    first[0].classList.replace('run', 'done');
    const mid = v;
    await hop(String(v), first[0], second[0]);
    if (g !== cgen) return;
    second[0].classList.add('run');
    v = second[1](v);
    await new Promise(r => setTimeout(r, reduce ? 0 : 300));
    if (g !== cgen) return;
    second[0].classList.replace('run', 'done');
    await hop(String(v), second[0], cOut);
    if (g !== cgen) return;
    const o = cOut.querySelector('.fx-tok'); o.textContent = v; o.classList.remove('empty'); JA.restart(o, 'show');
    chainLine.innerHTML = rich(`{r = ${second[2]}(${first[2]}(3))} = {${second[2]}(${mid})} = {${v}}` + (mode === 'andThen' ? T('，先 f 后 g。', ' : f puis g.') : T('，先 g 后 f。', ' : g puis f.')));
  }
  runBtn.onclick = runChain;

  // ---- part 4: a captured variable must be effectively final
  const p4 = h('div.fx-part.fx-cap');
  const capCode = h('div');
  const capStage = h('div.fx-capst', null, capCode);
  const capBan = banner(capStage);
  const capSay = h('p.fx-line');
  let capMode = 'ok';
  function paintCap() {
    capCode.innerHTML = '';
    const lines = ['int seuil = 10;', 'Predicate<Integer> grand = x -> x > seuil;'];
    if (capMode === 'bad') lines.push('seuil = 20;');
    const c = code(lines.join('\n'));
    capCode.append(c.el);
    if (capMode === 'bad') { c.focus(['x -> x > seuil', 'seuil = 20;'], 'err'); capBan.show(T('编译错误：seuil 必须是 final 或事实上的 final', 'Erreur de compilation : seuil doit être final ou effectivement final'), 'bad'); }
    else { c.focus('x -> x > seuil', 'ok'); capBan.hide(); }
    capSay.innerHTML = rich(capMode === 'ok'
      ? T('lambda 可以用外面的局部变量 {seuil}（叫**捕获**），只要它赋值以后不再改。', 'Une lambda peut utiliser la variable locale {seuil} (**capture**), si elle ne change plus après son affectation.')
      : T('后面再改一次 {seuil}，它就不是「事实上的 final」了，lambda 那一行编译不过。', 'Si {seuil} est réaffectée plus loin, elle n\'est plus « effectivement final » : la ligne de la lambda ne compile pas.'));
  }
  p4.append(h('p.fx-lab', {text: T('lambda 用外面的变量', 'Une lambda et une variable locale')}),
    seg([{k: 'ok', label: T('不改 {seuil}', '{seuil} inchangée')}, {k: 'bad', label: T('后面改 {seuil = 20}', 'puis {seuil = 20}')}], capMode, k => { capMode = k; paintCap(); }), capStage, capSay);

  L.stage.append(p1);
  L.foot.append(P.say, P.dots, P.bar, p2, p3, p4);
  paintQ(); paintChain(); paintCap();
  P.go(0);
});

/* 52-stream.js */
// Streams: a conveyor. Building the pipeline moves nothing; the terminal operation pulls the elements one at a
// time through filter and map; findFirst and anyMatch stop early; the source is unchanged; a stream serves once.
JA.register('stream', (fig, {T, h, rich, code, player, layout, seg, banner, reduce, lang}) => {
  const SRC = [3, 8, 5, 4, 6];
  const TERM = {
    collect: {line: 'List<Integer> r = s.collect(Collectors.toList());', lab: '.collect(toList())', v: 'r'},
    count: {line: 'long n = s.count();', lab: '.count()', v: 'n'},
    forEach: {line: 's.forEach(x -> System.out.println(x));', lab: '.forEach(println)', v: ''},
    reduce: {line: 'int somme = s.reduce(0, (a, b) -> a + b);', lab: '.reduce(0, +)', v: 'somme'},
    findFirst: {line: 'Optional<Integer> p = s.findFirst();', lab: '.findFirst()', v: 'p'},
    anyMatch: {line: 'boolean b = s.anyMatch(x -> x > 50);', lab: '.anyMatch(x > 50)', v: 'b'},
  };
  let term = 'collect';
  const L = layout(fig, {code: true, how: T('先选一个终端操作，再点「下一步」：看元素怎样**一个一个**走完整条流水线。',
    'Choisissez une opération terminale, puis « Suivant » : les éléments traversent le pipeline **un par un**.')});
  const segBox = h('div.st-seg');
  L.how.after(segBox);
  const ban = banner(L.stage);

  // ---- stage: source, filter, map, terminal
  const station = (cls, txt) => h('div.st-sta.' + cls, null, h('span', {text: txt}));
  const srcRow = h('div.st-src');
  const chips = SRC.map(v => h('span.st-chip', {text: v}));
  srcRow.append(...chips);
  const bSrc = h('div.st-band.src', null, h('p.st-l', null, h('code', {text: 'liste'}), h('span.st-k', {text: T('数据源', 'source')})), srcRow);
  const sFil = station('fil', 'x % 2 == 0'), sMap = station('map', 'x * 10'), sTer = station('ter', '');
  const bFil = h('div.st-band.op', null, h('p.st-l', null, h('code', {text: '.filter(x -> x % 2 == 0)'}), h('span.st-k', {text: T('中间操作', 'intermédiaire')})), sFil);
  const bMap = h('div.st-band.op', null, h('p.st-l', null, h('code', {text: '.map(x -> x * 10)'}), h('span.st-k', {text: T('中间操作', 'intermédiaire')})), sMap);
  const termCode = h('code');
  const result = h('div.st-res');
  const bTer = h('div.st-band.op.ter', null, h('p.st-l', null, termCode, h('span.st-k', {text: T('终端操作', 'terminale')})), sTer, result);
  const belt = h('div.st-belt', null, bSrc, bFil, bMap, bTer);
  L.stage.append(belt);

  let cd;
  function paintCode() {
    L.codeBox.innerHTML = '';
    cd = code(['List<Integer> liste = List.of(3, 8, 5, 4, 6);', 'Stream<Integer> s = liste.stream()', '    .filter(x -> x % 2 == 0)', '    .map(x -> x * 10);',
      '// ici, rien n\'est encore calculé', TERM[term].line, 's.count();   // le même flux, une 2e fois'].join('\n'), {class: 'dim'});
    L.codeBox.append(cd.el);
    termCode.textContent = TERM[term].lab;
  }

  // what happens to each element for the chosen terminal operation
  function trace() {
    const ev = [];
    let stop = false;
    for (const v of SRC) {
      if (stop) { ev.push({v, skip: true}); continue; }
      const e = {v, pass: v % 2 === 0, m: v * 10};
      if (e.pass && (term === 'findFirst' || (term === 'anyMatch' && e.m > 50))) { e.stop = true; stop = true; }
      ev.push(e);
    }
    return ev;
  }
  // the result after the elements `done`
  function resultOf(done, final) {
    const got = done.filter(e => e.pass).map(e => e.m);
    switch (term) {
      case 'collect': return {kind: 'list', items: got};
      case 'count': return {kind: 'val', text: String(got.length)};
      case 'forEach': return {kind: 'console', items: got};
      case 'reduce': return {kind: 'val', text: String(got.reduce((a, b) => a + b, 0)), sub: got.length ? '0 + ' + got.join(' + ') : '0'};
      case 'findFirst': return {kind: 'val', text: got.length ? `Optional[${got[0]}]` : final ? 'Optional.empty' : '…'};
      case 'anyMatch': return {kind: 'val', text: got.some(x => x > 50) ? 'true' : final ? 'false' : '…'};
    }
  }
  function paintResult(r, fresh) {
    result.innerHTML = '';
    const name = TERM[term].v;
    if (r.kind === 'list') {
      const box = h('div.st-list', null, h('span.st-vn', {text: `${name} = [`}));
      r.items.forEach((x, i) => box.append(h('span.st-chip.out' + (fresh && i === r.items.length - 1 ? '.enter' : ''), {text: x})));
      box.append(h('span.st-vn', {text: ']'}));
      result.append(box);
    } else if (r.kind === 'console') {
      const c = h('div.st-cons');
      r.items.forEach((x, i) => c.append(h('div' + (fresh && i === r.items.length - 1 ? '.enter' : ''), {text: x})));
      if (!r.items.length) c.append(h('div.st-empty', {text: T('（屏幕上还没有输出）', '(rien d\'affiché)')}));
      result.append(c);
    } else {
      result.append(h('div.st-val' + (fresh ? '.enter' : ''), null, h('span.st-vn', {text: `${name} = `}), h('b', {text: r.text})));
      if (r.sub) result.append(h('div.st-sub', {text: r.sub}));
    }
  }

  // ---- steps
  const steps = [];
  function build() {
    const ev = trace();
    steps.length = 0;
    steps.push({k: 'src', at: 0, say: T('数据源是一个普通的 {List}：五个整数。', 'La source est une simple {List} de cinq entiers.')});
    steps.push({k: 'build', at: [1, 2, 3, 4], say: T('{stream()}、{filter}、{map} 只是**搭好流水线**：中间操作返回一个新的流，**是惰性的**，到这里一个元素都还没动。', '{stream()}, {filter} et {map} **montent le pipeline** : une opération intermédiaire rend un nouveau flux ; elle est **paresseuse**, aucun élément n\'a encore bougé.')});
    const ran = ev.filter(e => !e.skip);
    ran.forEach((e, i) => {
      const idx = ev.indexOf(e);
      let zh, fr;
      if (!e.pass) { zh = `{${e.v}} 是奇数，被 {filter} 拦下，后面的 {map} 根本看不到它。`; fr = `{${e.v}} est impair : {filter} l'arrête, {map} ne le voit jamais.`; }
      else {
        const tail = {
          collect: [`放进结果列表 {r}`, `il entre dans la liste {r}`],
          count: [`计数加一`, `le compteur augmente`],
          forEach: [`马上被打印出来`, `il est affiché aussitôt`],
          reduce: [`加到累计值上`, `il s'ajoute au total`],
          findFirst: [`它就是第一个结果`, `c'est le premier résultat`],
          anyMatch: [e.m > 50 ? `{${e.m} > 50} 成立，答案是 {true}` : `{${e.m} > 50} 不成立，继续下一个`, e.m > 50 ? `{${e.m} > 50} est vrai : la réponse est {true}` : `{${e.m} > 50} est faux : on passe au suivant`],
        }[term];
        zh = `{${e.v}} 通过 {filter}，{map} 把它变成 {${e.m}}，${tail[0]}。`; fr = `{${e.v}} passe {filter}, {map} le change en {${e.m}}, ${tail[1]}.`;
      }
      if (i === 0) { zh = `终端操作一调用，流水线才开始转。第一个元素：` + zh; fr = `L'opération terminale lance le pipeline. Premier élément : ` + fr; }
      else if (i === 1) { zh += '每个元素走完整条线，下一个才出发。'; fr += ' Chaque élément va jusqu\'au bout avant que le suivant parte.'; }
      steps.push({k: 'el', idx, e, ev, say: T(zh, fr)});
    });
    const stopped = ev.find(e => e.stop);
    if (stopped) steps.push({k: 'short', ev, say: term === 'findFirst'
      ? T('找到了第一个结果，流水线**马上停**：后面的 {5}、{4}、{6} 从来没有被取出来。这叫短路。', 'Le premier résultat est trouvé, le pipeline **s\'arrête** : {5}, {4} et {6} ne sont jamais lus. C\'est un court-circuit.')
      : T('答案已经是 {true}，不用再看后面的元素：{5}、{4}、{6} 从来没有被取出来。这叫短路。', 'La réponse est déjà {true}, inutile de lire la suite : {5}, {4} et {6} ne sont jamais lus. C\'est un court-circuit.')});
    else steps.push({k: 'done', ev, say: {
      collect: T('结果是一个**新的**列表 {[80, 40, 60]}。', 'Le résultat est une **nouvelle** liste {[80, 40, 60]}.'),
      count: T('{count()} 返回 {long}：通过的元素有 {3} 个。', '{count()} rend un {long} : {3} éléments sont passés.'),
      forEach: T('{forEach} 只产生效果（打印），**不返回**任何东西。', '{forEach} produit un effet (l\'affichage) et **ne rend rien**.'),
      reduce: T('{reduce(0, (a, b) -> a + b)} 从 {0} 开始，一个一个加：{180}。', '{reduce(0, (a, b) -> a + b)} part de {0} et ajoute un par un : {180}.'),
    }[term]});
    steps.push({k: 'source', ev, at: 0, say: T('数据源**没有被改动**：{liste} 还是 {[3, 8, 5, 4, 6]}。', 'La source **n\'est pas modifiée** : {liste} vaut toujours {[3, 8, 5, 4, 6]}.')});
    steps.push({k: 'again', ev, at: 6, say: T('终端操作之后，这个流就**用完了**。再对 {s} 调一次终端操作，运行时抛 {IllegalStateException}。要再算一次，就重新 {liste.stream()}。', 'Après l\'opération terminale, le flux est **consommé**. Une deuxième opération terminale sur {s} lève {IllegalStateException} : il faut repartir de {liste.stream()}.')});
  }

  // ---- drawing a state, and the trip of one element
  let gen = 0;
  const rel = el => { const a = el.getBoundingClientRect(), r = belt.getBoundingClientRect(); return [a.left + a.width / 2 - r.left, a.top + a.height / 2 - r.top]; };
  function paint(st, upTo, final) {
    belt.querySelectorAll('.st-tok').forEach(t => t.remove());
    const ev = st.ev || trace();
    const done = ev.slice(0, upTo).filter(e => !e.skip);
    chips.forEach((c, i) => {
      c.className = 'st-chip';
      if (i < upTo && !ev[i].skip) c.classList.add('read');
      if (ev[i].skip && (st.k === 'short' || st.k === 'source' || st.k === 'again')) c.classList.add('never');
    });
    belt.classList.toggle('built', st.k !== 'src');
    belt.classList.toggle('running', !['src', 'build'].includes(st.k));
    bSrc.classList.toggle('hi', st.k === 'source');
    paintResult(resultOf(done, final), false);
    [sFil, sMap, sTer].forEach(s => s.classList.remove('pass', 'drop', 'on'));
  }
  const pause = ms => new Promise(r => setTimeout(r, reduce ? 0 : ms));
  async function trip(st, g) {
    const e = st.e;
    const tok = h('span.st-tok', {text: e.v});
    belt.append(tok);
    const tw = tok.offsetWidth / 2, th = tok.offsetHeight / 2;
    let [x, y] = rel(chips[st.idx]);
    tok.style.transform = `translate(${x - tw}px,${y - th}px)`;
    const move = async (el, ms = 480) => {
      const [x2, y2] = rel(el);
      const an = tok.animate([{transform: `translate(${x - tw}px,${y - th}px)`}, {transform: `translate(${x2 - tw}px,${y2 - th}px)`}], {duration: reduce ? 0 : ms, easing: 'cubic-bezier(.45,.05,.25,1)', fill: 'forwards'});
      await an.finished.catch(() => {});
      x = x2; y = y2;
      tok.style.transform = `translate(${x - tw}px,${y - th}px)`;
      an.cancel();
      return g === gen;
    };
    cd.focus(5);
    chips[st.idx].classList.add('read');
    await pause(150); if (g !== gen) return;
    cd.focus(2);
    if (!(await move(sFil))) return;
    sFil.classList.add('on');
    await pause(260); if (g !== gen) return;
    if (!e.pass) {
      sFil.classList.add('drop');
      tok.classList.add('drop');
      const an = tok.animate([{transform: `translate(${x - tw}px,${y - th}px)`, opacity: 1}, {transform: `translate(${x - tw + 46}px,${y - th + 26}px) rotate(25deg) scale(.7)`, opacity: 0}], {duration: reduce ? 0 : 520, easing: 'ease-in', fill: 'forwards'});
      await an.finished.catch(() => {});
      if (g !== gen) return;
      tok.remove();
      cd.focus(5);
      return;
    }
    sFil.classList.add('pass');
    cd.focus(3);
    if (!(await move(sMap))) return;
    sMap.classList.add('on');
    await pause(180); if (g !== gen) return;
    tok.textContent = e.m; tok.classList.add('mapped');
    JA.restart(tok, 'flipv');
    await pause(300); if (g !== gen) return;
    cd.focus(5);
    if (!(await move(sTer))) return;
    sTer.classList.add('on');
    await pause(120); if (g !== gen) return;
    if (!(await move(result, 380))) return;
    tok.remove();
  }
  const P = player(fig, steps, (st, i, dir) => {
    const g = ++gen;
    ban.hide();
    if (st.k === 'el') {
      paint(st, st.idx, false);
      if (dir < 0 || reduce) { paint(st, st.idx + 1, false); cd.focus(st.e.pass ? 5 : 2); return; }
      trip(st, g).then(() => {
        if (g !== gen) return;
        const done = st.ev.slice(0, st.idx + 1).filter(e => !e.skip);
        paintResult(resultOf(done, false), st.e.pass);
      });
      return;
    }
    const upTo = ['src', 'build'].includes(st.k) ? 0 : SRC.length;
    paint(st, upTo, upTo > 0);
    cd.focus(st.at ?? 5, st.k === 'again' ? 'err' : 'on');
    if (st.k === 'build') ban.show(T('流水线搭好了，还没有元素流动', 'Pipeline prêt : aucun élément n\'a bougé'), 'info');
    if (st.k === 'again') ban.show('IllegalStateException', 'bad');
  }, {every: 2900});
  L.foot.append(P.say, P.dots, P.bar);

  function rebuildDots() {
    P.dots.innerHTML = '';
    steps.forEach((s, k) => P.dots.append(h('button.a-dot', {type: 'button', 'aria-label': `${k + 1}`, onclick: () => { P.stop(); P.go(k); }})));
  }
  segBox.append(h('span.st-segl', {text: T('终端操作', 'Opération terminale')}), seg(Object.keys(TERM).map(k => ({k, label: `{${k}}`})), term, k => {
    P.stop(); term = k; gen++; paintCode(); build(); rebuildDots(); P.go(1);
  }, T('终端操作', 'Opération terminale')));
  paintCode(); build(); rebuildDots();
  P.go(0);
});

/* 60-recursion.js */
// Récursivité: the call stack grows down to the base case, then the results come back up. Without the base case
// the stack overflows.
JA.register('recursion', (fig, {T, h, code, player, layout, banner, seg, measure, flip, rich, restart}) => {
  const srcs = {
    base: `public static int sommeR(int n) {
    if (n == 1)
        return 1;                 // cas terminal
    return sommeR(n - 1) + n;     // appel plus petit
}

int r = sommeR(4);`,
    none: `public static int sommeR(int n) {
    return sommeR(n - 1) + n;     // pas de cas terminal
}

int r = sommeR(4);`,
  };
  let mode = 'base';
  const L = layout(fig, {code: true, how: T('点「下一步」看调用一层层压进栈、再一层层返回。再切到「去掉终止情况」看看会怎样。', 'Avancez avec « Suivant » : les appels s\'empilent puis reviennent un par un. Essayez ensuite « Sans cas terminal ».')});
  const codes = {base: code(srcs.base, {class: 'dim'}), none: code(srcs.none, {class: 'dim'})};
  const pick = seg([{k: 'base', label: T('有终止情况', 'Avec cas terminal')}, {k: 'none', label: T('去掉终止情况', 'Sans cas terminal')}], mode, k => { mode = k; build(); }, '');
  L.codeBox.append(pick, codes.base.el, codes.none.el);
  const ban = banner(L.stage);
  const box = h('div.a-rec');
  const pile = h('div.a-pile');
  box.append(h('p.a-colh', {text: T('调用栈（最上面是正在执行的调用）', 'Pile d\'appels (en haut : l\'appel en cours)')}), pile);
  L.stage.append(box);

  // a frame: {n, expr: 'sommeR(2) + 3', val: '?' | number, ret: bool}
  const F = (n, expr, ret) => ({n, expr, ret});
  const stepsBase = [
    {at: 'int r = sommeR(4);', f: [], r: '?', say: T('{main} 要算 {sommeR(4)}，先调用它。', '{main} appelle {sommeR(4)}.')},
    {at: 'if (n == 1)', f: [F(4, '')], say: T('第一层：{n = 4}，不是 1，不停。', 'Premier appel : {n = 4}, ce n\'est pas 1, on continue.')},
    {at: 'return sommeR(n - 1) + n;', f: [F(4, 'sommeR(3) + 4'), F(3, '')], say: T('要算 {sommeR(3) + 4}，得先等 {sommeR(3)}：新的一层压到栈顶，{n = 4} 这一层**停在半路等着**。', 'Pour calculer {sommeR(3) + 4}, il faut d\'abord {sommeR(3)} : un nouvel appel s\'empile, celui de {n = 4} **attend**.')},
    {at: 'return sommeR(n - 1) + n;', f: [F(4, 'sommeR(3) + 4'), F(3, 'sommeR(2) + 3'), F(2, '')], say: T('每一层有**自己的** {n}。问题一层比一层小。', 'Chaque appel a **son propre** {n}. Le problème devient plus petit à chaque appel.')},
    {at: 'return sommeR(n - 1) + n;', f: [F(4, 'sommeR(3) + 4'), F(3, 'sommeR(2) + 3'), F(2, 'sommeR(1) + 2'), F(1, '')], say: T('压到 {n = 1}。', 'On arrive à {n = 1}.')},
    {at: '        return 1;', f: [F(4, 'sommeR(3) + 4'), F(3, 'sommeR(2) + 3'), F(2, 'sommeR(1) + 2'), F(1, '1', true)], say: T('**终止情况**：{n == 1}，直接返回 1，不再调用自己。', '**Cas terminal** : {n == 1}, on renvoie 1 sans nouvel appel.')},
    {at: 'return sommeR(n - 1) + n;', f: [F(4, 'sommeR(3) + 4'), F(3, 'sommeR(2) + 3'), F(2, '1 + 2 = 3', true)], say: T('这一层结束，结果 1 交回下面那层：{1 + 2 = 3}。', 'Cet appel se termine, 1 revient à l\'appel du dessous : {1 + 2 = 3}.')},
    {at: 'return sommeR(n - 1) + n;', f: [F(4, 'sommeR(3) + 4'), F(3, '3 + 3 = 6', true)], say: T('一层层往回返：{3 + 3 = 6}。', 'Les résultats remontent : {3 + 3 = 6}.')},
    {at: 'return sommeR(n - 1) + n;', f: [F(4, '6 + 4 = 10', true)], say: T('{6 + 4 = 10}。', '{6 + 4 = 10}.')},
    {at: 'int r = sommeR(4);', f: [], r: 10, ok: T('r = 10，栈空了', 'r = 10, la pile est vide'), say: T('{r = 10}。规则：**一个终止情况**让调用停下，**每次调用把问题变小**，结果在返回时一层层合起来。', '{r = 10}. Il faut **un cas terminal** qui arrête les appels, **un problème plus petit** à chaque appel ; les résultats se combinent au retour.')},
  ];
  const stepsNone = [
    {at: 'int r = sommeR(4);', f: [], r: '?', say: T('同样的调用，只是方法里没有终止情况。', 'Même appel, mais la méthode n\'a pas de cas terminal.')},
    {at: 'return sommeR(n - 1) + n;', f: [F(4, 'sommeR(3) + 4'), F(3, '')], say: T('{n = 4} 调用 {n = 3}……', '{n = 4} appelle {n = 3}…')},
    {at: 'return sommeR(n - 1) + n;', f: [F(4, 'sommeR(3) + 4'), F(3, 'sommeR(2) + 3'), F(2, 'sommeR(1) + 2'), F(1, '')], say: T('……一直到 {n = 1}，可是没有人让它停。', '… jusqu\'à {n = 1}, mais rien ne l\'arrête.')},
    {at: 'return sommeR(n - 1) + n;', f: [F(4, 'sommeR(3) + 4'), F(3, 'sommeR(2) + 3'), F(2, 'sommeR(1) + 2'), F(1, 'sommeR(0) + 1'), F(0, 'sommeR(-1) + 0'), F(-1, 'sommeR(-2) - 1'), F(-2, '')], say: T('{n} 变成 0、-1、-2……问题没有变小到一个终点。', '{n} passe à 0, -1, -2… le problème ne se rapproche d\'aucun cas terminal.')},
    {at: 'return sommeR(n - 1) + n;', boom: true, f: [F(4, 'sommeR(3) + 4'), F(3, 'sommeR(2) + 3'), F(2, 'sommeR(1) + 2'), F(1, 'sommeR(0) + 1'), F(0, 'sommeR(-1) + 0'), F(-1, 'sommeR(-2) - 1'), F(-2, 'sommeR(-3) - 2'), F('…', ''), F(-9999, '')],
      say: T('栈的空间用完，程序在运行时抛出 {StackOverflowError}。这能编译，是**运行时**的错误。', 'La pile est pleine : à l\'exécution, Java lève {StackOverflowError}. Le code compile ; l\'erreur arrive **à l\'exécution**.')},
  ];
  let P = null;
  function render(st) {
    codes[mode].focus(st.at, st.boom ? 'err' : 'on');
    const before = measure(pile.children);
    const want = st.f.map(f => 'n' + f.n);
    const have = new Map([...pile.children].filter(c => !c.classList.contains('leave')).map(c => [c.dataset.key, c]));
    for (const [k, el] of have) if (!want.includes(k)) {
      el.classList.add('leave');
      setTimeout(() => el.remove(), 380);
    }
    // the newest call on top: the list is shown reversed
    st.f.forEach((f, i) => {
      const k = 'n' + f.n;
      let el = have.get(k);
      if (!el) {
        el = h('div.a-call', {'data-key': k}, h('span.a-cn', {html: rich(`sommeR(n = ${f.n})`)}), h('span.a-ce'));
        el.classList.add('enter');
        setTimeout(() => el.classList.remove('enter'), 500);
        pile.prepend(el);
      }
      const e = el.querySelector('.a-ce');
      const txt = f.n === '…' ? T('还有几千层', 'des milliers d\'appels') : f.expr || T('执行中', 'en cours');
      if (e.textContent !== txt) { e.textContent = txt; if (e.dataset.seen) restart(el, 'chg'); e.dataset.seen = '1'; }
      el.classList.toggle('top', i === st.f.length - 1);
      el.classList.toggle('ret', !!f.ret);
      el.classList.toggle('wait', !f.ret && i < st.f.length - 1);
      el.classList.toggle('gap', f.n === '…');
    });
    box.classList.toggle('boom', !!st.boom);
    flip(before);
    rv.textContent = `r = ${st.r ?? '?'}`;
    if (st.boom) ban.show('StackOverflowError', 'bad');
    else if (st.ok) ban.show(st.ok, 'ok');
    else ban.hide();
  }
  const rv = h('p.a-rv');
  box.append(rv);
  const players = {};
  function build() {
    codes.base.el.hidden = mode !== 'base'; codes.none.el.hidden = mode !== 'none';
    pile.innerHTML = '';
    if (P) P.stop();
    P = players[mode] ||= player(fig, mode === 'base' ? stepsBase : stepsNone, render);
    L.foot.replaceChildren(P.say, P.dots, P.bar);
    P.go(0);
  }
  build();
});
