// Builds zhaoyang.fr/guides/ophthalmology-phd/{zh,en,fr}/ from data.zh.mjs + i18n/*.json.
// node resources/ophthalmology-phd/build.mjs [--stamp]
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import zhData from './data.zh.mjs';

const here = new URL('./', import.meta.url);
const root = new URL('../../', import.meta.url);
const out = new URL('public/guides/ophthalmology-phd/', root);
const ROUTE = '/guides/ophthalmology-phd/';
const ORIGIN = 'https://zhaoyang.fr';
const LANGS = ['zh', 'en', 'fr'];
const HTML_LANG = { zh: 'zh-CN', en: 'en', fr: 'fr' };
const DATE_LOCALE = { zh: 'zh-CN', en: 'en-GB', fr: 'fr-FR' };
const HREFLANG = { zh: 'zh-Hans', en: 'en', fr: 'fr' };
const LANG_LABEL = { zh: '中文', en: 'English', fr: 'Français' };

const version = JSON.parse(readFileSync(new URL('version.json', here)));
const stamp = process.argv.includes('--stamp') ? new Date().toISOString().replace(/[-:]/g, '').slice(0, 13) : version.stamp;
if (process.argv.includes('--stamp')) { version.stamp = stamp; writeFileSync(new URL('version.json', here), JSON.stringify(version, null, 1) + '\n'); }

// Land mask shared with the guides hub globe.
const hub = readFileSync(new URL('public/guides/hub/hub.js', root), 'utf8');
const LAND = hub.match(/const LAND = '([^']*)'/)[1];

const css = readFileSync(new URL('app.css', here), 'utf8');
const js = readFileSync(new URL('app.js', here), 'utf8');
const assetHash = createHash('sha1').update(css + js).digest('hex').slice(0, 8);

const load = lang => lang === 'zh' ? zhData : JSON.parse(readFileSync(new URL(`i18n/data.${lang}.json`, here)));
const loadSources = lang => JSON.parse(readFileSync(existsSync(new URL(`i18n/sources.${lang}.json`, here)) ? new URL(`i18n/sources.${lang}.json`, here) : new URL('sources.base.json', here)));

const esc = v => String(v ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const attr = esc;
const fill = (t, o) => t.replace(/\{(\w+)\}/g, (_, k) => o[k] ?? '');

// Places on the globe: [lon, lat].
const PLACES = {
  wuhan: [114.36, 30.52], auckland: [174.77, -36.85], dunedin: [170.50, -45.87], edinburgh: [-3.19, 55.95],
  bradford: [-1.75, 53.79], sydney: [151.11, -33.77], munich: [11.58, 48.14], birmingham: [-86.80, 33.50]
};

function fmtDate(iso, lang, opts = { year: 'numeric', month: 'long', day: 'numeric' }) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return iso;
  const d = new Date(iso + 'T12:00:00Z');
  if (lang === 'zh') return `${d.getUTCFullYear()} 年 ${d.getUTCMonth() + 1} 月 ${d.getUTCDate()} 日`;
  return new Intl.DateTimeFormat(DATE_LOCALE[lang], { ...opts, timeZone: 'UTC' }).format(d);
}
function shortDate(iso, lang) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return iso;
  const d = new Date(iso + 'T12:00:00Z');
  if (lang === 'zh') return `${d.getUTCMonth() + 1} 月 ${d.getUTCDate()} 日`;
  return new Intl.DateTimeFormat(DATE_LOCALE[lang], { month: 'short', day: 'numeric', timeZone: 'UTC' }).format(d);
}

function build(lang) {
  const d = load(lang);
  const u = d.ui;
  const sources = loadSources(lang);
  const srcIds = new Set(sources.map(s => s.id));
  const routeById = Object.fromEntries(d.routes.map(r => [r.id, r]));

  const srcChips = list => (list && list.length) ? `<span class="srcs">${list.map(id => {
    if (!srcIds.has(id)) throw new Error(`unknown source ${id}`);
    return `<a class="src" href="#s-${id}" data-src="${id}">${id}</a>`;
  }).join('')}</span>` : '';
  const p = (text, src) => `<p>${esc(text)}${src ? ' ' + srcChips(src) : ''}</p>`;
  const mark = text => esc(text).replace(/\[[^\[\]\n]*\]/g, m => `<mark>${m}</mark>`);
  const table = (cols, rows, cls = '') => `<div class="tbl-wrap"><table class="tbl ${cls}"><thead><tr>${cols.map(c => `<th scope="col">${esc(c)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => i === 0 ? `<th scope="row">${esc(c)}</th>` : `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  const copyBtn = (text, label = u.copy) => `<button type="button" class="copy" data-copy="${attr(text)}" data-done="${attr(u.copied)}"><span>${esc(label)}</span></button>`;
  const tierBadge = k => `<span class="tier tier-${k}" title="${attr(d.tiers.find(t => t.k === k)?.name)}">${esc(k)}</span>`;

  const cCount = d.routes.reduce((m, r) => (m[r.country] = (m[r.country] || 0) + 1, m), {});
  /* ---------- Timeline ---------- */
  const tl = d.timeline;
  const [a0, a1] = tl.axis.map(x => Date.parse(x + 'T00:00:00Z'));
  const pos = iso => ((Date.parse(iso + 'T12:00:00Z') - a0) / (a1 - a0) * 100).toFixed(3);
  const months = [];
  for (let y = 2026, m = 11; ; m++) {
    if (m > 11) { m = 0; y++; }
    const iso = `${y}-${String(m + 1).padStart(2, '0')}-01`;
    if (Date.parse(iso) > a1) break;
    if (Date.parse(iso) >= a0) months.push({ iso, y, m });
  }
  const monthName = (y, m) => lang === 'zh' ? `${m + 1} 月` : new Intl.DateTimeFormat(DATE_LOCALE[lang], { month: 'short', timeZone: 'UTC' }).format(new Date(Date.UTC(y, m, 15)));
  const tlRows = tl.rows.map(r => {
    const bars = r.intake.map(([s, e]) => {
      const left = pos(s), width = Math.max(0.55, pos(e) - pos(s));
      return `<span class="tl-intake${r.intakeUncertain ? ' is-uncertain' : ''}${r.intakeOpen ? ' is-open' : ''}" style="left:${left}%;width:${width.toFixed(3)}%"></span>`;
    }).join('');
    const link = r.intake.length ? `<span class="tl-link" style="left:${pos(r.deadline)}%;width:${(pos(r.intake[0][0]) - pos(r.deadline)).toFixed(3)}%"></span>` : '';
    return `<li class="tl-row${r.uncertain ? ' is-uncertain' : ''}" data-row="${r.id}" data-deadline="${r.deadline}" data-routes="${r.routes.join(' ')}" tabindex="0">
<div class="tl-label"><b>${esc(r.label)}</b><span class="tl-when"><time datetime="${r.deadline}">${esc(fmtDate(r.deadline, lang))}</time>${r.time ? ` · ${esc(r.time)}` : ''}</span><span class="tl-intake-text">${esc(r.intakeLabel)}</span>${r.note ? `<span class="tl-note">${esc(r.note)}</span>` : ''}<span class="tl-count" data-count></span></div>
<div class="tl-track" aria-hidden="true">${link}${bars}<span class="tl-dot" style="left:${pos(r.deadline)}%"></span></div>
</li>`;
  }).join('\n');
  const timelineHTML = `<section class="sec" id="timeline" aria-labelledby="h-timeline">
<h2 id="h-timeline">${esc(tl.title)}</h2>
<div class="tl" data-a0="${tl.axis[0]}" data-a1="${tl.axis[1]}">
<div class="tl-axis" aria-hidden="true">${months.map(m => `<span class="tl-month${m.m === 0 ? ' is-year' : m.m % 3 === 0 ? ' is-q' : ''}" style="left:${pos(m.iso)}%">${m.m === 0 ? `<b>${m.y}</b>` : esc(monthName(m.y, m.m))}</span>`).join('')}</div>
<ol class="tl-rows">${tlRows}</ol>
<div class="tl-today" aria-hidden="true"><span>${esc(u.today)}</span></div>
<div class="tl-hover" aria-hidden="true"><span></span></div>
<p class="tl-legend" aria-hidden="true"><span class="lg-dot"></span>${esc(tl.legendDeadline)}<span class="lg-bar"></span>${esc(tl.legendIntake)}<span class="lg-today"></span>${esc(tl.legendToday)}</p>
</div>
<div class="cols">
<div class="col-notes"><ul class="notes">${tl.notes.map(n => `<li>${esc(n.text)} ${srcChips(n.src)}</li>`).join('')}</ul></div>
<div class="col-decide"><h3>${esc(tl.decide.title)}</h3>
<div class="decide">${['near', 'later'].map(k => `<div class="decide-col decide-${k}"><h4>${esc(tl.decide[k].title)}</h4><ul>${tl.decide[k].items.map(i => `<li>${esc(i)}</li>`).join('')}</ul><p>${esc(tl.decide[k].then)}</p></div>`).join('')}</div></div>
</div>
</section>`;

  /* ---------- Findings ---------- */
  const findingsHTML = `<section class="sec sec-findings" aria-labelledby="h-findings"><h2 id="h-findings">${esc(u.findings)}</h2>
<ol class="findings">${d.findings.map((f, i) => {
    const href = f.route ? `#r-${f.route}` : f.timeline ? `#timeline` : `#${f.section}`;
    return `<li><a class="finding" href="${href}"${f.timeline ? ` data-row="${f.timeline}"` : ''}><span class="f-n">${i + 1}</span><h3>${esc(f.title)}</h3><p>${esc(f.text)}</p></a>${srcChips(f.src)}</li>`;
  }).join('')}</ol></section>`;

  /* ---------- Routes ---------- */
  const countBy = key => d.routes.reduce((m, r) => (m[r[key]] = (m[r[key]] || 0) + 1, m), {});
  const tCount = countBy('tier');
  const interestOf = id => d.interests.filter(i => i.routes.includes(id)).map(i => i.id);

  function routeCard(r) {
    const deadline = r.deadline ? `<span class="r-deadline" data-deadline="${r.deadline.date}"${r.deadline.uncertain ? ' data-uncertain' : ''}><span class="r-k">${esc(u.deadline)}</span> <time datetime="${r.deadline.date}">${esc(fmtDate(r.deadline.date, lang))}</time>${r.deadline.time ? ` ${esc(r.deadline.time)}` : ''}<span class="r-days" data-count></span></span>` : `<span class="r-deadline is-none">${esc(u.noDeadline)}</span>`;
    const head = r.title && r.title !== r.name ? `<p class="r-title">${esc(r.title)}</p>` : '';
    const emails = r.contact.map(c => c.email ? `<li><a href="mailto:${attr(c.email)}">${esc(c.email)}</a> ${copyBtn(c.email, u.copyEmail)}<span class="c-note">${esc(c.note)}</span></li>` : `<li><span class="c-note">${esc(c.note)}</span></li>`).join('');
    const block = (title, body, cls = '') => body ? `<section class="r-block ${cls}"><h4>${esc(title)}</h4>${body}</section>` : '';
    const ul = items => items && items.length ? `<ul>${items.map(i => `<li>${esc(i)}</li>`).join('')}</ul>` : '';
    const ol = items => items && items.length ? `<ol>${items.map(i => `<li>${esc(i)}</li>`).join('')}</ol>` : '';
    const reads = r.read?.length ? `<ol class="reads">${r.read.map(x => `<li><a class="read-title" href="${attr(x.url)}" rel="noopener" target="_blank">${esc(x.title)}</a><span class="read-meta">${esc(x.date)} · ${esc(x.who)}</span><p>${esc(x.what)}</p><dl><dt>${esc(u.use)}</dt><dd>${esc(x.use)}</dd><dt>${esc(u.limit)}</dt><dd>${esc(x.limit)}</dd></dl>${srcChips(x.src)}</li>`).join('')}</ol>` : '';
    const contrib = r.contribute?.length ? `<ul class="contrib">${r.contribute.map(c => `<li><b>${esc(u.ifLabel)}${lang === 'zh' ? '' : ' '}${esc(c.if)}</b><p>${esc(c.then)}</p><p class="ev"><span>${esc(u.evidence)}</span>${esc(c.evidence)}</p></li>`).join('')}</ul>` : '';
    const question = !r.question ? '' : lang === 'en'
      ? `<figure class="q"><blockquote><p lang="en">${esc(r.question.en)}</p></blockquote><figcaption>${copyBtn(r.question.en)}</figcaption></figure>`
      : `<figure class="q"><blockquote><p>${esc(r.question.zh)}</p></blockquote><figcaption><span>${esc(u.questionEn)}</span><q lang="en">${esc(r.question.en)}</q> ${copyBtn(r.question.en)}</figcaption></figure>`;
    const steps = r.steps ? `<ol class="steps">${r.steps.map(s => `<li><b>${esc(s.title)}</b><p>${esc(s.text)} ${srcChips(s.src)}</p></li>`).join('')}</ol>` : '';
    const funding = r.funding || (r.country === 'nz' ? null : null);
    const detail = [
      block(u.signal, p(r.signal, r.ruleSrc && !r.rule ? r.ruleSrc : null)),
      block(u.rule, r.rule ? p(r.rule, r.ruleSrc) : ''),
      block(u.funding, funding ? `<p>${esc(funding)}</p>` : ''),
      block(u.read, reads, 'wide'),
      block(u.history, r.history ? p(r.history, r.historySrc) : ''),
      block(u.note, r.dataNote ? p(r.dataNote.text, r.dataNote.src) : ''),
      block(u.lead, r.lead ? p(r.lead.text, r.lead.src) : ''),
      block(u.contribute, contrib, 'wide'),
      block(u.angle, r.angle ? `<p>${esc(r.angle)}</p>` : ''),
      block(u.firstYear, r.firstYear ? `<p>${esc(r.firstYear)}</p>` : ''),
      block(u.skills, ul(r.skills)),
      block(u.question, question, 'wide'),
      block(u.asks, ol(r.asks), 'wide'),
      block(u.steps, steps, 'wide'),
      block(u.next, ol(r.next)),
      block(u.gaps, ul(r.gaps)),
      `<p class="r-foot"><a href="${attr(r.url)}" rel="noopener" target="_blank">${esc(u.official)}</a>${r.prev ? `<span>${esc(u.prev)} ${esc(r.prev)}</span>` : ''}${srcChips(r.src)}</p>`
    ].join('');
    return `<article class="route" id="r-${r.id}" data-id="${r.id}" data-tier="${r.tier}" data-country="${r.country}" data-place="${r.place}" data-interest="${interestOf(r.id).join(' ')}"${r.pool ? ` data-pool="${r.pool}"` : ''}>
<header class="r-head">
<p class="r-meta"><span class="r-id">${esc(r.id)}</span>${tierBadge(r.tier)}<span class="r-place">${esc(d.places[r.place])}</span>${deadline}</p>
<h3><a href="#r-${r.id}" class="r-anchor">${esc(r.name)}</a></h3>
${head}
<p class="r-uni">${esc(r.uni)} · ${esc(r.unit)}</p>
<p class="r-role">${esc(r.role)}</p>
</header>
<p class="r-topic">${esc(r.topic)}</p>
<p class="r-summary">${esc(r.summary)}</p>
<ul class="r-contact">${emails}</ul>
<details class="r-more"><summary><span class="open-label">${esc(u.details)}</span><span class="close-label">${esc(u.hide)}</span></summary><div class="r-detail">${detail}</div></details>
</article>`;
  }

  const groups = [
    { key: 'nz', title: d.countries.nz, ids: ['NZ2-01', 'NZ2-02', 'NZ2-03', 'NZ2-04', 'NZ2-05', 'NZ2-06', 'NZ2-07', 'CX01', 'CX02', 'CX03', 'CX04'] },
    { key: 'uk', title: d.countries.uk, ids: ['R2G01', 'R2G02', 'R2G03', 'R2G07', 'R2G08', 'R2G05'] },
    { key: 'au', title: d.countries.au, ids: ['R2G04'] },
    { key: 'de', title: d.countries.de, ids: ['R2G06'] },
    { key: 'us', title: d.countries.us, ids: ['R2UAB'] }
  ];
  const nz = d.nzCommon;
  const nzShared = `<details class="shared"><summary>${esc(u.nzShared)}</summary><div class="shared-body">${p(nz.funding)}${p(nz.route, nz.src)}${p(nz.pick)}${p(nz.clinical)}<h4>${esc(u.commonAsk)}</h4><p>${esc(nz.ask)}</p></div></details>`;
  const cx = d.cxCompare;
  const cxShared = `<details class="shared"><summary>${esc(cx.title)}</summary><div class="shared-body"><p>${esc(cx.text)} ${srcChips(cx.src)}</p><div class="tbl-wrap"><table class="tbl tbl-cx"><thead><tr>${cx.cols.map(c => `<th scope="col">${esc(c)}</th>`).join('')}</tr></thead><tbody>${cx.rows.map(r => `<tr><th scope="row"><a href="#r-${r.route}">${esc(routeById[r.route].name)}</a></th><td>${esc(r.evidence)}</td><td>${esc(r.status)}</td><td>${esc(r.first)}</td></tr>`).join('')}</tbody></table></div><p class="muted">${esc(cx.foot)}</p></div></details>`;
  const ed = d.edinburgh;
  const edShared = `<details class="shared"><summary>${esc(ed.title)}</summary><div class="shared-body"><ul>${ed.items.map(i => `<li>${esc(i.text)} ${srcChips(i.src)}</li>`).join('')}</ul><p class="links">${ed.links.map(l => `<a href="${attr(l.url)}" rel="noopener" target="_blank">${esc(l.label)}</a>`).join('')}</p></div></details>`;
  const listHTML = groups.map(g => `<section class="r-group" data-group="${g.key}"><h3 class="g-title"><span>${esc(g.title)}</span><span class="g-count" data-total="${g.ids.length}">${g.ids.length}</span></h3>${g.key === 'nz' ? nzShared + cxShared : g.key === 'uk' ? edShared : ''}${g.ids.map(id => routeCard(routeById[id])).join('\n')}</section>`).join('\n');
  if (groups.flatMap(g => g.ids).length !== d.routes.length) throw new Error('group ids do not cover all routes');

  const chip = (group, value, label, count) => `<button type="button" class="chip" data-f="${group}" data-v="${value}" aria-pressed="${value === '' ? 'true' : 'false'}">${esc(label)}${count != null ? `<span>${count}</span>` : ''}</button>`;
  const filtersHTML = `<div class="filters" role="group" aria-label="${attr(u.routesTitle)}">
<div class="f-group"><span class="f-label">${esc(u.filterCountry)}</span><div class="f-chips">${chip('country', '', u.filterAll, d.routes.length)}${Object.entries(d.countries).map(([k, v]) => chip('country', k, v, cCount[k])).join('')}</div></div>
<div class="f-group"><span class="f-label">${esc(u.filterTier)}</span><div class="f-chips">${chip('tier', '', u.filterAll)}${['A', 'B', 'C'].map(k => `<button type="button" class="chip chip-tier" data-f="tier" data-v="${k}" aria-pressed="false">${tierBadge(k)}${esc(d.tiers.find(t => t.k === k).name)}<span>${tCount[k] || 0}</span></button>`).join('')}</div></div>
<div class="f-group f-interest"><span class="f-label">${esc(u.filterInterest)}</span><div class="f-chips f-stack">${chip('interest', '', u.filterAll)}${d.interests.map(i => `<button type="button" class="chip chip-interest" data-f="interest" data-v="${i.id}" aria-pressed="false" data-gap="${attr(i.gap)}">${esc(i.label)}<span>${i.routes.length}</span></button>`).join('')}</div><p class="f-gap" aria-live="polite"></p></div>
<p class="f-status"><span class="f-shown" aria-live="polite">${esc(fill(u.shown, { n: d.routes.length, t: d.routes.length }))}</span><button type="button" class="f-clear" hidden>${esc(u.clear)}</button></p>
</div>`;

  const tiersHTML = `<details class="tiers"><summary>${esc(u.tiersTitle)}<span class="tiers-inline">${d.tiers.map(t => `${tierBadge(t.k)}<span>${esc(t.name)}</span>`).join('')}</span></summary>
<div class="tiers-body"><table class="tbl"><tbody>${d.tiers.map(t => `<tr><th scope="row">${tierBadge(t.k)} ${esc(t.name)}</th><td>${esc(t.meaning)}</td><td>${esc(t.next)}</td></tr>`).join('')}</tbody></table><p>${esc(d.fourThings)}</p><p class="muted">${esc(d.interestNote)}</p></div></details>`;

  const routesHTML = `<section class="sec sec-routes" id="routes" aria-labelledby="h-routes">
<h2 id="h-routes">${esc(u.routesTitle)}</h2>
${tiersHTML}
<div class="explorer">
<aside class="ex-side">
<div class="globe" data-hint="${attr(u.mapHint)}"><div class="globe-labels" aria-hidden="true"></div><button type="button" class="globe-reset" hidden>${esc(u.mapReset)}</button></div>
${filtersHTML}
</aside>
<div class="ex-list">
<p class="ex-empty" hidden>${esc(u.empty)} <button type="button" class="f-clear-2">${esc(u.clear)}</button></p>
${listHTML}
<section class="r-group r-excluded"><h3 class="g-title"><span>${esc(d.excluded.title)}</span></h3>${table([lang === 'zh' ? '线索' : lang === 'fr' ? 'Piste' : 'Lead', lang === 'zh' ? '处理' : lang === 'fr' ? 'Statut' : 'Status', lang === 'zh' ? '原因' : lang === 'fr' ? 'Raison' : 'Reason'], d.excluded.rows.map(r => [r.lead, r.status, r.reason]), 'tbl-ex')}<p class="muted">${esc(d.excluded.note)}</p></section>
</div>
</div>
</section>`;

  /* ---------- Materials ---------- */
  const m = d.materials;
  const interestBar = `<div class="split" role="list">${m.interest.parts.map((x, i) => `<button type="button" class="split-seg" role="listitem" data-i="${i}" style="flex:${x.pct}"><b>${x.pct}${esc(u.pct)}</b><span>${esc(x.name)}</span></button>`).join('')}</div>
<ol class="split-text">${m.interest.parts.map((x, i) => `<li data-i="${i}"><b>${esc(x.name)}</b> <span class="muted">${x.pct}${esc(u.pct)}</span><p>${esc(x.text)}</p></li>`).join('')}</ol>`;
  const materialsHTML = `<section class="sec" id="materials" aria-labelledby="h-materials">
<h2 id="h-materials">${esc(m.title)}</h2>
<div class="sub" id="profile"><h3>${esc(m.profile.title)}</h3><p>${esc(m.profile.text)}</p>${table(m.profile.cols, m.profile.rows)}<p class="muted">${esc(m.profile.foot)}</p></div>
<div class="sub" id="pack"><h3>${esc(m.pack.title)}</h3>${p(m.pack.text, m.pack.src)}${table(m.pack.cols, m.pack.rows)}<p class="muted">${esc(m.pack.foot)}</p></div>
<div class="sub"><h3>${esc(m.misses.title)}</h3><ol class="cards3">${m.misses.items.map(x => `<li><h4>${esc(x.title)}</h4><p>${esc(x.text)} ${srcChips(x.src)}</p></li>`).join('')}</ol></div>
<div class="sub"><h3>${esc(m.outputs.title)}</h3>${table(m.outputs.cols, m.outputs.rows)}${p(m.outputs.foot, m.outputs.src)}</div>
<div class="sub"><h3>${esc(m.summaryTemplate.title)}</h3><div class="tpl-doc"><pre class="tpl-body" lang="en">${mark(m.summaryTemplate.body)}</pre>${copyBtn(m.summaryTemplate.body, u.copyAll)}</div></div>
<div class="sub"><h3>${esc(m.cv.title)}</h3><ol class="cv">${m.cv.items.map(([a, b]) => `<li><b>${esc(a)}</b><p>${esc(b)}</p></li>`).join('')}</ol>
<dl class="examples">${m.cv.examples.map(([a, b]) => `<dt>${esc(a)}</dt><dd lang="en">${mark(b)}</dd>`).join('')}</dl><p class="muted">${esc(m.cv.examplesFoot)}</p></div>
<div class="sub" id="interest"><h3>${esc(m.interest.title)}</h3>${p(m.interest.text, m.interest.src)}<p class="working">${mark(m.interest.working)}</p>${interestBar}<p class="muted">${esc(m.interest.foot)}</p></div>
<div class="sub"><h3>${esc(m.proof.title)}</h3><p>${esc(m.proof.text)}</p>${table(m.proof.cols, m.proof.rows)}<p class="muted">${esc(m.proof.foot)}</p></div>
<div class="sub"><h3>${esc(m.tasks.title)}</h3><p>${esc(m.tasks.text)}</p><ol class="tasks">${m.tasks.items.map(t => `<li><span class="t-id">${t.id}</span><div><b>${esc(t.name)}</b><p>${esc(t.text)} ${srcChips(t.src)}</p></div></li>`).join('')}</ol></div>
</section>`;

  /* ---------- Contact ---------- */
  const c = d.contact;
  const tplList = c.templates.items;
  const templatesHTML = `<div class="tpls">
<div class="tpl-tabs" role="tablist" aria-label="${attr(c.templates.title)}">${tplList.map((t, i) => `<button type="button" role="tab" id="tab-${t.id}" aria-controls="tpl-${t.id}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}"><span class="tpl-letter">${t.id}</span><span>${esc(t.title)}</span></button>`).join('')}</div>
<div class="tpl-panels">${tplList.map((t, i) => {
    const full = `Subject: ${t.subject}\n\n${t.body}`;
    const to = t.channel || (t.route ? routeById[t.route].contact.find(x => x.email)?.email : '');
    return `<div class="tpl" role="tabpanel" id="tpl-${t.id}" aria-labelledby="tab-${t.id}"${i ? ' hidden' : ''}>
<h4 class="tpl-h">${esc(t.title)}</h4>
<dl class="tpl-meta"><dt>${esc(u.use)}</dt><dd>${esc(t.when)}${t.src ? ' ' + srcChips(t.src) : ''}</dd>${to ? `<dt>${esc(u.channel)}</dt><dd><a href="mailto:${attr(to)}">${esc(to)}</a>${t.route ? ` · <a href="#r-${t.route}">${esc(routeById[t.route].name)}</a>` : ''}</dd>` : ''}</dl>
<div class="tpl-doc"><p class="tpl-subject" lang="en"><span>${esc(u.subject)}</span>${mark(t.subject)}</p><pre class="tpl-body" lang="en">${mark(t.body)}</pre>${copyBtn(full, u.copyAll)}</div>
</div>`;
  }).join('')}</div></div>`;
  const pitchTotal = c.pitch.parts.reduce((a, x) => a + x.sec, 0);
  const pitchHTML = `<div class="pitch" data-total="${pitchTotal}"><div class="pitch-bar">${c.pitch.parts.map((x, i) => `<div class="pitch-seg" data-i="${i}" style="flex:${x.sec}"><b>${x.sec} ${esc(u.sec)}</b></div>`).join('')}<span class="pitch-head" aria-hidden="true"></span></div>
<ol class="pitch-text">${c.pitch.parts.map((x, i) => `<li data-i="${i}"><span class="muted">${x.sec} ${esc(u.sec)}</span> ${esc(x.text)}</li>`).join('')}</ol>
<p class="pitch-ctl"><button type="button" class="btn pitch-go" data-start="${attr(lang === 'zh' ? '开始计时' : lang === 'fr' ? 'Lancer le chrono' : 'Start timer')}" data-stop="${attr(lang === 'zh' ? '停止计时' : lang === 'fr' ? 'Arrêter le chrono' : 'Stop timer')}">${esc(lang === 'zh' ? '开始计时' : lang === 'fr' ? 'Lancer le chrono' : 'Start timer')}</button><span class="pitch-clock" aria-live="off">0:00 / ${Math.floor(pitchTotal / 60)}:${String(pitchTotal % 60).padStart(2, '0')}</span></p>
<p class="muted">${esc(c.pitch.foot)}</p></div>`;
  const contactHTML = `<section class="sec" id="contact" aria-labelledby="h-contact">
<h2 id="h-contact">${esc(c.title)}</h2>
<ul class="notes rules">${c.rules.map(r => `<li>${esc(r.text)} ${srcChips(r.src)}</li>`).join('')}</ul>
<div class="sub"><h3>${esc(c.questions.title)}</h3><ol class="qs">${c.questions.items.map(q => `<li>${esc(q)}</li>`).join('')}</ol><p class="muted">${esc(c.questions.foot)}</p></div>
<div class="sub" id="templates"><h3>${esc(c.templates.title)}</h3><p>${esc(c.templates.text)}</p>${templatesHTML}</div>
<div class="sub"><h3>${esc(c.replies.title)}</h3>${table(c.replies.cols, c.replies.rows)}<p class="muted">${esc(c.replies.foot)}</p></div>
<div class="sub"><h3>${esc(c.pitch.title)}</h3>${pitchHTML}</div>
<div class="sub"><h3>${esc(c.interview.title)}</h3><ol class="qs">${c.interview.items.map(q => `<li>${esc(q)}</li>`).join('')}</ol>
<dl class="per-route">${c.interview.routes.map(x => `<dt><a href="#r-${x.id}">${esc(x.id)} ${esc(routeById[x.id].name)}</a></dt><dd>${esc(x.text)}</dd>`).join('')}</dl></div>
<div class="sub"><h3>${esc(c.meeting.title)}</h3><ol class="qs">${c.meeting.items.map(q => `<li>${esc(q)}</li>`).join('')}</ol>${p(c.meeting.foot, c.meeting.src)}</div>
</section>`;

  /* ---------- Offer, plan, gaps ---------- */
  const o = d.offer, pl = d.plan;
  const offerHTML = `<section class="sec" id="offer" aria-labelledby="h-offer">
<h2 id="h-offer">${esc(o.title)}</h2>
<p>${esc(o.text)}</p>${table(o.cols, o.rows)}<p class="muted">${esc(o.foot)}</p>
<div class="sub" id="plan"><h3>${esc(pl.title)}</h3><ol class="weeks">${pl.rows.map(r => `<li><h4>${esc(r[0])}</h4><p>${esc(r[1])}</p><p class="gate">${esc(r[2])}</p></li>`).join('')}</ol><p class="muted">${esc(pl.foot)}</p></div>
<div class="sub"><h3>${esc(pl.first.title)}</h3><ol class="first">${pl.first.items.map(x => `<li><p>${esc(x)}</p></li>`).join('')}</ol></div>
<div class="sub"><h3>${esc(d.gaps.title)}</h3><ul class="notes">${d.gaps.items.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
</section>`;

  /* ---------- Sources ---------- */
  const sourcesHTML = `<section class="sec" id="sources" aria-labelledby="h-sources">
<h2 id="h-sources">${esc(d.sourcesTitle)}</h2>
<p>${esc(d.sourcesText)}</p>
<p class="s-search"><label for="s-q">${esc(u.searchSources)}</label><input id="s-q" type="search" autocomplete="off" spellcheck="false"><span class="s-count" aria-live="polite"></span></p>
<ol class="sources">${sources.map(s => `<li id="s-${s.id}" data-id="${s.id}"><span class="s-id">${esc(s.id)}</span><div><a href="${attr(s.url)}" rel="noopener" target="_blank" class="s-title">${esc(s.title)}</a><span class="s-org">${esc(s.org)} · ${esc(s.date)}</span><dl><dt>${esc(u.facts)}</dt><dd>${s.facts.map(esc).join('<br>')}</dd><dt>${esc(u.limit)}</dt><dd>${s.limit.map(esc).join('<br>')}</dd></dl></div></li>`).join('')}</ol>
</section>`;

  /* ---------- Page ---------- */
  const nav = u.nav.map(([id, label]) => `<a href="#${id}" data-nav="${id}">${esc(label)}</a>`).join('');
  const langs = LANGS.map(l => `<a href="${ROUTE}${l}/" hreflang="${HREFLANG[l]}" lang="${HTML_LANG[l]}"${l === lang ? ' aria-current="page"' : ''}>${LANG_LABEL[l]}</a>`).join('');
  const themeLabels = { zh: ['切换到亮色模式', '切换到深色模式', '亮色', '深色'], en: ['Switch to light mode', 'Switch to dark mode', 'Light', 'Dark'], fr: ['Passer au mode clair', 'Passer au mode sombre', 'Clair', 'Sombre'] }[lang];
  const config = {
    lang, places: Object.fromEntries(Object.entries(PLACES).map(([k, v]) => [k, [...v, d.places[k]]])), home: 'wuhan',
    ui: { shown: u.shown, days: u.days, today: u.today, passed: u.passed, daysAfter: u.daysAfter, routesOn: u.routesOn, copied: u.copied, open: u.open, limit: u.limit, theme: themeLabels, mapHint: u.mapHint },
    interests: Object.fromEntries(d.interests.map(i => [i.id, i.routes])),
    rows: Object.fromEntries(tl.rows.map(r => [r.id, r.label])),
    names: Object.fromEntries(d.routes.map(r => [r.id, r.name])),
    land: LAND
  };
  const canonical = `${ORIGIN}${ROUTE}${lang}/`;
  const html = `<!doctype html>
<html lang="${HTML_LANG[lang]}" data-guide="ophthalmology-phd">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="robots" content="noindex,follow">
<meta name="color-scheme" content="light dark">
<title>${esc(d.docTitle)}</title>
<meta name="description" content="${attr(d.description)}">
<link rel="canonical" href="${canonical}">
${LANGS.map(l => `<link rel="alternate" hreflang="${HREFLANG[l]}" href="${ORIGIN}${ROUTE}${l}/">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${ORIGIN}${ROUTE}en/">
<meta property="og:title" content="${attr(d.docTitle)}">
<meta property="og:description" content="${attr(d.description)}">
<meta property="og:type" content="website">
<meta property="og:url" content="${canonical}">
<link rel="icon" href="/guides/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/guides/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="/guides/apple-touch-icon.png">
<meta name="theme-color" content="#f7f7f5">
<script>document.documentElement.classList.add("js")</script>
<script src="/guides/theme.js?v=20260924c"></script>
<style>${css}</style>
</head>
<body>
<a class="skip" href="#main">${esc(u.skip)}</a>
<header class="bar guide-navigation">
<a class="bar-home" href="/guides/${lang}/" data-guide-home>${esc(u.home)}</a>
<nav class="bar-nav" aria-label="${attr(d.title)}">${nav}<span class="bar-ink" aria-hidden="true"></span></nav>
<div class="bar-tools guide-navigation-languages"><button type="button" class="guide-theme-toggle" aria-label="${attr(themeLabels[1])}" title="${attr(themeLabels[1])}"></button><span class="bar-langs">${langs}</span></div>
</header>
<main id="main">
<header class="hero">
<div class="hero-text">
<h1>${esc(d.title)}</h1>
<ul class="hero-meta">${d.meta.map(x => `<li>${esc(x)}</li>`).join('')}<li>${esc(u.version)} ${esc(version.v)} · <time datetime="${stampISO(stamp)}">${esc(stampText(stamp, lang))}</time></li></ul>
<p class="hero-note">${esc(d.unknowns)}</p>
<ul class="hero-countries">${Object.entries(d.countries).map(([k, v]) => `<li><a href="#routes" data-country="${k}"><b>${cCount[k]}</b>${esc(v)}</a></li>`).join('')}</ul>
</div>
<div class="globe hero-globe" data-hint="${attr(u.mapHint)}"><div class="globe-labels" aria-hidden="true"></div></div>
</header>
${timelineHTML}
${findingsHTML}
${routesHTML}
${materialsHTML}
${contactHTML}
${offerHTML}
${sourcesHTML}
</main>
<footer class="foot"><p><a href="/guides/${lang}/">${esc(u.home)}</a></p><p>zhaoyang.fr · ${esc(u.updated)} 2026-12-14 · ${esc(u.version)} ${esc(version.v)}</p></footer>
<div class="pop" role="dialog" aria-modal="false" hidden><div class="pop-body"></div></div>
<div class="toast" role="status" aria-live="polite"></div>
<script id="cfg" type="application/json">${JSON.stringify(config).replace(/</g, '\\u003c')}</script>
<script>${js}</script>
</body>
</html>
`;
  mkdirSync(new URL(`${lang}/`, out), { recursive: true });
  writeFileSync(new URL(`${lang}/index.html`, out), html);
  return html.length;
}

function stampISO(s) { return `${s.slice(0, 4)}-${s.slice(4, 6)}-${s.slice(6, 8)}T${s.slice(9, 11)}:${s.slice(11, 13)}Z`; }
function stampText(s, lang) {
  const dt = new Date(stampISO(s).replace('Z', ':00Z'));
  if (lang === 'zh') return `${dt.getUTCFullYear()} 年 ${dt.getUTCMonth() + 1} 月 ${dt.getUTCDate()} 日 ${String(dt.getUTCHours()).padStart(2, '0')}:${String(dt.getUTCMinutes()).padStart(2, '0')} UTC`;
  return new Intl.DateTimeFormat(DATE_LOCALE[lang], { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit', timeZone: 'UTC', timeZoneName: 'short' }).format(dt);
}

mkdirSync(out, { recursive: true });
writeFileSync(new URL('index.html', out), `<!doctype html><html lang="en" data-guide-entry=""><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,follow"><title>Ophthalmology PhD applications</title><link rel="icon" href="/guides/favicon.svg" type="image/svg+xml"><link rel="canonical" href="${ORIGIN}${ROUTE}en/"><script src="/guides/entry.js?v=${assetHash}"></script><noscript><meta http-equiv="refresh" content="0;url=${ROUTE}en/"></noscript></head><body><p><a href="${ROUTE}zh/" hreflang="zh-Hans">中文</a> · <a href="${ROUTE}en/" hreflang="en">English</a> · <a href="${ROUTE}fr/" hreflang="fr">Français</a></p></body></html>\n`);
const only = process.argv.find(a => a.startsWith('--lang='))?.slice(7);
for (const lang of LANGS) {
  if (only && lang !== only) continue;
  if (lang !== 'zh' && !existsSync(new URL(`i18n/data.${lang}.json`, here))) { console.log(`skip ${lang} (no translation yet)`); continue; }
  console.log(lang, build(lang), 'bytes');
}
