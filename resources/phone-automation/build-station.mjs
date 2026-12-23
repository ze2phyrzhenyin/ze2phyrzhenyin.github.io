// AirPods station tutorial → public/guides/phone-automation/<lang>/airpods-build/. Text in station/content.mjs, prices in station/bom.json.
//   node build-station.mjs [node_modules with esbuild + three@0.187.0]   (the argument also rebuilds the 3D bundle)
import { readFileSync, writeFileSync, mkdirSync, statSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { LANGS, SHOP, shopOf, ROWS, PLATES, PARTS, STEPS, WIRES, UI } from './station/content.mjs';
import { SERIES } from './reports/strings.mjs';
const here = dirname(fileURLToPath(import.meta.url)), pub = join(here, '../../public/guides/phone-automation'), R = '/guides/phone-automation';
const read = f => JSON.parse(readFileSync(join(here, 'station', f), 'utf8'));
const bom = read('bom.json'), plates = Object.values(read('plates.json')), model = read('model.json');
if (process.argv[2]) {
  const nm = process.argv[2], esbuild = await import(join(nm, 'esbuild/lib/main.js'));
  await esbuild.build({ entryPoints: [join(here, 'src/station.js')], bundle: true, format: 'esm', minify: true, target: 'es2022', nodePaths: [nm], outfile: join(pub, 'assets/station.js'), legalComments: 'eof' });
}
const hash = f => createHash('sha256').update(readFileSync(join(pub, 'assets', f))).digest('hex').slice(0, 8), asset = f => `${R}/assets/${f}?v=${hash(f)}`;
const HTML = { zh: 'zh-CN', en: 'en', fr: 'fr' }, HREF = { zh: 'zh', en: 'en', fr: 'fr' }, IDS = ['trial', 'buy', 'print', 'build', 'wire', 'software', 'first', 'test', 'trouble'];
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const size = f => { const b = statSync(join(pub, 'files', f)).size; return n => b > 1e6 ? `${n(b / 1e6, 1)} MB` : `${n(b / 1e3, 0)} KB`; };
const FR_SHOPS = { zh: '西班牙', en: 'Spain', fr: 'Espagne' };

for (const lang of LANGS) {
  const T = UI[lang], i = LANGS.indexOf(lang) - 1, num = (x, d = 2) => new Intl.NumberFormat(HTML[lang], { minimumFractionDigits: d, maximumFractionDigits: d }).format(x);
  const eur = x => lang === 'en' ? `€${num(x)}` : `${num(x)} €`;
  const route = `${R}/${lang}/airpods-build/`;
  const rows = bom.rows.map((r, n) => {
    const k = Object.keys(ROWS).filter(k => r.name.startsWith(k)); if (k.length !== 1) throw new Error(`row without one translation: ${r.name}`);
    const [name, spec] = lang === 'zh' ? [r.name, r.spec] : ROWS[k[0]][i], key = shopOf(r.fr.shop), shop = SHOP.find(s => s[0] === key); if (!shop) throw new Error(`shop: ${key}`);
    return { n, name, spec, r, key, batch: shop[1] };
  });
  const li = x => {
    const { fr, cn, q1, q2, unit } = x.r, u = lang === 'zh' ? unit : ['m', 'kg'].includes(unit) ? unit : '', q = v => `${lang === 'zh' ? `${v} ${u}` : u ? `${v} ${u}` : `× ${v}`}`;
    const mark = fr.basis === '预估' ? T.est : fr.basis === '摘要' ? T.recheck : '';
    const price = v => `<b>${eur(fr.price * v)}</b>`;
    return `<li data-row${q1 ? '' : ' class="only2"'}><label><input type="checkbox" data-ck="b${x.n}"><span class="b-name">${esc(x.name)}</span></label><span class="b-q"><span class="q1">${q(q1)}</span><span class="q2">${q(q2)}</span></span><span class="b-p"><span class="q1">${price(q1)}</span><span class="q2">${price(q2)}</span></span><p>${esc(x.spec)}${fr.url && !(lang !== 'zh' && 0) ? `<a href="${esc(fr.url)}" rel="noopener nofollow" target="_blank">${esc(x.key === '@hw' ? T.hw : x.key)}</a>` : ''}${mark ? `<i>${mark}</i>` : ''}<span class="b-cn">${T.buyHead[3]} ${cn ? `${cn.url ? `<a href="${esc(cn.url)}" rel="noopener nofollow" target="_blank">` : ''}${cnPrice(cn)}${cn.url ? '</a>' : ''}` : T.noPrice}</span></p></li>`;
  };
  const cnPrice = c => /1688/.test(c.shop) ? `1688 ¥${num(c.price, c.price % 1 ? 2 : 0)}` : `AliExpress ${eur(c.price)}`;
  const batches = [1, 2, 3].map(b => `<div class="b-batch"><h3>${T.batch[b]}</h3>${SHOP.filter(s => s[1] === b).map(([key]) => { const l = rows.filter(x => x.key === key); if (!l.length) return ''; const sub = q => eur(l.reduce((a, x) => a + x.r[q] * x.r.fr.price, 0)); return `<section class="b-shop"><h4>${key === '@hw' ? T.hw : key === 'Feroca' ? `Feroca, ${FR_SHOPS[lang]}` : key}<span class="q1">${sub('q1')}</span><span class="q2">${sub('q2')}</span></h4><ul>${l.map(li).join('')}</ul></section>`; }).join('')}</div>`).join('');
  const t = bom.totals, sum = [['one', 'q1'], ['two', 'q2']].map(([k, c]) => `<dl class="b-sum ${c}"><div><dt>${T.total}</dt><dd>${eur(t[k])}</dd></div><div><dt>${T.ship}</dt><dd>${eur(t.ship)}</dd></div><div><dt>${T.sum}</dt><dd>${eur(t[k] + t.ship)}</dd></div></dl>`).join('');
  const file = (f, text, note = '') => `<p class="b-file"><a href="${R}/files/${f}" download>${text}</a><span>${size(f)(num)}${note ? ` · ${note}` : ''}</span></p>`;
  const pr = PLATES.map(([f, name, a, b], n) => ({ f, name: name[lang], a, b, ...plates[n] }));
  const totals = k => [pr.reduce((s, p) => s + p.grams * p[k], 0), pr.reduce((s, p) => s + p.hours * p[k], 0)];
  const tb = (head, body, cls = '') => `<div class="tbl ${cls}"><table><thead><tr>${head.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${body.map(r => `<tr${r.cls ? ` class="${r.cls}"` : ''}>${(r.c ?? r).map((c, n) => n ? `<td data-label="${head[n]}">${c}</td>` : `<th scope="row">${c}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  const printTable = tb(T.printHead, [...pr.map(p => ({ cls: p.a ? '' : 'only2', c: [p.f.split('-')[0], p.name, p.material, num(p.grams, 0), num(p.hours, 1), `<span class="q1">${p.a}</span><span class="q2">${p.b}</span>`] })),
    ...['a', 'b'].map((k, n) => ({ cls: `sum q${n + 1}`, c: [T.tot, '', '', num(totals(k)[0], 0), num(totals(k)[1], 1), ''] }))], 'num b-print');
  const ol = a => `<ol class="b-ol">${a.map(x => `<li>${x}</li>`).join('')}</ol>`, ck = (a, id) => `<ol class="b-ck">${a.map((x, n) => `<li><label><input type="checkbox" data-ck="${id}${n}"><span>${x}</span></label></li>`).join('')}</ol>`;
  const run = a => a.map(([h, p]) => `<div class="runin"><h4>${h}</h4><p>${p}</p></div>`).join('');
  const seg = `<div class="seg b-boxes" role="group" aria-label="${T.buyHead[1]}"><button type="button" data-boxes="1" aria-pressed="true">${T.boxes[0]}</button><button type="button" data-boxes="2" aria-pressed="false">${T.boxes[1]}</button></div>`;
  const body = {
    trial: `<p>${T.trial[0]}</p>${ol(T.trial[1])}${run([T.trialEnd, T.trialNo, T.trialBad])}`,
    buy: `<div class="b-bar">${seg}${sum}</div>${batches}<p>${T.cnNote}</p>${run([T.tools])}${file('airpods-station-parts.xlsx', T.xlsx)}<p class="src">${T.priceDate} ${T.saved}${lang === 'zh' ? '。' : '.'}</p>`,
    print: `<p>${T.printIntro[0]}</p>${ol(T.printOrder)}<div class="b-bar">${seg}</div>${printTable}${file('airpods-station-print.zip', T.dl, T.dlSrc)}`,
    build: `<div class="b-asm"><div class="b-stage" data-slot="build"></div><ol class="b-steps">${STEPS.map((s, n) => `<li data-step="${n}" id="step-${n + 1}"><span class="st-n">${n + 1}</span><div><h3>${s.t[lang]}</h3><p>${s.d[lang]}</p><label><input type="checkbox" data-ck="s${n}"><span class="sr">${s.t[lang]}</span></label><button type="button" class="btn-line" data-see="${n}">${T.see}</button></div></li>`).join('')}</ol></div>`,
    wire: `${ol(T.wireNote)}${tb(T.wireHead, WIRES[lang])}`,
    software: `<p>${T.softReq}</p>${ol(T.soft)}${file('airpods-station-software.zip', T.softDl)}`,
    first: `${run(T.first)}<p>${T.firstNote}</p>`,
    test: `${ol(T.test)}<p>${T.testNote}</p>${tb(T.resHead, T.res)}${run([T.not])}`,
    trouble: run(T.trouble),
  };
  const nav = c => `<nav class="series ${c}" aria-label="${SERIES[lang].label}">${['phone', 'gantry', 'airpods'].map(k => `<a href="${R}/${lang}/${k === 'phone' ? '' : k + '/'}">${SERIES[lang][k]}</a>`).join('')}</nav>`;
  const data = { model: { ...model, url: asset('station.glb') }, parts: Object.fromEntries(Object.entries(PARTS).map(([k, v]) => [k, v[lang]])), steps: STEPS.map(s => ({ t: s.t[lang], p: s.p, e: s.e })), ui: { lid: T.lid, how: T.how, nogl: T.nogl } };
  const page = `<!doctype html>
<html lang="${HTML[lang]}" data-locale="${lang}" data-guide="phone-automation" data-boxes="1">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<script src="/guides/theme.js?v=20260924c"></script>
<title>${T.title} · REX</title>
<meta name="description" content="${esc(T.desc)}">
<meta name="robots" content="noindex, follow">
<meta name="theme-color" content="#f2f0ea" media="(prefers-color-scheme: light)"><meta name="theme-color" content="#0f1112" media="(prefers-color-scheme: dark)">
<link rel="canonical" href="https://zhaoyang.fr${route}">${LANGS.map(l => `<link rel="alternate" hreflang="${HREF[l]}" href="https://zhaoyang.fr${R}/${l}/airpods-build/">`).join('')}<link rel="alternate" hreflang="x-default" href="https://zhaoyang.fr${R}/en/airpods-build/">
<meta property="og:title" content="${esc(T.title)}"><meta property="og:description" content="${esc(T.desc)}"><meta property="og:type" content="article"><meta property="og:url" content="https://zhaoyang.fr${route}">
<link rel="icon" href="/guides/favicon.svg" type="image/svg+xml"><link rel="icon" href="/guides/favicon-32.png" sizes="32x32" type="image/png"><link rel="apple-touch-icon" href="/guides/apple-touch-icon.png">
<link rel="stylesheet" href="${asset('app.css')}"><link rel="stylesheet" href="${asset('report.css')}"><link rel="stylesheet" href="${asset('station.css')}">
<script type="module" src="${asset('station.js')}"></script>
</head>
<body class="rep b-page">
<a class="skip" href="#main">${T.h[0]}</a>
<header class="top">
<nav class="guide-navigation" aria-label="${T.title}"><a class="top-back" data-guide-home href="/guides/${lang}/">${T.back}</a></nav>
${nav('in-top')}
<button type="button" class="top-toc" aria-controls="toc" aria-expanded="false"><b data-current>${T.title}</b></button>
<nav class="top-langs" aria-label="${T.lang}">${LANGS.map(l => `<a href="${R}/${l}/airpods-build/" hreflang="${HREF[l]}" lang="${HTML[l]}"${l === lang ? ' aria-current="page"' : ''}>${l === 'zh' ? '中文' : l.toUpperCase()}</a>`).join('')}</nav>
<button type="button" class="top-theme" data-dark="${T.dark}" data-light="${T.light}"></button>
<div class="top-progress" aria-hidden="true"><i></i></div>
</header>
<nav class="toc" id="toc" aria-label="${T.title}">${nav('in-toc')}<ol><li class="toc-part"><span>${T.title}</span><ol>${IDS.map((id, n) => `<li><a href="#${id}"><span>${String(n + 1).padStart(2, '0')}</span>${T.nav[n]}</a></li>`).join('')}</ol></li></ol></nav>
<main id="main">
<section class="b-hero" id="top"><div class="b-copy"><h1>${T.title}</h1><p>${T.state}</p></div>
<div class="b-stage" data-slot="hero"><div class="b-view"><div class="b-gl"><img src="${asset('station-poster.webp')}" width="1200" height="800" alt="" fetchpriority="high"></div><p class="b-part" aria-live="polite">${T.how}</p><div class="b-ctl"><label>${T.ex}<input type="range" min="0" max="100" value="0" data-ex></label><button type="button" class="btn-line" data-lid aria-pressed="false">${T.lid[0]}</button><button type="button" class="btn-line" data-cut aria-pressed="false">${T.cut}</button><button type="button" class="btn-line" data-reset>${T.reset}</button></div></div></div>
</section>
${IDS.map((id, n) => `<section class="ch" id="${id}"><h2>${T.h[n]}</h2>${body[id]}</section>`).join('\n')}
</main>
<footer class="foot"><p>REX SAS · Toulouse</p><p><a data-guide-home href="/guides/${lang}/">${T.back}</a></p></footer>
<script type="application/json" id="page-data">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>
</body>
</html>
`;
  mkdirSync(join(pub, lang, 'airpods-build'), { recursive: true }); writeFileSync(join(pub, lang, 'airpods-build/index.html'), page);
  console.log(lang, page.length, 'g/h one', totals('a'), 'two', totals('b'));
}
