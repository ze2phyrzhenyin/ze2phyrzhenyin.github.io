// Builds /guides/gestion-projet/ in Chinese, English and French.
//   node resources/gestion-projet/build.mjs            every language, fails on a missing translation
//   node resources/gestion-projet/build.mjs --draft    missing translations fall back to Chinese
// Writes public/guides/gestion-projet/{zh,en,fr}/index.html, index.html (redirect through /guides/entry.js),
// style.css, page.js and early.js.
import {createHash} from 'node:crypto';
import {mkdir, readFile, writeFile} from 'node:fs/promises';
import {dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {key, loadParts, walk} from './schema.mjs';
import {base, hreflang, htmlLang, languageNames, locales, origin, release, ui} from './ui.mjs';

const here = new URL('./', import.meta.url);
const out = new URL('../../public/guides/gestion-projet/', import.meta.url);
const draft = process.argv.includes('--draft');
const shared = '20260924c';
const doctype = '<!doctype html>';
const NB = ' ', NNB = ' ';

// ---------- text ----------
const esc = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
// Figures hold together: 100 000 €, 17,1 %.
const figures = text => text.replace(/(\d) (\d{3})(?!\d)/g, `$1${NNB}$2`).replace(/(\d) (?=[€%])/g, `$1${NB}`);
// French spacing and apostrophes.
const french = text => text.replaceAll("'", '’').replace(/« /g, `«${NB}`).replace(/ »/g, `${NB}»`)
  .replace(/ ([;?!])/g, `${NNB}$1`).replace(/ :(?=\s|$)/g, `${NB}:`);
const marks = html => html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/\*([^*]+)\*/g, '<cite>$1</cite>')
  .replace(/\[([^\]]+)\]\(#([\w-]+)\)/g, '<a href="#$2">$1</a>');

function writer(locale) {
  const inFrench = locale === 'fr';
  const frAttr = inFrench ? '' : ' lang="fr"';
  // Text that is French in every edition.
  const fx = text => marks(esc(figures(french(text))));
  // Text in the language of the edition, with {French} segments inside.
  const t = raw => {
    const held = [];
    let text = raw.replace(/\{([^}]*)\}/g, (_, inner) => `\u0002${held.push(inner) - 1}\u0003`);
    text = figures(text);
    if (inFrench) text = french(text); else if (locale === 'en') text = text.replaceAll("'", '’');
    return marks(esc(text)).replace(/\u0002(\d+)\u0003/g, (_, index) => inFrench ? fx(held[+index]) : `<span class="f" lang="fr">${fx(held[+index])}</span>`);
  };
  const plain = raw => {
    const text = figures(raw.replace(/[{}]/g, '').replace(/\*+/g, '').replace(/\[([^\]]+)\]\(#[\w-]+\)/g, '$1'));
    return esc(inFrench ? french(text) : locale === 'en' ? text.replaceAll("'", '’') : text);
  };
  // A title and the French title that goes with it. The French edition shows one of the two.
  const title = (text, fr) => {
    if (inFrench) return text ? t(text) : fx(fr || '');
    if (text && fr) return `<span class="tt">${t(text)}</span> <span class="tf" lang="fr">${fx(fr)}</span>`;
    return text ? t(text) : `<span lang="fr">${fx(fr || '')}</span>`;
  };
  const titlePlain = (text, fr) => text ? plain(text) : esc(french(fr || ''));
  return {inFrench, frAttr, fx, t, plain, title, titlePlain};
}

// ---------- blocks ----------
function renderer(locale, risks) {
  const c = ui[locale], w = writer(locale), {frAttr, fx, t, plain, title} = w;
  const inFrenchText = text => w.inFrench ? french(text) : text;
  const reveal = (label = c.reveal) => `<button class="reveal" type="button">${esc(label)}</button>`;

  // French beside the text. In the French edition it is ordinary text, set apart only when it is a model answer.
  const pair = (block, model) => {
    const text = block.p ? `<p>${t(block.p)}</p>` : '';
    const frenchText = block.fr ? `<p${w.inFrench && !model ? '' : ' class="fr"'}${frAttr}>${fx(block.fr)}</p>` : '';
    if (text && frenchText) return w.inFrench ? `<div class="pair stack">${frenchText}${text}</div>` : `<div class="pair">${text}${frenchText}</div>`;
    return text || frenchText;
  };

  const table = tb => {
    const kinds = [...tb.c];
    const keep = kinds.map((_, index) => tb.r.some(row => row[index] !== ''));
    const hidden = new Set(tb.cover || []);
    const cell = (value, index) => {
      if (kinds[index] === 'f') return `<span${frAttr}>${fx(value)}</span>`;
      if (kinds[index] === 'v') return esc(figures(locale === 'zh' ? value : value.replaceAll('／', ' / ').replaceAll('、', ', ')));
      return t(value);
    };
    const head = tb.h.map((label, index) => keep[index] ? `<th scope="col">${t(label)}</th>` : '').join('');
    const first = keep.indexOf(true);
    const body = tb.r.map(row => `<tr>${row.map((value, index) => {
      if (!keep[index]) return '';
      const inner = hidden.has(index) ? `<span class="secret">${cell(value, index)}</span>` : cell(value, index);
      const kind = kinds[index] === 'f' ? ' class="fr"' : kinds[index] === 'v' ? ' class="v"' : '';
      if (index === first && kinds[index] !== 't') return `<th scope="row"${kind}>${inner}</th>`;
      return `<td${kind} data-label="${plain(tb.h[index])}">${inner}</td>`;
    }).join('')}</tr>`).join('\n');
    const wide = kinds.filter(kind => kind === 'v').length >= 3;
    const columns = keep.filter(Boolean).length;
    return `<div class="tablewrap${wide ? ' scroll' : ''}"${hidden.size ? ' data-answer' : ''}>${hidden.size ? reveal() : ''}
<table class="t cols-${columns}${wide ? ' keep' : ''}"><thead><tr>${head}</tr></thead>
<tbody>
${body}
</tbody></table></div>`;
  };

  const riskTable = block => {
    const rows = block.r.map(risk => `<tr data-answer><th scope="row"><span class="rn">${risk.n}</span> <span class="f"${frAttr}>${fx(risk.fr)}</span>${risk.h ? ` <span class="gloss">${t(risk.h)}</span>` : ''}${reveal(c.revealRow)}</th>
<td class="num" data-label="P"><span class="secret">${risk.P}</span></td><td class="num" data-label="G"><span class="secret">${risk.G}</span></td><td class="num" data-label="C"><span class="secret">${risk.P * risk.G}</span></td>
<td class="why"><span class="secret"><span${frAttr}>${fx(risk.a)}</span>${risk.p ? ` <span class="memo">${t(risk.p)}</span>` : ''}</span></td></tr>`).join('\n');
    return `<div class="tablewrap"><table class="t risks"><thead><tr><th scope="col">${t(block.h[0])}</th><th scope="col" class="num">P</th><th scope="col" class="num">G</th><th scope="col" class="num">C</th><th scope="col">${t(block.h[1])}</th></tr></thead>
<tbody>
${rows}
</tbody></table></div>`;
  };

  // The 4 × 4 matrix is drawn from the ratings above, so the two cannot disagree.
  const becar = block => {
    if (!risks) throw new Error('the matrix needs the risks block of its part');
    const rows = [4, 3, 2, 1].map(P => `<tr><th scope="row">P${P}</th>${[1, 2, 3, 4].map(G => {
      const here = risks.filter(risk => risk.P === P && risk.G === G);
      return `<td>${here.length ? `<span class="secret">${here.map(risk => `<span class="chip">${risk.n}</span>`).join('')}</span>` : '<span class="none" aria-hidden="true">·</span>'}</td>`;
    }).join('')}</tr>`).join('\n');
    return `<figure class="grid4" data-answer>${reveal()}
<table><caption class="axis"${frAttr}>${fx(block.axis)}</caption><thead><tr><td></td>${[1, 2, 3, 4].map(G => `<th scope="col">G${G}</th>`).join('')}</tr></thead>
<tbody>
${rows}
</tbody></table></figure>`;
  };

  const m5 = block => `<figure class="grid5"><table><thead><tr><th scope="col" class="axis">${t(block.axis)}</th>${block.cols.map(column => {
    const [number, name] = column.split('|');
    return `<th scope="col"><span class="n">${number}</span> <span${frAttr}>${fx(name)}</span></th>`;
  }).join('')}</tr></thead>
<tbody>
${block.rows.map(([name, levels]) => `<tr><th scope="row"${frAttr}>${fx(name)}</th>${[...levels].map(level => `<td class="lv-${level === 'É' ? 'E' : level}">${level}</td>`).join('')}</tr>`).join('\n')}
</tbody></table><p class="gridkey"${frAttr} aria-hidden="true">${block.cols.map(column => fx(column.replace('|', ' '))).join(' · ')}</p></figure>`;

  // Brochure exercise: nodes carry earliest | latest dates, the critical path B–C–D is drawn heavier.
  const pert = block => {
    const node = (x, y, label) => `<g class="node"><rect x="${x - 34}" y="${y - 17}" width="68" height="34" rx="6"/><text x="${x}" y="${y + 5}">${label}</text></g>`;
    const edge = (x1, y1, x2, y2, label, lx, ly, kind = '') => `<line class="edge${kind ? ' ' + kind : ''}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" marker-end="url(#gp-arrow${kind === 'critical' ? '-c' : ''})"/><text class="lab${kind === 'critical' ? ' critical' : ''}" x="${lx}" y="${ly}">${label}</text>`;
    return `<figure class="pert"><svg viewBox="0 0 760 220" role="img" aria-label="${esc(inFrenchText(c.pertTitle))}">
<defs><marker id="gp-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z"/></marker><marker id="gp-arrow-c" class="critical" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z"/></marker></defs>
${edge(94, 98, 256, 52, 'A · 3 j', 160, 58)}
${edge(94, 122, 256, 168, 'B · 5 j', 160, 170, 'critical')}
${edge(324, 168, 486, 122, 'C · 2 j', 420, 170, 'critical')}
${edge(324, 52, 486, 98, 'fictive · 0 j', 420, 58, 'dummy')}
${edge(554, 110, 646, 110, 'D · 1 j', 600, 98, 'critical')}
${node(60, 110, '0 | 0')}${node(290, 46, '3 | 7')}${node(290, 174, '5 | 5')}${node(520, 110, '7 | 7')}${node(680, 110, '8 | 8')}
</svg><figcaption>${t(block.cap)}</figcaption></figure>`;
  };

  const blocks = (list, model = false) => list.map(block => {
    if ('h' in block) return `<h4>${title(block.h, block.fr)}</h4>`;
    if (block.t) return table(block.t);
    if (block.box) return `<aside class="box">${block.box.h || block.box.fr ? `<p class="boxh">${title(block.box.h, block.box.fr)}</p>` : ''}${blocks(block.box.b)}</aside>`;
    if (block.ans) return `<div class="ans" data-answer><h4>${title(block.ans.h, block.ans.fr)}</h4>${reveal()}<div class="secret">${blocks(block.ans.b, true)}</div></div>`;
    if (block.q) {
      const q = block.q;
      return `<article class="q" id="an-${q.n.toLowerCase()}" data-anchor><h4><span class="qn">${q.n}</span> <span class="f"${frAttr}>${fx(q.fr)}</span>${q.h ? ` <span class="qt">${t(q.h)}</span>` : ''} <span class="pts">${esc(c.points(q.pts))}</span></h4>
<div class="answer" data-answer>${reveal()}<div class="secret"><p class="fr"${frAttr}>${fx(q.a)}</p>${q.p ? `<p class="memo">${t(q.p)}</p>` : ''}</div></div></article>`;
    }
    if (block.ask) return `<aside class="ask"><p><strong>${t(block.ask.h)}</strong> ${t(block.ask.p)}</p></aside>`;
    if (block.risks) return riskTable(block.risks);
    if (block.becar) return becar(block.becar);
    if (block.m5) return m5(block.m5);
    if (block.pert) return pert(block.pert);
    if (block.fix) return `<ol class="fix">${block.fix.map(item => `<li><p class="bad"${frAttr}>${fx(item.bad)}</p><p class="good"${frAttr}>${fx(item.good)}</p>${item.p ? `<p class="memo">${t(item.p)}</p>` : ''}</li>`).join('')}</ol>`;
    if (block.l) return `<${block.o ? 'ol' : 'ul'} class="plain">${block.l.map(item => `<li>${t(item)}</li>`).join('')}</${block.o ? 'ol' : 'ul'}>`;
    if (block.terms) return `<dl class="terms">${block.terms.r.map(([word, meaning]) => `<div><dt${frAttr}>${fx(word)}</dt><dd>${t(meaning)}</dd></div>`).join('')}</dl>`;
    if (block.bib) return `<ul class="bib">${block.bib.map(entry => `<li><span class="cite" lang="en">${marks(esc(entry.c))}</span><span class="about">${title(entry.p, entry.fr)}</span></li>`).join('')}</ul>`;
    return pair(block, model);
  }).join('\n');

  return {blocks, title, w, c};
}

// ---------- page ----------
function page(locale, parts, version) {
  const c = ui[locale];
  const address = `${origin}${base}${locale}/`;
  const risks = parts.flatMap(({part}) => part.sections).flatMap(section => section.blocks).find(block => block.risks)?.risks.r;
  const {blocks, title, w} = renderer(locale, risks);
  const {t, plain, titlePlain} = w;
  // Interface copy, with French spacing in the French edition.
  const u = text => esc(w.inFrench ? french(text) : locale === 'en' ? text.replaceAll("'", '’') : text);

  const head = `${doctype}
<html lang="${htmlLang[locale]}" data-locale="${locale}" data-guide="gestion-projet">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light dark">
<title>${u(c.tab)}</title>
<meta name="description" content="${u(c.description)}">
<meta name="robots" content="noindex,follow">
<link rel="canonical" href="${address}">
${locales.map(other => `<link rel="alternate" hreflang="${hreflang[other]}" href="${origin}${base}${other}/">`).join('')}<link rel="alternate" hreflang="x-default" href="${origin}${base}en/">
<link rel="icon" href="/guides/favicon.svg" type="image/svg+xml"><link rel="icon" href="/guides/favicon-32.png" sizes="32x32" type="image/png"><link rel="apple-touch-icon" href="/guides/apple-touch-icon.png">
<meta property="og:title" content="${u(c.title)}"><meta property="og:type" content="website"><meta property="og:url" content="${address}"><meta property="og:description" content="${u(c.description)}">
<script src="/guides/theme.js?v=${shared}"></script><script src="${base}early.js?v=${version.early}"></script>
<link rel="stylesheet" href="${base}style.css?v=${version.css}"><link rel="stylesheet" href="/guides/theme.css?v=${shared}"><script defer src="${base}page.js?v=${version.js}"></script>
</head>`;

  const bar = `<a class="skip" href="#content">${esc(c.skip)}</a>
<header class="gpbar" id="bar"><a class="home" href="/guides/${locale}/">${esc(c.back)}</a>
<div class="tools" role="group" aria-label="${esc(c.bar)}"><button id="toc-toggle" type="button" aria-expanded="false" aria-controls="toc">${esc(c.toc)}</button><button id="cover-toggle" type="button" aria-pressed="false" data-hide="${esc(c.cover.hide)}" data-show="${esc(c.cover.show)}">${esc(c.cover.hide)}</button>
<div class="languages" role="group" aria-label="${esc(c.languages)}">${locales.map(other =>
    `<a href="${base}${other}/" lang="${other}" hreflang="${hreflang[other]}"${other === locale ? ' aria-current="page"' : ''}>${languageNames[other]}</a>`).join('')}</div>
<button id="theme-toggle" type="button" data-dark="${esc(c.theme.dark)}" data-light="${esc(c.theme.light)}" data-to-dark="${esc(c.theme.toDark)}" data-to-light="${esc(c.theme.toLight)}" aria-label="${esc(c.theme.toDark)}">${esc(c.theme.dark)}</button></div></header>`;

  const label = section => `${section.n ? `${section.n} ` : ''}${titlePlain(section.title, section.fr)}`;
  const toc = `<nav class="toc" id="toc" aria-label="${esc(c.toc)}"><ol>
${parts.map(({part}) => `<li><a href="#${part.id}">${plain(part.nav)}</a><ol>${part.sections.map(section => `<li><a href="#${section.id}">${label(section)}</a></li>`).join('')}</ol></li>`).join('\n')}
</ol></nav>`;

  const body = parts.map(({part}) => `<section class="part" id="${part.id}" data-anchor>
<h2>${title(part.title, part.fr)}</h2>${part.ref ? `\n<p class="ref">${t(part.ref)}</p>` : ''}
${part.sections.map(section => `<section class="sec" id="${section.id}" data-anchor>
<h3>${section.n ? `<span class="qn">${section.n}</span> ` : ''}${title(section.title, section.fr)}${section.pts ? ` <span class="pts">${esc(c.points(section.pts))}</span>` : ''}</h3>${section.ref ? `\n<p class="ref">${t(section.ref)}</p>` : ''}
${blocks(section.blocks)}
</section>`).join('\n')}
</section>`).join('\n');

  const mast = `<header class="mast"><h1>${u(c.title)}</h1>
<p class="meta"><span lang="fr">${esc(c.meta)}</span></p>
<p class="meta">${u(c.origin)}</p>
<p class="meta version">${u(c.version(release.version, release.date, release.time))}</p></header>`;
  const foot = `<footer class="foot"><p>${u(c.foot)}</p><a href="/guides/${locale}/">${esc(c.back)}</a></footer>`;

  return `${head}\n<body>\n${bar}\n<div class="layout">\n${toc}\n<main id="content">\n${mast}\n${body}\n${foot}\n</main>\n</div>\n</body>\n</html>\n`;
}

// Address without a language: /guides/entry.js sends it to ?lang=, or to English.
function entry() {
  return `${doctype}<html lang="en" data-guide-entry=""><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,follow"><link rel="icon" href="/guides/favicon.svg" type="image/svg+xml"><title>${esc(ui.en.title)}</title><link rel="canonical" href="${origin}${base}en/"><script src="/guides/entry.js"></script><noscript><meta http-equiv="refresh" content="0;url=${base}en/"></noscript></head><body><p>${
    [['zh', '中文'], ['en', 'English'], ['fr', 'Français']].map(([locale, name]) => `<a href="${base}${locale}/" lang="${locale}" hreflang="${hreflang[locale]}">${name}</a>`).join(' · ')}</p></body></html>\n`;
}

// The Chinese parts with every language-dependent string replaced by its translation.
async function translated(locale) {
  const parts = await loadParts();
  if (locale === 'zh') return parts;
  const missing = [];
  for (const {name, part} of parts) {
    const table = JSON.parse(await readFile(new URL(`translate/${locale}/${name}.json`, here), 'utf8').catch(() => '{}'));
    walk(part, (holder, property) => {
      const text = table[key(holder[property])];
      if (typeof text === 'string') holder[property] = text; else missing.push(`${name}: ${holder[property].slice(0, 40)}`);
    });
  }
  if (missing.length && !draft) throw new Error(`${locale}: ${missing.length} strings have no translation, for example « ${missing[0]} ». Run check.mjs ${locale}.`);
  if (missing.length) console.warn(`gestion-projet: ${locale} draft, ${missing.length} strings still in Chinese`);
  return parts;
}

async function build() {
  const [css, js, early] = await Promise.all(['style.css', 'page.js', 'early.js'].map(name => readFile(new URL(name, here), 'utf8')));
  const hash = text => createHash('sha256').update(text).digest('hex').slice(0, 8);
  const version = {css: hash(css), js: hash(js), early: hash(early)};
  const result = new Map([['style.css', css], ['page.js', js], ['early.js', early], ['index.html', entry()]]);
  for (const locale of locales) result.set(`${locale}/index.html`, page(locale, await translated(locale), version));
  return result;
}

export const files = await build();

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  for (const [path, content] of files) {
    const target = new URL(path, out);
    await mkdir(dirname(fileURLToPath(target)), {recursive: true});
    await writeFile(target, content);
  }
  console.log(`gestion-projet: wrote ${files.size} files to public${base}`);
}
