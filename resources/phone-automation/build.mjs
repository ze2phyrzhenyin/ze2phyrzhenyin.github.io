// Builds /guides/phone-automation/ (zh, en, fr) from content/<lang>.mjs and data/<lang>.json.
//   node build.mjs [--uploaded 2026-12-15T21:40:00+01:00] [--version 1]
// Writes public/guides/phone-automation/{index.html,entry.js,<lang>/index.html,assets/data.<lang>.json,files/*}.
// Kit files copied into files/ come from KIT (env) when it is set; otherwise the existing copies stay.
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { SERIES, PAGES } from './reports/strings.mjs';
import { section as airpods, toc as airpodsToc, jump } from './station/section.mjs';
import { asset } from './station/render.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '../..');
const out = join(root, 'public/guides/phone-automation');
const ROUTE = '/guides/phone-automation';
const LANGS = ['zh', 'en', 'fr'];
const arg = k => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : null; };
const VERSION = +(arg('--version') || 1);
const UPLOADED = new Date(arg('--uploaded') || Date.now());
const ASSET_V = `v${VERSION}-${UPLOADED.toISOString().replace(/[-:T]/g, '').slice(0, 12)}`;
const kit = process.env.KIT;
const SLICE = JSON.parse(readFileSync(join(here, 'data/slice.json'), 'utf8'));
const MAP = JSON.parse(readFileSync(join(out, 'assets/map.json'), 'utf8'));
const ZH_ORG = JSON.parse(readFileSync(join(here, 'data/zh.json'), 'utf8')).sets.org;
const COORDS = Object.fromEntries(ZH_ORG.filter(o => MAP.cities[o.city]).map(o => [o.key, MAP.cities[o.city]]));
const COUNTRY_POS = { FR: [430, 400], ES: [290, 660], DE: [690, 250], BE: [528, 192], IT: [790, 590] };
const COUNTRY_NAMES = { zh: { FR: '法国', ES: '西班牙', DE: '德国', BE: '比利时', IT: '意大利' }, en: { FR: 'FRANCE', ES: 'SPAIN', DE: 'GERMANY', BE: 'BELGIUM', IT: 'ITALY' }, fr: { FR: 'FRANCE', ES: 'ESPAGNE', DE: 'ALLEMAGNE', BE: 'BELGIQUE', IT: 'ITALIE' } };
const LETTERS = (await import(pathToFileURL(join(here, 'content/letters.mjs')).href)).default;

const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const attr = s => esc(s);
const html = s => String(s ?? '').replace(/\b(USB-C|SO-101|SO-100|xArm 7|xArm 6|A1 mini)\b/g, '<span class="nw">$1</span>'); // content strings are trusted (our own files) and may hold <b>, <em>, <code>, <br>
const num = (n, lang, d = 0) => Number(n).toLocaleString(lang === 'zh' ? 'zh-CN' : lang === 'fr' ? 'fr-FR' : 'en-GB', { minimumFractionDigits: d, maximumFractionDigits: d });
const eur = (n, lang, d = 0) => lang === 'fr' ? `${num(n, lang, d)} €` : `€${num(n, lang, d)}`;
const NUMS = { A: [], B: [] };

function sourcesFor(ch, data) {
  const links = [];
  for (const part of ['A', 'B']) for (const p of ch.pages?.[part] || []) {
    const page = data.sources[part].find(s => s.page === p);
    if (page) links.push(...page.links);
  }
  return links;
}
const srcRow = (links, T) => links.length ? `<p class="src"><span class="src-k">${T.ui.source}</span>${links.map(([l, u]) => `<a href="${attr(u)}" rel="noopener" target="_blank">${esc(l)}</a>`).join('')}</p>` : '';

function table(t, cls = '') {
  const head = t.head.map(h => `<th scope="col">${html(h)}</th>`).join('');
  const rows = t.rows.map(r => `<tr>${r.map((c, i) => i === 0 ? `<th scope="row" data-label="${attr(t.head[0])}">${html(c)}</th>` : `<td data-label="${attr(t.head[i])}">${html(c)}</td>`).join('')}</tr>`).join('');
  return `<div class="tbl ${t.cls || ''} ${cls}"><table><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table></div>`;
}
const sim = T => `<span class="sim">${T.ui.sim}</span>`;

// ---------- widgets (static HTML; app.js adds behaviour) ----------
const W = {
  batch: (ch, T) => {
    const groups = [['lightning', 'iPhone · Lightning', 4, 160.7, 77.6], ['usbc', 'iPhone · USB-C', 4, 160.9, 77.8], ['pixel', 'Google Pixel', 2, 162.7, 76.5], ['galaxy', 'Samsung Galaxy', 2, 162.3, 77.6]];
    const phones = groups.flatMap(([k, n, c, h, w]) => Array.from({ length: c }, (_, i) => `<span class="ph ph-${k}${i < (k.startsWith('l') || k.startsWith('u') ? 2 : 0) ? ' good' : ''}" title="${attr(n)}"><i></i></span>`)).join('');
    return `<figure class="w w-batch"><div class="batch-row">${phones}</div><figcaption>${groups.map(([k, n, c]) => `<span class="bk bk-${k}"><b>${c}</b> ${esc(n)}</span>`).join('')}</figcaption></figure>`;
  },
  options: (ch, T) => `<div class="w w-options" role="list">${ch.options.map(([k, n, fit, pro]) => `<article role="listitem" class="opt${k === 'B' ? ' pick' : ''}"><span class="opt-k">${k}</span><h4>${html(n)}</h4><p class="opt-fit">${html(fit)}</p><p>${html(pro)}</p></article>`).join('')}</div>`,
  layers: (ch, T) => `<ol class="w w-layers">${ch.layers.map(([k, ok, no], i) => `<li><span class="ly-n">${i + 1}</span><h4>${html(k)}</h4><p class="ly-ok">${html(ok)}</p><p class="ly-no">${html(no)}</p></li>`).join('')}</ol>`,
  stack: (ch, T) => `<ol class="w w-stack">${ch.stack.map(([k, a, b], i) => `<li><h4>${html(k)}</h4><p>${html(a)}</p><p class="st-e">${html(b)}</p></li>`).join('')}</ol>`,
  codes: (ch, T) => `<dl class="w w-codes">${ch.codes.map(([c, d]) => `<div><dt><code class="rc rc-${c}">${c}</code></dt><dd>${html(d)}</dd></div>`).join('')}</dl>`,
  insert: (ch, T) => `<figure class="w w-insert" data-w="insert">${sim(T)}<div class="ins-stage"><svg class="ins-top" viewBox="0 0 640 200" aria-hidden="true"></svg><svg class="ins-curve" viewBox="0 0 640 176" aria-hidden="true"></svg></div><div class="ins-ctl"></div><p class="ins-out" aria-live="polite"></p></figure>`,
  hold: (ch, T) => `<figure class="w w-hold" data-w="hold">${sim(T)}<div class="hold-stage"></div></figure>`,
  touch: (ch, T) => `<figure class="w w-touch" data-w="touch">${sim(T)}<div class="tc-stage"></div></figure>`,
  lines: (ch, T) => `<div class="w w-lines">${ch.lines.map(l => `<article class="line-card"><header><h4>${esc(l.k)}</h4><span>${html(l.where)} · ${html(l.kind)}</span></header><p class="line-big"><b>${l.rate ?? l.count}</b> ${html(l.unit)}${l.note ? ` <small>${html(l.note)}</small>` : ''}</p><div class="line-viz" data-rate="${l.rate || ''}" data-count="${l.count || ''}"></div><p>${html(l.what)}</p><p class="line-use">${html(l.use)}</p></article>`).join('')}</div>`,
  trials: (ch, T) => `<div class="w w-trials">${ch.trials.map(t => `<div class="trial"><p class="trial-big"><b>${t.ok}</b><span>/ ${t.n}</span></p><div class="trial-dots" role="img" aria-label="${t.ok} / ${t.n}">${Array.from({ length: t.n }, (_, i) => `<i class="${i < t.ok ? 'ok' : 'no'}"></i>`).join('')}</div><h4>${esc(t.k)}</h4><p>${html(t.l)}</p><p class="trial-d">${html(t.d)}</p></div>`).join('')}</div>`,
  xarm: (ch, T) => `<figure class="w w-xarm" aria-hidden="true"><svg viewBox="0 0 640 150"><g class="dim"><line x1="40" y1="40" x2="600" y2="40"/><line x1="40" y1="30" x2="40" y2="50"/><line x1="600" y1="30" x2="600" y2="50"/><text x="320" y="30">700 mm</text></g><g class="bars"><rect x="40" y="70" width="${560 * 5 / 5}" height="22"/><text x="48" y="86">xArm 6 · 5 kg · ±0.1 mm</text><rect class="b7" x="40" y="100" width="${560 * 3.5 / 5}" height="22"/><text x="48" y="116">xArm 7 · 3.5 kg · ±0.1 mm</text></g></svg></figure>`,
  map: (ch, T, data) => `<figure class="w w-map" data-w="map"><div class="map-ctl"></div><div class="map-wrap"><div class="map-svg"></div><aside class="map-panel" hidden></aside></div><figcaption class="map-cap"></figcaption></figure>`,
  rates: (ch, T, data, lang) => {
    const max = Math.max(...ch.rates.map(r => r.v));
    return `<div class="w w-rates">${ch.rates.map(r => `<div class="rate"><span class="rate-k">${esc(r.k)}</span><span class="rate-l">${html(r.l)}</span><span class="rate-bar"><i style="--w:${(r.v / max * 100).toFixed(1)}%${r.lo ? `;--lo:${(r.lo / max * 100).toFixed(1)}%` : ''}"></i></span><span class="rate-v">${r.lo ? `${num(r.lo, lang)}–` : ''}${eur(r.v, lang, r.v % 1 ? 2 : 0)}${r.tag ? ` <small>${html(r.tag)}</small>` : ''}</span></div>`).join('')}</div>`;
  },
  calendar: (ch, T, data, lang) => `<div class="w w-cal" data-w="calendar">${[...ch.dates].sort((a, b) => a.d.localeCompare(b.d)).map(d => `<div class="cal" data-date="${d.d}"><time datetime="${d.d}">${d.d}</time><h4>${html(d.t)}</h4><p>${html(d.l)}</p><span class="cal-left"></span></div>`).join('')}</div>`,
  budget: (ch, T, data, lang) => `<div class="w w-budget"><div class="bud-bar" role="img" aria-label="1,500 €">${ch.budget.map(([k, v], i) => `<span style="--f:${v}" class="b${i}"><b>${eur(v, lang)}</b></span>`).join('')}</div><ol class="bud-list">${ch.budget.map(([k, v, d], i) => `<li class="b${i}"><h4><i></i>${html(k)}<span>${eur(v, lang)}</span></h4><p>${html(d)}</p></li>`).join('')}</ol><div class="bud-market">${ch.market.map(([k, v]) => `<span style="--f:${v}"><b>${esc(k)}</b> ${eur(v, lang)}</span>`).join('')}<em>≈ ${eur(15335, lang)}</em></div></div>`,
  phases: (ch, T, data, lang) => {
    const P = ch.phases, max = 80;
    const cell = r => r ? `<span class="rg${r[1] / max > 0.72 ? ' end' : ''}" style="--a:${r[0] / max * 100}%;--b:${r[1] / max * 100}%"><i></i><b>${num(r[0], lang, r[0] % 1 ? 1 : 0)}–${num(r[1], lang, r[1] % 1 ? 1 : 0)}</b></span>` : `<span class="rg none">${html(P.none)}</span>`;
    const rows = P.rows.map(([k, ...c]) => `<tr><th scope="row">${html(k)}</th>${c.map((r, i) => `<td data-label="${attr(P.cols[i])}">${cell(r)}</td>`).join('')}</tr>`).join('');
    const tot = (lab, arr, cls) => `<tr class="${cls}"><th scope="row">${html(lab)}</th>${arr.map((r, i) => `<td data-label="${attr(P.cols[i])}">${cell(r)}</td>`).join('')}</tr>`;
    return `<div class="w w-phases tbl"><table><thead><tr><th scope="col">${html(P.unit)}</th>${P.cols.map(c => `<th scope="col">${html(c)}</th>`).join('')}</tr></thead><tbody>${rows}${tot(P.subtotal, P.total, 'sub')}${tot(P.withC, P.contingency, 'sub con')}</tbody></table></div>`;
  },
  dots: (ch, T, data, lang) => `<figure class="w w-dots" data-w="dots" data-n="${ch.dots.n}"><canvas aria-hidden="true"></canvas><figcaption><b>${num(ch.dots.n, lang)}</b> ${html(ch.dots.label)}<span>${html(ch.dots.per)}</span></figcaption></figure>`,
  roi: (ch, T) => `<figure class="w w-roi" data-w="roi"><div class="roi-in"></div><div class="roi-out"></div><svg class="roi-chart" viewBox="0 0 640 260" aria-hidden="true"></svg><div class="roi-table tbl"></div></figure>`,
  gates: (ch, T, data, lang) => `<ol class="w w-gates">${ch.gates.map(([n, k, s, d, ok, size]) => `<li style="--s:${size ? Math.sqrt(size / 100) : 0.3}"><span class="g-n">${n}</span><span class="g-sz"><i></i>${size ? `<b>${size}</b>` : ''}</span><h4>${html(k)}<small>${html(s)}</small></h4><p>${html(d)}</p><p class="g-ok">${html(ok)}</p></li>`).join('')}</ol>`,
  bound: (ch, T) => `<figure class="w w-bound" data-w="bound"><div class="bd-ctl"></div><svg viewBox="0 0 640 220" aria-hidden="true"></svg><p class="bd-out" aria-live="polite"></p></figure>`,
  gantt: (ch, T) => `<ol class="w w-gantt">${ch.gantt.map(([a, b, k, who, d, r]) => `<li style="--a:${(a - 1) / 90 * 100}%;--b:${b / 90 * 100}%"><span class="gt-bar"><i></i><b>${html(k)}</b></span><h4>${html(who)}</h4><p>${html(d)}</p><p class="gt-r">${html(r)}</p></li>`).join('')}</ol>`,
  agenda: (ch, T) => `<div class="w w-agenda">${ch.agenda.map(([m, t]) => `<div style="--m:${m}"><b>${m}′</b><span>${html(t)}</span></div>`).join('')}</div>`,
  field: (ch, T) => `<ol class="w w-field">${ch.field.map(([a, b, d, r]) => `<li style="--a:${a / 120 * 100}%;--b:${b / 120 * 100}%"><span class="fd-t">${a}–${b}</span><span class="fd-bar"><i></i></span><p>${html(d)}</p><p class="fd-r">${html(r)}</p></li>`).join('')}</ol>`,
  torque: (ch, T) => `<figure class="w w-torque" data-w="torque">${sim(T)}<div class="tq-ctl"></div><div class="tq-gauge"></div><p class="tq-note">${html(ch.torque.note)}</p></figure>`,
  jaw: (ch, T) => `<figure class="w w-jaw" aria-hidden="true"><svg viewBox="0 0 640 170"><g class="jaw-open"><line x1="${320 - 80 * 3.2}" y1="30" x2="${320 + 80 * 3.2}" y2="30"/><line x1="${320 - 80 * 3.2}" y1="20" x2="${320 - 80 * 3.2}" y2="150"/><line x1="${320 + 80 * 3.2}" y1="20" x2="${320 + 80 * 3.2}" y2="150"/><text x="320" y="22">${esc(ch.jaw.open)}</text></g><rect class="jaw-phone" x="${320 - 77.6 * 1.6 * 2}" y="60" width="${77.6 * 3.2}" height="70" rx="18"/><text class="jaw-pt" x="320" y="102">${esc(ch.jaw.phone)}</text><g class="jaw-gap"><line x1="${320 + 77.6 * 1.6}" y1="145" x2="${320 + 80 * 1.6}" y2="145"/><text x="${320 + 80 * 1.6 + 10}" y="150">${esc(ch.jaw.gap)}</text></g></svg></figure>`,
  arms: (ch, T) => `<div class="w w-arms">${ch.arms.map(([n, cap, price, lic, use, tag]) => `<article class="arm-card${tag ? ' ' + tag : ''}"><h4>${esc(n)}</h4><p class="arm-cap">${html(cap)}</p>${price ? `<p class="arm-price">${html(price)}</p>` : ''}<p class="arm-lic">${html(lic)}</p><p>${html(use)}</p></article>`).join('')}</div>`,
  partsTable: (ch, T, data, lang) => `<div class="w w-parts tbl"><table><thead><tr>${ch.partsHead.map(h => `<th scope="col">${html(h)}</th>`).join('')}</tr></thead><tbody>${ch.parts.map(([id, n, f, d, v]) => `<tr data-part="${id}" tabindex="0"><th scope="row" data-label="${attr(ch.partsHead[0])}">${html(n)}</th><td data-label="${attr(ch.partsHead[1])}"><code>${esc(f)}</code></td><td data-label="${attr(ch.partsHead[2])}" class="mono">${esc(d)}</td><td data-label="${attr(ch.partsHead[3])}" class="mono">${num(v, lang, 2)}<span class="vbar" style="--v:${(v / 122.69 * 100).toFixed(1)}%"></span></td></tr>`).join('')}</tbody></table></div>`,
  bed: (ch, T) => `<figure class="w w-bed" data-w="bed"><div class="bed-ctl" role="tablist">${ch.beds.map(([k], i) => `<button type="button" role="tab" data-bed="${i}" aria-selected="${i === 2}">${esc(k)}</button>`).join('')}</div><div class="bed-stage"><svg viewBox="-150 -150 300 300" aria-hidden="true"></svg><div class="bed-text"></div></div></figure>`,
  slice: (ch, T, data, lang) => {
    const S = ch.slice;
    const rows = S.scen.map(([k, n, walls, sup, speed]) => `<tr data-scen="${k}"><th scope="row" data-label="${attr(S.head[0])}"><b>${k}</b> ${html(n)}</th><td data-label="${attr(S.head[1])}">${walls}</td><td data-label="${attr(S.head[2])}">${html(sup)}</td><td data-label="${attr(S.head[3])}">${speed}</td><td data-label="${attr(S.head[4])}" class="mono" data-g></td><td data-label="${attr(S.head[5])}" class="mono" data-h></td><td data-label="${attr(S.head[6])}" class="mono" data-s></td></tr>`).join('');
    return `<figure class="w w-slice" data-w="slice"><div class="sl-ctl"></div><div class="tbl sl-table"><table><thead><tr>${S.head.map(h => `<th scope="col">${html(h)}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table></div><div class="sl-mass"></div></figure>`;
  },
  printers: (ch, T) => `<div class="w w-printers" data-w="printers"><svg class="pr-viz" viewBox="-160 -160 320 320" aria-hidden="true"></svg><div class="tbl"><table><thead><tr>${ch.printersHead.map(h => `<th scope="col">${html(h)}</th>`).join('')}</tr></thead><tbody>${ch.printers.map(([n, x, y, z, p, u], i) => `<tr data-pr="${i}" tabindex="0"><th scope="row" data-label="${attr(ch.printersHead[0])}">${esc(n)}</th><td class="mono" data-label="${attr(ch.printersHead[1])}">${x} × ${y} × ${z}</td><td data-label="${attr(ch.printersHead[2])}">${html(p)}</td><td data-label="${attr(ch.printersHead[3])}">${html(u)}</td></tr>`).join('')}</tbody></table></div></div>`,
  quotes: (ch, T, data, lang) => {
    const max = Math.max(...ch.quotes.map(q => q[1]));
    return `<div class="w w-quotes">${ch.quotes.map(([k, v, how, note]) => `<div class="q"><h4>${html(k)}</h4><span class="q-bar"><i style="--w:${(v / max * 100).toFixed(1)}%"></i><b>${eur(v, lang, 2)}</b></span><p class="q-how">${html(how)}</p><p>${html(note)}</p></div>`).join('')}</div>`;
  },
  breakeven: (ch, T) => `<figure class="w w-be" data-w="breakeven"><div class="be-ctl"></div><svg viewBox="0 0 640 300" aria-hidden="true"></svg><div class="be-out tbl"></div></figure>`,
  gap: (ch, T, data, lang) => `<div class="w w-gap">${ch.gap.map(([k, cn, eu, lc, le]) => `<div class="gp"><h4>${html(k)}</h4><span class="gp-row"><i class="cn" style="--w:${(cn / 259 * 100).toFixed(1)}%"></i><b>${eur(cn, lang, 2)}</b><small>${html(lc)}</small></span><span class="gp-row"><i class="eu" style="--w:${(eu / 259 * 100).toFixed(1)}%"></i><b>${eur(eu, lang, 2)}</b><small>${html(le)}</small></span></div>`).join('')}</div>`,
  weeks: (ch, T) => `<ol class="w w-weeks">${ch.weeks.map(([k, d, r]) => `<li><h4>${html(k)}</h4><p>${html(d)}</p><p class="wk-r">${html(r)}</p></li>`).join('')}</ol>`,
  directory: (ch, T) => `<div class="w w-dir" data-w="directory"><div class="dir-tabs" role="tablist">${Object.entries(ch.sets).map(([k, n], i) => `<button type="button" role="tab" data-set="${k}" aria-selected="${i === 0}">${html(n)}<span></span></button>`).join('')}</div><div class="dir-ctl"><label class="dir-q"><span class="sr">${T.ui.search}</span><input type="search" placeholder="${attr(T.ui.search)}" autocomplete="off" spellcheck="false"></label><select data-f="country"></select><select data-f="category"></select><select data-f="priority"></select><button type="button" class="btn-line" data-csv>${T.ui.csv}</button></div><p class="dir-count" aria-live="polite"></p><div class="dir-list"></div></div>`,
  letters: (ch, T) => `<div class="w w-letters" data-w="letters"><div class="lt-tabs" role="tablist">${Object.entries(ch.letterTabs).map(([k, n], i) => `<button type="button" role="tab" data-letter="${k}" aria-selected="${i === 0}">${esc(n)}</button>`).join('')}</div><div class="lt-body"></div></div>`,
  files: (ch, T, data, lang) => {
    const href = { data: `../assets/data.${lang}.json`, 'csv-org': `../files/phone-automation-channels-${lang}.csv`, 'csv-hw': `../files/phone-automation-hardware-${lang}.csv`, blank: '../files/phone-automation-blank-sheets.zip', framework: '../files/phone-automation-frameworks-zh.zip', license: '../files/SO101-Apache-2.0.txt' };
    return `<ul class="w w-files">${ch.files.items.map(([k, n]) => `<li><a href="${href[k]}" download>${html(n)}</a></li>`).join('')}</ul>`;
  },
  sources: (ch, T, data) => `<div class="w w-sources">${['A', 'B'].map(p => `<details><summary>${html(ch.sourcesHead[p])} <span>${data.sources[p].reduce((s, x) => s + x.links.length, 0)}</span></summary>${data.sources[p].map(s => `<section><h4><span>${ch.sourcesHead.page.replace('{n}', s.page)}</span>${html(s.title)}</h4><p>${s.links.map(([l, u]) => `<a href="${attr(u)}" rel="noopener" target="_blank">${esc(l)}</a>`).join('')}</p></section>`).join('')}</details>`).join('')}</div>`,
};

function block(b, ch, T, data, lang) {
  if (b.p) return `<p>${html(b.p)}</p>`;
  if (b.h3) return `<h3>${html(b.h3)}</h3>`;
  if (b.table) return table(b.table);
  if (b.note) return `<aside class="mnote"><h4>${html(b.note.t)}</h4><p>${html(b.note.p)}</p></aside>`;
  if (b.figs) return `<div class="figs">${b.figs.map(f => `<div class="fig"><span class="fig-dim" aria-hidden="true"></span><p class="fig-v"><b>${html(f.v)}</b>${f.u ? `<span>${html(f.u)}</span>` : ''}</p><p class="fig-l">${html(f.l)}</p></div>`).join('')}</div>`;
  if (b.steps) return `<ol class="steps">${b.steps.map((s, i) => `<li><span class="st-n">${i + 1}</span><h4>${html(s.t)}</h4><p>${html(s.p)}</p>${s.r ? `<p class="st-r">${html(s.r)}</p>` : ''}</li>`).join('')}</ol>`;
  if (b.pair) return `<div class="pair">${b.pair.map(x => `<div><h4>${html(x.t)}</h4><p>${html(x.p)}</p></div>`).join('')}</div>`;
  if (b.w) { const f = W[b.w]; if (!f) throw new Error('widget ' + b.w); return f(ch, T, data, lang); }
  throw new Error('block ' + JSON.stringify(b).slice(0, 80));
}

// the two later reports live beside this page, see build-reports.mjs
const series = (lang, cls) => `<nav class="series ${cls}" aria-label="${SERIES[lang].label}">${PAGES.map(([k, path]) => `<a href="${ROUTE}/${lang}/${path}"${k === 'phone' ? ' aria-current="page"' : ''}>${SERIES[lang][k]}</a>`).join('')}</nav>`;

function chapter(ch, i, T, data, lang) {
  const n = String(i + 1).padStart(2, '0');
  const body = ch.blocks.map(b => block(b, ch, T, data, lang)).join('\n');
  return `<section class="ch" id="${ch.id}" data-part="${ch.part}"${ch.cam ? ` data-cam="${ch.cam}"` : ''}${ch.arm ? ` data-arm="${ch.arm}"` : ''}>
<h2><span class="ch-n">${n}</span>${html(ch.title)}</h2>
${body}
${srcRow(sourcesFor(ch, data), T)}
</section>`;
}

function page(lang) {
  return import(pathToFileURL(join(here, `content/${lang}.mjs`)).href + `?t=${Date.now()}`).then(({ default: T }) => {
    const data = JSON.parse(readFileSync(join(here, `data/${lang}.json`), 'utf8'));
    const chs = T.chapters;
    const parts = { A: T.ui.partA, B: T.ui.partB, C: T.ui.partC };
    const idx = id => chs.findIndex(c => c.id === id);
    const group = p => chs.map((c, i) => [c, i]).filter(([c]) => c.part === p);
    const toc = Object.entries(parts).map(([p, name]) => `<li class="toc-part"><span>${html(name)}</span><ol>${group(p).map(([c, i]) => `<li><a href="#${c.id}"><span>${String(i + 1).padStart(2, '0')}</span>${html(c.nav)}</a></li>`).join('')}</ol></li>`).join('');
    const stationIds = ['station', 'pick', 'plug', 'button', 'touch', 'software'];
    const armIds = ['load', 'opensource', 'parts', 'slice'];
    let bodyHtml = '';
    let i = 0;
    while (i < chs.length) {
      const c = chs[i];
      if (c.id === stationIds[0]) {
        const seq = stationIds.map(id => chapter(chs[idx(id)], idx(id), T, data, lang)).join('\n');
        bodyHtml += `<div class="dock dock-station"><div class="dock-text">${seq}</div><div class="dock-view"><div class="dock-sticky" data-slot="station-dock"><p class="dock-hint">${html(T.ui.howto3d)}</p></div></div></div>`;
        i = idx(stationIds.at(-1)) + 1; continue;
      }
      if (c.id === armIds[0]) {
        const seq = armIds.map(id => chapter(chs[idx(id)], idx(id), T, data, lang)).join('\n');
        bodyHtml += `<div class="dock dock-arm"><div class="dock-text">${seq}</div><div class="dock-view"><div class="dock-sticky" data-slot="arm-dock"><p class="dock-hint">${html(T.ui.howtoArm)}</p></div></div></div>`;
        i = idx(armIds.at(-1)) + 1; continue;
      }
      if (c.id === 'decision') bodyHtml += `<div class="part-mark" id="part-a"><span>A</span>${html(parts.A)}</div>`;
      if (c.id === 'buy') bodyHtml += `<div class="part-mark" id="part-b"><span>B</span>${html(parts.B)}</div>`;
      if (c.id === 'library') bodyHtml += `<div class="part-mark" id="part-c"><span>C</span>${html(parts.C)}</div>`;
      bodyHtml += `<div class="solo">${chapter(c, i, T, data, lang)}</div>`;
      i++;
    }
    // widget data shipped to app.js (only what the static HTML does not already carry)
    const pick = (id, keys) => { const c = chs[idx(id)]; return Object.fromEntries(keys.map(k => [k, c[k]])); };
    const P = {
      lang, route: ROUTE, v: ASSET_V, ui: T.ui, hero: T.hero,
      w: {
        insert: T.widgets.insert, hold: T.widgets.hold, touch: T.widgets.touch, map: T.widgets.map, bound: { ...chs[idx('tests')].bound, ...T.widgets.bound },
        roi: chs[idx('economics')].roi, torque: chs[idx('load')].torque, beds: pick('parts', ['beds', 'bedLabels', 'parts']), slice: chs[idx('slice')].slice,
        printers: chs[idx('printers')].printers, be: chs[idx('breakeven')].be, sets: pick('library', ['sets', 'filters']), letters: LETTERS, lettersTabs: chs[idx('letters')].letterTabs,
        calendar: T.widgets.calendar, scene: T.widgets.scene, sliceData: SLICE, histKey: ZH_ORG.find(o => o.priority === '历史参考')?.key,
        coords: COORDS, home: MAP.cities.Toulouse, countryPos: COUNTRY_POS, countryLabels: COUNTRY_NAMES[lang], mapLabel: T.widgets.map.label || chs[idx('map')].title,
      },
    };
    const up = new Intl.DateTimeFormat(T.htmlLang, { timeZone: 'Europe/Paris', year: 'numeric', month: lang === 'zh' ? 'numeric' : 'long', day: 'numeric', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(UPLOADED);
    const langLinks = LANGS.map(l => `<a href="${ROUTE}/${l}/" hreflang="${l === 'zh' ? 'zh-Hans' : l}" lang="${l === 'zh' ? 'zh-CN' : l}"${l === lang ? ' aria-current="page"' : ''}>${l === 'zh' ? '中文' : l.toUpperCase()}</a>`).join('');
    const alt = LANGS.map(l => `<link rel="alternate" hreflang="${l === 'zh' ? 'zh-Hans' : l}" href="https://zhaoyang.fr${ROUTE}/${l}/">`).join('') + `<link rel="alternate" hreflang="x-default" href="https://zhaoyang.fr${ROUTE}/en/">`;
    const doc = `<!doctype html>
<html lang="${T.htmlLang}" data-locale="${lang}" data-guide="phone-automation" data-boxes="1">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<script src="/guides/theme.js?v=20260924c"></script>
<title>${esc(T.meta.title)} · REX</title>
<meta name="description" content="${attr(T.meta.description)}">
<meta name="robots" content="noindex, follow">
<meta name="theme-color" content="#f2f0ea" media="(prefers-color-scheme: light)"><meta name="theme-color" content="#0f1112" media="(prefers-color-scheme: dark)">
<link rel="canonical" href="https://zhaoyang.fr${ROUTE}/${lang}/">${alt}
<meta property="og:title" content="${attr(T.meta.ogTitle)}"><meta property="og:description" content="${attr(T.meta.description)}"><meta property="og:type" content="article"><meta property="og:url" content="https://zhaoyang.fr${ROUTE}/${lang}/">
<link rel="icon" href="/guides/favicon.svg" type="image/svg+xml"><link rel="icon" href="/guides/favicon-32.png" sizes="32x32" type="image/png"><link rel="apple-touch-icon" href="/guides/apple-touch-icon.png">
<link rel="stylesheet" href="${ROUTE}/assets/app.css?${ASSET_V}"><link rel="stylesheet" href="${asset('station.css')}">
<script type="module" src="${asset('kit.js')}"></script>
<script type="module" src="${ROUTE}/assets/app.js?${ASSET_V}"></script>
</head>
<body>
<a class="skip" href="#main">${T.ui.skip}</a>
<header class="top">
<nav class="guide-navigation" aria-label="${attr(T.meta.title)}"><a class="top-back" data-guide-home href="/guides/${lang}/">${T.ui.back}</a></nav>
${series(lang, 'in-top')}
<button type="button" class="top-toc" aria-controls="toc" aria-expanded="false"><span>${T.ui.toc}</span><b data-current></b></button>
<nav class="top-langs" aria-label="${attr(T.ui.lang)}">${langLinks}</nav>
<button type="button" class="top-theme" data-label-dark="${attr(T.ui.themeDark)}" data-label-light="${attr(T.ui.themeLight)}" data-text-dark="${attr(T.ui.textDark)}" data-text-light="${attr(T.ui.textLight)}"></button>
<div class="top-progress" aria-hidden="true"><i></i></div>
</header>
<nav class="toc" id="toc" aria-label="${attr(T.ui.toc)}">${series(lang, 'in-toc')}<ol>${airpodsToc(lang)}${toc}</ol></nav>
<main id="main">
<section class="hero" id="top">
<div class="hero-slot" data-slot="hero"><svg class="hero-fallback" viewBox="0 0 800 520" aria-hidden="true"></svg><p class="hero-how">${html(T.ui.howto3d)}</p></div>
<div class="hero-copy">
<h1>${html(T.hero.title)}</h1>
<p class="hero-decision">${html(T.hero.decision)}</p>
${jump(lang)}
<p class="hero-meta">${html(T.hero.meta)}</p>
<p class="hero-ver"><span>${T.ui.basedate}</span><span>${T.ui.countries}</span><span>${T.ui.version} · ${T.ui.uploaded} ${esc(up)}</span></p>
</div>
<div class="runlog" aria-live="off"><p class="rl-head">${html(T.hero.log.head)}</p><ol>${T.hero.log.lines.map(([k, d, c]) => `<li data-step="${k}"><code>${k}</code><span>${html(d)}</span><code class="rc rc-${c}">${c}</code></li>`).join('')}</ol><p class="rl-end">${html(T.hero.log.end)}</p><button type="button" class="btn-line rl-replay" hidden>${T.ui.replay}</button></div>
</section>
${airpods(lang)}
${bodyHtml}
</main>
<footer class="foot"><p>REX SAS · Toulouse · ${T.ui.basedate}</p><p><a data-guide-home href="/guides/${lang}/">${T.ui.back}</a></p></footer>
<script type="application/json" id="page-data">${JSON.stringify(P).replace(/</g, '\\u003c')}</script>
</body>
</html>
`;
    mkdirSync(join(out, lang), { recursive: true });
    writeFileSync(join(out, lang, 'index.html'), doc);
    writeFileSync(join(out, 'assets', `data.${lang}.json`), JSON.stringify(data));
    // per-language CSV downloads
    const csvOf = (rows, labels) => { const keys = [...new Set(rows.flatMap(r => Object.keys(r)))]; const q = v => `"${String(v ?? '').replace(/"/g, '""')}"`; return '\uFEFF' + [keys.map(k => q(labels[k] || k)).join(','), ...rows.map(r => keys.map(k => q(r[k])).join(','))].join('\r\n'); };
    const S = data.sets, setName = chs[idx('library')].sets;
    writeFileSync(join(out, 'files', `phone-automation-channels-${lang}.csv`), csvOf([...S.org.map(r => ({ set: setName.org, ...r })), ...S.case.map(r => ({ set: setName.case, ...r })), ...S.tech.map(r => ({ set: setName.tech, ...r })), ...S.aid.map(r => ({ set: setName.aid, ...r }))], { ...data.labels, set: '#' }));
    writeFileSync(join(out, 'files', `phone-automation-hardware-${lang}.csv`), csvOf(['arms', 'hcases', 'machines', 'kits', 'eu', 'cn'].flatMap(k => S[k].map(r => ({ set: setName[k], ...r }))), { ...data.labels, set: '#' }));
    return T;
  });
}

mkdirSync(join(out, 'assets'), { recursive: true }); mkdirSync(join(out, 'files'), { recursive: true });
if (kit) {
  copyFileSync(join(kit, '02_开源硬件与打印/16_SO101_Apache-2.0.txt'), join(out, 'files/SO101-Apache-2.0.txt'));
}
const built = [];
for (const lang of LANGS) {
  if (!existsSync(join(here, `content/${lang}.mjs`)) || !existsSync(join(here, `data/${lang}.json`))) { console.log('skip', lang); continue; }
  await page(lang); built.push(lang);
}
writeFileSync(join(out, 'entry.js'), `// ${ROUTE}/ without a language: ?lang=, then ?from= (the guides index the reader came from), then the browser language, then English.
(() => {
  const url = new URL(location.href);
  const locales = ['en', 'fr', 'zh'];
  const nav = (navigator.languages || [navigator.language || '']).map(l => l.slice(0, 2).toLowerCase());
  const locale = [url.searchParams.get('lang'), url.searchParams.get('from'), ...nav].find(v => locales.includes(v)) || 'en';
  const target = new URL('${ROUTE}/' + locale + '/', url);
  target.search = url.search; target.searchParams.delete('lang'); target.searchParams.delete('from');
  target.hash = url.hash;
  location.replace(target.href);
})();
`);
writeFileSync(join(out, 'index.html'), `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,follow"><title>Used-phone inspection automation · REX</title><link rel="icon" href="/guides/favicon.svg" type="image/svg+xml"><link rel="canonical" href="https://zhaoyang.fr${ROUTE}/en/"><script src="${ROUTE}/entry.js?${ASSET_V}"></script><noscript><meta http-equiv="refresh" content="0;url=${ROUTE}/en/"></noscript></head><body><p><a href="${ROUTE}/en/" hreflang="en">English</a> · <a href="${ROUTE}/fr/" hreflang="fr">Français</a> · <a href="${ROUTE}/zh/" hreflang="zh-Hans">中文</a></p></body></html>`);
console.log('built', built.join(', '), ASSET_V);
