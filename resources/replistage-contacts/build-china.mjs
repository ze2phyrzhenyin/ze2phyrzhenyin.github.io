// China page of the RepliStage contacts guide: public/guides/replistage-contacts/{zh,en,fr}/china/index.html
// and map-china.svg. Called from build.mjs, which passes its rendering helpers; same CSS and app.js.
// Inputs: content/china/blocks.json, content/china/map.json, translate/china.{en,fr}.json, locales.mjs (uiCN, RECORDS_CN…).
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { LANGS, HTML_LANG, HREFLANG, ui, uiCN, RECORDS_CN, GROUP_KEYS_CN, TOP_CN, PLAN_DAYS, PLAN_START } from './locales.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const read = f => JSON.parse(readFileSync(join(here, f), 'utf8'));
const readOr = f => { try { return read(f); } catch { return {}; } };
const ROUTE = '/guides/replistage-contacts/';

export function buildChina(h) {
  const { out, hash, esc, T, X, inline, plain, block, table, heading, recordHTML, mapSVG, regionNav, lastSplit, ICON } = h;
  const doc = read('content/china/blocks.json');
  const map = read('content/china/map.json');
  const S = doc.sections;
  const records = S[7].subs.flatMap(sub => sub.records);
  const cityCount = {};
  for (const r of records) { const c = RECORDS_CN[r.id][0]; cityCount[c] = (cityCount[c] || 0) + 1; }
  const mergeTable = S[0].subs[2].blocks[0];
  h.setTr({ en: readOr('translate/china.en.json'), fr: readOr('translate/china.fr.json') });
  h.setMap(map, '../../map-china.svg');
  let L, C;
  h.setMeta(RECORDS_CN, (k, lang) => k === 'nua' ? uiCN[lang].nua : `${T(mergeTable.rows[k][0], lang)}: ${T(mergeTable.rows[k][2], lang)}`, () => C.fields);
  const ids = k => Object.entries(RECORDS_CN).filter(([, m]) => m[2] === k).map(([id]) => id);
  const recLinks = list => list.map(id => `<a href="#${id}" data-open="${id}">${esc(L.record)} ${id}</a>`).join('');

  function sFirst(lang, n) {
    const [p0, p1] = S[0].blocks;
    const [pIntro, tbl, pAfter] = S[0].subs[1].blocks;
    const head = tbl.head.map(x => plain(x, lang));
    const rows = tbl.rows.map((r, i) => {
      const parts = T(r[1], lang).split(/\s*[；;]\s*/);
      return `<li class="pick pick-cn"><span class="pick-n">${r[0]}</span>
<div class="pick-who"><strong>${inline(parts[0], lang)}</strong>${parts.length > 1 ? `<span>${inline(parts.slice(1).join(' · '), lang)}</span>` : ''}<span class="pick-rec">${recLinks(TOP_CN[i])}</span></div>
<div class="pick-ask" data-h="${esc(head[3])}">${X(r[3], lang)}</div>
<div class="pick-entry" data-h="${esc(head[2])}">${X(r[2], lang)}</div></li>`;
    });
    return `<section id="first" class="sec sec-wide">${heading('first', S[0].title, lang, n)}
${block(p0, lang)}<div class="rule">${X(p1.text, lang)}</div>${block(pIntro, lang)}
<div class="batch"><h3>${esc(L.batch1)}</h3><ol class="picks">${rows.slice(0, 5).join('')}</ol></div>
<div class="batch b2"><h3>${esc(L.batch2)}</h3><ol class="picks" start="6">${rows.slice(5).join('')}</ol></div>
${block(pAfter, lang)}</section>`;
  }
  function sProduct(lang, n) {
    const sub = S[0].subs[0];
    const [q, p1, p2] = sub.blocks;
    return `<section id="product" class="sec">${heading('product', sub.title, lang, n)}
<div class="two"><div class="pitch"><blockquote lang="zh-CN" class="zh-q">${inline(q.text, 'zh')}</blockquote><button class="cp cp-text" type="button" data-copy="${esc(q.text)}">${ICON.copy}<span>${esc(L.copy)}</span></button></div>
<div>${block(p1, lang)}</div></div>${block(p2, lang)}</section>`;
  }
  function sMerge(lang, n) {
    const sub = S[0].subs[2];
    const t = sub.blocks[0];
    const head = t.head.map(x => plain(x, lang));
    const cards = t.rows.map((r, i) => `<div class="chain"><h4>${X(r[0], lang)}</h4><p><b>${esc(head[1])}</b> ${X(r[1], lang)}</p><p><b>${esc(head[2])}</b> ${X(r[2], lang)}</p><p class="pick-rec">${recLinks(ids(i))}</p></div>`).join('');
    const nua = `<div class="chain"><h4>${esc(C.nua.split(/[：:]/)[0])}</h4><p>${esc(C.nua.split(/[：:]\s*/).slice(1).join(': '))}</p><p class="pick-rec">${recLinks(ids('nua'))}</p></div>`;
    return `<section id="merge" class="sec">${heading('merge', sub.title, lang, n)}<div class="chains">${cards}${nua}</div></section>`;
  }
  function sDirectory(lang, n) {
    const chips = (name, items, label) => `<div class="fl" role="group" aria-label="${esc(label)}"><span class="fl-l">${esc(label)}</span><button type="button" data-f="${name}" data-v="" aria-pressed="true">${esc(L.all)}</button>${items.map(([v, t]) => `<button type="button" data-f="${name}" data-v="${v}" aria-pressed="false">${esc(t)}</button>`).join('')}</div>`;
    const groups = S[7].subs.map((sub, gi) => `<div class="rgroup" data-group="${GROUP_KEYS_CN[gi]}"><h3>${esc(plain(sub.title, lang))}</h3>${sub.records.map(r => recordHTML({ ...r, group: GROUP_KEYS_CN[gi] }, lang)).join('')}</div>`).join('');
    return `<section id="directory" class="sec sec-wide">${heading('directory', S[7].title, lang, n)}
<div class="rule">${X(S[7].blocks[0].text, lang)}</div>
<div class="dir">
<div class="dir-map"><div class="map map-cn">${mapSVG(lang, cityCount)}</div><p class="hint">${esc(L.mapHint)}</p></div>
<div class="dir-list">
<form class="filters" role="search" onsubmit="return false">
<label class="q">${ICON.search}<span class="sr">${esc(L.search)}</span><input id="q" type="search" placeholder="${esc(L.search)}" autocomplete="off" spellcheck="false"></label>
${chips('group', GROUP_KEYS_CN.map(g => [g, C.groups[g]]), L.group)}
${chips('p', [['A', 'A'], ['B', 'B'], ['C', 'C']], L.priority)}
${chips('kind', ['own', 'office', 'phone', 'form'].map(k => [k, C.kinds[k]]), L.kind)}
<div class="fl-foot"><output id="shown" aria-live="polite">${esc(L.shown(records.length, records.length))}</output><span class="city-tag" hidden></span><button type="button" id="clear" hidden>${esc(L.clear)}</button><button type="button" id="toggle-all" data-open="${esc(L.openAll)}" data-close="${esc(L.closeAll)}">${esc(L.openAll)}</button></div>
</form>
<div id="records">${groups}<p class="empty" hidden>${esc(L.none)}</p></div>
</div></div></section>`;
  }
  function sStudents(lang, n) {
    const [p0, t, p1, p2] = S[1].blocks;
    const head = t.head.map(x => plain(x, lang));
    const cards = t.rows.map(r => `<div class="cand"><h4>${X(r[0], lang)}</h4><p>${X(r[1], lang)}</p><p><b class="lbl">${esc(head[2])}</b>${X(r[2], lang)}</p><p class="cand-e"><b class="lbl">${esc(head[3])}</b>${X(r[3], lang)}</p></div>`).join('');
    return `<section id="students" class="sec">${heading('students', S[1].title, lang, n)}<div class="rule">${X(p0.text, lang)}</div><div class="cands">${cards}</div>${block(p1, lang)}${block(p2, lang)}</section>`;
  }
  function sRoutes(lang, n) {
    const subs = S[2].subs;
    const q = subs[subs.length - 1];
    const cards = subs.slice(0, -1).map(sub => `<div class="route"><h4>${esc(plain(sub.title, lang))}</h4>${sub.blocks.map(b => block(b, lang)).join('')}</div>`).join('');
    const queries = q.blocks[0].lines.map(l => `<li><code lang="zh-CN">${esc(l)}</code><button class="cp" type="button" data-copy="${esc(l)}" aria-label="${esc(L.copyQuery)}" title="${esc(L.copyQuery)}">${ICON.copy}</button></li>`).join('');
    return `<section id="routes" class="sec sec-wide">${heading('routes', S[2].title, lang, n)}<div class="routes">${cards}</div>
<h3>${esc(plain(q.title, lang))}</h3><ul class="queries">${queries}</ul>${block(q.blocks[1], lang)}</section>`;
  }
  function sPlan(lang, n) {
    const [tbl, p1, p2] = S[6].blocks;
    const start = new Date(PLAN_START + 'T12:00:00Z');
    const dayOf = k => new Date(start.getTime() + (k - 1) * 864e5).getUTCDate();
    const iso = k => new Date(start.getTime() + (k - 1) * 864e5).toISOString().slice(0, 10);
    const steps = tbl.rows.map((r, i) => {
      const [a, b] = PLAN_DAYS[i];
      return `<li class="step" data-from="${iso(a)}" data-to="${iso(b)}" style="--a:${a};--b:${b}"><span class="step-d">${X(r[0], lang)}<small>${esc(L.day(dayOf(a)))}–${esc(L.day(dayOf(b)))}</small></span><span class="step-bar" aria-hidden="true"></span><span class="step-t"><span class="step-a">${X(r[1], lang)}</span><span class="step-o">${X(r[2], lang)}</span></span></li>`;
    }).join('');
    const days = Array.from({ length: 14 }, (_, i) => `<span data-day="${iso(i + 1)}">${dayOf(i + 1)}</span>`).join('');
    return `<section id="plan" class="sec">${heading('plan', S[6].title, lang, n)}<div class="days" aria-hidden="true">${days}</div><ol class="steps">${steps}</ol>${block(p1, lang)}<div class="rule">${X(p2.text, lang)}</div></section>`;
  }
  function sSession(lang, n) {
    const [prep, sched, qs] = S[5].subs;
    const t = sched.blocks[0];
    const span = c => c.match(/(\d+)\D+(\d+)/).slice(1).map(Number);
    const segs = t.rows.map((r, i) => { const [a, b] = span(r[0]); return `<li class="seg s${i}"><span class="seg-t">${a}–${b} ${esc(L.min)}</span><span class="seg-a">${X(r[1], lang)}</span><span class="seg-r">${X(r[2], lang)}</span></li>`; }).join('');
    const bar = t.rows.map((r, i) => { const [a, b] = span(r[0]); return `<span class="s${i}" style="flex:${b - a}">${a}</span>`; }).join('');
    return `<section id="session" class="sec">${heading('session', S[5].title, lang, n)}
<h3>${esc(plain(prep.title, lang))}</h3>${prep.blocks.map(b => block(b, lang)).join('')}
<h3>${esc(plain(sched.title, lang))}</h3><div class="bar" aria-hidden="true">${bar}<span class="end">30</span></div><ol class="segs">${segs}</ol>
<h3>${esc(plain(qs.title, lang))}</h3><ol class="qs">${qs.blocks[0].items.map(i => `<li>${X(i, lang)}</li>`).join('')}</ol>${block(qs.blocks[1], lang)}</section>`;
  }
  // Mail drafts, the text to forward and the follow-up: Chinese on every page, with a copy button.
  function paper(id, title, paras, notes, lang, selected) {
    const subj = paras[0].startsWith('**主题') ? paras[0].replace(/^\*\*|\*\*$/g, '') : '';
    const body = subj ? paras.slice(1) : paras;
    const isSig = t => /^\[/.test(t);
    const copyText = [subj.replace(/^主题[：:]\s*/, ''), subj ? '' : null, ...body.map((t, i) => (i && isSig(t) && isSig(body[i - 1]) ? '' : '\n') + t)].filter(x => x !== null).join('\n').replace(/^\n+/, '').replace(/\n{3,}/g, '\n\n').trim();
    return `<article class="letter" id="${id}" role="tabpanel" aria-labelledby="${id}-t"><header><h3 id="${id}-h" class="sr">${esc(title)}</h3><button class="cp cp-text" type="button" data-copy="${esc(copyText)}">${ICON.copy}<span>${esc(L.copyLetter)}</span></button></header>
<div class="paper paper-zh" lang="zh-CN">${subj ? `<p class="subj">${inline(subj, 'zh')}</p>` : ''}${body.map((t, i) => `<p${isSig(t) && i && isSig(body[i - 1]) ? ' class="tight"' : ''}>${inline(t, 'zh')}</p>`).join('')}</div>
${notes.length ? `<div class="letter-note"><b>${esc(C.note)}</b>${notes.map(t => `<p>${X(t, lang)}</p>`).join('')}</div>` : ''}</article>`;
  }
  function sMails(lang, n) {
    const [a, b, c, rec, fol] = S[3].subs;
    a._id = 'tpl-a'; b._id = 'tpl-b'; c._id = 'tpl-c'; rec._id = 'tpl-r'; fol._id = 'tpl-f';
    const tabs = [a, b, c, rec, fol];
    const label = sub => plain(sub.title, lang).replace(/^(模板|Template|Modèle)\s*/, '');
    const panels = [
      paper('tpl-a', plain(a.title, lang), a.blocks.filter(x => x.zh).map(x => x.text), a.blocks.filter(x => !x.zh).map(x => x.text), lang),
      paper('tpl-b', plain(b.title, lang), b.blocks.filter(x => x.zh).map(x => x.text), b.blocks.filter(x => !x.zh).map(x => x.text), lang),
      paper('tpl-c', plain(c.title, lang), c.blocks.filter(x => x.zh).map(x => x.text), c.blocks.filter(x => !x.zh).map(x => x.text), lang),
      paper('tpl-r', plain(rec.title, lang), rec.blocks.map(x => x.text), [], lang),
      // Follow-up: intro and closing advice are notes around the Chinese text.
      paper('tpl-f', plain(fol.title, lang), fol.blocks.filter(x => x.zh).map(x => x.text), fol.blocks.filter(x => !x.zh).map(x => x.text), lang),
    ];
    return `<section id="mails" class="sec">${heading('mails', S[3].title, lang, n)}
${block(S[3].blocks[0], lang)}
<div class="tabs" role="tablist">${tabs.map((sub, i) => `<button type="button" role="tab" id="${sub._id}-t" aria-controls="${sub._id}" aria-selected="${i === 0}">${esc(label(sub))}</button>`).join('')}</div>
<div class="letters">${panels.join('')}</div></section>`;
  }
  function sPath(lang, n) {
    const [t, p] = S[4].blocks;
    const head = t.head.map(x => plain(x, lang));
    const steps = t.rows.map((r, i) => `<li><span class="ladder-n">${i + 1}</span><h4>${X(r[0], lang)}</h4><p><b class="lbl">${esc(head[1])}</b>${X(r[1], lang)}</p><p><b class="lbl">${esc(head[2])}</b>${X(r[2], lang)}</p></li>`).join('');
    return `<section id="path" class="sec sec-wide">${heading('path', S[4].title, lang, n)}<ol class="ladder">${steps}</ol>${block(p, lang)}</section>`;
  }
  function sSources(lang, n) {
    const [p0, p1, ul, p2] = S[8].blocks;
    return `<section id="sources" class="sec">${heading('sources', S[8].title, lang, n)}${block(p0, lang)}${block(p1, lang)}<ul class="notes">${ul.items.map(i => `<li>${X(i, lang)}</li>`).join('')}</ul>${block(p2, lang)}</section>`;
  }
  function sLog(lang, n) {
    const [t, p, p2] = S[9].blocks;
    return `<section id="log" class="sec sec-wide">${heading('log', S[9].title, lang, n)}${table(t, lang, 'tbl-log')}${block(p, lang)}<p class="disclaimer">${X(p2.text, lang)}</p></section>`;
  }

  function page(lang) {
    L = ui[lang]; C = uiCN[lang];
    h.setL({ ...L, kinds: C.kinds, fields: C.fields });
    const alt = LANGS.map(l => `<link rel="alternate" hreflang="${HREFLANG[l]}" href="https://zhaoyang.fr${ROUTE}${l}/china/">`).join('') + `<link rel="alternate" hreflang="x-default" href="https://zhaoyang.fr${ROUTE}en/china/">`;
    const order = ['first', 'product', 'merge', 'directory', 'students', 'routes', 'plan', 'session', 'mails', 'path', 'sources', 'log'];
    const render = { first: sFirst, product: sProduct, merge: sMerge, directory: sDirectory, students: sStudents, routes: sRoutes, plan: sPlan, session: sSession, mails: sMails, path: sPath, sources: sSources, log: sLog };
    const strings = { copied: L.copied, shown: L.shown(0, 0).replace(/\d+/g, '{n}').replace(/\{n\}(.*?)\{n\}/, '{n}$1{t}'), themeDark: L.themeDark, themeLight: L.themeLight, today: L.today };
    const [lead0, lead1] = doc.lead;
    return `<!doctype html>
<html lang="${HTML_LANG[lang]}" data-guide="replistage-contacts" data-locale="${lang}" data-region="china"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="robots" content="noindex,nofollow,noarchive">
<title>${esc(C.pageTitle)}｜zhaoyang.fr</title>
<meta name="description" content="${esc(C.metaDescription)}">
<meta name="theme-color" content="#f5f2ec" media="(prefers-color-scheme: light)"><meta name="theme-color" content="#131211" media="(prefers-color-scheme: dark)">
<link rel="canonical" href="https://zhaoyang.fr${ROUTE}${lang}/china/">${alt}
<link rel="icon" href="/guides/favicon.svg" type="image/svg+xml"><link rel="icon" href="/guides/favicon-32.png" sizes="32x32" type="image/png"><link rel="apple-touch-icon" href="/guides/apple-touch-icon.png">
<script src="/guides/theme.js?v=20260924c"></script>
<link rel="stylesheet" href="../../style.css?v=${hash('style.css')}"><script defer src="../../app.js?v=${hash('app.js')}"></script>
</head>
<body>${ICON.copyDef}<a class="skip" href="#main">${esc(L.skip)}</a>
<header class="top"><a class="back" href="/guides/${lang}/">${ICON.back}<span>${esc(L.back)}</span></a><span class="brand">${esc(L.brand)} <span>${esc(L.brandSub)}</span></span>
<div class="tools"><nav class="langs" aria-label="${esc(L.langs)}">${LANGS.map(l => `<a href="../../${l}/china/" hreflang="${HREFLANG[l]}" lang="${l}" data-lang="${l}"${l === lang ? ' aria-current="page"' : ''}>${{ zh: '中文', en: 'EN', fr: 'FR' }[l]}</a>`).join('')}</nav><button id="theme" type="button" aria-label="${esc(L.theme)}" hidden></button></div></header>
<nav class="toc" aria-label="${esc(C.pageTitle)}"><div>${order.map(id => `<a href="#${id}">${esc(C.nav[id])}</a>`).join('')}</div></nav>
<main id="main">
<header class="hero">${regionNav(lang, 'china', '../../')}<h1>${inline(T(doc.title, lang).replace(/^RepliStage\s*[：:]\s*/, ''), lang)}<span class="h1-p">RepliStage</span></h1>
<div class="meta"><p class="date">${X(lead0.text, lang)}</p><p>${X(lead1.text, lang)}</p></div></header>
${order.map((id, i) => render[id](lang, i + 1)).join('')}
</main>
<footer class="foot"><p>${esc(C.footer)}</p><p>RepliStage · <a href="https://zhauyoung.com/theatre/" target="_blank" rel="noopener">zhauyoung.com/theatre</a> · <a href="/guides/${lang}/">${esc(L.back)}</a></p></footer>
<div class="toast" role="status" aria-live="polite"></div>
<script type="application/json" id="ui">${JSON.stringify(strings)}</script>
</body></html>
`;
  }

  writeFileSync(join(out, 'map-china.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${map.W} ${map.H}"><style>.l{fill:#e4ded2;stroke:#bcb3a4;stroke-width:.6;stroke-linejoin:round}</style><path class="l" d="${map.land}"/></svg>`);
  for (const lang of LANGS) {
    mkdirSync(join(out, lang, 'china'), { recursive: true });
    writeFileSync(join(out, lang, 'china', 'index.html'), page(lang));
  }
}
