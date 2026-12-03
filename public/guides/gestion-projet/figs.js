// Figures. Each one is a function (body, options, figure). French course terms stay French in every edition;
// the words around them come from window.GP.ui, and the examples from the options written in content/.
(() => {
  'use strict';
  const U = window.GP.ui;
  const NS = 'http://www.w3.org/2000/svg';
  const set = (e, a) => {
    for (const k in a) {
      const v = a[k];
      if (v === null || v === undefined || v === false) continue;
      if (k === 'html') e.innerHTML = v;
      else if (k === 'text') e.textContent = v;
      else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
      else e.setAttribute(k, v === true ? '' : v);
    }
    return e;
  };
  const add = (e, kids) => { kids.flat(9).forEach(k => k !== null && k !== undefined && k !== false && e.append(k)); return e; };
  const S = (tag, a = {}, ...kids) => add(set(document.createElementNS(NS, tag), a), kids);
  const H = (tag, a = {}, ...kids) => add(set(document.createElement(tag), a), kids);
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const fr = s => esc(s).replace(/ ([;:?!])/g, ' $1').replace(/« /g, '« ').replace(/ »/g, ' »').replace(/(\d) (%|€|j\b|min\b)/g, '$1 $2').replace(/(\d) (\d{3})\b/g, '$1 $2');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const euro = n => (n < 0 ? '−' : '') + String(Math.abs(Math.round(n))).replace(/\B(?=(\d{3})+$)/g, ' ') + ' €';
  const num = n => String(Math.round(n * 100) / 100).replace('.', ',');

  // buttons where one is pressed
  function seg(labels, pick, {lang, start = 0} = {}) {
    const bs = labels.map((l, i) => H('button', {type: 'button', 'aria-pressed': i === start, lang, html: l, onclick: () => choose(i)}));
    function choose(i, silent) { bs.forEach((b, j) => b.setAttribute('aria-pressed', i === j)); if (!silent) pick(i); }
    const el = H('div', {class: 'seg'}, bs);
    el.choose = choose;
    return el;
  }
  // the line that says what the picture shows now: French to write, then the gloss
  function say() {
    const el = H('p', {class: 'say', 'aria-live': 'polite'});
    el.put = (f, z) => { el.hidden = !f && !z; el.innerHTML = (f ? `<span class="f" lang="fr">${f}</span>` : '') + (z ? `<span class="z">${z}</span>` : ''); };
    return el;
  }
  function tween(ms, fn) {
    if (reduced) { fn(1); return; }
    const t0 = performance.now();
    const tick = now => { const k = Math.min(1, (now - t0) / ms); fn(1 - Math.pow(1 - k, 3)); if (k < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  }
  function scroller(child, minWidth) {
    child.style.minWidth = minWidth + 'px';
    const sc = H('div', {class: 'scroller'}, child);
    const hint = H('p', {class: 'hint', text: U.scrollHint});
    new ResizeObserver(() => sc.classList.toggle('over', sc.scrollWidth > sc.clientWidth + 4)).observe(sc);
    return [sc, hint];
  }

  function cpm(tasks) {
    const t = {};
    for (const x of tasks) {
      const es = Math.max(0, ...x.p.map(p => t[p].ef));
      t[x.id] = {es, ef: es + x.d, d: x.d, p: x.p, s: [], level: 1 + Math.max(0, ...x.p.map(p => t[p].level))};
    }
    for (const x of tasks) for (const p of x.p) t[p].s.push(x.id);
    const end = Math.max(...tasks.map(x => t[x.id].ef));
    for (const x of [...tasks].reverse()) {
      const o = t[x.id];
      o.lf = o.s.length ? Math.min(...o.s.map(s => t[s].ls)) : end;
      o.ls = o.lf - o.d; o.mt = o.lf - o.ef;
      o.ml = (o.s.length ? Math.min(...o.s.map(s => t[s].es)) : end) - o.ef;
    }
    return {t, end};
  }

  const FIG = {};

  // ---------------------------------------------------------------- PERT, in the notation of CM2 p. 52
  FIG.pert = (body, o) => {
    const tasks = o.tasks.map(([id, name, d, p]) => ({id, name, d, p: p ? p.split(',') : []}));
    const {t, end} = cpm(tasks);
    const arcs = o.arcs.map(([id, from, to, side]) => {
      const fic = id.endsWith("'");
      return {id, from, to, side: side || 1, fic, d: fic ? 0 : t[id].d, base: id.replace("'", '')};
    });
    const names = Object.keys(o.nodes);
    const inc = Object.fromEntries(names.map(n => [n, arcs.filter(a => a.to === n)]));
    const out = Object.fromEntries(names.map(n => [n, arcs.filter(a => a.from === n)]));
    // order of the steps, earliest and latest dates
    const order = [], deg = Object.fromEntries(names.map(n => [n, inc[n].length]));
    const queue = names.filter(n => !deg[n]);
    while (queue.length) { const n = queue.shift(); order.push(n); for (const a of out[n]) if (!--deg[a.to]) queue.push(a.to); }
    const E = {}, L = {};
    for (const n of order) E[n] = Math.max(0, ...inc[n].map(a => E[a.from] + a.d));
    for (const n of [...order].reverse()) L[n] = out[n].length ? Math.min(...out[n].map(a => L[a.to] - a.d)) : E[n];
    // level at which an arc is drawn: a dashed one comes with the task it lets start
    const lvlOf = a => {
      if (!a.fic) return t[a.id].level;
      const nxt = out[a.to].map(lvlOf);
      return nxt.length ? Math.min(...nxt) : t[a.base].level;
    };
    arcs.forEach(a => { a.level = lvlOf(a); a.crit = E[a.from] === L[a.from] && E[a.to] === L[a.to] && E[a.from] + a.d === E[a.to]; });
    const maxLevel = Math.max(...tasks.map(x => t[x.id].level));
    const nodeLevel = Object.fromEntries(names.map(n => [n, Math.min(...[...inc[n], ...out[n]].map(a => a.level))]));
    const label = n => (n === 'D' ? 'Début' : n === 'F' ? 'Fin' : 'Étape ' + n);

    // steps
    const steps = [{ph: 0, lv: 0, f: Array.from({length: maxLevel}, (_, i) => `Niveau ${i + 1} = {${tasks.filter(x => t[x.id].level === i + 1).map(x => x.id).join(', ')}}`).join(' ; '), z: U.pertLevels}];
    for (let l = 1; l <= maxLevel; l++) {
      const fic = arcs.filter(a => a.fic && a.level === l);
      const here = tasks.filter(x => t[x.id].level === l).map(x => `${x.id}(${x.d})`).join(', ');
      steps.push({ph: 1, lv: l, f: `Niveau ${l} : ${here}` + (fic.length ? ` ; tâche fictive ${fic.map(a => a.id + '(0)').join(', ')}` : ''), z: fic.length ? U.pertFict : U.pertGraph});
    }
    order.forEach((n, k) => {
      const terms = inc[n].map(a => `${E[a.from]} + ${a.d}`);
      const f = !terms.length ? 'Début : 0' : `${label(n)} : ${terms.length > 1 ? `max(${terms.join(' ; ')})` : terms[0]} = <b>${E[n]}</b>`;
      steps.push({ph: 2, k, n, f, z: U.pertFwd});
    });
    [...order].reverse().forEach((n, k) => {
      const terms = out[n].map(a => `${L[a.to]} − ${a.d}`);
      const f = !terms.length ? `Fin : <b>${L[n]}</b> (date au plus tôt)` : `${label(n)} : ${terms.length > 1 ? `min(${terms.join(' ; ')})` : terms[0]} = <b>${L[n]}</b>`;
      steps.push({ph: 3, k, n, f, z: U.pertBwd});
    });
    const critIds = tasks.filter(x => t[x.id].mt === 0).map(x => x.id);
    steps.push({ph: 4, f: `Chemin critique : ${critIds.join(' – ')}. Durée du projet : ${end} ${o.unit || 'j'}.`, z: U.pertCrit});
    steps.push({ph: 5, f: tasks.filter(x => t[x.id].mt > 0).map(x => `${x.id} : marge totale ${t[x.id].lf} − ${t[x.id].ef} = <b>${t[x.id].mt}</b>, marge libre <b>${t[x.id].ml}</b>`).join(' ; ') || 'Toutes les marges sont nulles.', z: U.pertMarg});

    // drawing
    const R = 22, RX = 35;
    const rad = (n, ux, uy) => (n === 'D' || n === 'F') ? (RX * R) / Math.hypot(R * ux, RX * uy) : R;
    const svg = S('svg', {viewBox: `0 0 ${o.w} ${o.h}`, class: 'pert', role: 'img', 'aria-label': 'PERT'});
    const gA = {}, gN = {};
    for (const a of arcs) {
      const [x1, y1] = o.nodes[a.from], [x2, y2] = o.nodes[a.to];
      const len = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / len, uy = (y2 - y1) / len;
      const r1 = rad(a.from, ux, uy), r2 = rad(a.to, ux, uy) + 2;
      const sx = x1 + ux * r1, sy = y1 + uy * r1, ex = x2 - ux * r2, ey = y2 - uy * r2;
      const hx = ex - ux * 9, hy = ey - uy * 9, nx = -uy, ny = ux;
      const mx = (sx + ex) / 2 + nx * 13 * -a.side, my = (sy + ey) / 2 + ny * 13 * -a.side;
      gA[a.id] = S('g', {class: 'arc' + (a.fic ? ' fic' : '')},
        S('path', {d: `M${sx} ${sy}L${hx} ${hy}`}),
        S('polygon', {points: `${ex},${ey} ${hx + nx * 4.5},${hy + ny * 4.5} ${hx - nx * 4.5},${hy - ny * 4.5}`, class: 'head'}),
        S('text', {x: mx, y: my + 4, text: `${a.id}(${a.d})`}));
      svg.append(gA[a.id]);
    }
    for (const n of names) {
      const [x, y] = o.nodes[n], wide = n === 'D' || n === 'F', rx = wide ? RX : R;
      const e = S('text', {x: x - (wide ? 13 : 9.5), y: y + 13, class: 'dt'}), l = S('text', {x: x + (wide ? 13 : 9.5), y: y + 13, class: 'dt'});
      gN[n] = S('g', {class: 'nd'},
        wide ? S('ellipse', {cx: x, cy: y, rx: RX, ry: R}) : S('circle', {cx: x, cy: y, r: R}),
        S('line', {x1: x - rx, y1: y, x2: x + rx, y2: y}), S('line', {x1: x, y1: y, x2: x, y2: y + R}),
        S('text', {x, y: y - 6, text: wide ? label(n) : n}), e, l);
      gN[n].e = e; gN[n].l = l;
      svg.append(gN[n]);
    }
    const style = H('style', {text: '.pert .head{fill:var(--ink);stroke:none}.pert .crit .head{fill:var(--crit)}.pert .now .head{fill:var(--blue)}'});
    svg.style.maxWidth = Math.round(o.w * 1.3) + 'px'; svg.style.margin = '0 auto';
    const [sc, hint] = scroller(svg, o.min || Math.round(o.w * 0.86));

    // table of tasks
    const cols = ['Tâche', 'Durée', 'Antérieures', 'Niveau', 'Marge totale', 'Marge libre'];
    const rows = tasks.map(x => H('tr', {}, H('th', {scope: 'row', html: `<b>${x.id}</b> ${fr(x.name)}`}), H('td', {text: x.d}), H('td', {text: x.p.join(', ') || '–'}),
      H('td', {html: `<span class="lvl">${t[x.id].level}</span>`}), H('td', {text: t[x.id].mt}), H('td', {text: t[x.id].ml})));
    const table = H('table', {class: 'num pert-t', lang: 'fr'}, H('thead', {}, H('tr', {}, cols.map(c => H('th', {text: c})))), H('tbody', {}, rows));
    const tw = H('div', {class: 'tw'}, table);

    const out2 = say();
    let i = 0;
    const firstOf = ph => steps.findIndex(s => s.ph === ph);
    const phases = seg(U.pertPhases, ph => go(firstOf(ph)));
    phases.classList.add('tight');
    const prev = H('button', {type: 'button', text: U.prev, onclick: () => go(i - 1)});
    const next = H('button', {type: 'button', class: 'nx', onclick: () => go(i === steps.length - 1 ? 0 : i + 1)});
    const cnt = H('span', {class: 'cnt'});

    function go(n) {
      i = Math.max(0, Math.min(steps.length - 1, n));
      const s = steps[i];
      const lv = s.ph === 0 ? 0 : s.ph === 1 ? s.lv : maxLevel;
      const eDone = new Set(s.ph > 2 ? order : s.ph === 2 ? order.slice(0, s.k + 1) : []);
      const rev = [...order].reverse();
      const lDone = new Set(s.ph > 3 ? order : s.ph === 3 ? rev.slice(0, s.k + 1) : []);
      for (const a of arcs) {
        const g = gA[a.id];
        g.classList.toggle('off', a.level > lv);
        g.classList.toggle('crit', s.ph >= 4 && a.crit);
        g.classList.toggle('now', (s.ph === 1 && a.level === lv) || (s.ph === 2 && a.to === s.n) || (s.ph === 3 && a.from === s.n));
      }
      for (const nn of names) {
        const g = gN[nn];
        g.classList.toggle('off', nodeLevel[nn] > lv);
        g.classList.toggle('crit', s.ph >= 4 && E[nn] === L[nn]);
        g.classList.toggle('now', (s.ph === 2 || s.ph === 3) && s.n === nn);
        g.e.textContent = eDone.has(nn) ? E[nn] : '';
        g.l.textContent = lDone.has(nn) ? L[nn] : '';
      }
      rows.forEach((r, k) => r.classList.toggle('crit', s.ph >= 4 && t[tasks[k].id].mt === 0));
      [...table.querySelectorAll('tr')].forEach(r => { r.children[4].classList.toggle('hid', s.ph < 5); r.children[5].classList.toggle('hid', s.ph < 5); });
      sc.hidden = s.ph === 0; tw.style.order = s.ph === 0 ? -1 : '';
      out2.put(s.f.includes('<b>') ? s.f : fr(s.f), s.z);
      phases.choose(s.ph, true);
      prev.disabled = i === 0;
      next.textContent = i === steps.length - 1 ? U.replay : U.next;
      cnt.textContent = `${i + 1} / ${steps.length}`;
      if (s.n && sc.scrollWidth > sc.clientWidth) {
        const k = sc.scrollWidth / o.w;
        sc.scrollTo({left: o.nodes[s.n][0] * k - sc.clientWidth / 2, behavior: reduced ? 'auto' : 'smooth'});
      }
    }
    const flow = H('div', {class: 'pert-flow'}, tw, sc, hint, out2, H('div', {class: 'stp'}, prev, next, cnt));
    add(body, [style, phases, flow]);
    go(o.start === 'end' ? steps.length - 1 : 0);
  };

  // ---------------------------------------------------------------- Gantt of the apple tart, CM2 p. 65–69
  FIG.gantt = body => {
    const names = {A: 'Faire la pâte', B: 'Étaler la pâte', C: 'Éplucher les pommes', D: 'Couper les pommes', E: 'Préchauffer le four', F: 'Précuire la pâte', G: 'Étaler les pommes', H: 'Sucre vanillé', I: 'Cannelle', J: 'Cuire la tarte', K: 'Laisser refroidir'};
    const ids = Object.keys(names);
    const base = {A: [0, 10, 'c'], B: [10, 2, 'c'], C: [0, 15, 'c'], D: [15, 5, 'c'], E: [0, 15, 'f'], F: [15, 10, 'f'], G: [25, 5, 'c'], H: [30, 1, 'c'], I: [30, 1, 'c'], J: [31, 25, 'f'], K: [56, 15, 'n']};
    const solo = {...base, A: [1, 10, 'c'], B: [11, 2, 'c'], C: [16, 15, 'c'], D: [31, 5, 'c'], G: [36, 5, 'c'], H: [41, 1, 'c'], I: [42, 1, 'c'], J: [43, 25, 'f'], K: [68, 15, 'n']};
    const duo = {...base, A: [1, 10, 'c'], B: [11, 2, 'c'], C: [0, 15, 'd'], D: [15, 5, 'd'], G: [25, 5, 'd'], I: [30, 1, 'd']};
    const states = [base, base, base, solo, duo], ends = [71, 71, 71, 83, 71];
    const crit = new Set('EFGHIJK'), clash = new Set('ABCHI'), tickOf = new Set('EFJK');
    const col = {c: 'var(--camille)', f: 'var(--four)', n: 'var(--libre)', d: 'var(--david)'};
    const wrap = H('div'), out = say(), total = H('p', {class: 'total', lang: 'fr'});
    let st = 0, bars = {}, ticks = {}, px = 1, L = 0;
    function build() {
      const wide = body.clientWidth >= 540;
      L = wide ? 150 : 22;
      const W = wide ? 760 : 340, rh = wide ? 24 : 21, top = 18;
      px = (W - L - 6) / 84;
      const svg = S('svg', {viewBox: `0 0 ${W} ${top + ids.length * rh + 4}`, class: 'gantt', role: 'img', 'aria-label': 'Gantt'});
      for (let m = 0; m <= 80; m += 10) svg.append(S('line', {class: 'gl', x1: L + m * px, y1: top - 4, x2: L + m * px, y2: top + ids.length * rh}), S('text', {x: L + m * px, y: 10, 'text-anchor': 'middle', text: m}));
      bars = {}; ticks = {};
      ids.forEach((id, r) => {
        const y = top + r * rh;
        svg.append(S('text', {class: 'lbl', x: 0, y: y + rh * 0.68, text: wide ? `${id}  ${names[id]}` : id}));
        bars[id] = S('rect', {class: 'tr-x', y: y + 3, height: rh - 6, rx: 2, x: 0, width: 10});
        svg.append(bars[id]);
        if (tickOf.has(id)) { ticks[id] = S('rect', {class: 'tr-x', y: y + 3, height: rh - 6, width: px, x: 0, fill: col.c}); svg.append(ticks[id]); }
      });
      wrap.replaceChildren(svg);
      paint();
    }
    function paint() {
      const s = states[st];
      for (const id of ids) {
        const [a, d, r] = s[id], b = bars[id];
        b.style.transform = `translateX(${L + a * px}px)`;
        b.setAttribute('width', d * px);
        b.setAttribute('fill', st === 1 ? (crit.has(id) ? 'var(--crit)' : 'var(--line)') : col[r]);
        b.setAttribute('stroke', st === 2 && clash.has(id) ? 'var(--crit)' : 'none');
        b.setAttribute('stroke-width', 2.5);
        if (ticks[id]) { ticks[id].style.transform = `translateX(${L + a * px}px)`; ticks[id].style.opacity = st === 1 ? 0 : 1; }
      }
      out.put('', U.ganttCaps[st]);
      total.innerHTML = `Durée totale : <b>${ends[st]}</b> minutes`;
    }
    const pick = seg(U.ganttStates, i => { st = i; paint(); });
    const legend = H('p', {class: 'legend', lang: 'fr', html: `<span><i style="background:${col.c}"></i>Camille</span><span><i style="background:${col.f}"></i>Four</span><span><i style="background:${col.n}"></i>Pas de ressource particulière</span><span><i style="background:${col.d}"></i>David</span>`});
    add(body, [pick, wrap, legend, total, out]);
    let w = 0;
    new ResizeObserver(() => { const now = body.clientWidth >= 540; if (body.clientWidth && now !== w) { w = now; build(); } }).observe(body);
  };

  // ---------------------------------------------------------------- triangle and arbitration, CM1 p. 41–42
  FIG.triangle = (body, o) => {
    const C = [160, 136], ax = [[160, 64], [82, 181], [238, 181]]; // objectif, moyens, délai
    const pt = (i, v) => [C[0] + (ax[i][0] - C[0]) * v, C[1] + (ax[i][1] - C[1]) * v];
    const poly = v => v.map((x, i) => pt(i, x).join(',')).join(' ');
    const events = [
      {v: [1, 1, .6], opts: [['Ajouter des moyens', [1, 1.3, .6], 'Le délai est raccourci : j\'augmente les moyens pour garder l\'objectif.'], ['Réduire le périmètre', [.62, 1, .6], 'Le délai est raccourci : je reporte les fonctions secondaires et je garde les moyens.']]},
      {v: [1, .6, 1], opts: [['Allonger le délai', [1, .6, 1.3], 'Le budget est réduit : je garde l\'objectif et je décale la date de fin.'], ['Réduire le périmètre', [.62, .6, 1], 'Le budget est réduit : je réduis le périmètre pour tenir la date.']]},
      {v: [1.3, 1, 1], opts: [['Allonger le délai', [1.3, 1, 1.3], 'Le client ajoute des fonctions : je décale la date de fin.'], ['Ajouter des moyens', [1.3, 1.3, 1], 'Le client ajoute des fonctions : je demande un budget supplémentaire.']]},
    ];
    const svg = S('svg', {viewBox: '0 0 320 226', role: 'img', 'aria-label': 'Triangle projet'});
    svg.append(S('polygon', {points: poly([1, 1, 1]), fill: 'none', stroke: 'var(--muted)', 'stroke-dasharray': '4 4', 'stroke-width': 1.2}));
    ax.forEach((a, i) => svg.append(S('line', {x1: C[0], y1: C[1], x2: pt(i, 1.42)[0], y2: pt(i, 1.42)[1], stroke: 'var(--line)', 'stroke-width': 1})));
    const shape = S('polygon', {points: poly([1, 1, 1]), fill: 'var(--m-bg)', 'fill-opacity': .7, stroke: 'var(--ink)', 'stroke-width': 2, 'stroke-linejoin': 'round'});
    svg.append(shape);
    [['Objectif / Qualité', 160, 18, 'middle'], ['Moyens', 6, 220, 'start'], ['Délai', 314, 220, 'end']].forEach(([tx, x, y, an]) => svg.append(S('text', {x, y, 'text-anchor': an, class: 'serif', 'font-size': 14, text: tx})));
    let cur = [1, 1, 1], ev = 0;
    const move = to => { const from = cur; tween(420, k => { cur = from.map((a, i) => a + (to[i] - a) * k); shape.setAttribute('points', poly(cur)); }); };
    const out = say(), optBox = H('div');
    const end = ' Je fais valider cet arbitrage par la MOA.';
    function event(i) {
      ev = i;
      move(events[i].v);
      const s = seg(events[i].opts.map(x => x[0]), j => option(j), {lang: 'fr', start: -1});
      optBox.replaceChildren(H('p', {class: 'how', text: U.triOptions}), s);
      out.put(fr(['Le délai est raccourci.', 'Le budget est réduit.', 'Le client ajoute des fonctions.'][i]), o.ev_t[i]);
    }
    function option(j) { const x = events[ev].opts[j]; move(x[1]); out.put(fr(x[2] + end), o.opt_t[ev][j]); }
    add(body, [seg(U.triEvents, event), svg, optBox, out]);
    event(0);
  };

  // ---------------------------------------------------------------- uncertainty, room for action, cost of a change: CM1 p. 46–52
  FIG.courbes = (body, o) => {
    const W = 340, Hh = 190, x0 = 30, x1 = 330, y0 = 150, y1 = 16;
    const X = t => x0 + t * (x1 - x0), Y = v => y0 - v * (y0 - y1);
    const f = {inc: t => 1 / (1 + Math.exp(9 * (t - .5))) * .96 + .02, cap: t => Math.exp(-3.4 * t) * .95 + .03, cost: t => 1 - Math.exp(-4.2 * t) * .97};
    const colr = {inc: 'var(--david)', cap: 'var(--green)', cost: 'var(--blue)'};
    const path = fn => 'M' + Array.from({length: 61}, (_, i) => `${X(i / 60).toFixed(1)} ${Y(fn(i / 60)).toFixed(1)}`).join('L');
    const svg = S('svg', {viewBox: `0 0 ${W} ${Hh}`, role: 'img', 'aria-label': 'Incertitude, capacité d\'action, coût des modifications'});
    svg.append(S('path', {d: `M${x0} ${y1 - 6}V${y0}H${x1 + 6}`, fill: 'none', stroke: 'var(--ink)', 'stroke-width': 1.2}));
    const stages = ['Exigences', 'Conception', 'Développement', 'Tests', 'Production'], short = ['Exigences', 'Conception', 'Dév.', 'Tests', 'Prod.'], mult = [1, 5, 10, 20, 100];
    const tOf = i => .07 + i * .22;
    short.forEach((s, i) => svg.append(S('line', {x1: X(tOf(i)), x2: X(tOf(i)), y1: y0, y2: y0 + 4, stroke: 'var(--ink)'}), S('text', {x: X(tOf(i)), y: y0 + 15, 'text-anchor': i === 4 ? 'end' : 'middle', 'font-size': 10, class: 'serif', text: s})));
    
    for (const k of ['cost', 'inc', 'cap']) svg.append(S('path', {d: path(f[k]), fill: 'none', stroke: colr[k], 'stroke-width': 2.4}));
    [['Coût d\'une modification', 'cost', 196, 44], ['Incertitude', 'inc', 84, 13], ['Capacité d\'action', 'cap', 66, 136]].forEach(([tx, k, x, y]) => {
      const tt = S('text', {x, y, 'font-size': 11.5, class: 'serif', text: tx}); tt.style.fill = colr[k]; svg.append(tt);
    });
    const cursor = S('line', {y1: y1 - 4, y2: y0, stroke: 'var(--ink)', 'stroke-width': 1.2, 'stroke-dasharray': '3 3'});
    const dots = Object.fromEntries(Object.keys(f).map(k => { const d = S('circle', {r: 4.5, fill: colr[k], stroke: 'var(--paper)', 'stroke-width': 1.5}); return [k, d]; }));
    add(svg, [cursor, Object.values(dots)]);
    const out = say(), val = H('output', {lang: 'fr'});
    const input = H('input', {type: 'range', min: 0, max: 4, step: 1, value: 0, id: 'cb-' + Math.random().toString(36).slice(2)});
    function paint() {
      const i = +input.value, t = tOf(i);
      cursor.setAttribute('x1', X(t)); cursor.setAttribute('x2', X(t));
      for (const k in f) { dots[k].setAttribute('cx', X(t)); dots[k].setAttribute('cy', Y(f[k](t))); }
      val.textContent = stages[i];
      out.put(`Erreur détectée en ${stages[i].toLowerCase()} : coût de correction <b>× ${mult[i]}</b>`, o.say_t[i]);
    }
    input.addEventListener('input', paint);
    add(body, [svg, H('div', {class: 'rng'}, H('label', {for: input.id}, H('span', {text: U.stage}), val), input), out]);
    paint();
  };

  // ---------------------------------------------------------------- what the client sees over time, after the Mona Lisa slide of CM1 p. 65
  FIG.cycles = (body, o) => {
    const rows = [
      ['Prédictif : cascade, cycle en V', [['doc', 'Spécifications'], ['doc', 'Conception'], ['doc', 'Développement'], [4, 4, 4, 4]], [0, 0, 0, 2]],
      ['Itératif : prototypage, spirale', [[1, 1, 1, 1], [2, 2, 2, 2], [3, 3, 3, 3], [4, 4, 4, 4]], [1, 1, 1, 2]],
      ['Incrémental', [[4, 0, 0, 0], [4, 4, 0, 0], [4, 4, 4, 0], [4, 4, 4, 4]], [2, 2, 2, 2]],
      ['Agile : itératif et incrémental', [[3, 1, 0, 0], [4, 3, 1, 0], [4, 4, 3, 1], [4, 4, 4, 4]], [2, 2, 2, 2]],
    ].filter((_, i) => !o.rows || o.rows.includes(i));
    const fw = 78, fh = 62, lab = 20, rh = lab + fh + 22, W = 4 * fw + 14;
    const svg = S('svg', {viewBox: `0 0 ${W} ${rows.length * rh + 4}`, role: 'img', 'aria-label': 'Cycles de vie'});
    const fills = ['#ead9b0', '#b4553f', '#6f4b2c', '#9fc8e6'];
    const part = (i, lv, x, y) => {
      if (!lv) return null;
      const shapes = [
        {t: 'rect', a: {x: x + 19, y: y + 30, width: 40, height: 26}},
        {t: 'polygon', a: {points: `${x + 13},${y + 30} ${x + 39},${y + 9} ${x + 65},${y + 30}`}},
        {t: 'rect', a: {x: x + 26, y: y + 40, width: 9, height: 16}},
        {t: 'rect', a: {x: x + 42, y: y + 36, width: 11, height: 10}},
      ][i];
      const st = lv === 1 ? {fill: 'none', stroke: 'var(--muted)', 'stroke-dasharray': '3 3', 'stroke-width': 1}
        : lv === 2 ? {fill: 'none', stroke: 'var(--ink)', 'stroke-width': 1.2}
        : lv === 3 ? {fill: fills[i], 'fill-opacity': .4, stroke: 'var(--ink)', 'stroke-width': 1.2}
        : {fill: fills[i], stroke: 'var(--ink)', 'stroke-width': 1.4};
      return S(shapes.t, {...shapes.a, ...st, 'stroke-linejoin': 'round'});
    };
    rows.forEach(([name, frames, marks], r) => {
      const y = r * rh;
      svg.append(S('text', {x: 2, y: y + 14, 'font-size': 13.5, class: 'serif', 'font-weight': 600, text: name}));
      frames.forEach((fm, c) => {
        const x = 2 + c * (fw + 3), fy = y + lab;
        svg.append(S('rect', {x, y: fy, width: fw, height: fh, fill: 'var(--soft)', rx: 2}));
        if (fm[0] === 'doc') {
          svg.append(S('rect', {x: x + 27, y: fy + 10, width: 24, height: 30, fill: 'var(--paper)', stroke: 'var(--muted)'}),
            ...[16, 22, 28, 34].map(d => S('line', {x1: x + 31, x2: x + 47, y1: fy + d, y2: fy + d, stroke: 'var(--muted)', 'stroke-width': 1})),
            S('text', {x: x + fw / 2, y: fy + 54, 'text-anchor': 'middle', 'font-size': 9.5, class: 'serif', text: fm[1]}));
        } else fm.forEach((lv, i) => { const p = part(i, lv, x, fy); if (p) svg.append(p); });
        const m = marks[c], cx = x + fw / 2, cy = fy + fh + 10;
        svg.append(m === 2 ? S('circle', {cx, cy, r: 4.5, fill: 'var(--green)'}) : m === 1 ? S('circle', {cx, cy, r: 4, fill: 'none', stroke: 'var(--green)', 'stroke-width': 1.6}) : S('line', {x1: cx - 4, x2: cx + 4, y1: cy, y2: cy, stroke: 'var(--muted)', 'stroke-width': 1.6}));
      });
    });
    const legend = H('p', {class: 'legend', html: `<span><svg width="12" height="12" style="display:inline;width:12px;vertical-align:-1px"><circle cx="6" cy="6" r="4.5" fill="var(--green)"/></svg> ${U.usable}</span><span><svg width="12" height="12" style="display:inline;width:12px;vertical-align:-1px"><circle cx="6" cy="6" r="4" fill="none" stroke="var(--green)" stroke-width="1.6"/></svg> ${U.visible}</span><span>– ${U.nothing}</span>`});
    add(body, [svg, legend]);
  };

  // ---------------------------------------------------------------- cycle en V, CM1 p. 68
  FIG.cycleV = (body, o) => {
    const left = ['Analyse des besoins', 'Spécifications', 'Conception générale', 'Conception détaillée'];
    const right = ['Recette', 'Validation', 'Tests d\'intégration', 'Tests unitaires'];
    const bw = 132, bh = 26, W = 340;
    const svg = S('svg', {viewBox: `0 0 ${W} 250`, class: 'vv', role: 'img', 'aria-label': 'Cycle en V'});
    svg.append(S('text', {x: W / 2, y: 9, 'text-anchor': 'middle', class: 'ax', text: 'Temps →'}));
    const gs = [], links = [];
    const out = say();
    const box = (tx, x, y, i) => { const g = S('g', {tabindex: 0, role: 'button', onclick: () => sel(i), onkeydown: e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); sel(i); } }}, S('rect', {x, y, width: bw, height: bh, rx: 3}), S('text', {x: x + bw / 2, y: y + 17, text: tx})); svg.append(g); return g; };
    left.forEach((tx, i) => {
      const y = 18 + i * 46, xl = 2 + i * 9, xr = W - 2 - bw - i * 9;
      const lk = S('line', {class: 'lk', x1: xl + bw, x2: xr, y1: y + bh / 2, y2: y + bh / 2}); svg.append(lk); links.push(lk);
      gs.push([box(tx, xl, y, i), box(right[i], xr, y, i)]);
    });
    svg.append(S('g', {}, S('rect', {x: (W - bw) / 2, y: 206, width: bw, height: bh, rx: 3, style: 'cursor:default'}), S('text', {x: W / 2, y: 223, text: 'Développement'})));
    function sel(i) {
      gs.forEach((p, j) => p.forEach(g => g.classList.toggle('sel', i === j)));
      links.forEach((l, j) => l.classList.toggle('sel', i === j));
      out.put(o.pairs_p[i][0], o.pairs_p[i][1]);
    }
    add(body, [H('p', {class: 'how', text: U.tapPhase}), svg, out]);
    sel(0);
  };

  // ---------------------------------------------------------------- sort items into two groups
  FIG.quiz = (body, o) => {
    let good = 0, done = 0;
    const score = H('p', {class: 'qz-s', 'aria-live': 'polite'});
    const list = H('ul', {class: 'qz'}, o.items.map(it => {
      const why = H('p', {class: 'why', hidden: true, html: it.why_t || ''});
      const bs = o.labels.map((l, k) => H('button', {type: 'button', lang: 'fr', text: l, onclick: () => {
        if (li.dataset.done) return;
        li.dataset.done = 1; done++;
        if (k === it.a) good++;
        bs[it.a].classList.add('ok');
        if (k !== it.a) bs[k].classList.add('ko');
        bs.forEach(b => { b.disabled = true; });
        if (it.why_t) why.hidden = false;
        score.textContent = `${good} / ${done}`;
      }}));
      const li = H('li', {}, H('span', {class: 'it', lang: 'fr', html: fr(it.t)}), H('span', {class: 'ch'}, bs), why);
      return li;
    }));
    add(body, [list, score]);
  };

  // ---------------------------------------------------------------- PBS and WBS of the same product, CM2 p. 41
  FIG.arbre = (body, o) => {
    const node = n => {
      const [label, ...kids] = Array.isArray(n) ? n : [n];
      const mark = label.startsWith('*'), lot = label.startsWith('+');
      const li = H('li', {}, H('span', {class: mark ? 'mark' : lot ? 'lot' : '', html: fr(label.replace(/^[*+]/, ''))}));
      if (kids.length) li.append(H('ul', {}, kids.map(node)));
      return li;
    };
    const tree = H('ul', {class: 'tree', lang: 'fr'}), out = say();
    const show = i => { tree.replaceChildren(node(i ? o.wbs : o.pbs)); out.put('', i ? o.wbs_t : o.pbs_t); };
    add(body, [seg(['PBS : le produit', 'WBS : le travail'], show, {lang: 'fr'}), tree, out]);
    show(0);
  };

  // ---------------------------------------------------------------- three-point estimate, CM2 p. 48
  FIG.troispoints = body => {
    const mk = (l, v) => { const id = 'tp-' + Math.random().toString(36).slice(2); const i = H('input', {type: 'number', inputmode: 'decimal', min: 0, step: 'any', value: v, id}); return [H('div', {class: 'field'}, H('label', {for: id, lang: 'fr', text: l}), i), i]; };
    const [a, ia] = mk('Durée optimiste (DO)', 4), [b, ib] = mk('Durée la plus probable (DPP)', 6), [c, ic] = mk('Durée pessimiste (DP)', 14);
    const out = H('p', {class: 'formula', lang: 'fr', 'aria-live': 'polite'});
    const paint = () => { const x = +ia.value || 0, y = +ib.value || 0, z = +ic.value || 0; out.innerHTML = `DE = (DO + 4 × DPP + DP) / 6 = (${num(x)} + 4 × ${num(y)} + ${num(z)}) / 6 = <b>${num((x + 4 * y + z) / 6)}</b>`; };
    [ia, ib, ic].forEach(i => i.addEventListener('input', paint));
    add(body, [H('div', {class: 'tri3'}, a, b, c), out]);
    paint();
  };

  // ---------------------------------------------------------------- daily cost by profile, CM2 p. 79
  FIG.cjm = body => {
    const parts = [['Salaire complet', '#4a5568'], ['Intercontrat, formation, maladie', 'var(--david)'], ['Frais de fonctionnement', 'var(--camille)'], ['Frais de structure', 'var(--blue)']];
    const rows = [['Junior', [265, 50, 35, 110]], ['Confirmé', [365, 70, 35, 110]], ['Sénior', [495, 100, 35, 110]]];
    const el = H('div', {class: 'bars', lang: 'fr'}, rows.map(([n, v]) => {
      const tot = v.reduce((a, b) => a + b, 0);
      return H('div', {class: 'bar-row'}, H('span', {html: `${n} <b>${tot} €</b>`}), H('div', {class: 'tk', style: `width:${tot / 7.4}%`}, v.map((x, i) => H('span', {style: `width:${x / tot * 100}%;background:${parts[i][1]}`, text: x}))));
    }));
    add(body, [el, H('p', {class: 'legend', lang: 'fr', html: parts.map(p => `<span><i style="background:${p[1]}"></i>${p[0]}</span>`).join('')})]);
  };

  // ---------------------------------------------------------------- régie and forfait with the formulas of CM2 p. 81–82
  FIG.contrat = (body, o) => {
    const est = 100, pv = 800, cjm = 400, forfait = est * pv;
    const id = 'ct-' + Math.random().toString(36).slice(2);
    const input = H('input', {type: 'range', min: 80, max: 140, step: 5, value: 100, id});
    const val = H('output');
    const col = name => { const dl = H('dl', {class: 'kv'}); return [H('div', {}, H('h4', {lang: 'fr', text: name}), dl), dl]; };
    const [a, da] = col('Régie'), [b, db] = col('Forfait');
    const out = say();
    const fill = (dl, pay, cost) => { const m = pay - cost; dl.innerHTML = `<dt>${U.client}</dt><dd>${euro(pay)}</dd><dt>${U.cost}</dt><dd>${euro(cost)}</dd><dt>${U.margin}</dt><dd class="${m < 0 ? 'neg' : ''}">${euro(m)}</dd>`; };
    function paint() {
      const j = +input.value;
      val.textContent = `${j} j (${U.estimated} ${est} j)`;
      fill(da, pv * j, cjm * j); fill(db, forfait, cjm * j);
      out.put(fr(`Régie : marge = (${pv} − ${cjm}) × ${j} = ${euro((pv - cjm) * j)}. Forfait : marge = ${euro(forfait)} − ${cjm} × ${j} = ${euro(forfait - cjm * j)}.`), j > est ? o.over_t : j < est ? o.under_t : o.same_t);
    }
    input.addEventListener('input', paint);
    add(body, [H('div', {class: 'rng'}, H('label', {for: id}, H('span', {text: U.days}), val), input), H('div', {class: 'duo'}, a, b), out]);
    paint();
  };

  // ---------------------------------------------------------------- probability × gravity grid of CM3 p. 63
  FIG.matrice = body => {
    const rows = ['MMÉÉÉ', 'MMMÉÉ', 'FMMMÉ', 'FFMMM', 'FFFMM'];
    const pl = ['Très probable', 'Probable', 'Possible', 'Improbable', 'Rare'], gl = ['insignifiante', 'mineure', 'significative', 'majeure', 'sévère'];
    const name = {F: 'Faible', M: 'Moyen', É: 'Élevé'}, cls = {F: 'lv-F', M: 'lv-M', É: 'lv-E'};
    const out = say(), cells = [];
    const tbody = H('tbody', {}, rows.map((r, i) => H('tr', {}, H('th', {scope: 'row', text: `${5 - i}. ${pl[i]}`}), [...r].map((c, g) => {
      const td = H('td', {class: cls[c]}, H('button', {type: 'button', text: name[c], onclick: () => pick(5 - i, g + 1, c, td)}));
      cells.push(td); return td;
    }))));
    const foot = H('tfoot', {}, H('tr', {}, H('th'), gl.map((g, i) => H('th', {scope: 'col', text: i + 1}))));
    function pick(p, g, c, td) {
      cells.forEach(x => x.classList.toggle('on', x === td));
      out.put(`P = ${p}, G = ${g} : criticité = ${p} × ${g} = <b>${p * g}</b>, niveau ${name[c].toLowerCase()}.`);
    }
    add(body, [H('p', {class: 'how', text: U.tapCell}), H('p', {class: 'axis', lang: 'fr', text: 'Probabilité en ligne, gravité en colonne'}), H('table', {class: 'mx', lang: 'fr'}, tbody, foot), H('p', {class: 'axis', lang: 'fr', text: 'Gravité : ' + gl.map((g, i) => `${i + 1} ${g}`).join(', ')}), out]);
    pick(4, 3, 'M', cells[7]);
  };

  // ---------------------------------------------------------------- risks of a paper on a 4 × 4 grid; the most critical is shown first
  FIG.becar = (body, o) => {
    const klass = c => (c <= 4 ? 'lv-F' : c <= 6 ? 'lv-M' : c <= 9 ? 'lv-E' : 'lv-X');
    const out = say(), chips = [];
    const tbody = H('tbody', {}, [4, 3, 2, 1].map(p => H('tr', {}, H('th', {scope: 'row', text: `P${p}`}), [1, 2, 3, 4].map(g => H('td', {class: klass(p * g)}, o.risks.filter(r => r.P === p && r.G === g).map(r => {
      const b = H('button', {type: 'button', class: 'chip', 'aria-pressed': false, text: r.n, onclick: () => pick(r, b)});
      chips.push(b); return b;
    }))))));
    const foot = H('tfoot', {}, H('tr', {}, H('th'), [1, 2, 3, 4].map(g => H('th', {scope: 'col', text: `G${g}`}))));
    function pick(r, b) {
      chips.forEach(x => x.setAttribute('aria-pressed', x === b));
      out.put(`${r.n} · ${fr(r.fr)} · P${r.P} × G${r.G} = <b>${r.P * r.G}</b>. ${fr(r.a)}`, r.z_t);
    }
    const names = ['Acceptable en l\'état', 'À surveiller', 'À anticiper', 'À écrêter'], ks = ['lv-F', 'lv-M', 'lv-E', 'lv-X'];
    add(body, [H('p', {class: 'how', text: U.risksLeft}), H('table', {class: 'mx', lang: 'fr'}, tbody, foot), H('p', {class: 'legend', lang: 'fr', html: names.map((n, i) => `<span><i class="${ks[i]}"></i>${n}</span>`).join('')}), out]);
    const top = o.risks.reduce((a, r) => (r.P * r.G > a.P * a.G ? r : a));
    pick(top, chips.find(c => c.textContent === top.n));
  };

  // ---------------------------------------------------------------- the five answers to a threat, with the picnic of CM3 p. 64
  FIG.strategies = (body, o) => {
    const x0 = 46, y0 = 150, w = 240, h = 130;
    const X = g => x0 + g * w, Y = p => y0 - p * h;
    const svg = S('svg', {viewBox: '0 0 320 180', role: 'img', 'aria-label': 'Stratégies'});
    svg.append(S('rect', {x: x0, y: y0 - h, width: w, height: h, fill: 'var(--soft)'}), S('rect', {x: X(.5), y: Y(1), width: w / 2, height: h / 2, fill: 'var(--e-bg)'}), S('rect', {x: x0, y: Y(.5), width: w / 2, height: h / 2, fill: 'var(--f-bg)'}),
      S('path', {d: `M${x0} ${y0 - h - 8}V${y0}H${x0 + w + 8}`, fill: 'none', stroke: 'var(--ink)', 'stroke-width': 1.2}),
      S('text', {x: x0 - 6, y: y0 - h - 12, 'text-anchor': 'middle', 'font-size': 11.5, class: 'serif', text: 'Probabilité'}), S('text', {x: x0 + w, y: y0 + 16, 'text-anchor': 'end', 'font-size': 11.5, class: 'serif', text: 'Gravité'}));
    const ghost = S('circle', {cx: X(.78), cy: Y(.78), r: 9, fill: 'none', stroke: 'var(--muted)', 'stroke-dasharray': '3 3'});
    const dot = S('circle', {cx: X(.78), cy: Y(.78), r: 9, fill: 'var(--crit)'});
    const tag = S('text', {x: X(.78), y: Y(.78) - 15, 'text-anchor': 'middle', 'font-size': 11.5, class: 'serif', text: 'Pluie'});
    add(svg, [ghost, dot, tag]);
    const moves = [[.78, .78, 1, 'Pluie : on assume'], [.04, .04, 0, ''], [.78, .22, 1, 'Pluie'], [.22, .78, 1, 'Pluie'], [.78, .78, 1, 'Pluie : pour le restaurant']];
    let cur = [.78, .78, 1];
    const out = say();
    function pick(i) {
      const from = cur, to = moves[i];
      tag.textContent = to[3];
      dot.setAttribute('fill', i === 4 ? 'var(--paper)' : 'var(--crit)'); dot.setAttribute('stroke', i === 4 ? 'var(--crit)' : 'none'); dot.setAttribute('stroke-width', 2.5);
      tween(480, k => {
        cur = from.map((a, j) => a + (to[j] - a) * k);
        dot.setAttribute('cx', X(cur[0])); dot.setAttribute('cy', Y(cur[1])); dot.setAttribute('opacity', cur[2]);
        tag.setAttribute('x', X(cur[0])); tag.setAttribute('y', Y(cur[1]) - 15);
      });
      out.put(o.ex_p[i][0], o.ex_p[i][1]);
    }
    add(body, [seg(['Assumer', 'Éliminer', 'Réduire la probabilité', 'Réduire l\'impact', 'Transférer'], pick, {lang: 'fr'}), svg, out]);
    pick(0);
  };

  // ---------------------------------------------------------------- decision tree of CM4 p. 37
  FIG.decision = (body, o) => {
    const box = H('div'), out = say();
    const ask = (i, yes, no) => {
      const q = o.qs_p[i];
      box.replaceChildren(H('p', {class: 'formula', lang: 'fr', html: q[0]}), q[1] ? H('p', {class: 'how', html: q[1]}) : '', seg([U.yes, U.no], k => (k ? no : yes)(), {lang: 'fr', start: -1}));
    };
    const end = i => { const r = o.rs_p[i]; out.put(r[0], r[1]); box.append(H('div', {class: 'stp'}, H('button', {type: 'button', text: U.restart, onclick: start}))); };
    const gestion = () => ask(3, () => end(4), () => end(5));
    const then = i => () => { const r = o.rs_p[i]; out.put(r[0], r[1]); const b = H('button', {type: 'button', class: 'btn', lang: 'fr', text: 'Et la méthode de gestion ?', onclick: gestion}); box.replaceChildren(b); };
    function start() { out.put('', ''); ask(0, then(0), () => ask(1, () => ask(2, then(1), then(2)), then(3))); }
    add(body, [box, out]);
    start();
  };

  // ---------------------------------------------------------------- phases, milestones and deliverables, CM1 p. 62
  FIG.phases = body => {
    const ph = [['Démarrage', 'charte de projet'], ['Organisation et préparation', 'plan de management de projet'], ['Exécution du travail', 'produit final'], ['Clôture du projet', 'archivage du projet']];
    const st = H('style', {text: `.phz{display:grid;grid-template-columns:repeat(4,1fr);gap:4px;margin:0;padding:0;list-style:none}.phz li{margin:0}.phz b{display:flex;align-items:center;min-height:48px;padding:6px 14px 6px 12px;background:var(--ink);color:var(--bg);font:600 14px/1.25 var(--serif);clip-path:polygon(0 0,calc(100% - 12px) 0,100% 50%,calc(100% - 12px) 100%,0 100%)}.phz span{display:block;margin:6px 4px 0 0;padding-right:6px;border-right:2px solid var(--red);text-align:right;font:13px/1.35 var(--serif)}.phz em{display:block;font:11.5px/1.3 var(--sans);font-style:normal;color:var(--red)}@media(max-width:560px){.phz{grid-template-columns:1fr}.phz li{display:grid;grid-template-columns:1fr 1fr;gap:8px;align-items:center}.phz span{margin:0;border-right:0;border-left:2px solid var(--red);padding:0 0 0 8px;text-align:left}}`});
    add(body, [st, H('ol', {class: 'phz', lang: 'fr'}, ph.map(([p, l]) => H('li', {}, H('b', {text: p}), H('span', {html: `<em>Jalon</em>Livrable : ${l}`}))))]);
  };

  // ---------------------------------------------------------------- milestone trend chart, CM2 p. 74
  FIG.tempstemps = body => {
    const x0 = 40, y0 = 160, k = 1.3;
    const X = t => x0 + t * k * 2, Y = t => y0 - t * k;
    const svg = S('svg', {viewBox: '0 0 320 190', role: 'img', 'aria-label': 'Diagramme temps-temps'});
    svg.append(S('path', {d: `M${x0} 14V${y0}H312`, fill: 'none', stroke: 'var(--ink)', 'stroke-width': 1.2}), S('line', {x1: X(0), y1: Y(0), x2: X(105), y2: Y(105) , stroke: 'var(--muted)', 'stroke-dasharray': '4 4'}),
      S('text', {x: 312, y: y0 + 16, 'text-anchor': 'end', 'font-size': 11.5, class: 'serif', text: 'Temps réel'}), S('text', {x: 4, y: 10, 'font-size': 11.5, class: 'serif', text: 'Dates planifiées'}));
    const line = (pts, c, tx) => {
      svg.append(S('polyline', {points: pts.map(([a, b]) => `${X(a)},${Y(b)}`).join(' '), fill: 'none', stroke: c, 'stroke-width': 2.4, 'stroke-linejoin': 'round'}));
      const last = pts[pts.length - 1];
      svg.append(S('circle', {cx: X(last[0]), cy: Y(last[1]), r: 4, fill: c}));
      const t = S('text', {x: X(0) + 6, y: Y(pts[0][1]) - 6, 'font-size': 11.5, class: 'serif', text: tx}); t.style.fill = c; svg.append(t);
    };
    line([[0, 26], [26, 26]], 'var(--green)', 'Jalon 1 : à l\'heure');
    line([[0, 50], [38, 50], [38, 60], [52, 60], [52, 68], [68, 68]], 'var(--crit)', 'Jalon 2 : retard');
    line([[0, 94], [44, 94], [44, 87], [64, 87], [64, 80], [80, 80]], 'var(--blue)', 'Jalon 3 : avance');
    add(body, [svg]);
  };

  // ---------------------------------------------------------------- Maslow against Herzberg, CM3 p. 45–47
  FIG.maslow = body => {
    const lv = ['Accomplissement', 'Estime', 'Appartenance (besoins sociaux)', 'Sécurité', 'Physiologique'];
    const svg = S('svg', {viewBox: '0 0 340 184', role: 'img', 'aria-label': 'Maslow et Herzberg'});
    lv.forEach((tx, i) => {
      const y = 6 + i * 34, wt = 30 + i * 30, wb = wt + 30, cx = 104;
      svg.append(S('polygon', {points: `${cx - wt / 2},${y} ${cx + wt / 2},${y} ${cx + wb / 2},${y + 33} ${cx - wb / 2},${y + 33}`, fill: i < 2 ? 'var(--m-bg)' : 'var(--soft)', stroke: 'var(--ink)', 'stroke-width': 1}),
        S('text', {x: cx + wb / 2 + 8, y: y + 21, 'font-size': 12, class: 'serif', text: tx}));
    });
    const leg = H('p', {class: 'legend', lang: 'fr', html: '<span><i class="lv-M"></i>Facteurs de motivation (Herzberg) : satisfaction, implication</span><span><i style="background:var(--soft);outline:1px solid var(--line)"></i>Facteurs d\'hygiène : évitent le mécontentement</span>'});
    add(body, [svg, leg]);
  };

  // ---------------------------------------------------------------- small V cycles closing on shared releases, CM4 p. 47
  FIG.miniV = body => {
    const svg = S('svg', {viewBox: '0 0 340 150', role: 'img', 'aria-label': 'Mini cycles en V'});
    const v = (x, y, c) => svg.append(S('polyline', {points: `${x},${y} ${x + 34},${y + 44} ${x + 68},${y}`, fill: 'none', stroke: c, 'stroke-width': 2.6, 'stroke-linejoin': 'round'}), S('circle', {cx: x + 68, cy: y, r: 3.5, fill: c}));
    [[10, 20], [44, 36], [78, 52]].forEach(([x, y], i) => v(x, y, ['var(--blue)', 'var(--david)', 'var(--green)'][i]));
    [[180, 20], [214, 36], [248, 52]].forEach(([x, y], i) => v(x, y, ['var(--blue)', 'var(--david)', 'var(--green)'][i]));
    [[160, 'Release 1'], [330, 'Release 2']].forEach(([x, tx]) => svg.append(S('line', {x1: x, x2: x, y1: 14, y2: 112, stroke: 'var(--crit)', 'stroke-width': 1.6}), S('text', {x: x - 4, y: 10, 'text-anchor': 'end', 'font-size': 11.5, class: 'serif', text: tx})));
    svg.append(S('text', {x: 10, y: 132, 'font-size': 11, class: 'serif', text: 'Un V = spécification, développement, qualification, recette'}), S('text', {x: 10, y: 146, 'font-size': 11, fill: 'var(--muted)', class: 'serif', text: 'Backlog unique priorisé par la MOA'}));
    add(body, [svg]);
  };

  // ---------------------------------------------------------------- burndown with a flat stretch
  FIG.burndown = body => {
    const x0 = 36, y0 = 150, X = d => x0 + d * 27, Y = p => y0 - p * 5.2;
    const svg = S('svg', {viewBox: '0 0 330 180', role: 'img', 'aria-label': 'Burndown'});
    svg.append(S('path', {d: `M${x0} 12V${y0}H322`, fill: 'none', stroke: 'var(--ink)', 'stroke-width': 1.2}),
      S('line', {x1: X(0), y1: Y(24), x2: X(10), y2: Y(0), stroke: 'var(--muted)', 'stroke-dasharray': '4 4'}),
      S('polyline', {points: [[0, 24], [1, 22], [2, 19], [3, 17], [4, 17], [5, 17], [6, 14], [7, 11], [8, 9], [9, 7], [10, 6]].map(([d, p]) => `${X(d)},${Y(p)}`).join(' '), fill: 'none', stroke: 'var(--blue)', 'stroke-width': 2.6, 'stroke-linejoin': 'round'}),
      S('text', {x: 4, y: 10, 'font-size': 11.5, class: 'serif', text: 'Points restants'}), S('text', {x: 322, y: y0 + 16, 'text-anchor': 'end', 'font-size': 11.5, class: 'serif', text: 'Jours du sprint'}),
      S('text', {x: X(4), y: Y(17) - 8, 'text-anchor': 'middle', 'font-size': 11.5, class: 'serif', fill: 'var(--crit)', text: 'palier : blocage ?'}),
      S('text', {x: 322, y: 30, 'text-anchor': 'end', 'font-size': 11.5, class: 'serif', text: 'Fin du sprint : reste 6, vélocité 18'}),
      S('text', {x: X(7.2), y: Y(3.2), 'font-size': 11, fill: 'var(--muted)', class: 'serif', text: 'idéal'}),
      S('text', {x: x0 - 6, y: Y(24) + 4, 'text-anchor': 'end', 'font-size': 10.5, text: '24'}), S('text', {x: x0 - 6, y: y0 + 4, 'text-anchor': 'end', 'font-size': 10.5, text: '0'}));
    add(body, [svg]);
  };

  // ---------------------------------------------------------------- a Gantt drawn from any task list, in the order one draws it by hand
  FIG.ganttp = (body, o) => {
    const tasks = o.tasks.map(([id, name, d, p]) => ({id, name, d, p: p ? p.split(',') : []}));
    const {t, end} = cpm(tasks);
    const crit = tasks.filter(x => t[x.id].mt === 0).map(x => x.id);
    const jal = (o.jalons || []).map(([id, name], i) => ({n: `J${i + 1}`, at: t[id].ef, row: tasks.findIndex(x => x.id === id), name}));
    const lines = [
      `Une ligne par tâche ; la barre va du début au plus tôt à la fin au plus tôt. Durée totale : ${end} ${o.unit || 'j'}.`,
      `Chemin critique : ${crit.join(' – ')}.`,
      (tasks.filter(x => t[x.id].mt > 0).map(x => `${x.id} : marge totale ${t[x.id].mt}`).join(' ; ') || 'Toutes les marges sont nulles') + '.',
      jal.map(j => `${j.n} : ${j.name} (${j.at})`).join(' ; ') + '.',
    ];
    const wrap = H('div'), out = say();
    let st = 0, wide = null;
    function build() {
      const L = wide ? 250 : 24, W = wide ? 760 : 340, rh = wide ? 28 : 25, top = 20;
      const px = (W - L - 16) / end, hgt = top + tasks.length * rh + 6;
      const svg = S('svg', {viewBox: `0 0 ${W} ${hgt}`, class: 'gantt', role: 'img', 'aria-label': 'Gantt'});
      const every = end > 40 ? 10 : end > 20 ? 5 : 1;
      for (let m = 0; m <= end; m += every) svg.append(S('line', {class: 'gl', x1: L + m * px, y1: top - 4, x2: L + m * px, y2: hgt - 4}), S('text', {x: L + m * px, y: 10, 'text-anchor': 'middle', text: m}));
      tasks.forEach((x, r) => {
        const y = top + r * rh, a = t[x.id];
        svg.append(S('text', {class: 'lbl', x: 0, y: y + rh * 0.66, text: wide ? `${x.id}  ${x.name}` : x.id}));
        if (st >= 2 && a.mt > 0) svg.append(S('rect', {class: 'mg', x: L + a.ef * px, y: y + 8, width: a.mt * px, height: rh - 16, fill: 'none', stroke: 'var(--ink2)', 'stroke-dasharray': '4 3', 'stroke-width': 1.3}));
        svg.append(S('rect', {class: 'br' + (st >= 1 && a.mt === 0 ? ' crit' : ''), x: L + a.es * px, y: y + 4, width: a.d * px, height: rh - 8, rx: 2, fill: st >= 1 ? (a.mt === 0 ? 'var(--crit)' : 'var(--line)') : 'var(--four)'}));
      });
      if (st >= 3) for (const j of jal) {
        const x = L + j.at * px, y = top + j.row * rh + rh / 2;
        svg.append(S('polygon', {class: 'jl', points: `${x},${y - 8} ${x + 7},${y} ${x},${y + 8} ${x - 7},${y}`, fill: 'var(--ink)', stroke: 'var(--paper)', 'stroke-width': 1.2}), S('text', {x: x + 9, y: y - 5, 'font-weight': 700, text: j.n}));
      }
      wrap.replaceChildren(svg);
      out.put(fr(lines[st]), o.caps_t[st]);
    }
    add(body, [seg(['Barres', 'Chemin critique', 'Marges', 'Jalons'], i => { st = i; build(); }, {lang: 'fr'}), wrap, out]);
    new ResizeObserver(() => { const now = body.clientWidth >= 540; if (body.clientWidth && now !== wide) { wide = now; build(); } }).observe(body);
  };

  document.querySelectorAll('[data-fig]').forEach(el => {
    const f = FIG[el.dataset.fig];
    if (!f) return;
    try { f(el.querySelector('.fg-body'), JSON.parse(el.dataset.o || '{}'), el); } catch (e) { console.error(el.dataset.fig, e); }
  });
})();
