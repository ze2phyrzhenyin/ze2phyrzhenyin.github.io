// Builds public/guides/replistage-contacts/{zh,en,fr}/index.html (France, Belgium, Switzerland),
// {zh,en,fr}/china/index.html, the root redirect, map.svg and map-china.svg.
//   node resources/replistage-contacts/import.mjs && node resources/replistage-contacts/build.mjs
// Inputs: text.mjs (page text), locales.mjs (interface), content/2026-12-27/ (records, from import.mjs),
// content/china/ (archive of 8 December, from parse.mjs china), translate/*.json, source-20261227/ (French letters).
// style.css and app.js are hand-written in the output folder.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { LANGS, HTML_LANG, HREFLANG, ui, RECORDS, GROUP_OF, REPLACED_CN, GROUP_KEYS_CN, RECORDS_CN, CHAIN_NEW, CHAINS_EXTRA } from './locales.mjs';
import * as t from './text.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const out = join(here, '../../public/guides/replistage-contacts');
const ROUTE = '/guides/replistage-contacts/';
const read = f => JSON.parse(readFileSync(join(here, f), 'utf8'));
const readOr = f => { try { return read(f); } catch { return {}; } };
const fresh = read('content/2026-12-27/records.json');
const old47 = read('content/2026-12-27/old47.json');
const archive = read('content/china/blocks.json').sections;
const maps = { eu: read('content/2026-12-27/map.json'), cn: read('content/china/map.json') };
const outreach = readFileSync(join(here, 'source-20261227/Proscenium_outreach_FR_2026-12-27.md'), 'utf8');
const tr = Object.fromEntries(LANGS.map(l => [l, { ...readOr(`translate/china.${l}.json`), ...readOr(`translate/records.${l}.json`) }]));
for (const [k, v] of Object.entries(readOr('translate/fixes.json'))) for (const l of LANGS) tr[l][k] = v[l]; // corrections made after the translation
const hasHan = s => /\p{Script=Han}/u.test(s);
const key = s => createHash('sha1').update(s).digest('hex').slice(0, 10);
const hash = f => createHash('sha1').update(readFileSync(join(out, f))).digest('hex').slice(0, 10);
const missing = new Set();
let lang, L, region;

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// Chinese full-width punctuation left in untranslated strings (names, institutions) on en/fr pages.
const latinPunct = s => s.replace(/；/g, '; ').replace(/，/g, ', ').replace(/：/g, ': ').replace(/（/g, ' (').replace(/）/g, ')').replace(/／/g, ' / ').replace(/。$/, '.').replace(/ {2,}/g, ' ').trim();
const NB = '\u00a0';
const frSpaces = s => s.replace(/ ([;:?!»%€$])/g, NB + '$1').replace(/« /g, '«' + NB).replace(/(\d) (?=\d{3}\b)/g, '$1' + NB);
// Text of a record: Chinese as imported, or its translation. Page text of text.mjs is already { zh, en, fr }.
const dashes = s => s.replace(/(\d)\s?—\s?(?=\d)/g, '$1–').replace(/ — /g, ', ');
function T(s) {
  if (typeof s === 'object') return s[lang];
  const v = tr[lang][key(s)];
  if (v) return dashes(v);
  if (lang === 'zh') return dashes(s);
  if (hasHan(s)) missing.add(`${lang} ${key(s)} ${s.slice(0, 40)}`);
  return latinPunct(dashes(s));
}

const ICON = {
  copy: '<svg aria-hidden="true"><use href="#i-copy"/></svg>',
  copyDef: '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><symbol id="i-copy" viewBox="0 0 16 16"><rect x="5.5" y="5.5" width="8" height="8" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M10.5 3.5v-.5A1.5 1.5 0 0 0 9 1.5H4A1.5 1.5 0 0 0 2.5 3v5A1.5 1.5 0 0 0 4 9.5h.5" fill="none" stroke="currentColor" stroke-width="1.3"/></symbol></svg>',
  back: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3 5 8l5 5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  search: '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="7" cy="7" r="5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="m11 11 3.5 3.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
};

// Addresses are written reversed and base64-encoded; app.js restores them. Without JavaScript the
// reader still sees "name [at] domain".
const encodeMail = m => Buffer.from([...m].reverse().join('')).toString('base64');
function mailChip(m) {
  const [u, d] = m.split('@');
  return `<span class="mail"><a class="mail-a" data-m="${encodeMail(m)}" href="#">${esc(u)}<i> [at] </i>${esc(d)}</a><button class="cp" type="button" data-m="${encodeMail(m)}" aria-label="${esc(L.copyMail)}" title="${esc(L.copyMail)}">${ICON.copy}</button></span>`;
}
const MAIL = /[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}/g;
const link = (url, text) => `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${text}</a>`;
const shortUrl = u => { const x = new URL(u); let p = x.pathname + x.search; try { p = decodeURIComponent(p); } catch { /* keep as is */ } p = p.replace(/\/$/, ''); return x.host.replace(/^www\./, '') + (p.length > 34 ? p.slice(0, 32) + '…' : p); };
function inline(s, { fr = lang === 'fr' } = {}) {
  const slots = [];
  const slot = html => `\u0000${slots.push(html) - 1}\u0000`;
  const typo = x => (fr ? frSpaces(x) : x);
  // ⟦…⟧ in a translation keeps Chinese (a name, a phrase to use as written); it is marked lang="zh".
  let v = s.replace(/⟦([^⟧]+)⟧/g, (_, zh) => slot(`<span lang="zh">${esc(zh)}</span>`));
  v = v.replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g, (_, text, url) => slot(link(url, esc(typo(text)))));
  v = v.replace(MAIL, m => slot(mailChip(m)));
  v = v.replace(/https?:\/\/[^\s<>（）()，；。、]+[^\s<>（）()，；。、.,]/g, u => slot(link(u, esc(shortUrl(u)))));
  v = esc(typo(v)).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\*(.+?)\*/g, '<em>$1</em>');
  while (/\u0000\d+\u0000/.test(v)) v = v.replace(/\u0000(\d+)\u0000/g, (_, i) => slots[+i]);
  return v;
}
const X = s => inline(T(s));
const P = s => `<p>${X(s)}</p>`;
const plain = s => T(s).replace(/ ?⟦[^⟧]+⟧/g, '').replace(/\*\*/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
const typo = s => (lang === 'fr' ? frSpaces(s) : s);
const list = (items, cls = '') => `<ul${cls ? ` class="${cls}"` : ''}>${items.map(i => `<li>${X(i)}</li>`).join('')}</ul>`;
const copyBtn = (text, label, wide) => `<button class="cp${wide ? ' cp-text' : ''}" type="button" data-copy="${esc(text)}"${wide ? '' : ` aria-label="${esc(label)}" title="${esc(label)}"`}>${ICON.copy}${wide ? `<span>${esc(label)}</span>` : ''}</button>`;
const recLink = (id, text = `${esc(L.record)} ${id}`) => `<a href="#${id}" data-open="${id}">${text}</a>`;
// Tables become rows that stack on a phone: each cell carries its column name.
function table(head, rows, cls = '') {
  const h = head.map(x => esc(typo(plain(x))));
  return `<div class="tbl ${cls}" role="table"><div class="tr th" role="row">${h.map(x => `<span role="columnheader">${x}</span>`).join('')}</div>${rows.map(r => `<div class="tr" role="row">${r.map((c, i) => `<span role="cell" data-h="${h[i]}">${typeof c === 'object' || !c.startsWith('<') ? X(c) : c}</span>`).join('')}</div>`).join('')}</div>`;
}
const section = (id, title, n, body, wide) => `<section id="${id}" class="sec${wide ? ' sec-wide' : ''}"><h2 id="${id}-h"><span class="num">${String(n).padStart(2, '0')}</span>${esc(typo(plain(title)))}</h2>\n${body}</section>`;

/* Records */
const recs = fresh.map(r => ({ ...r, group: GROUP_OF[r.id.slice(0, 2)], cityKey: RECORDS[r.id][0], kindKey: RECORDS[r.id][1] }));
const byId = Object.fromEntries(recs.map(r => [r.id, r]));
const eu = recs.filter(r => !r.id.startsWith('CN'));
const cnNew = ['CN01', 'CN02', 'CN06', 'CN09', 'CN05', 'CN03', 'CN04', 'CN07', 'CN08'].map(id => byId[id]);
const cnOld = archive[7].subs.map((sub, gi) => ({ key: GROUP_KEYS_CN[gi], records: sub.records.filter(r => !REPLACED_CN[r.id]) }));
const count = { eu: eu.length, cn: cnNew.length + cnOld.flatMap(g => g.records).length };

const summary = (id, name, p, inst, kind) => `<summary><span class="rid">${id}</span><span class="rname">${inline(name)}</span><span class="prio p${p}" title="${esc(L.priority)} ${p}">${p}</span><span class="rinst">${inline(inst)}</span><span class="rkind k-${kind}">${esc(L.kinds[kind])}</span></summary>`;
const field = (cls, label, html) => (html ? `<div class="f ${cls}"><dt>${esc(label)}</dt><dd>${html}</dd></div>` : '');
// Waves were written "1：…" by hand in part of the list.
const WAVE = { zh: ['第一波：', '第二波：', '第一波或第二波：'], en: ['First wave: ', 'Second wave: ', 'First or second wave: '], fr: ['Première vague : ', 'Deuxième vague : ', 'Première ou deuxième vague : '] };
const wave = s => T(s).replace(/^(1或2|1 or 2|1 ou 2|1|2)\s*[：:]\s*/, (_, n) => WAVE[lang][n === '1' ? 0 : n === '2' ? 1 : 2]);
const stop = s => (/[。.！!？?」）)]$/.test(s) ? s : s + (lang === 'zh' ? '。' : '.'));
const join2 = (a, b) => (lang === 'zh' ? stop(a) + b : `${stop(a)} ${b}`);
function recordHTML(r) {
  const search = lang === 'zh' ? '' : [r.name, r.org, r.city].join(' ');
  const org = `${T(r.org)}${lang === 'zh' ? '，' : ', '}${T(r.city)}`;
  return `<details class="rec" id="${r.id}" data-group="${r.group}" data-p="${r.priority}" data-kind="${r.kindKey}" data-city="${r.cityKey || 'none'}" data-s="${esc(search.replace(MAIL, '').toLowerCase())}">
${summary(r.id, T(r.name), r.priority, org, r.kindKey)}
<div class="rbody"><dl>${field('f-hi', L.f.ask, X(r.ask))}${field('f-hi f-mail', L.f.contact, `${X(r.contact)}<small>${X(r.kind)}</small>`)}${field('', L.f.verified, X(r.verified))}${field('', L.f.why, X(r.why))}${field('', L.f.role, X(r.role))}${field('', L.f.wave, inline(wave(r.wave)))}${field('f-wide', L.f.limits, inline(join2(T(r.evidence), T(r.limits))))}</dl>
<div class="rsrc"><b>${esc(L.f.sources)}</b><ol>${r.sources.map(s => `<li>${link(s.url, esc(shortUrl(s.url)))}${s.note ? `<span>${X(s.note)}</span>` : ''}</li>`).join('')}</ol></div>${r.old.length ? `<p class="rold"><b>${esc(L.f.old)}</b> ${r.old.map(id => (region === 'eu' ? recLink(id, id) : `<span>${id}</span>`)).join(' ')}</p>` : ''}
</div></details>`;
}
function archiveHTML(r, group) {
  const [city, kind] = RECORDS_CN[r.id];
  const f = Object.fromEntries(r.fields.map(x => [x.label, x.value]));
  const order = ['首次请求', '公开联系入口', '已核实身份', '匹配判断', '证据与局限'];
  const inst = T(f['机构/地区']).replace(/[。.]$/, '');
  return `<details class="rec rec-old" id="${r.id}" data-group="${group}" data-p="${r.priority}" data-kind="${kind}" data-city="${city}" data-s="${esc(lang === 'zh' ? '' : f['机构/地区'].replace(MAIL, '').toLowerCase())}">
${summary(r.id, T(r.name), r.priority, inst, kind)}
<div class="rbody"><p class="rwarn">${esc(L.archive)}</p><dl>${order.map((k, i) => field(i < 2 ? `f-hi${i ? ' f-mail' : ''}` : i === 4 ? 'f-wide' : '', L.fOld[k], X(f[k]) + (i === 1 ? `<small>${X(f['入口性质'])}</small>` : ''))).join('')}</dl>
<div class="rsrc"><b>${esc(L.f.sources)}</b><ol>${r.sources.map(s => `<li>${link(s.url, esc(shortUrl(s.url)))}</li>`).join('')}</ol></div>
</div></details>`;
}

// Name without the remarks in brackets or after a semicolon.
const shortName = r => T(r.name).replace(/\s*[（(][^）)]*[）)]/g, '').split(/[；;]/)[0].trim();

/* 1 · Who first */
function picks(def, start = 1) {
  let n = start - 1;
  return def.picks.map((batch, bi) => `<div class="batch${bi ? ' b2' : ''}"><h3>${esc(typo(plain(def.batches[bi])))}</h3><ol class="picks" start="${n + 1}">${batch.map(([id, why, ask]) => {
    const r = byId[id]; n++;
    return `<li class="pick" data-rec="${id}"><span class="pick-n">${n}</span>
<div class="pick-who"><strong>${inline(shortName(r))}</strong><span>${X(why)}</span><span class="pick-rec">${recLink(id)}</span></div>
<div class="pick-ask" data-h="${esc(plain(t.first.head.ask))}">${X(ask)}</div>
<div class="pick-entry" data-h="${esc(plain(t.first.head.entry))}">${inline(mainContact(r))}</div></li>`;
  }).join('')}</ol></div>`).join('');
}
// First address, link or phone of a record; the others are in its sheet.
const mainContact = r => (r.contact.match(MAIL) || [])[0] || (r.contact.match(/https?:\/\/[^\s（；]+/) || [])[0] || (r.contact.match(/\+?[\d][\d ]{8,}/) || [''])[0].trim();
const sFirst = n => section('first', t.first.title, n, `${P(t.first.intro)}<div class="rule">${X(t.first.goal)}</div>${picks(t.first)}${P(t.first.schools)}`, true);
const sFirstCN = n => section('first', t.first.title, n, `${P(t.firstCN.intro)}${picks(t.firstCN)}`, true);

/* 2 · Order */
const sOrder = n => section('order', t.order.title, n, `${table(t.order.head, t.order.rows, 'tbl-order')}<h3>${esc(typo(plain(t.order.findingsTitle)))}</h3><ul class="finds">${t.order.findings.map(([s, id]) => `<li>${X(s)}${id ? ` ${recLink(id, id)}` : ''}</li>`).join('')}</ul>`, true);

/* 3 · Directory */
function mapSVG(cityCount) {
  const map = maps[region];
  const dots = Object.entries(map.cities).filter(([k]) => cityCount[k]).map(([k, c]) => {
    const n = cityCount[k], r = 9 + Math.sqrt(n) * 4;
    const lx = c.side === 'l' ? c.x - r - 6 : c.side === 'r' ? c.x + r + 6 : c.x;
    const ly = c.side === 'b' ? c.y + r + 20 : c.side === 't' ? c.y - r - 8 : c.y + 6.5;
    const anchor = c.side === 'l' ? 'end' : c.side === 'r' ? 'start' : 'middle';
    return `<g class="dot" data-city="${k}" tabindex="0" role="button" aria-label="${esc(c[lang])}, ${n}"><circle cx="${c.x}" cy="${c.y}" r="${r.toFixed(1)}"/><text class="n" x="${c.x}" y="${c.y + 6}" text-anchor="middle">${n}</text><text class="lb" x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="${anchor}">${esc(c[lang])}</text></g>`;
  }).join('');
  return `<svg class="map-svg" viewBox="0 0 ${map.W} ${map.H}" role="group" aria-label="${esc(L.mapLabel)}"><image href="${region === 'eu' ? '../map.svg' : '../../map-china.svg'}" x="0" y="0" width="${map.W}" height="${map.H}"/>${dots}</svg>`;
}
function sDirectory(n) {
  const groups = region === 'eu'
    ? ['toulouse', 'france', 'belch'].map(g => ({ key: g, html: eu.filter(r => r.group === g).map(recordHTML).join('') }))
    : [{ key: 'stage', html: cnNew.map(recordHTML).join('') }, ...cnOld.map(g => ({ key: g.key, old: true, html: g.records.map(r => archiveHTML(r, g.key)).join('') }))];
  const meta = region === 'eu' ? eu.map(r => [r.cityKey, r.kindKey]) : [...cnNew.map(r => [r.cityKey, r.kindKey]), ...cnOld.flatMap(g => g.records.map(r => RECORDS_CN[r.id]))];
  const cities = {}; for (const [c] of meta) if (c) cities[c] = (cities[c] || 0) + 1;
  const noCity = meta.filter(([c]) => !c).length;
  const kinds = ['own', 'office', 'phone', 'form'].filter(k => meta.some(m => m[1] === k));
  const chips = (name, items, label) => `<div class="fl" role="group" aria-label="${esc(label)}"><span class="fl-l">${esc(label)}</span><button type="button" data-f="${name}" data-v="" aria-pressed="true">${esc(L.all)}</button>${items.map(([v, x]) => `<button type="button" data-f="${name}" data-v="${v}" aria-pressed="false">${esc(x)}</button>`).join('')}</div>`;
  const total = count[region];
  return section('directory', t.directory.title, n, `${P(region === 'eu' ? t.directory.note : t.directory.noteCN)}
<div class="dir">
<div class="dir-map"><div class="map${region === 'cn' ? ' map-cn' : ''}">${mapSVG(cities)}</div>${noCity ? `<button type="button" class="nocity" data-city="none" aria-pressed="false">${esc(L.noCity)} <b>${noCity}</b></button>` : ''}<p class="hint">${esc(typo(L.mapHint))}</p></div>
<div class="dir-list">
<form class="filters" role="search" onsubmit="return false">
<label class="q">${ICON.search}<span class="sr">${esc(L.search)}</span><input id="q" type="search" placeholder="${esc(L.search)}" autocomplete="off" spellcheck="false"></label>
${chips('group', groups.map(g => [g.key, L.groups[g.key]]), L.group)}
${chips('p', [['A', 'A'], ['B', 'B'], ['C', 'C']], L.priority)}
${chips('kind', kinds.map(k => [k, L.kinds[k]]), L.kind)}
<div class="fl-foot"><output id="shown" aria-live="polite">${esc(L.shown(total, total))}</output><span class="city-tag" hidden></span><button type="button" id="clear" hidden>${esc(L.clear)}</button><button type="button" id="toggle-all" data-open="${esc(L.openAll)}" data-close="${esc(L.closeAll)}">${esc(L.openAll)}</button></div>
</form>
<div id="records">${groups.map(g => `<div class="rgroup" data-group="${g.key}"><h3>${esc(L.groups[g.key])}${g.old ? `<span>${esc(L.archive)}</span>` : ''}</h3>${g.html}</div>`).join('')}<p class="empty" hidden>${esc(L.none)}</p></div>
</div></div>`, true);
}

/* 4 · Where to look */
const queriesHTML = (qs, l) => `<ul class="queries">${qs.map(q => `<li><code${l ? ` lang="${l}"` : ''}>${esc(q)}</code>${copyBtn(q, L.copyQuery)}</li>`).join('')}</ul>`;
const sRoutes = n => section('routes', t.routes.title, n, `${table(t.routes.head, t.routes.rows, 'tbl-routes')}<h3>${esc(plain(t.routes.qTitle))}</h3>${queriesHTML(t.routes.queries, 'fr')}${P(t.routes.qNote)}`);
function sRoutesCN(n) {
  const subs = archive[2].subs, q = subs.at(-1);
  const cards = subs.slice(0, -1).map(sub => `<div class="route"><h4>${esc(plain(sub.title).replace(/^\d+\.\s*/, ''))}</h4>${sub.blocks.map(b => P(b.text)).join('')}</div>`).join('');
  return section('routes', t.routes.title, n, `${P(t.routesCN.intro)}${P(t.routesCN.p2)}<h3>${esc(typo(plain(t.routesCN.old)))}</h3><div class="routes">${cards}</div><h3>${esc(plain(t.routes.qTitle))}</h3>${queriesHTML(q.blocks[0].lines, 'zh-CN')}${P(q.blocks[1].text)}`, true);
}

/* 5 · Plan */
function sPlan(n) {
  const start = new Date(t.plan.start + 'T12:00:00Z');
  const at = k => new Date(start.getTime() + (k - 1) * 864e5);
  const iso = k => at(k).toISOString().slice(0, 10);
  const label = k => L.day(at(k).getUTCMonth() + 1, at(k).getUTCDate());
  const steps = t.plan.weeks.map(([name, a, b, todo, note]) => `<li class="step" data-from="${iso(a)}" data-to="${iso(b)}" style="--a:${a};--b:${b}"><span class="step-d">${X(name)}<small>${esc(typo(label(a)))}–${esc(typo(label(b)))}</small></span><span class="step-bar" aria-hidden="true"></span><span class="step-t"><span class="step-a">${X(todo)}</span><span class="step-o">${X(note)}</span></span></li>`).join('');
  const days = Array.from({ length: t.plan.days }, (_, i) => `<span data-day="${iso(i + 1)}">${at(i + 1).getUTCDate()}</span>`).join('');
  const notes = region === 'eu' ? t.plan.notes : [t.plan.notes[1], ...t.plan.notesCN];
  return section('plan', t.plan.title, n, `<div class="days" aria-hidden="true">${days}</div><ol class="steps">${steps}</ol>${list(notes, 'notes')}`);
}

/* French letters, read from the outreach file */
const find = (x, from = 0) => { const i = outreach.indexOf((x.startsWith('#') ? '\n' : '') + x, from); if (i < 0) throw new Error(`outreach file: ${x}`); return i; };
const cut = (a, b) => outreach.slice(find(a) + a.length, find(b, find(a) + 1)).replace(/^[^\n]*\n/, '').trim();
const paras = s => s.split(/\n{2,}/).map(x => x.trim()).filter(Boolean);
const mdText = s => s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, a, u) => `${a} : ${u}`).replace(/ · /g, '\n').replace(/\*\*/g, '').replace(/ +\n/g, '\n');
const letterFR = (a, b) => { const p = paras(cut(a, b)).filter(x => !/^(>|使用说明)/.test(x)); const subject = p[0].replace(/^\*\*Objet\s*:\s*|\*\*$/g, ''); return { subject, body: p.slice(1) }; };
const FR = {
  short: paras(cut('## 1. ', '## 2. '))[0].replace(/\*\*/g, ''),
  long: paras(cut('## 2. ', '## 3. '))[0],
  data: paras(cut('### Informations sur les données', '## 3. ')).slice(0, 2),
  a: letterFR('## 3. ', '## 4. '), b: letterFR('## 4. ', '## 5. '), c: letterFR('## 5. ', '## 6. '), d: letterFR('## 6. ', '## 7. '), f: letterFR('## 8. ', '## 9. '),
  openings: (() => {
    const seven = cut('## 7. ', '## 8. ').split(/\n### \d+\. /).slice(1).map(x => paras(x.replace(/^[^\n]*\n/, '')).filter(y => !hasHan(y)));
    const ids = ['OC01', 'OC02', 'OC07', 'OC12', 'PF01', 'PF02', 'PF03', 'EF03'];
    const o = Object.fromEntries(ids.map((id, i) => [id, seven[i][0]])); o.OC13 = seven[3][1];
    return Object.keys(t.letters.openings).map(id => [id, o[id]]);
  })(),
  opening: cut("### Phrase d’ouverture", '### Déroulement').replace(/^«\s*|\s*»$/g, ''),
  says: cut('### Déroulement de référence', 'Pour rester à 20 minutes').split('\n').filter(l => /^\| \d/.test(l)).map(l => l.split('|')[3].trim().replace(/^«\s*|\s*»$/g, '')),
  during: cut('### Consigne pendant la tâche', 'Observer notamment').replace(/^«\s*|\s*»$/g, ''),
  closing: paras(cut('### Conclusion à prononcer', 'Le récapitulatif'))[0].replace(/^«\s*|\s*»$/g, ''),
  replies: cut('## 10. ', '## 11. ').split(/(?:^|\n)### \d+\. /).slice(1).map(x => { const p = paras(x); return [p[0].replace(/^«\s*|\s*»$/g, ''), p.slice(1).join('\n\n').replace(/^«\s*|\s*»$/g, '')]; }),
};
const tabsHTML = (defs, panels) => `<div class="tabs" role="tablist">${defs.map(([id, label], i) => `<button type="button" role="tab" id="${id}-t" aria-controls="${id}" aria-selected="${i === 0}">${esc(typo(plain(label)))}</button>`).join('')}</div><div class="letters">${panels.join('')}</div>`;
function paper(id, title, { subject, body }, l, note) {
  const text = [subject, '', ...body.flatMap(p => [mdText(p), ''])].filter((x, i) => i > 1 || x).join('\n').trim();
  const fr = { fr: l === 'fr' };
  return `<article class="letter" id="${id}" role="tabpanel" aria-labelledby="${id}-t"><header><h3 id="${id}-h" class="sr">${esc(typo(plain(title)))}</h3>${copyBtn(text, L.copyLetter, true)}</header>
<div class="paper${l === 'fr' ? '' : ' paper-zh'}" lang="${l}">${subject ? `<p class="subj">${inline((l === 'fr' ? 'Objet : ' : '主题：') + subject, fr)}</p>` : ''}${body.map(p => `<p>${p.split(/ *\n/).map(x => inline(x, fr)).join('<br>')}</p>`).join('')}</div>${note ? `<div class="letter-note">${P(note)}</div>` : ''}</article>`;
}
const sayRow = (who, text, l = 'fr') => `<li><span class="who">${who}</span><q lang="${l}">${text.split(/\n{2,}/).map(x => inline(x, { fr: l === 'fr' })).join('<br>')}</q>${copyBtn(mdText(text), L.copyLine)}</li>`;
function sLetters(n) {
  const T7 = t.letters;
  const defs = ['a', 'b', 'c', 'd', 'f'].map(k => [`tpl-${k}`, T7.tabs[k], k]);
  const openings = FR.openings.map(([id, text]) => sayRow(`${inline(shortName(byId[id]))}${recLink(id, id)}<small>${esc(typo(plain(T7.tabs[T7.openings[id]])))}${T7.openNote[id] ? `<br>${X(T7.openNote[id])}` : ''}</small>`, text)).join('');
  return section('letters', T7.title, n, `${P(T7.note)}${tabsHTML(defs, defs.map(([id, label, k]) => paper(id, label, FR[k], 'fr', k === 'f' ? T7.followNote : null)))}
<h3>${esc(typo(plain(T7.openTitle)))}</h3><ul class="lines">${openings}</ul>
<h3>${esc(typo(plain(T7.replyTitle)))}</h3><ul class="lines lines-r">${FR.replies.map(([q, a]) => sayRow(`<span lang="fr">${inline(`« ${q} »`, { fr: true })}</span>`, a)).join('')}</ul>
<h3>${esc(typo(plain(T7.introTitle)))}</h3><ul class="lines">${sayRow(esc(L.short), FR.short)}${sayRow(esc(L.long), FR.long)}${sayRow(esc(L.dataL), FR.data.join('\n\n'))}</ul>`);
}
function sLettersCN(n) {
  const C = t.lettersCN, D = t.cnDrafts;
  const defs = ['a', 'b', 'c', 'r', 'f'].map(k => [`tpl-${k}`, C.tabs[k], k]);
  return section('letters', C.title, n, `${P(C.note)}${tabsHTML(defs, defs.map(([id, label, k]) => paper(id, label, D[k], 'zh-CN', D[k].later ? C.later : k === 'f' ? C.follow : null)))}`);
}

/* 6 · Session */
function sSession(n) {
  const S = t.session, french = region === 'eu';
  const say = (text, label = L.say) => `<div class="say"><b>${esc(label)}</b><q lang="fr">${text.split(/\n{2,}/).map(x => inline(x, { fr: true })).join('<br>')}</q>${copyBtn(text, L.copyLine)}</div>`;
  const says = i => i === 0 ? say(`${FR.says[0]}\n\n${FR.says[1]}`) : say(i === 1 ? S.scene : FR.says[i]);
  const bar = S.segs.map(([a, b], i) => `<span class="s${i}" style="flex:${b - a}">${a}</span>`).join('');
  const segs = S.segs.map(([a, b, todo, note], i) => `<li class="seg s${i}"><span class="seg-t">${a}–${b} ${esc(L.min)}</span><span class="seg-a">${X(todo)}</span><span class="seg-r">${X(note)}</span>${french ? says(i) : ''}</li>`).join('');
  return section('session', S.title, n, `${P(S.hypo)}${P(french ? S.prep : S.prepCN)}${P(S.short)}
${french ? say(FR.opening, L.opening) : ''}<div class="bar" aria-hidden="true">${bar}<span class="end">30</span></div><ol class="segs">${segs}</ol>${french ? say(FR.during, L.during) + say(FR.closing, L.closing) : ''}
<div class="two"><div><h3>${esc(plain(S.qTitle))}</h3><ol class="qs">${S.questions.map(q => `<li>${X(q)}</li>`).join('')}</ol></div><div><h3>${esc(plain(S.recTitle))}</h3>${list(S.rec, 'notes')}</div></div>
<h3>${esc(typo(plain(S.goTitle)))}</h3>${list(S.go, 'notes')}${P(S.goNote)}${table(S.nextHead, S.next, 'tbl-2')}`);
}

/* 8 · Claims, 9 · Market, 10 · Old list */
function sClaims(n) {
  const C = t.claims;
  return section('claims', C.title, n, `<div class="two"><div class="pitch"><blockquote lang="fr">${C.pitchFr.map(x => inline(x, { fr: true })).join('<br>')}</blockquote>${copyBtn(C.pitchFr.join('\n'), L.copy, true)}</div><div class="pitch"><blockquote lang="zh-CN" class="zh-q">${esc(C.pitchZh)}</blockquote>${copyBtn(C.pitchZh, L.copy, true)}</div></div>${P(C.pitchNote)}
<h3>${esc(typo(plain(C.tableTitle)))}</h3>${table(C.head, C.rows, 'tbl-3')}<h3>${esc(typo(plain(C.dataTitle)))}</h3>${list(C.data, 'notes')}${P(C.dataNote)}`);
}
function sMarket(n) {
  const M = t.market;
  return section('market', M.title, n, `${table(M.head, M.rows.map(([name, a, b]) => [`<strong>${inline(name)}</strong>`, a, b]), 'tbl-3')}${P(M.note)}
<h3>${esc(typo(plain(M.nameTitle)))}</h3>${P(M.name)}<h3>${esc(typo(plain(M.numTitle)))}</h3>${table(M.numHead, M.nums, 'tbl-2')}${P(M.numNote)}`);
}
function sOld(n) {
  const O = t.old;
  const kind = r => (r.to ? 'merged' : /暂缓/.test(r.how) ? 'paused' : 'review');
  const row = r => `<li class="old" id="${r.id}"><span class="rid">${r.id}</span><div><strong>${X(r.name)}</strong><span class="old-org">${X(r.org)}</span><p>${X(r.reason)}</p><p class="old-src">${r.sources.map(u => link(u, esc(shortUrl(u)))).join('')}</p></div><div class="old-to">${r.to ? recLink(r.to, r.to) : ''}<span class="${r.checked ? 'ok' : 'no'}">${esc(plain(r.checked ? O.checked : O.unchecked))}</span></div></li>`;
  return section('old', O.title, n, `${P(O.note)}${['merged', 'review', 'paused'].map(k => { const rows = old47.filter(r => kind(r) === k); return `<details class="oldg"><summary>${esc(typo(plain(O[k])))}<b>${rows.length}</b></summary><ul>${rows.map(row).join('')}</ul></details>`; }).join('')}`);
}
function sMerge(n) {
  const tbl = archive[0].subs[2].blocks[0], head = tbl.head.map(plain);
  const card = (name, covers, order, ids) => `<div class="chain"><h4>${name}</h4><p><b>${esc(head[1])}</b> ${covers}</p><p><b>${esc(head[2])}</b> ${order}</p><p class="pick-rec">${ids.map(id => recLink(id, id)).join('')}</p></div>`;
  const chain = k => [...(CHAIN_NEW[k] || []), ...Object.entries(RECORDS_CN).filter(([, m]) => m[2] === k).map(([id]) => id)];
  const extra = CHAINS_EXTRA.map(c => card(X(c.name), X(c.covers), X(c.order), c.ids));
  return section('merge', { zh: ui.zh.merge, en: ui.en.merge, fr: ui.fr.merge }, n, `<div class="chains">${extra.slice(0, -1).join('')}${tbl.rows.map((r, i) => card(X(r[0]), X(r[1]), X(r[2]), chain(i))).join('')}${extra.at(-1)}</div>`, true);
}
const sFixes = n => section('fixes', t.oldCN, n, list(archive[8].blocks.find(b => b.t === 'ul').items, 'notes'));

const PAGES = {
  eu: { first: sFirst, order: sOrder, directory: sDirectory, routes: sRoutes, plan: sPlan, session: sSession, letters: sLetters, claims: sClaims, market: sMarket, old: sOld },
  cn: { first: sFirstCN, letters: sLettersCN, directory: sDirectory, merge: sMerge, routes: sRoutesCN, session: sSession, plan: sPlan, fixes: sFixes },
};
function page() {
  const cn = region === 'cn', root = cn ? '../../' : '../', tail = cn ? 'china/' : '';
  const url = l => `https://zhaoyang.fr${ROUTE}${l}/${tail}`;
  const title = L.title[region];
  const strings = { copied: L.copied, shown: L.shown('{n}', '{t}'), themeDark: L.themeDark, themeLight: L.themeLight, today: L.today, moved: cn ? REPLACED_CN : {} };
  const parts = Object.entries(PAGES[region]);
  return `<!doctype html>
<html lang="${HTML_LANG[lang]}" data-guide="replistage-contacts" data-locale="${lang}" data-region="${region}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="robots" content="noindex,nofollow,noarchive">
<title>${esc(typo(title))}｜zhaoyang.fr</title>
<meta name="description" content="${esc(typo(L.meta[region]))}">
<meta name="theme-color" content="#f5f2ec" media="(prefers-color-scheme: light)"><meta name="theme-color" content="#131211" media="(prefers-color-scheme: dark)">
<link rel="canonical" href="${url(lang)}">${LANGS.map(l => `<link rel="alternate" hreflang="${HREFLANG[l]}" href="${url(l)}">`).join('')}<link rel="alternate" hreflang="x-default" href="${url('en')}">
<link rel="icon" href="/guides/favicon.svg" type="image/svg+xml"><link rel="icon" href="/guides/favicon-32.png" sizes="32x32" type="image/png"><link rel="apple-touch-icon" href="/guides/apple-touch-icon.png">
<script src="/guides/theme.js?v=20260924c"></script>
<link rel="stylesheet" href="${root}style.css?v=${hash('style.css')}"><script defer src="${root}app.js?v=${hash('app.js')}"></script>
</head>
<body>${ICON.copyDef}<a class="skip" href="#main">${esc(L.skip)}</a>
<header class="top"><a class="back" href="/guides/${lang}/">${ICON.back}<span>${esc(L.back)}</span></a><span class="brand">${esc(L.brand)} <span>${esc(L.brandSub)}</span></span>
<div class="tools"><nav class="langs" aria-label="${esc(L.langs)}">${LANGS.map(l => `<a href="${root}${l}/${tail}" hreflang="${HREFLANG[l]}" lang="${l}" data-lang="${l}"${l === lang ? ' aria-current="page"' : ''}>${{ zh: '中文', en: 'EN', fr: 'FR' }[l]}</a>`).join('')}</nav><button id="theme" type="button" aria-label="${esc(L.theme)}" hidden></button></div></header>
<nav class="toc" aria-label="${esc(typo(title))}"><div>${parts.map(([id]) => `<a href="#${id}">${esc(typo(L.nav[region][id]))}</a>`).join('')}</div></nav>
<main id="main">
<header class="hero"><nav class="region" aria-label="${esc(L.regionLabel)}">${['eu', 'cn'].map(k => `<a href="${root}${lang}/${k === 'cn' ? 'china/' : ''}"${k === region ? ' aria-current="page"' : ''}>${esc(L.region[k])}<b>${count[k]}</b></a>`).join('')}</nav><h1>${esc(typo(plain(t.hero[region])))}<span class="h1-p">${esc([L.product, L.productSub].filter(Boolean).join(' / '))}</span></h1>
<div class="meta"><p class="date">${X(cn ? t.hero.dateCN : t.hero.date)}</p><p>${X(t.hero.line)}</p></div></header>
${parts.map(([, f], i) => f(i + 1)).join('\n')}
</main>
<footer class="foot"><p>${esc(typo(L.footer))}</p><p>Zhaoyang Sui · <a href="/guides/${lang}/">${esc(L.back)}</a></p></footer>
<div class="toast" role="status" aria-live="polite"></div>
<script type="application/json" id="ui">${JSON.stringify(strings)}</script>
</body></html>
`;
}

const svg = (m, css, borders) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${m.W} ${m.H}"><style>${css}</style><path class="l" d="${m.land}"/>${borders ? `<path class="b" d="${m.borders}"/>` : ''}</svg>`;
writeFileSync(join(out, 'map.svg'), svg(maps.eu, '.l{fill:#e4ded2}.b{fill:none;stroke:#bcb3a4;stroke-width:.6;stroke-linejoin:round}', true));
writeFileSync(join(out, 'map-china.svg'), svg(maps.cn, '.l{fill:#e4ded2;stroke:#bcb3a4;stroke-width:.6;stroke-linejoin:round}'));
for (lang of LANGS) for (region of ['eu', 'cn']) {
  L = ui[lang];
  const dir = join(out, lang, region === 'cn' ? 'china' : '');
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'index.html'), page());
}
writeFileSync(join(out, 'index.html'), `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><link rel="icon" href="/guides/favicon.svg" type="image/svg+xml"><title>Proscenium contacts</title><link rel="canonical" href="https://zhaoyang.fr${ROUTE}en/"><script src="/guides/entry.js"></script></head><body><a href="zh/">中文</a> · <a href="en/">English</a> · <a href="fr/">Français</a></body></html>\n`);
if (missing.size) { console.error(`missing translations: ${missing.size}`); for (const m of [...missing].slice(0, 20)) console.error('  ' + m); process.exitCode = 1; }
else console.log('built', LANGS.join(' '), count);
