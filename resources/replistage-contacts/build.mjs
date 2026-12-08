// Builds public/guides/replistage-contacts/{zh,en,fr}/index.html, the root redirect and map.svg.
//   node resources/replistage-contacts/build.mjs
// Inputs: content/blocks.json + content/strings.zh.json (from parse.mjs), translate/{en,fr}.json,
// content/map.json (from map.mjs), locales.mjs. style.css and app.js are hand-written in the output folder.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { LANGS, HTML_LANG, HREFLANG, ui, RECORDS, GROUP_KEYS, TOP_TEN, PLAN_DAYS, PLAN_START, LINE_RECORDS } from './locales.mjs';
import { buildChina } from './build-china.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const repo = join(here, '../..');
const out = join(repo, 'public/guides/replistage-contacts');
const ROUTE = '/guides/replistage-contacts/';
const read = f => JSON.parse(readFileSync(join(here, f), 'utf8'));
const doc = read('content/blocks.json');
let map = read('content/map.json');
const chinaCount = read('content/china/blocks.json').sections.flatMap(x => x.subs.flatMap(u => u.records)).length;
const readOr = f => { try { return read(f); } catch { return {}; } };
let tr = { en: readOr('translate/en.json'), fr: readOr('translate/fr.json') };
const setTr = t => { tr = t; };
const hasHan = s => /\p{Script=Han}/u.test(s);
const key = s => createHash('sha1').update(s).digest('hex').slice(0, 10);
const hash = f => createHash('sha1').update(readFileSync(join(out, f))).digest('hex').slice(0, 10);
const missing = new Set();

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// Chinese full-width punctuation left in untranslated strings (names, institutions) on en/fr pages.
const latinPunct = s => s.replace(/；/g, '; ').replace(/，/g, ', ').replace(/：/g, ': ').replace(/（/g, ' (').replace(/）/g, ')').replace(/。$/, '.').replace(/ {2,}/g, ' ').trim();
const frSpaces = s => s.replace(/ ([;:?!»])/g, ' $1').replace(/« /g, '« ').replace(/(\d) (€|%)/g, '$1 $2');

function T(s, lang) {
  if (lang === 'zh') return s;
  if (!hasHan(s)) return latinPunct(s);
  const v = tr[lang][key(s)];
  if (!v) { missing.add(`${lang} ${key(s)} ${s.slice(0, 40)}`); return s; }
  return v;
}

const ICON = {
  copy: '<svg aria-hidden="true"><use href="#i-copy"/></svg>',
  copyDef: '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><symbol id="i-copy" viewBox="0 0 16 16"><rect x="5.5" y="5.5" width="8" height="8" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M10.5 3.5v-.5A1.5 1.5 0 0 0 9 1.5H4A1.5 1.5 0 0 0 2.5 3v5A1.5 1.5 0 0 0 4 9.5h.5" fill="none" stroke="currentColor" stroke-width="1.3"/></symbol></svg>',
  ext: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3.5H3.5v9h9V10M9 2.5h4.5V7M13.5 2.5 7 9" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  back: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3 5 8l5 5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  search: '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="7" cy="7" r="5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="m11 11 3.5 3.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
};

// Addresses are written reversed and base64-encoded; app.js restores them. Without JavaScript the
// reader still sees "name [at] domain".
const encodeMail = m => Buffer.from([...m].reverse().join('')).toString('base64');
let L; // current language's interface strings
function mailChip(m) {
  const [u, d] = m.split('@');
  return `<span class="mail"><a class="mail-a" data-m="${encodeMail(m)}" href="#">${esc(u)}<i> [at] </i>${esc(d)}</a><button class="cp" type="button" data-m="${encodeMail(m)}" aria-label="${esc(L.copyMail)}" title="${esc(L.copyMail)}">${ICON.copy}</button></span>`;
}
const MAIL = /[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}/g;
function inline(s, lang, { fr = lang === 'fr' } = {}) {
  const slots = [];
  const slot = html => `\u0000${slots.push(html) - 1}\u0000`;
  // ⟦…⟧ in a translation keeps Chinese (a name, a phrase to use as written); it is marked lang="zh".
  let t = s.replace(/⟦([^⟧]+)⟧/g, (_, zh) => slot(`<span lang="zh">${esc(zh)}</span>`));
  t = t.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, text, url) => slot(`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(text)}</a>`));
  t = t.replace(MAIL, m => slot(mailChip(m)));
  t = t.replace(/https?:\/\/[^\s<>（）()，；]+[^\s<>（）()，；.。,]/g, u => slot(`<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(u.replace(/^https?:\/\//, ''))}</a>`));
  if (fr) t = frSpaces(t);
  t = esc(t).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\*(.+?)\*/g, '<em>$1</em>');
  return t.replace(/\u0000(\d+)\u0000/g, (_, i) => slots[+i]);
}
const X = (s, lang) => inline(T(s, lang), lang);
const plain = (s, lang) => T(s, lang).replace(/ ?⟦[^⟧]+⟧/g, '').replace(/\*\*/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
const lastSplit = s => s.split(/\s*[；;]\s*/);

function block(b, lang) {
  if (b.t === 'p') return `<p>${X(b.text, lang)}</p>`;
  if (b.t === 'quote') return `<blockquote>${X(b.text, lang)}</blockquote>`;
  if (b.t === 'ul') return `<ul>${b.items.map(i => `<li>${X(i, lang)}</li>`).join('')}</ul>`;
  if (b.t === 'ol') return `<ol>${b.items.map(i => `<li>${X(i, lang)}</li>`).join('')}</ol>`;
  if (b.t === 'table') return table(b, lang);
  if (b.t === 'code') return `<pre>${esc(b.lines.join('\n'))}</pre>`;
  throw new Error(b.t);
}
// Tables become rows that stack on a phone: each cell carries its column name.
function table(b, lang, cls = '') {
  const head = b.head.map(h => plain(h, lang));
  return `<div class="tbl ${cls}" role="table"><div class="tr th" role="row">${head.map(h => `<span role="columnheader">${esc(h)}</span>`).join('')}</div>${b.rows.map(r => `<div class="tr" role="row">${r.map((c, i) => `<span role="cell" data-h="${esc(head[i])}">${X(c, lang)}</span>`).join('')}</div>`).join('')}</div>`;
}

const S = doc.sections;
const records = S[3].subs.flatMap((sub, gi) => sub.records.map(r => ({ ...r, group: GROUP_KEYS[gi] })));
const recById = Object.fromEntries(records.map(r => [r.id, r]));
const cityCount = {};
for (const r of records) { const c = RECORDS[r.id][0]; if (c) cityCount[c] = (cityCount[c] || 0) + 1; }

function heading(id, title, lang, n) {
  return `<h2 id="${id}-h"><span class="num">${String(n).padStart(2, '0')}</span>${esc(plain(title, lang).replace(/^[一二三四五六七八九十]+、\s*/, '').replace(/^\d+\.\s*/, ''))}</h2>`;
}

// 1 · Who first
function sectionFirst(lang) {
  const [p0, tbl, p2] = S[0].blocks;
  const rows = tbl.rows.map((r, i) => {
    const parts = lastSplit(T(r[1], lang));
    const recs = TOP_TEN[i];
    return `<li class="pick" data-rec="${recs.join(' ')}"><span class="pick-n">${r[0]}</span>
<div class="pick-who"><strong>${inline(parts[0], lang)}</strong>${parts.length > 1 ? `<span>${inline(parts.slice(1).join(' · '), lang)}</span>` : ''}<span class="pick-rec">${recs.map(id => `<a href="#${id}" data-open="${id}">${esc(L.record)} ${id}</a>`).join('')}</span></div>
<div class="pick-why" data-h="${esc(plain(tbl.head[2], lang))}">${X(r[2], lang)}</div>
<div class="pick-ask" data-h="${esc(plain(tbl.head[3], lang))}">${X(r[3], lang)}</div>
<div class="pick-entry" data-h="${esc(plain(tbl.head[4], lang))}">${X(r[4], lang)}</div></li>`;
  });
  return `<section id="first" class="sec sec-wide">${heading('first', S[0].title, lang, 1)}
${block(p0, lang)}
<div class="batch"><h3>${esc(L.batch1)}</h3><ol class="picks">${rows.slice(0, 5).join('')}</ol></div>
<div class="batch b2"><h3>${esc(L.batch2)}</h3><ol class="picks" start="6">${rows.slice(5).join('')}</ol></div>
${block(p2, lang)}</section>`;
}

// 2 · Product, 3 · Reading the list
function sectionProduct(lang) {
  const b = S[1].blocks;
  return `<section id="product" class="sec">${heading('product', S[1].title, lang, 2)}
<div class="two"><div>${block(b[0], lang)}${block(b[4], lang)}</div>
<div class="pitch"><p class="pitch-l">${X(b[1].text, lang)}</p><blockquote lang="fr">${inline(b[2].text, lang, { fr: true })}</blockquote><button class="cp cp-text" type="button" data-copy="${esc(b[2].text)}">${ICON.copy}<span>${esc(L.copy)}</span></button></div></div>
${block(b[3], lang)}${block(b[5], lang)}</section>`;
}
function sectionReading(lang) {
  const [p0, ul, p2] = S[2].blocks;
  return `<section id="reading" class="sec">${heading('reading', S[2].title, lang, 3)}
${block(p0, lang)}<ul class="notes">${ul.items.map(i => `<li>${X(i, lang)}</li>`).join('')}</ul><div class="rule">${X(p2.text, lang)}</div></section>`;
}

// 4 · Directory with map and filters
let META = RECORDS, mergeLabel = k => L.mergeRules[k], fieldLabels = () => L.fields;
function recordHTML(r, lang) {
  const [city, kind, merge] = META[r.id];
  const f = Object.fromEntries(r.fields.map(x => [x.label, x.value]));
  const inst = T(f['机构/地区'], lang);
  const search = lang === 'zh' ? '' : f['机构/地区']; // the Chinese institution line, so a Chinese place name also finds the record
  const order = ['已核实身份', '匹配判断', '首次请求', '公开联系入口', '入口性质', '证据与局限'];
  return `<details class="rec" id="${r.id}" data-group="${r.group}" data-p="${r.priority}" data-kind="${kind}" data-city="${city || 'none'}" data-s="${esc(search.replace(MAIL, '').toLowerCase())}">
<summary><span class="rid">${r.id}</span><span class="rname">${inline(T(r.name, lang), lang)}</span><span class="prio p${r.priority}" title="${esc(L.priority)} ${r.priority}">${r.priority}</span><span class="rinst">${inline(inst.replace(/[。.]$/, ''), lang)}</span><span class="rkind k-${kind}">${esc(L.kinds[kind])}</span></summary>
<div class="rbody">${merge ? `<p class="rmerge"><b>${esc(L.merge)}</b> ${inline(mergeLabel(merge, lang), lang)} · ${Object.entries(META).filter(([, m]) => m[2] === merge).map(([id]) => id === r.id ? `<span>${id}</span>` : `<a href="#${id}" data-open="${id}">${id}</a>`).join(' ')}</p>` : ''}
<dl>${order.map(k => `<div class="f f-${order.indexOf(k)}"><dt>${esc(fieldLabels()[k])}</dt><dd>${X(f[k], lang)}</dd></div>`).join('')}</dl>
<p class="rsrc"><b>${esc(L.sources)}</b> ${r.sources.map(s => `<a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${s.n} · ${esc(s.host)}</a>`).join('')}</p>
</div></details>`;
}
let mapHref = '../map.svg';
function mapSVG(lang, cityCount) {
  const dots = Object.entries(map.cities).map(([k, c]) => {
    const n = cityCount[k] || 0;
    const off = c.y < 0 || c.x > map.W;
    const x = off ? map.W - 24 : c.x, y = off ? 24 : c.y;
    const r = 10 + Math.sqrt(n) * 5;
    const name = c[lang] + (off ? ` ↗` : '');
    const side = off ? 'l' : c.side;
    const lx = side === 'l' ? x - r - 6 : side === 'r' ? x + r + 6 : x;
    const ly = side === 'b' ? y + r + 20 : side === 't' ? y - r - 8 : y + 6.5;
    const anchor = side === 'l' ? 'end' : side === 'r' ? 'start' : 'middle';
    return `<g class="dot" data-city="${k}" tabindex="0" role="button" aria-label="${esc(c[lang])}, ${n}"><circle cx="${x}" cy="${y}" r="${r.toFixed(1)}"/><text class="n" x="${x}" y="${y + 6}" text-anchor="middle">${n}</text><text class="lb" x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="${anchor}">${esc(name)}</text></g>`;
  }).join('');
  return `<svg class="map-svg" viewBox="0 0 ${map.W} ${map.H}" role="group" aria-label="${esc(L.mapLabel)}"><image href="${mapHref}" x="0" y="0" width="${map.W}" height="${map.H}"/>${dots}</svg>`;
}
function sectionDirectory(lang) {
  const noCity = records.filter(r => !RECORDS[r.id][0]).length;
  const chips = (name, items, label) => `<div class="fl" role="group" aria-label="${esc(label)}"><span class="fl-l">${esc(label)}</span><button type="button" data-f="${name}" data-v="" aria-pressed="true">${esc(L.all)}</button>${items.map(([v, t]) => `<button type="button" data-f="${name}" data-v="${v}" aria-pressed="false">${esc(t)}</button>`).join('')}</div>`;
  const groups = S[3].subs.map((sub, gi) => `<div class="rgroup" data-group="${GROUP_KEYS[gi]}"><h3>${esc(plain(sub.title, lang))}</h3>${sub.records.map(r => recordHTML({ ...r, group: GROUP_KEYS[gi] }, lang)).join('')}</div>`).join('');
  return `<section id="directory" class="sec sec-wide">${heading('directory', S[3].title, lang, 4)}
<div class="dir">
<div class="dir-map"><div class="map">${mapSVG(lang, cityCount)}</div><button type="button" class="nocity" data-city="none" aria-pressed="false">${esc(L.noCity)} <b>${noCity}</b></button><p class="hint">${esc(L.mapHint)}</p></div>
<div class="dir-list">
<form class="filters" role="search" onsubmit="return false">
<label class="q">${ICON.search}<span class="sr">${esc(L.search)}</span><input id="q" type="search" placeholder="${esc(L.search)}" autocomplete="off" spellcheck="false"></label>
${chips('group', GROUP_KEYS.map(g => [g, L.groups[g]]), L.group)}
${chips('p', [['A', 'A'], ['B', 'B'], ['C', 'C']], L.priority)}
${chips('kind', ['own', 'office', 'form'].map(k => [k, L.kinds[k]]), L.kind)}
<div class="fl-foot"><output id="shown" aria-live="polite">${esc(L.shown(records.length, records.length))}</output><span class="city-tag" hidden></span><button type="button" id="clear" hidden>${esc(L.clear)}</button><button type="button" id="toggle-all" data-open="${esc(L.openAll)}" data-close="${esc(L.closeAll)}">${esc(L.openAll)}</button></div>
</form>
<div id="records">${groups}<p class="empty" hidden>${esc(L.none)}</p></div>
</div></div></section>`;
}

// 5 · Students and PhDs
function sectionStudents(lang) {
  const [ens, other] = S[4].subs;
  const [p0, t0, p1] = ens.blocks;
  const names = s => `<span class="names">${lastSplit(T(s, lang)).map(n => `<span>${esc(n)}</span>`).join('')}</span>`;
  const ensRows = t0.rows.map(r => `<div class="cohort"><h4>${X(r[0], lang)}</h4>${names(r[1])}<p>${X(r[2], lang)}</p></div>`).join('');
  const [t1, p2] = other.blocks;
  const cards = t1.rows.map(r => `<div class="cand"><h4>${esc(r[0])}</h4><p>${X(r[1], lang)}</p><p class="cand-e">${X(r[2], lang)}</p></div>`).join('');
  return `<section id="students" class="sec">${heading('students', S[4].title, lang, 5)}
<h3>${esc(plain(ens.title, lang))}</h3>${block(p0, lang)}<div class="cohorts">${ensRows}</div>${block(p1, lang)}
<h3>${esc(plain(other.title, lang))}</h3><div class="cands">${cards}</div>${block(p2, lang)}</section>`;
}

// 6 · Where to look
function sectionRoutes(lang) {
  const [tbl, b1, b2] = S[5].blocks;
  const [q, ev] = S[5].subs;
  const queries = q.blocks[0].lines.map(l => `<li><code>${esc(l)}</code><button class="cp" type="button" data-copy="${esc(l)}" aria-label="${esc(L.copyQuery)}" title="${esc(L.copyQuery)}">${ICON.copy}</button></li>`).join('');
  return `<section id="routes" class="sec">${heading('routes', S[5].title, lang, 6)}
${table(tbl, lang, 'tbl-routes')}<div class="bounds">${block(b1, lang)}${block(b2, lang)}</div>
<h3>${esc(plain(q.title, lang))}</h3><ul class="queries">${queries}</ul>${block(q.blocks[1], lang)}
<h3>${esc(plain(ev.title, lang))}</h3><ul class="events">${ev.blocks[0].items.map(i => `<li>${X(i, lang)}</li>`).join('')}</ul></section>`;
}

// 7 · Plan
function sectionPlan(lang) {
  const [mat, sched, fb] = S[6].subs;
  const start = new Date(PLAN_START + 'T12:00:00Z');
  const dayOf = n => new Date(start.getTime() + (n - 1) * 864e5).getUTCDate();
  const iso = n => new Date(start.getTime() + (n - 1) * 864e5).toISOString().slice(0, 10);
  const steps = sched.blocks[0].rows.map((r, i) => {
    const [a, b] = PLAN_DAYS[i];
    return `<li class="step" data-from="${iso(a)}" data-to="${iso(b)}" style="--a:${a};--b:${b}"><span class="step-d">${X(r[0], lang)}<small>${esc(L.day(dayOf(a)))}–${esc(L.day(dayOf(b)))}</small></span><span class="step-bar" aria-hidden="true"></span><span class="step-t"><span class="step-a">${X(r[1], lang)}</span><span class="step-o">${X(r[2], lang)}</span></span></li>`;
  }).join('');
  const days = Array.from({ length: 14 }, (_, i) => `<span data-day="${iso(i + 1)}">${dayOf(i + 1)}</span>`).join('');
  return `<section id="plan" class="sec">${heading('plan', S[6].title, lang, 7)}
<h3>${esc(plain(mat.title, lang))}</h3><ol class="mats">${mat.blocks[0].items.map(i => `<li>${X(i, lang)}</li>`).join('')}</ol>${block(mat.blocks[1], lang)}
<h3>${esc(plain(sched.title, lang))}</h3><div class="days" aria-hidden="true">${days}</div><ol class="steps">${steps}</ol>${block(sched.blocks[1], lang)}
<h3>${esc(plain(fb.title, lang))}</h3>${block(fb.blocks[0], lang)}${block(fb.blocks[1], lang)}</section>`;
}

// 8 · 30-minute session
function sectionSession(lang) {
  const [tbl, p, ol, p2] = S[7].blocks;
  const segs = tbl.rows.map((r, i) => {
    const [a, b] = r[0].split('–').map(Number);
    return `<li style="--a:${a};--b:${b}" class="seg s${i}"><span class="seg-t">${a}–${b} ${esc(L.min)}</span><span class="seg-a">${X(r[1], lang)}</span><span class="seg-r"><b>${esc(plain(tbl.head[2], lang))}</b> ${X(r[2], lang)}</span></li>`;
  }).join('');
  const bar = tbl.rows.map((r, i) => { const [a, b] = r[0].split('–').map(Number); return `<span class="s${i}" style="flex:${b - a}">${a}</span>`; }).join('');
  return `<section id="session" class="sec">${heading('session', S[7].title, lang, 8)}
<div class="bar" aria-hidden="true">${bar}<span class="end">30</span></div><ol class="segs">${segs}</ol>
${block(p, lang)}<ol class="qs">${ol.items.map(i => `<li>${X(i, lang)}</li>`).join('')}</ol>${block(p2, lang)}</section>`;
}

// 9 · Mails (templates stay in their original language)
function letter(sub, lang, id) {
  const paras = sub.blocks.map(b => b.text);
  const subj = paras[0].replace(/^\*\*|\*\*$/g, '');
  const body = paras.slice(1);
  const copyText = [subj.replace(/^(Objet|Subject)\s*:\s*/, ''), '', ...body.flatMap(t => [t, ''])].join('\n').trim();
  const l = /Subject/.test(subj) ? 'en' : 'fr';
  return `<article class="letter" id="${id}" role="tabpanel" aria-labelledby="${id}-t"><header><h3 id="${id}-h" class="sr">${esc(plain(sub.title, lang))}</h3><button class="cp cp-text" type="button" data-copy="${esc(copyText)}">${ICON.copy}<span>${esc(L.copyLetter)}</span></button></header>
<div class="paper" lang="${l}"><p class="subj">${inline(subj, lang, { fr: l === 'fr' })}</p>${body.map(t => `<p>${inline(t, lang, { fr: l === 'fr' })}</p>`).join('')}</div></article>`;
}
function sectionMails(lang) {
  const [a, b, c, lines, follow] = S[8].subs;
  const tabs = [[a, 'tpl-a', 'A'], [b, 'tpl-b', 'B'], [c, 'tpl-c', 'C'], [follow, 'tpl-f', '↻']];
  const tabLabel = sub => plain(sub.title, lang).replace(/^(模板|Template|Modèle)\s*/, '');
  const tl = lines.blocks[0];
  const lineRows = tl.rows.map((r, i) => `<li><span class="who">${X(r[0], lang)}<a href="#${LINE_RECORDS[i]}" data-open="${LINE_RECORDS[i]}">${LINE_RECORDS[i]}</a></span><q lang="${/^Your /.test(r[1]) ? 'en' : 'fr'}">${inline(r[1], lang, { fr: !/^Your /.test(r[1]) })}</q><button class="cp" type="button" data-copy="${esc(r[1])}" aria-label="${esc(L.copyLine)}" title="${esc(L.copyLine)}">${ICON.copy}</button></li>`).join('');
  return `<section id="mails" class="sec">${heading('mails', S[8].title, lang, 9)}
${block(S[8].blocks[0], lang)}
<div class="tabs" role="tablist">${tabs.map(([sub, id], i) => `<button type="button" role="tab" id="${id}-t" aria-controls="${id}" aria-selected="${i === 0}">${esc(tabLabel(sub))}</button>`).join('')}</div>
<div class="letters">${tabs.map(([sub, id]) => letter(sub, lang, id)).join('')}</div>
<h3>${esc(plain(lines.title, lang))}</h3><p class="lines-h">${esc(plain(tl.head[1], lang))}</p><ul class="lines">${lineRows}</ul></section>`;
}
function sectionOpen(lang) {
  return `<section id="open" class="sec">${heading('open', S[9].title, lang, 10)}${S[9].blocks.map(b => block(b, lang)).join('')}</section>`;
}

// Switch between the Europe and China reports (same guide, two pages per language).
function regionNav(lang, current, toRoot) {
  const items = [['europe', `${toRoot}${lang}/`, ui[lang].regionEU, records.length], ['china', `${toRoot}${lang}/china/`, ui[lang].regionCN, chinaCount]];
  return `<nav class="region" aria-label="${esc(ui[lang].regionLabel)}">${items.map(([k, href, label, n]) => `<a href="${href}"${k === current ? ' aria-current="page"' : ''}>${esc(label)}<b>${n}</b></a>`).join('')}</nav>`;
}
function page(lang) {
  L = ui[lang];
  const alt = LANGS.map(l => `<link rel="alternate" hreflang="${HREFLANG[l]}" href="https://zhaoyang.fr${ROUTE}${l}/">`).join('') + `<link rel="alternate" hreflang="x-default" href="https://zhaoyang.fr${ROUTE}en/">`;
  const navOrder = ['first', 'product', 'reading', 'directory', 'students', 'routes', 'plan', 'session', 'mails', 'open'];
  const strings = { copied: L.copied, shown: L.shown(0, 0).replace(/\d+/g, '{n}').replace(/\{n\}(.*?)\{n\}/, '{n}$1{t}'), themeDark: L.themeDark, themeLight: L.themeLight, today: L.today };
  const [lead0, lead1] = doc.lead;
  return `<!doctype html>
<html lang="${HTML_LANG[lang]}" data-guide="replistage-contacts" data-locale="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="robots" content="noindex,nofollow,noarchive">
<title>${esc(L.pageTitle)}｜zhaoyang.fr</title>
<meta name="description" content="${esc(L.metaDescription)}">
<meta name="theme-color" content="#f5f2ec" media="(prefers-color-scheme: light)"><meta name="theme-color" content="#131211" media="(prefers-color-scheme: dark)">
<link rel="canonical" href="https://zhaoyang.fr${ROUTE}${lang}/">${alt}
<link rel="icon" href="/guides/favicon.svg" type="image/svg+xml"><link rel="icon" href="/guides/favicon-32.png" sizes="32x32" type="image/png"><link rel="apple-touch-icon" href="/guides/apple-touch-icon.png">
<script src="/guides/theme.js?v=20260924c"></script>
<link rel="stylesheet" href="../style.css?v=${hash('style.css')}"><script defer src="../app.js?v=${hash('app.js')}"></script>
</head>
<body>${ICON.copyDef}<a class="skip" href="#main">${esc(L.skip)}</a>
<header class="top"><a class="back" href="/guides/${lang}/">${ICON.back}<span>${esc(L.back)}</span></a><span class="brand">${esc(L.brand)} <span>${esc(L.brandSub)}</span></span>
<div class="tools"><nav class="langs" aria-label="${esc(L.langs)}">${LANGS.map(l => `<a href="../${l}/" hreflang="${HREFLANG[l]}" lang="${l}" data-lang="${l}"${l === lang ? ' aria-current="page"' : ''}>${{ zh: '中文', en: 'EN', fr: 'FR' }[l]}</a>`).join('')}</nav><button id="theme" type="button" aria-label="${esc(L.theme)}" hidden></button></div></header>
<nav class="toc" aria-label="${esc(L.pageTitle)}"><div>${navOrder.map(id => `<a href="#${id}">${esc(L.nav[id])}</a>`).join('')}</div></nav>
<main id="main">
<header class="hero">${regionNav(lang, 'europe', '../')}<h1>${inline(T(doc.title, lang).replace(/^RepliStage\s*[：:]\s*/, ''), lang)}<span class="h1-p">RepliStage</span></h1>
<div class="meta"><p class="date">${X(lead0.text, lang)}</p><p>${X(lead1.text, lang)}</p></div></header>
${sectionFirst(lang)}${sectionProduct(lang)}${sectionReading(lang)}${sectionDirectory(lang)}${sectionStudents(lang)}${sectionRoutes(lang)}${sectionPlan(lang)}${sectionSession(lang)}${sectionMails(lang)}${sectionOpen(lang)}
</main>
<footer class="foot"><p>${esc(L.footer)}</p><p>RepliStage · <a href="https://zhauyoung.com/theatre/" target="_blank" rel="noopener">zhauyoung.com/theatre</a> · <a href="/guides/${lang}/">${esc(L.back)}</a></p></footer>
<div class="toast" role="status" aria-live="polite"></div>
<script type="application/json" id="ui">${JSON.stringify(strings)}</script>
</body></html>
`;
}

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'map.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${map.W} ${map.H}"><style>.l{fill:#e4ded2}.b{fill:none;stroke:#bcb3a4;stroke-width:.6;stroke-linejoin:round}</style><path class="l" d="${map.land}"/><path class="b" d="${map.borders}"/></svg>`);
for (const lang of LANGS) {
  mkdirSync(join(out, lang), { recursive: true });
  writeFileSync(join(out, lang, 'index.html'), page(lang));
}
writeFileSync(join(out, 'index.html'), `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><link rel="icon" href="/guides/favicon.svg" type="image/svg+xml"><title>RepliStage contacts</title><link rel="canonical" href="https://zhaoyang.fr${ROUTE}en/"><script src="/guides/entry.js"></script></head><body><a href="zh/">中文</a> · <a href="en/">English</a> · <a href="fr/">Français</a></body></html>\n`);
buildChina({ out, hash, esc, T, X, inline, plain, block, table, heading, recordHTML, mapSVG, regionNav, lastSplit, ICON, MAIL,
  setL: v => { L = v; }, setTr, setMap: (m, href) => { map = m; mapHref = href; },
  setMeta: (meta, merge, fields) => { META = meta; mergeLabel = merge; fieldLabels = fields; }, missing });
if (missing.size) { console.error(`missing translations: ${missing.size}`); for (const m of [...missing].slice(0, 20)) console.error('  ' + m); process.exitCode = 1; }
else console.log('built', LANGS.join(' '));
