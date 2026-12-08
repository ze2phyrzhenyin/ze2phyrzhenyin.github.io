// Builds public/guides/rural-ai/{zh,en,fr}/index.html, the root redirect and the two base maps.
//   node resources/rural-ai/build.mjs
// Inputs: content/{report,prompt,records,strings.zh}.json (parse.mjs), content/map.json (map.mjs),
// translate/{en,fr}.json (+ optional translate/extra.{en,fr}.json), locales.mjs.
// style.css and app.js are hand-written in the output folder.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { LANGS, HTML_LANG, HREFLANG, ui, PLACES, NETWORK_IDS, BODY, tierOf, BATCHES, BACKUPS, SECOND_FR, SECOND_EU, GERS_WEEK, PHASES, AXIS, ACTS, DEP_SHIFT } from './locales.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const repo = join(here, '../..');
const out = join(repo, 'public/guides/rural-ai');
const ROUTE = '/guides/rural-ai/';
const read = f => JSON.parse(readFileSync(join(here, f), 'utf8'));
const readOr = f => existsSync(join(here, f)) ? read(f) : {};
const report = read('content/report.json');
const prompt = read('content/prompt.json');
const records = read('content/records.json');
const map = read('content/map.json');
const tr = Object.fromEntries(['en', 'fr'].map(l => [l, { ...readOr(`translate/${l}.json`), ...readOr(`translate/extra.${l}.json`) }]));
const hasHan = s => /\p{Script=Han}/u.test(s);
const key = s => createHash('sha1').update(s).digest('hex').slice(0, 10);
const hash = f => createHash('sha1').update(readFileSync(join(out, f))).digest('hex').slice(0, 10);
const missing = new Set();

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const latinPunct = s => s.replace(/；/g, '; ').replace(/，/g, ', ').replace(/：/g, ': ').replace(/（/g, ' (').replace(/）/g, ')').replace(/。$/, '.').replace(/ {2,}/g, ' ').trim();
const frSpaces = s => s.replace(/ ([;:?!»])/g, ' $1').replace(/« /g, '« ').replace(/(\d) (€|%)/g, '$1 $2');

function T(s, lang) {
  s = (s || '').trim();
  if (lang === 'zh' || !s) return s;
  if (!hasHan(s)) return latinPunct(s);
  const v = tr[lang][key(s)];
  if (!v) { missing.add(`${lang} ${key(s)} ${s.slice(0, 40)}`); return s; }
  return v;
}

const ICON = {
  copyDef: '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><symbol id="i-copy" viewBox="0 0 16 16"><rect x="5.5" y="5.5" width="8" height="8" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M10.5 3.5v-.5A1.5 1.5 0 0 0 9 1.5H4A1.5 1.5 0 0 0 2.5 3v5A1.5 1.5 0 0 0 4 9.5h.5" fill="none" stroke="currentColor" stroke-width="1.3"/></symbol></svg>',
  copy: '<svg aria-hidden="true"><use href="#i-copy"/></svg>',
  back: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3 5 8l5 5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  search: '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="7" cy="7" r="5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="m11 11 3.5 3.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
};

// Addresses are written reversed and base64-encoded; app.js restores them.
const encodeMail = m => Buffer.from([...m].reverse().join('')).toString('base64');
let L;
function mailChip(m) {
  const [u, d] = m.split('@');
  return `<span class="mail"><a class="mail-a" data-m="${encodeMail(m)}" href="#">${esc(u)}<i> [at] </i>${esc(d)}</a><button class="cp" type="button" data-m="${encodeMail(m)}" aria-label="${esc(L.copyMail)}" title="${esc(L.copyMail)}">${ICON.copy}</button></span>`;
}
const MAIL = /[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}/g;
const hostOf = u => { try { return new URL(u).host.replace(/^www\./, ''); } catch { return u; } };
function inline(s, lang, { fr = lang === 'fr' } = {}) {
  const slots = [];
  const slot = html => `\u0000${slots.push(html) - 1}\u0000`;
  let t = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, text, url) => slot(`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(fr ? frSpaces(text) : text)}</a>`));
  t = t.replace(MAIL, m => slot(mailChip(m)));
  t = t.replace(/https?:\/\/[^\s<>（）()，；]+[^\s<>（）()，；.。,]/g, u => slot(`<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(u.replace(/^https?:\/\//, ''))}</a>`));
  if (fr) t = frSpaces(t);
  t = esc(t).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  return t.replace(/\u0000(\d+)\u0000/g, (_, i) => slots[+i]);
}
const X = (s, lang) => inline(T(s, lang), lang);
const plain = (s, lang) => T(s, lang).replace(/\*\*/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
const noNum = s => s.replace(/^\d+(\.\d+)?\.?\s*/, '').replace(/^[一二三四五六七八九十]+、\s*/, '');

function block(b, lang) {
  if (b.t === 'p') return `<p>${X(b.text, lang)}</p>`;
  if (b.t === 'ul') return `<ul>${b.items.map(i => `<li>${X(i, lang)}</li>`).join('')}</ul>`;
  if (b.t === 'ol') return `<ol>${b.items.map(i => `<li>${X(i, lang)}</li>`).join('')}</ol>`;
  if (b.t === 'table') return table(b, lang);
  if (b.t === 'cando') return `<div class="cando"><div class="can"><h4>${esc(plain(b.can.label, lang))}</h4><ul>${b.can.items.map(i => `<li>${X(i, lang)}</li>`).join('')}</ul></div><div class="cannot"><h4>${esc(plain(b.cannot.label, lang))}</h4><ul>${b.cannot.items.map(i => `<li>${X(i, lang)}</li>`).join('')}</ul></div></div>`;
  if (b.t === 'checklist') return `<div class="checklist"><h4>${esc(plain(b.label, lang))}</h4><ul>${b.items.map(i => `<li>${X(i, lang)}</li>`).join('')}</ul></div><p>${X(b.after, lang)}</p>`;
  throw new Error(b.t);
}
const blocks = (bs, lang) => bs.map(b => block(b, lang)).join('\n');
// Tables become rows that stack on a phone: each cell carries its column name.
function table(b, lang, cls = '') {
  const head = b.head.map(h => plain(h, lang));
  return `<div class="tbl ${cls}" role="table" style="--cols:${head.length}"><div class="tr th" role="row">${head.map(h => `<span role="columnheader">${esc(h)}</span>`).join('')}</div>${b.rows.map(r => `<div class="tr" role="row">${r.map((c, i) => `<span role="cell" data-h="${esc(head[i])}">${X(c, lang)}</span>`).join('')}</div>`).join('')}</div>`;
}

const R = report.sections;
const sub = (si, start) => R[si].subs.find(u => u.title.startsWith(start)) || (() => { throw new Error(`no sub ${si} ${start}`); })();
const recById = Object.fromEntries(records.map(r => [r['编号'], r]));
const bodyOf = Object.fromEntries(Object.entries(BODY).flatMap(([k, ids]) => ids.split(' ').map(id => [id, k])));
const placeOf = Object.fromEntries(Object.entries(PLACES).flatMap(([k, p]) => (p.ids || []).map(id => [id, k])));
for (const r of records) {
  const id = r['编号'];
  if (!bodyOf[id]) throw new Error(`no body kind for ${id}`);
  if (!placeOf[id] && !NETWORK_IDS.includes(id)) throw new Error(`no place for ${id}`);
}
const contactOf = r => !r['公开职业邮箱'].length ? 'noemail' : (/^未/.test(r['联系人']) || r['编号'] === 'EU07') ? 'role' : 'named';
const firstOf = r => +r['首轮顺序'] || 0;
const recLink = id => `<a class="reclink" href="#${id}" data-open="${id}">${id}</a>`;

function heading(id, title, n) {
  return `<h2 id="${id}-h"><span class="num">${String(n).padStart(2, '0')}</span>${esc(title)}</h2>`;
}
let N = 0;
const sec = (id, title, body, cls = '') => `<section id="${id}" class="sec ${cls}">${heading(id, title, ++N)}\n${body}</section>`;

// 01 · Conclusion
function sConclusion(lang) {
  const five = R[0].subs[0];
  return sec('conclusion', noNum(plain(R[0].title, lang)), `<div class="lead">${blocks(R[0].blocks, lang)}</div>
<h3>${esc(plain(five.title, lang))}</h3><ol class="five">${five.blocks[0].items.map(i => `<li>${X(i, lang)}</li>`).join('')}</ol>`);
}

// 02 · First 12
function sFirst(lang) {
  const s = sub(4, '首轮');
  const [tbl, order, backups] = s.blocks;
  const head = tbl.head.map(h => plain(h, lang));
  const rows = tbl.rows.map(r => {
    const id = r[0].match(/[（(]((?:O|FR|EU)\d+)[）)]/)[1];
    const name = T(r[0], lang).replace(/^\d+\.\s*/, '').replace(/\s*[（(](?:O|FR|EU)\d+[）)]\s*$/, '');
    const n = +r[0].match(/^(\d+)/)[1];
    return { n, html: `<li class="pick" data-rec="${id}"><span class="pick-n">${n}</span>
<div class="pick-who"><strong>${inline(name, lang)}</strong><span>${X(r[1], lang)}</span>${recLink(id)}</div>
<div class="pick-why" data-h="${esc(head[3])}">${X(r[3], lang)}</div>
<div class="pick-entry" data-h="${esc(head[2])}">${X(r[2], lang)}</div></li>` };
  });
  const batches = BATCHES.map(([a, b], i) => `<div class="batch b${i + 1}"><h3>${esc(L.batch(i + 1))}</h3><ol class="picks" start="${a}">${rows.filter(r => r.n >= a && r.n <= b).map(r => r.html).join('')}</ol></div>`).join('');
  const gers = sub(4, '一个时效');
  const strip = GERS_WEEK.map(([d, place]) => `<li data-day="${d}"><span class="gd">${+d.slice(8)}</span><span class="gp">${esc(place)}</span></li>`).join('');
  return sec('first', L.h.first, `${batches}
<div class="after-picks"><div>${block(order, lang)}${block(backups, lang)}
<p class="backup-ids">${esc(L.backups)}: ${BACKUPS.map(recLink).join(' ')}</p></div>
<aside class="gers"><h3>${esc(plain(gers.title, lang))}</h3><p class="gers-t">${esc(L.gersWeek)} · 7–11.12.2026</p><ol class="gstrip">${strip}</ol>${blocks(gers.blocks, lang)}</aside></div>`, 'sec-wide');
}

// 03 · Directory
const T_ORDER = ['occ', 'national', 'france', 'europe'];
function recordHTML(r, lang) {
  const id = r['编号'], f = L.f, first = firstOf(r);
  const mails = r['公开职业邮箱'];
  const place = [T(r['城镇与覆盖范围'], lang), T(r['地区'], lang)].filter(Boolean).join(' · ');
  const who = [T(r['联系人'], lang), T(r['职位或负责岗位'], lang)].filter(Boolean);
  const entry = [
    ...mails.map(mailChip),
    r.phone.n ? `<span class="tel"><a href="tel:${esc(r.phone.n.replace(/[^\d+]/g, ''))}">${esc(r.phone.n)}</a>${r.phone.note ? ` <small>${inline(T(r.phone.note, lang), lang)}</small>` : ''}</span>` : '',
    r['官方联系入口'] ? `<a class="site" href="${esc(r['官方联系入口'])}" target="_blank" rel="noopener noreferrer">${esc(hostOf(r['官方联系入口']))}</a>` : '',
  ].filter(Boolean).join('');
  const search = (lang === 'zh' ? '' : [r['城镇与覆盖范围'], r['地区'], r['联系人']].join(' ')).replace(MAIL, '');
  const dd = (k, v, cls = '') => v ? `<div class="f ${cls}"><dt>${esc(f[k])}</dt><dd>${v}</dd></div>` : '';
  return `<details class="rec" id="${id}" data-tier="${tierOf(id)}" data-p="${r['优先级']}" data-body="${bodyOf[id]}" data-contact="${contactOf(r)}" data-place="${placeOf[id] || 'networks'}" data-s="${esc(search.toLowerCase())}">
<summary><span class="rid">${id}</span><span class="rname">${inline(T(r['机构'], lang), lang)}</span><span class="prio p${r['优先级']}" title="${esc(L.priority)} ${r['优先级']}">${r['优先级']}</span><span class="rinst">${inline(place, lang)}</span><span class="rtags">${first ? `<span class="tfirst">${esc(L.firstRound)} ${first}</span>` : ''}<span class="tbody">${esc(L.bodies[bodyOf[id]])}</span></span></summary>
<div class="rbody">
<div class="rtop"><div class="rwho"><span class="lbl">${esc(f.who)}</span>${who.map(w => `<span>${inline(w, lang)}</span>`).join('')}</div><div class="rentry"><span class="lbl">${esc(f.entry)}</span>${entry}</div></div>
<dl>
${dd('type', esc(plain(r['机构类型'], lang)))}${dd('audience', X(r['受众'], lang))}
${dd('evidence', `${X(r['已核实证据'], lang)}<small class="when">${X(r['证据时间'], lang)}</small>`, 'f-wide')}
${dd('ask', `${X(r['合作建议'], lang)}<span class="model"><b>${esc(f.model)}</b> ${X(r['建议合作模式'], lang)}</span>`, 'f-ask')}${dd('fit', X(r['适配理由'], lang))}
${dd('confirm', X(r['待确认事项'], lang), 'f-confirm')}${dd('network', X(r['关联网络与去重'], lang))}
${dd('next', X(r['下次行动'], lang))}
</dl>
${r['法语开场'] ? `<div class="opening"><span class="lbl">${esc(f.opening)}</span><q lang="fr">${inline(r['法语开场'], lang, { fr: true })}</q><button class="cp" type="button" data-copy="${esc(r['法语开场'])}" aria-label="${esc(L.copyLine)}" title="${esc(L.copyLine)}">${ICON.copy}</button></div>` : ''}
<p class="rsrc"><b>${esc(f.sources)}</b> ${r['来源网址'].map((u, i) => `<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${i + 1} · ${esc(hostOf(u))}</a>`).join('')}<span class="chk">${esc(f.checked)} ${esc(r['核查日期'])}</span></p>
</div></details>`;
}
function mapSVG(lang, name) {
  const v = map[name];
  const k = name === 'occ' ? 1 : 0.92;
  const dots = Object.entries(v.places).map(([pk, c]) => {
    const p = PLACES[pk];
    const n = p.to ? records.filter(r => tierOf(r['编号']) === 'occ').length : p.ids.length;
    const r = (p.cluster ? 13 : 9) * k + Math.sqrt(n) * 4.2 * k;
    const side = p.side;
    const lx = side === 'l' ? c.x - r - 6 : side === 'r' ? c.x + r + 6 : c.x;
    const ly = side === 'b' ? c.y + r + 19 : side === 't' ? c.y - r - 7 : c.y + 6;
    const anchor = side === 'l' ? 'end' : side === 'r' ? 'start' : 'middle';
    const label = p.to ? `${p.name} ↗` : p.name;
    return `<g class="dot${p.cluster ? ' cluster' : ''}" ${p.to ? `data-to="${p.to}"` : `data-place="${pk}"`} tabindex="0" role="button" aria-label="${esc(p.to ? `${p.name}, ${n} · ${L.toOcc}` : `${p.name}, ${n}`)}"${p.to ? '' : ' aria-pressed="false"'}><circle cx="${c.x}" cy="${c.y}" r="${r.toFixed(1)}"/><text class="n" x="${c.x}" y="${c.y + 5.5}" text-anchor="middle">${n}</text><text class="lb" x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="${anchor}">${esc(label)}</text></g>`;
  }).join('');
  return `<svg class="map-svg" viewBox="0 0 ${v.W} ${v.H}" role="group" aria-label="${esc(L.mapLabel)}"><image href="../map-${name}.svg" x="0" y="0" width="${v.W}" height="${v.H}"/>${dots}</svg>`;
}
function sDirectory(lang) {
  const intro = R[13];
  const notes = [intro.blocks[0], intro.blocks[1], intro.subs[0].blocks[0]];
  const tierNote = { occ: [], national: intro.subs[1].blocks.slice(1), france: [], europe: intro.subs[2].blocks.slice(1) };
  const chips = (name, items, label) => `<div class="fl" role="group" aria-label="${esc(label)}"><span class="fl-l">${esc(label)}</span>${items.map(([v, t, n]) => `<button type="button" data-f="${name}" data-v="${v}" aria-pressed="false">${esc(t)}${n != null ? ` <b>${n}</b>` : ''}</button>`).join('')}</div>`;
  const count = fn => records.filter(fn).length;
  const groups = T_ORDER.map(t => `<div class="rgroup" data-tier="${t}"><h3>${esc(L.tiers[t])} <b>${count(r => tierOf(r['编号']) === t)}</b></h3>${tierNote[t].map(b => `<div class="gnote">${block(b, lang)}</div>`).join('')}${records.filter(r => tierOf(r['编号']) === t).map(r => recordHTML(r, lang)).join('')}</div>`).join('');
  return sec('directory', L.h.directory, `<details class="dir-notes"><summary>${esc(plain(intro.title, lang))}</summary>${blocks(notes, lang)}</details>
<div class="dir">
<div class="dir-map"><div class="map-tabs" role="tablist" aria-label="${esc(L.mapLabel)}">${['occ', 'fr'].map((m, i) => `<button type="button" role="tab" data-map="${m}" aria-selected="${i === 0}">${esc(L.mapTabs[m])}</button>`).join('')}</div>
${['occ', 'fr'].map((m, i) => `<div class="map" data-map="${m}"${i ? ' hidden' : ''}>${mapSVG(lang, m)}</div>`).join('')}
<button type="button" class="nocity" data-place="networks" aria-pressed="false"><span>${esc(L.networks)}</span><b>${NETWORK_IDS.length}</b></button><p class="hint">${esc(L.mapHint)}</p></div>
<div class="dir-list">
<form class="filters" role="search" onsubmit="return false">
<label class="q">${ICON.search}<span class="sr">${esc(L.search)}</span><input id="q" type="search" placeholder="${esc(L.search)}" autocomplete="off" spellcheck="false"></label>
${chips('tier', T_ORDER.map(t => [t, L.tiers[t], count(r => tierOf(r['编号']) === t)]), L.tier)}
${chips('p', ['A', 'B', 'C'].map(p => [p, p, count(r => r['优先级'] === p)]), L.priority)}
${chips('body', Object.keys(BODY).map(b => [b, L.bodies[b], count(r => bodyOf[r['编号']] === b)]), L.body)}
${chips('contact', ['named', 'role', 'noemail'].map(c => [c, L.contacts[c], count(r => contactOf(r) === c)]), L.contact)}
<div class="fl-foot"><output id="shown" aria-live="polite">${esc(L.shown(records.length, records.length))}</output><span class="place-tag" hidden></span><button type="button" id="clear" hidden>${esc(L.clear)}</button><button type="button" id="toggle-all" data-open="${esc(L.openAll)}" data-close="${esc(L.closeAll)}">${esc(L.openAll)}</button></div>
</form>
<div id="records">${groups}<p class="empty" hidden>${esc(L.none)}</p></div>
</div></div>`, 'sec-wide');
}

// 04 · Feasibility
function sFeasibility(lang) {
  const [s1, s2, s3] = R[2].subs;
  const t = s2.blocks[0];
  const head = t.head.map(h => plain(h, lang));
  const hyp = t.rows.map((r, i) => `<li class="hyp"><span class="hyp-n">H${i + 1}</span><div class="hyp-q">${X(r[0], lang)}</div><div class="hyp-e" data-h="${esc(head[1])}">${X(r[1], lang)}</div><div class="hyp-v" data-h="${esc(head[2])}">${X(r[2], lang)}</div></li>`).join('');
  return sec('feasibility', noNum(plain(R[2].title, lang)), `<h3>${esc(noNum(plain(s1.title, lang)))}</h3>${blocks(s1.blocks, lang)}
<h3>${esc(noNum(plain(s2.title, lang)))}</h3><ol class="hyps">${hyp}</ol>
<h3>${esc(noNum(plain(s3.title, lang)))}</h3>${blocks(s3.blocks, lang)}`);
}

// 05 · Whom to contact
function sWhom(lang) {
  const [p0, t, p1] = R[3].blocks;
  const head = t.head.map(h => plain(h, lang));
  const cards = t.rows.map(r => `<li class="chan"><h4>${X(r[0], lang)}</h4><dl><div><dt>${esc(head[1])}</dt><dd>${X(r[1], lang)}</dd></div><div><dt>${esc(head[2])}</dt><dd>${X(r[2], lang)}</dd></div><div class="chan-ask"><dt>${esc(head[3])}</dt><dd>${X(r[3], lang)}</dd></div></dl></li>`).join('');
  const warm = sub(4, '你的现有人脉');
  return sec('whom', noNum(plain(R[3].title, lang)), `${block(p0, lang)}<ul class="chans">${cards}</ul>${block(p1, lang)}
<h3>${esc(plain(warm.title, lang))}</h3>${blocks(warm.blocks, lang)}`);
}

// 06 · Regions and second round
function secondList(tbl, ids, lang) {
  const head = tbl.head.map(h => plain(h, lang));
  return `<ol class="second">${tbl.rows.map((r, i) => `<li><div class="sec-who"><strong>${X(r[0], lang)}</strong>${recLink(ids[i])}</div><div class="sec-entry" data-h="${esc(head[1])}">${X(r[1], lang)}</div><div class="sec-why" data-h="${esc(head[2])}">${X(r[2], lang)}</div></li>`).join('')}</ol>`;
}
function sRegions(lang) {
  const fr = sub(4, '法国其他地区'), eu = sub(4, '欧洲');
  return sec('regions', L.h.regions, `${blocks(R[4].blocks, lang)}
<h3>${esc(plain(fr.title, lang))}</h3>${secondList(fr.blocks[0], SECOND_FR, lang)}${blocks(fr.blocks.slice(1), lang)}
<h3>${esc(plain(eu.title, lang))}</h3>${secondList(eu.blocks[0], SECOND_EU, lang)}${blocks(eu.blocks.slice(1), lang)} <p class="backup-ids">${recLink('EU09')}</p>`);
}

// 07 · Courses
function sCourses(lang) {
  const [p0, t, p1, p2] = R[5].blocks;
  const head = t.head.map(h => plain(h, lang));
  const cards = t.rows.map(r => `<li class="aud"><span class="aud-who">${X(r[0], lang)}</span><h4 lang="fr">${inline(r[1], lang, { fr: true })}</h4><p class="aud-size">${X(r[2], lang)}</p><dl><div><dt>${esc(head[3])}</dt><dd>${X(r[3], lang)}</dd></div><div><dt>${esc(head[4])}</dt><dd>${X(r[4], lang)}</dd></div></dl></li>`).join('');
  const ag = R[5].subs[0], site = R[5].subs[1];
  const at = ag.blocks[0];
  const ah = at.head.map(h => plain(h, lang));
  const seg = at.rows.map((r, i) => { const [a, b] = r[0].match(/\d+/g).map(Number); return { a, b, r, i }; });
  const bar = seg.map(({ a, b, i }) => `<span class="s${i}" style="flex:${b - a}">${a}</span>`).join('');
  const segs = seg.map(({ a, b, r, i }) => `<li class="seg s${i}"><span class="seg-t">${a}–${b}</span><span class="seg-a">${X(r[1], lang)}</span><span class="seg-r" data-h="${esc(ah[2])}">${X(r[2], lang)}</span></li>`).join('');
  return sec('courses', noNum(plain(R[5].title, lang)), `${block(p0, lang)}<ul class="auds">${cards}</ul>${block(p1, lang)}${block(p2, lang)}
<h3>${esc(plain(ag.title, lang))}</h3><div class="bar" aria-hidden="true">${bar}</div><ol class="segs">${segs}</ol>
<h3>${esc(plain(site.title, lang))}</h3>${blocks(site.blocks, lang)}`);
}

// 08 · Money
function priceAxis(lang) {
  const P = L.prices, max = 1000;
  const pos = v => (v / max * 100).toFixed(1) + '%';
  const band = (a, b, label, cls) => `<div class="pband ${cls}"><span class="pbar" style="left:${pos(a)};width:${((b - a) / max * 100).toFixed(1)}%"></span><span class="plabel" style="left:${pos(a)}"><b>${a}–${b} €</b> ${esc(label)}</span></div>`;
  const point = (v, label, cls) => `<div class="pband ${cls}"><span class="ppt" style="left:${pos(v)}"></span><span class="plabel" style="left:${pos(v)}"><b>${v} €</b> ${esc(label)}</span></div>`;
  const ticks = [0, 200, 400, 600, 800, 1000].map(v => `<span style="left:${pos(v)}">${v}</span>`).join('');
  return `<figure class="prices"><figcaption>${esc(P.title)}</figcaption>${point(200, P.cafe, 'p-ref')}${band(350, 600, P.small, 'p-small')}${point(450, P.assume, 'p-assume')}${band(600, 900, P.half, 'p-half')}<div class="pticks">${ticks}</div><p class="pnote">${esc(P.note)}</p></figure>`;
}
function sMoney(lang) {
  const b = R[6].blocks;
  const cost = R[6].subs[0], fund = R[6].subs[1];
  const [cp0, ct, cp1, cp2] = cost.blocks;
  const head = ct.head.map(h => plain(h, lang));
  const maxH = Math.max(...ct.rows.map(r => +r[1].match(/＝([\d.]+)h/)[1]));
  const cards = ct.rows.map(r => {
    const parts = [...r[1].matchAll(/(备课|协调|交通|准备|授课|跟进)([\d.]+)h/g)].map(m => [m[1], +m[2]]);
    const total = +r[1].match(/＝([\d.]+)h/)[1];
    const res = r[4].match(/＝([－-]?\d+)€/)[1].replace('－', '−');
    const neg = res.startsWith('−');
    const segs = parts.map(([a, h]) => `<span class="h-${ACTS.indexOf(a)}" style="flex:${h}" title="${esc(L.acts[a])} ${h} h">${h >= 1 ? h : ''}</span>`).join('');
    return `<li class="scen"><h4>${X(r[0], lang)}</h4><div class="hbar" style="width:${(total / maxH * 100).toFixed(1)}%">${segs}</div><p class="htotal">${total} ${esc(L.hours)}</p>
<div class="res ${neg ? 'neg' : 'pos'}"><span class="lbl">${esc(L.result)}</span><b>${res} €</b></div>
<dl><div><dt>${esc(head[1])}</dt><dd>${X(r[1], lang)}</dd></div><div><dt>${esc(head[2])}</dt><dd>${X(r[2], lang)}</dd></div><div><dt>${esc(head[3])}</dt><dd>${X(r[3], lang)}</dd></div><div><dt>${esc(head[4])}</dt><dd>${X(r[4], lang)}</dd></div></dl></li>`;
  }).join('');
  const legend = ACTS.map((a, i) => `<span><i class="h-${i}"></i>${esc(L.acts[a])}</span>`).join('');
  return sec('money', noNum(plain(R[6].title, lang)), `${block(b[0], lang)}${block(b[1], lang)}${priceAxis(lang)}${block(b[2], lang)}${block(b[3], lang)}
<h3>${esc(plain(cost.title, lang))}</h3>${block(cp0, lang)}<div class="hlegend">${legend}</div><ol class="scens">${cards}</ol>${block(cp1, lang)}${block(cp2, lang)}
<h3>${esc(plain(fund.title, lang))}</h3>${blocks(fund.blocks, lang)}`);
}

// 09 · Rules
function sRules(lang) {
  return sec('rules', noNum(plain(R[7].title, lang)), `<div class="rules">${R[7].subs.map((u, i) => `<article class="rule-c"><span class="rule-n">${i + 1}</span><h3>${esc(plain(u.title, lang))}</h3>${blocks(u.blocks, lang)}</article>`).join('')}</div>`);
}

// 10 · Contact flow and plan
function sPlan(lang) {
  const flow = R[8], plan = R[9];
  const [t, p] = plan.blocks;
  const head = t.head.map(h => plain(h, lang));
  const [a0, a1] = AXIS.map(d => Date.parse(d));
  const pct = d => ((Date.parse(d) - a0) / (a1 - a0) * 100).toFixed(2);
  const monthStarts = ['2026-12-01', '2027-01-01', '2027-02-01', '2027-03-01'];
  const months = monthStarts.map((d, i) => `<span style="left:${pct(d)}%">${esc(L.months[i])}<small>${d.slice(0, 4)}</small></span>`).join('');
  const rows = t.rows.map((r, i) => {
    const [from, to] = PHASES[i];
    const end = new Date(Date.parse(to) + 864e5).toISOString().slice(0, 10);
    return `<li class="ph" data-from="${from}" data-to="${to}"><div class="ph-h"><span class="ph-n">${i + 1}</span><strong>${X(r[0], lang)}</strong><span class="ph-when">${X(r[1], lang)}</span></div>
<div class="ph-track"><span class="ph-bar" style="left:${pct(from)}%;width:${(pct(end) - pct(from)).toFixed(2)}%"></span></div>
<div class="ph-t"><div data-h="${esc(head[2])}">${X(r[2], lang)}</div><div class="ph-gate" data-h="${esc(head[3])}">${X(r[3], lang)}</div></div></li>`;
  }).join('');
  return sec('plan', noNum(plain(flow.title, lang)), `${blocks(flow.blocks, lang)}
<h3>${esc(noNum(plain(plan.title, lang)))}</h3><div class="gantt" data-a="${AXIS[0]}" data-b="${AXIS[1]}"><div class="months">${months}<i class="today-line" hidden></i></div><ol class="phs">${rows}</ol></div>${block(p, lang)}
${plan.subs.map(u => `<h3>${esc(plain(u.title, lang))}</h3>${blocks(u.blocks, lang)}`).join('')}`);
}

// 11 · French materials (kept in French on every page)
function paper(paras, lang, extra = '') {
  const copyText = paras.map(t => t.replace(/\*\*/g, '').replace(/^Objet\s*:\s*/, '')).join('\n\n');
  return `<div class="paper" lang="fr"><button class="cp cp-text" type="button" data-copy="${esc(copyText)}">${ICON.copy}<span>${esc(L.copyLetter)}</span></button>${paras.map((t, i) => `<p${i === 0 && /^\*\*/.test(t) ? ' class="subj"' : ''}>${inline(t, lang, { fr: true })}</p>`).join('')}${extra}</div>`;
}
function tabset(name, items, lang) {
  return `<div class="tabset" data-tabs="${name}"><div class="tabs" role="tablist">${items.map(([id, label], i) => `<button type="button" role="tab" id="${id}-t" aria-controls="${id}" aria-selected="${i === 0}">${esc(label)}</button>`).join('')}</div>
${items.map(([id, , html], i) => `<div class="panel" id="${id}" role="tabpanel" aria-labelledby="${id}-t"${i ? ' hidden' : ''}>${html}</div>`).join('')}</div>`;
}
function sMaterials(lang) {
  const M = L.matTabs;
  const [l1, l2, l3, l4] = R[10].subs;
  const letter = u => paper(u.blocks.map(b => b.text).filter(t => !hasHan(t)), lang);
  const notes4 = l4.blocks.map(b => b.text).filter(hasHan);
  const phoneFr = notes4[0].match(/“([^”]+)”/)[1];
  const phone = `<div class="phone"><q lang="fr">${inline(phoneFr, lang, { fr: true })}</q><button class="cp cp-text" type="button" data-copy="${esc(phoneFr)}">${ICON.copy}<span>${esc(L.copyLine)}</span></button></div>${notes4.slice(1).map(t => `<p class="mnote">${X(t, lang)}</p>`).join('')}`;
  const first = tabset('mails', [['m-a', M.a, letter(l1)], ['m-b', M.b, letter(l2)], ['m-c', M.c, letter(l3)], ['m-f', M.f, letter(l4)], ['m-p', M.p, phone]], lang);
  const [brief, q6, fb, hand] = R[11].subs;
  const qs = q6.blocks[0].items;
  const qHTML = `<div class="paper" lang="fr"><button class="cp cp-text" type="button" data-copy="${esc(qs.map((q, i) => `${i + 1}. ${q}`).join('\n'))}">${ICON.copy}<span>${esc(L.copyList)}</span></button><ol>${qs.map(q => `<li>${inline(q, lang, { fr: true })}</li>`).join('')}</ol></div>`;
  const second = tabset('host', [['h-brief', M.brief, paper(brief.blocks.map(b => b.text), lang)], ['h-q6', M.q6, qHTML], ['h-hand', M.handout, paper(hand.blocks.map(b => b.text), lang)]], lang);
  return sec('materials', noNum(plain(R[10].title, lang)), `${blocks(R[10].blocks, lang)}${first}
<h3>${esc(noNum(plain(R[11].title, lang)))}</h3>${second}
<h3>${esc(plain(fb.title, lang))}</h3>${blocks(fb.blocks, lang)}`);
}

// 12 · Failure modes, 13 · Decision, 14 · Method + prompt
function sRisks(lang) {
  const t = R[12].blocks[0];
  const head = t.head.map(h => plain(h, lang));
  return sec('risks', noNum(plain(R[12].title, lang)), `<ol class="risks">${t.rows.map(r => `<li><h4>${X(r[0], lang)}</h4><div data-h="${esc(head[1])}">${X(r[1], lang)}</div><div class="risk-fix" data-h="${esc(head[2])}">${X(r[2], lang)}</div></li>`).join('')}</ol>`);
}
function sDecision(lang) {
  return sec('decision', noNum(plain(R[14].title, lang)), `<div class="decision">${blocks(R[14].blocks, lang)}</div>`);
}
function sMethod(lang) {
  const P = prompt.sections.map(s => `<h4>${esc(plain(s.title, lang))}</h4>${blocks(s.blocks, lang)}${s.subs.map(u => `<h5>${esc(plain(u.title, lang))}</h5>${blocks(u.blocks, lang)}`).join('')}`).join('');
  return sec('method', noNum(plain(R[1].title, lang)), `${blocks(R[1].blocks, lang)}
<details class="prompt"><summary>${esc(L.promptTitle)}</summary><p class="pnote">${esc(L.promptNote)}</p><div class="prompt-b"><h3>${esc(plain(prompt.title, lang))}</h3>${P}</div></details>
<p class="pnote">${esc(L.sourcesNote)}</p>`);
}

function figures(lang) {
  const F = L.figures;
  const c = t => records.filter(r => tierOf(r['编号']) === t).length;
  const items = [[records.length, F.entries, 'big'], [records.filter(firstOf).length, F.first, 'big'], [records.filter(r => r['优先级'] === 'A').length, F.a], [c('occ'), F.occ], [c('france'), F.france], [c('national'), F.national], [c('europe'), F.europe]];
  return `<ul class="figs">${items.map(([n, l, cls]) => `<li class="${cls || ''}"><b>${n}</b><span>${esc(l)}</span></li>`).join('')}</ul>`;
}

function page(lang) {
  L = ui[lang]; N = 0;
  const alt = LANGS.map(l => `<link rel="alternate" hreflang="${HREFLANG[l]}" href="https://zhaoyang.fr${ROUTE}${l}/">`).join('') + `<link rel="alternate" hreflang="x-default" href="https://zhaoyang.fr${ROUTE}en/">`;
  const navOrder = ['conclusion', 'first', 'directory', 'feasibility', 'whom', 'regions', 'courses', 'money', 'rules', 'plan', 'materials', 'risks', 'decision', 'method'];
  const strings = { copied: L.copied, shown: L.shown(1001, 1002).replace('1001', '{n}').replace('1002', '{t}'), themeDark: L.themeDark, themeLight: L.themeLight, today: L.today, past: L.past };
  const body = [sConclusion, sFirst, sDirectory, sFeasibility, sWhom, sRegions, sCourses, sMoney, sRules, sPlan, sMaterials, sRisks, sDecision, sMethod].map(f => f(lang)).join('\n');
  return `<!doctype html>
<html lang="${HTML_LANG[lang]}" data-guide="rural-ai" data-locale="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="robots" content="noindex,nofollow,noarchive">
<title>${esc(L.pageTitle)}｜zhaoyang.fr</title>
<meta name="description" content="${esc(L.metaDescription)}">
<meta name="theme-color" content="#f3f1ea" media="(prefers-color-scheme: light)"><meta name="theme-color" content="#121412" media="(prefers-color-scheme: dark)">
<link rel="canonical" href="https://zhaoyang.fr${ROUTE}${lang}/">${alt}
<link rel="icon" href="/guides/favicon.svg" type="image/svg+xml"><link rel="icon" href="/guides/favicon-32.png" sizes="32x32" type="image/png"><link rel="apple-touch-icon" href="/guides/apple-touch-icon.png">
<script src="/guides/theme.js?v=20260924c"></script>
<link rel="stylesheet" href="../style.css?v=${hash('style.css')}"><script defer src="../app.js?v=${hash('app.js')}"></script>
</head>
<body>${ICON.copyDef}<a class="skip" href="#main">${esc(L.skip)}</a>
<header class="top"><a class="back" href="/guides/${lang}/">${ICON.back}<span>${esc(L.back)}</span></a><span class="brand">${esc(L.brand)} <span>${esc(L.brandSub)}</span></span>
<div class="tools"><nav class="langs" aria-label="${esc(L.langs)}">${LANGS.map(l => `<a href="../${l}/" hreflang="${HREFLANG[l]}" lang="${l}"${l === lang ? ' aria-current="page"' : ''}>${{ zh: '中文', en: 'EN', fr: 'FR' }[l]}</a>`).join('')}</nav><button id="theme" type="button" aria-label="${esc(L.theme)}" hidden></button></div></header>
<nav class="toc" aria-label="${esc(L.pageTitle)}"><div>${navOrder.map(id => `<a href="#${id}">${esc(L.nav[id])}</a>`).join('')}</div></nav>
<main id="main">
<header class="hero"><h1>${inline(T(report.title, lang), lang)}</h1>
<div class="meta"><p class="for">${X(report.sub, lang)}</p><p>${X(report.lead[0].text, lang)}</p></div>${figures(lang)}</header>
${body}
</main>
<footer class="foot"><p>${esc(L.footer)}</p><p>${esc(L.sourcesNote)}</p><p><a href="/guides/${lang}/">${esc(L.back)}</a></p></footer>
<div class="toast" role="status" aria-live="polite"></div>
<script type="application/json" id="ui">${JSON.stringify(strings)}</script>
</body></html>
`;
}

function baseSVG(name) {
  const v = map[name];
  const labels = (v.labels || []).map(l => ({ ...l, x: l.x + (DEP_SHIFT[l.t]?.[0] || 0), y: l.y + (DEP_SHIFT[l.t]?.[1] || 0) })).map(l => `<text x="${l.x}" y="${l.y}" class="${l.occ ? 'dl' : 'dl o'}">${esc(l.t)}</text>`).join('');
  const style = `.s{fill:#dfe3dc}.f{fill:#f4f1e8}.o{fill:#fbfaf5}.d{fill:none;stroke:#c9c3b3;stroke-width:.7;stroke-linejoin:round}.b{fill:none;stroke:#aaa290;stroke-width:.9;stroke-linejoin:round}.r{fill:none;stroke:#5b7a5a;stroke-width:1.6;stroke-linejoin:round}text.dl{font:600 13px -apple-system,Segoe UI,Helvetica,Arial,sans-serif;fill:#8f8977;text-anchor:middle;letter-spacing:.02em}text.dl.o{fill:#b5af9e;font-weight:500}`;
  const layers = name === 'occ'
    ? `<defs><path id="a" d="${v.dep}"/><path id="o" d="${v.occ}"/></defs><path class="s" d="${v.others}"/><use href="#a" class="f"/><use href="#o" class="o"/><use href="#a" class="d"/><path class="b" d="${v.borders}"/><use href="#o" class="r"/>${labels}`
    : `<defs><path id="a" d="${v.reg}"/><path id="o" d="${v.occ}"/></defs><path class="s" d="${v.others}"/><use href="#a" class="f"/><use href="#o" class="o"/><use href="#a" class="d"/><path class="b" d="${v.borders}"/><use href="#o" class="r"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${v.W} ${v.H}"><style>${style}</style>${layers}</svg>`;
}

mkdirSync(out, { recursive: true });
for (const m of ['occ', 'fr']) writeFileSync(join(out, `map-${m}.svg`), baseSVG(m));
for (const lang of LANGS) {
  mkdirSync(join(out, lang), { recursive: true });
  writeFileSync(join(out, lang, 'index.html'), page(lang));
}
writeFileSync(join(out, 'index.html'), `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><link rel="icon" href="/guides/favicon.svg" type="image/svg+xml"><title>AI for small towns and rural France</title><link rel="canonical" href="https://zhaoyang.fr${ROUTE}en/"><script src="/guides/entry.js"></script></head><body><a href="zh/">中文</a> · <a href="en/">English</a> · <a href="fr/">Français</a></body></html>\n`);
if (missing.size) { console.error(`missing translations: ${missing.size}`); for (const m of [...missing].slice(0, 12)) console.error('  ' + m); process.exitCode = 1; }
else console.log('built', LANGS.join(' '));
