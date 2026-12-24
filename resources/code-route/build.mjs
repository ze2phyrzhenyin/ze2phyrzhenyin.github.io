// node resources/code-route/build.mjs [--dev]   writes public/guides/code-de-la-route/
import { createHash } from 'node:crypto'; import { mkdirSync, writeFileSync, readFileSync, existsSync, readdirSync, rmSync } from 'node:fs';
import { shell, LANGS } from './lib/shell.mjs'; import { problems, used, refs } from './lib/text.mjs';
import { Q } from './content/questions.mjs'; import { card, isPhoto } from './src/site/qcard.js';
const only = process.argv.find(a => a.startsWith('--lang='))?.slice(7).split(','), here = new URL('.', import.meta.url).pathname, OUT = new URL('../../public/guides/code-de-la-route/', import.meta.url).pathname, dev = process.argv.includes('--dev'), soft = process.argv.includes('--soft');
// three, @gltf-transform and esbuild live outside this repository: CODE_GUIDE_MODULES points to their node_modules.
const nodePaths = [process.env.CODE_GUIDE_MODULES, process.env.HOME + '/Developer/code-guide/node_modules', new URL('../../node_modules', import.meta.url).pathname].filter(p => p && existsSync(p + '/three'));
const esbuild = (await import(nodePaths[0] + '/esbuild/lib/main.js')).default;
// ---- scripts and styles ----
for (const d of ['js', 'css']) rmSync(OUT + 'assets/' + d, { recursive: true, force: true });
const pagesWithCode = readdirSync(here + 'src/site').filter(f => /^[a-z]+\.js$/.test(f));
const r = await esbuild.build({ entryPoints: pagesWithCode.map(f => here + 'src/site/' + f), outdir: OUT + 'assets/js', bundle: true, splitting: true, format: 'esm', target: 'es2022', minify: !dev, entryNames: '[name].[hash]', chunkNames: 'c.[hash]', nodePaths, metafile: true, legalComments: 'none', tsconfigRaw: '{}', logLevel: 'error', external: ['node:*'] });
const js = {}; for (const [f, o] of Object.entries(r.metafile.outputs)) if (o.entryPoint) js[o.entryPoint.split('/').pop().replace('.js', '')] = 'js/' + f.split('/').pop();
mkdirSync(OUT + 'assets/css', { recursive: true }); const css = {};
for (const f of readdirSync(here + 'css')) { const t = (await esbuild.transform(readFileSync(here + 'css/' + f, 'utf8'), { loader: 'css', minify: !dev, target: ['chrome111', 'safari16.4', 'firefox115'] })).code, h = createHash('sha256').update(t).digest('hex').slice(0, 8), n = f.replace('.css', `.${h}.css`); writeFileSync(OUT + 'assets/css/' + n, t); css[f.replace('.css', '')] = 'css/' + n; }
const EN = existsSync(here + 'content/questions.en.mjs') ? (await import(here + 'content/questions.en.mjs')).default : null;
// ---- pages ----
const load = async (l, p) => existsSync(`${here}content/${l}/${p}.mjs`) ? (await import(`${here}content/${l}/${p}.mjs`)).default : null;
const PAGES = readdirSync(here + 'pages').filter(f => f.endsWith('.mjs')).map(f => f.replace('.mjs', '')), shape = {}; let n = 0;
for (const lang of LANGS) {
  if (only && !only.includes(lang)) continue;
  const ui = await load(lang, 'ui'); if (!ui) { problems.push(lang + ': no ui'); continue; }
  const all = Object.fromEntries(await Promise.all(PAGES.map(async p => [p, await load(lang, p)])));
  const scenes = existsSync(`${here}content/scenes.${lang}.mjs`) ? await import(`${here}content/scenes.${lang}.mjs`) : null;
  for (const page of PAGES) {
    const c = all[page]; if (!c) { problems.push(`${lang}/${page}: no content`); continue; }
    const mod = await import(`${here}pages/${page}.mjs`), assets = page === 'home' ? '../assets' : '../../assets', ctx = { lang, page, ui, assets, all, scenes, used, en: EN };
    ctx.use = id => { if (!used.has(id)) used.set(id, new Set()); used.get(id).add(page); }; ctx.miss = id => problems.push(`${lang}/${page}: no source ${id}`);
    ctx.practice = id => { const t = all.questions; if (!t) return ''; const list = Q.filter(q => q[0].replace(/-\d+$/, '') === id); return `<div class="quiz"><h3>${t.heading}</h3>${list.map(q => { const tr = lang === 'en' ? EN?.[q[0]] : [q[6], q[7]]; if (!tr) { problems.push(`${lang}: question ${q[0]} not translated`); return ''; } return card([...q.slice(0, 6), ...tr], lang, t, { src: refs(q[2].split(' '), ctx), assets, cls: 'step' }).replace('<form ', `<form ${isPhoto(q[3]) && page === 'regles' ? `data-put="${q[3].replace(/&/g, '&amp;')}" ` : page === 'regles' ? `data-pic="${q[3] ?? ''}" ` : ''}`); }).join('')}</div>`; };
    if (mod.context) Object.assign(ctx, await mod.context(ctx));
    const body = mod.default(c, ctx), need = mod.need ?? {}, json = need.scenes && scenes ? `<script type="application/json" id="scenes">${JSON.stringify({ ui: scenes.ui, scenes: scenes.scenes }).replace(/</g, '\\u003c')}</script>` : '';
    const html = shell({ lang, page, ui, title: c?.title ?? ui.pages[page], desc: c?.desc ?? ui.site, body: body + json + (/regles|personnes/.test(page) && all.questions ? `<script type="application/json" id="quiz-t">${JSON.stringify(Object.fromEntries(['right', 'wrong', 'and', 'good', 'bad', 'none', 'noPic'].map(k => [k, all.questions[k]])))}</script>` : ''), assets, css: ['site', ...(need.css ?? [])].map(x => css[x]), js: ['site', ...(need.js ?? [])].map(x => js[x]).filter(Boolean), bodyClass: need.body ?? '' });
    const dir = OUT + lang + '/' + (page === 'home' ? '' : page + '/'); mkdirSync(dir, { recursive: true }); writeFileSync(dir + 'index.html', html); n++;
    (shape[page] ??= {})[lang] = JSON.stringify(c, (k, v) => typeof v === 'string' ? (k === 'id' || k === 'put' || k === 'src' ? v : 0) : v);
  }
}
for (const [p, s] of Object.entries(shape)) for (const l of LANGS) if (s[l] && s.zh && s[l] !== s.zh) problems.push(`${l}/${p}: structure differs from zh`);
writeFileSync(OUT + 'index.html', `<!doctype html><html lang="en" data-guide-entry=""><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex, follow"><title>Passing the French code de la route</title><link rel="icon" href="/guides/favicon.svg" type="image/svg+xml"><link rel="canonical" href="https://zhaoyang.fr/guides/code-de-la-route/en/"><script src="/guides/entry.js"></script><noscript><meta http-equiv="refresh" content="0;url=en/"></noscript></head><body><p><a href="en/">English</a> · <a href="fr/">Français</a> · <a href="zh/">中文</a></p></body></html>\n`);
const kb = f => (readFileSync(f).length / 1024).toFixed(0) + ' KB';
console.log(n, 'pages;', Object.entries(r.metafile.outputs).map(([f, o]) => f.split('/').pop() + ' ' + (o.bytes / 1024).toFixed(0)).join(', '));
if (problems.length) { console.log([...new Set(problems)].slice(0, 60).join('\n')); if (!dev && !soft) process.exitCode = 1; }
