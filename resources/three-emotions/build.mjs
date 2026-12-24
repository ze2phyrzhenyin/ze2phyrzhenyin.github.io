// node resources/three-emotions/build.mjs   (from the repo root)
// film.json = the shots, text.mjs = the prose, files.json = picture name -> fingerprint in the studio's store.
// Pictures are read from storyboard.rex31.com/open/blob/<fingerprint>.
import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync, rmSync } from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { L, ui, desc, why, plot, times, rows, cams, camPos, refs, real, card, note, short, credits } from './text.mjs';

const here = path.dirname(fileURLToPath(import.meta.url)), root = path.join(here, '../..'), out = path.join(root, 'public/guides/three-emotions');
const film = JSON.parse(readFileSync(path.join(here, 'film.json'), 'utf8')), files = JSON.parse(readFileSync(path.join(here, 'files.json'), 'utf8'));
const steps = JSON.parse(readFileSync(path.join(here, 'plan.json'), 'utf8'));
const STORE = process.env.STORE || 'https://storyboard.rex31.com/open';
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// A picture the store has not taken yet (its disk is at the limit) is served from pic/ until the next build finds it there.
const PIC = path.join(out, 'pic'), own = new Set(); for (const [name, sha] of Object.entries(files)) { const q = await fetch(`${STORE}/blob/${sha}`); if (!q.ok) own.add(name); await q.arrayBuffer(); }
const src = name => { if (!files[name]) throw new Error('no picture: ' + name); if (own.has(name) && !existsSync(path.join(PIC, name + '.webp'))) throw new Error('neither stored nor local: ' + name); return own.has(name) ? `../pic/${name}.webp` : `${STORE}/blob/${files[name]}`; };
const tc = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

// time in the film
let t = 0; const byN = {}, part = {};
for (const p of film.parts) {
  p.at = t; t += p.card; p.first = t; p.shots = film.shots.filter(s => s.n[0].toLowerCase() === p.id);
  for (const s of p.shots) { s.p = p.id; s.at = t; t += s.s; byN[s.n] = s; }
  p.sum = p.shots.reduce((a, s) => a + s.s, 0); part[p.id] = p;
  if (p.sum < 60) throw new Error(p.id + ' is under a minute');
}
film.total = t + film.tail;
for (const c of Object.keys(cams)) if (!film.shots.some(s => s.cam === c)) throw new Error('unused camera ' + c);

const v = f => createHash('sha256').update(readFileSync(path.join(here, f))).digest('hex').slice(0, 8);
mkdirSync(path.join(out, 'assets'), { recursive: true });
for (const f of ['app.css', 'app.js']) writeFileSync(path.join(out, 'assets', f), readFileSync(path.join(here, f)));

// heading font: only the characters the headings use
const heads = L.map(l => film.title[l] + film.parts.map(p => p.name[l]).join('') + Object.values(ui[l].nav).join('') + why[l].map(w => w[0]).join('') + ui[l].greyTitle).join('') + '0123456789:';
const chars = [...new Set(heads)].filter(c => c.trim()).sort().join(''), fontFile = path.join(out, 'assets/serif.woff2'), charFile = path.join(here, 'serif-chars.txt');
if (!existsSync(fontFile) || !existsSync(charFile) || readFileSync(charFile, 'utf8') !== chars) {
  if (!process.env.PYFTSUBSET || !process.env.NOTO_SERIF) throw new Error('set PYFTSUBSET and NOTO_SERIF');
  execFileSync(process.env.PYFTSUBSET, [process.env.NOTO_SERIF, '--text=' + chars + ' ', '--flavor=woff2', '--layout-features=kern,palt,halt', '--output-file=' + fontFile]);
  writeFileSync(charFile, chars);
}
const fontV = createHash('sha256').update(readFileSync(fontFile)).digest('hex').slice(0, 8);

const img = (name, alt, cls = '', lazy = true) => `<img src="${src(name)}" data-pic="${name}" alt="${esc(alt)}" width="960" height="540"${cls ? ` class="${cls}"` : ''}${lazy ? ' loading="lazy"' : ''} decoding="async">`;

function plan(l) {
  const S = 74, x = a => ((a + .7) * S).toFixed(1), y = b => ((6.4 - b) * S).toFixed(1);
  const R = (x0, y0, x1, y1, c) => `<rect class="${c}" x="${x(x0)}" y="${y(y1)}" width="${((x1 - x0) * S).toFixed(1)}" height="${((y1 - y0) * S).toFixed(1)}"/>`;
  const O = (a, b2, q, c) => `<circle class="${c}" cx="${x(a)}" cy="${y(b2)}" r="${(q * S).toFixed(1)}"/>`;
  // room, kitchen behind its north wall, stairwell to the south
  let s = R(-.12, -.24, 4.84, 3.52, 'wall') + R(0, 0, 4.6, 3.4, 'floor') + R(.48, 3.4, 2.37, 6.32, 'wall') + R(.60, 3.52, 2.25, 6.2, 'floor');
  s += R(-.6, -2.9, 4.9, -.24, 'hall'); for (let i = 0; i < 10; i++) s += R(2.75 - .27 * (i + 1), -1.5, 2.75 - .27 * i, -.24, 'step') + (i < 8 ? R(2.75 - .27 * (i + 1), -2.9, 2.75 - .27 * i, -1.66, 'step') : '');
  s += R(3.22, -.24, 4.08, 0, 'open') + R(1.02, 3.4, 1.80, 3.52, 'open') + R(4.6, 1.35, 4.84, 2.55, 'glass') + R(1.0, 6.2, 1.75, 6.32, 'glass');
  s += R(2.02, 0, 2.90, .33, 'thing') + R(2.18, 2.67, 3.38, 3.37, 'thing') + R(1.70, 2.70, 2.14, 3.14, 'thing') + R(3.42, 2.70, 3.86, 3.14, 'thing') + R(1.68, 3.52, 2.25, 6.2, 'thing') + O(1.96, 4.535, .10, 'thing') + O(1.96, 4.905, .10, 'thing') + R(4.56, .13, 4.6, .87, 'thing');
  s += R(3.33, .19, 3.93, .59, 'thing') + O(2.70, 2.35, .16, 'lamp') + `<path class="shoe" d="M${x(3.55)} ${y(.30)}v-12M${x(3.67)} ${y(.30)}v-12"/>` + `<path class="swing" d="M${x(3.22)} ${y(0)}L${x(3.22)} ${y(.86)}A${.86 * S} ${.86 * S} 0 0 1 ${x(4.08)} ${y(0)}"/>`;
  let c = '';
  for (const [id, p] of Object.entries(camPos)) {
    const [px, py, ax, ay] = p, d = Math.atan2(ay - py, ax - px), half = Math.atan(18 / cams[id].mm), len = Math.max(.5, Math.hypot(ax - px, ay - py));
    const q = a => `${x(px + Math.cos(a) * len / Math.cos(half))} ${y(py + Math.sin(a) * len / Math.cos(half))}`;
    c += `<g class="cam" data-cam="${id}" tabindex="0" role="button" aria-label="${esc(cams[id].name[l])}"><path class="cone" d="M${x(px)} ${y(py)}L${q(d - half)}L${q(d + half)}Z"/><circle class="hit" cx="${x(px)}" cy="${y(py)}" r="20"/><circle class="dot" cx="${x(px)}" cy="${y(py)}" r="7"/></g>`;
  }
  return `<svg viewBox="0 0 418 692" class="plan" role="group" aria-label="${esc(ui[l].plan)}">${s}${c}</svg>`;
}

const ready = steps.done >= steps.text.zh.split('\n').length;    // the finished film is up: it comes first, the plan moves to the end
function page(l) {
  const u = ui[l], name = p => p.name[l];
  const door = film.door.map(([n, w]) => ({ n, t: byN[n].t, p: byN[n].p, w: w[l], pic: byN[n].pic, see: byN[n].see[l], hear: byN[n].hear[l] }));
  const nav = (ready ? ['film', 'board', 'night', 'set', 'why', 'refs', 'plan', 'making'] : ['plan', ...(steps.video ? ['film'] : []), 'board', 'night', 'set', 'why', 'refs', 'making']).map(k => `<a href="#${k}">${esc(u.nav[k])}</a>`).join('');
  const hero = `<header class="top" id="top"><div class="stage" data-stage>
<div class="frames">${door.map((d, i) => `<img src="${src(d.pic)}" data-pic="${d.pic}" alt="${esc(d.see)}" width="960" height="540" data-i="${i}"${i ? '' : ' class="on" fetchpriority="high"'} decoding="async">`).join('')}</div>
<div class="stage-t" aria-live="polite"><time data-time>${door[0].t}</time><p><b data-word>${esc(door[0].w)}</b><span data-hear>${esc(door[0].hear)}</span></p></div></div>
<div class="scrub"><button type="button" data-play aria-label="${esc(u.play)}" data-on="${esc(u.pause)}" data-off="${esc(u.play)}"><svg viewBox="0 0 20 20" aria-hidden="true"><path class="i-play" d="M6 3.5v13l10.500-6.500z"/><path class="i-pause" d="M5 3.500h3.500v13H5zM11.500 3.500H15v13h-3.500z"/></svg></button>
<ol aria-label="${esc(u.door)}">${door.map((d, i) => `<li><button type="button" data-go="${i}" class="p-${d.p}"${i ? '' : ' aria-current="true"'}><time>${d.t}</time><span>${esc(d.w)}</span></button></li>`).join('')}</ol></div>
<div class="title"><h1>${esc(film.title[l])}</h1><p class="syn">${esc(why[l][0][1][0])}</p><p class="whyshort">${esc(short[l])}</p><ul class="facts">${u.facts.map(f => `<li>${esc(f)}</li>`).join('')}</ul></div></header>`;

  const planS = `<section id="plan" class="sec${ready ? '' : ' first'}"><div class="sec-h"><h2>${esc(u.nav.plan)}</h2><p class="upd" data-upd="${esc(u.updated)}"></p></div><ol class="steps" data-plan data-see="${esc(u.see)}">${steps.text[l].split('\n').map((x, i) => { const [a, w] = x.split('｜'); return `<li${i < steps.done ? ' class="ok"' : ''}><b>${esc(a)}</b><span>${esc(w)}</span></li>`; }).join('')}</ol><div data-now-box data-now="${esc(u.now)}"></div></section>`;
  const vid = x => `<figure class="vid"><video controls preload="metadata" playsinline poster="${src(x.poster)}" src="${x.src}"></video><figcaption><span>${esc(x.name[l])}</span>${x.get ? `<a class="get" href="${x.get}" download>${esc(u.get)}<small>${esc(x.size[l])}</small></a>` : ''}</figcaption></figure>`;
  const filmS = steps.video ? `<section id="film" class="sec${ready ? ' first' : ''}"><h2>${esc(u.nav.film)}</h2>${steps.video.filter(x => !ready || x.get).map(vid).join('')}</section>` : '';
  const whyS = `<section id="why" class="sec"><h2>${esc(u.nav.why)}</h2><div class="why">${why[l].slice(1).map(([h, ps]) => `<div><h3>${esc(h)}</h3>${ps.map(p => `<p>${esc(p)}</p>`).join('')}</div>`).join('')}</div></section>`;
  const refS = `<section id="refs" class="sec"><h2>${esc(u.nav.refs)}</h2><ul class="refs">${refs.map(r => `<li><a href="${r.url}" rel="noopener" target="_blank">${esc(r.t[l])}</a><p>${esc(r.how[l])}</p><p class="use">${esc(r.use[l])}</p></li>`).join('')}</ul>
<h3 class="real-h" id="real">${esc(u.real)}</h3><ul class="real">${real.map(r => `<li><b>${esc(r.t[l])}</b><p>${esc(r.how[l])}</p><p class="src">${r.src.map(([n, h]) => `<a href="${esc(h)}" rel="noopener" target="_blank">${esc(n)}</a>`).join('')}</p></li>`).join('')}</ul>
<details class="credits"><summary>${esc(u.models)}</summary><ul>${credits.map(([n, by, h]) => `<li><a href="${h}" rel="noopener" target="_blank">${esc(n)}</a><span>${esc(by)}</span></li>`).join('')}</ul></details></section>`;

  const night = `<section id="night" class="sec"><h2>${esc(u.nav.night)}</h2>
<div class="plot">${film.parts.map((p, i) => `<div class="p-${p.id}"><h3>${esc(name(p))}<time>${p.clock}</time></h3><p>${esc(plot[l][i][0])}</p></div>`).join('')}</div>
<div class="grid-wrap" tabindex="0"><table class="grid"><thead><tr><th>${esc(u.moments)}</th>${times.map(x => `<th scope="col" class="p-${x < '20:00' ? 'a' : x < '22:00' ? 'b' : 'c'}">${x}</th>`).join('')}</tr></thead><tbody>${rows.map(r => {
    let c = 0, h = '';
    for (const [from, n, tone, w, because] of r.runs) { if (from > c) h += `<td colspan="${from - c}"></td>`; h += `<td colspan="${n}" class="tone-${tone}"><b>${esc(w[l])}</b>${because ? `<span>${esc(u.cause)}${l === 'zh' ? '' : ' '}${esc(because[l])}</span>` : ''}</td>`; c = from + n; }
    if (c > 8) throw new Error('row too long'); if (c < 8) h += `<td colspan="${8 - c}"></td>`;
    return `<tr><th scope="row">${esc(r.name[l])}</th>${h}</tr>`;
  }).join('')}</tbody></table></div></section>`;

  const bar = `<div class="bar34" role="list" aria-label="${esc(u.nav.board)}">${film.parts.map(p => `<span class="blk" style="flex:${p.card}"></span>` + p.shots.map(s => `<a role="listitem" href="#${s.n}" class="p-${p.id}" style="flex:${s.s}" title="${s.n}  ${s.s} s"><span class="sr">${s.n}</span></a>`).join('')).join('')}<span class="blk" style="flex:${film.tail}"></span></div>`;
  const C = u.cols, pics = s => `<button type="button" class="pics${s.from ? ' two' : ''}" data-zoom="${s.n}">${s.from ? img(s.from, '') : ''}${img(s.pic, s.see[l])}</button>`;
  const board = `<section id="board" class="sec wide"><div class="sec-h"><h2>${esc(u.nav.board)}</h2><button type="button" class="print" data-print>${esc(u.print)}</button></div>${bar}
${film.parts.map(p => `<div class="part p-${p.id}"><h3>${esc(name(p))}<span>${tc(p.first)}–${tc(p.first + p.sum)}　${p.sum} ${esc(u.sec)}</span></h3>
<table class="board"><thead><tr>${C.map(c => `<th scope="col">${esc(c)}</th>`).join('')}</tr></thead><tbody>
<tr class="blackrow"><td class="c-n"></td><td></td><td class="c-t"><b>${tc(p.at)}</b></td><td class="c-s">${p.card}</td><td colspan="4">${esc(p.id === 'a' ? u.titleCard : u.card)} “${esc(name(p))}”</td></tr>
${p.shots.map(s => `<tr id="${s.n}"><td class="c-n">${s.n}</td><td class="c-p">${pics(s)}</td><td class="c-t" data-h="${esc(C[2])}"><b>${tc(s.at)}</b><time>${s.t}</time></td><td class="c-s" data-h="${esc(C[3])}">${s.s}</td><td class="c-c" data-h="${esc(C[4])}">${esc(film.size[s.size][l])}<span>${cams[s.cam].mm} mm</span><span>${esc(u.height)} ${String(cams[s.cam].h).replace('.', l === 'fr' ? ',' : '.')} m</span></td><td class="c-see" data-h="${esc(C[5])}">${esc(s.see[l])}</td><td class="c-hear" data-h="${esc(C[6])}">${esc(s.hear[l])}</td><td class="c-why" data-h="${esc(C[7])}">${esc(s.why[l])}</td></tr>`).join('\n')}
${p.id === 'c' ? `<tr class="blackrow"><td class="c-n"></td><td></td><td class="c-t"><b>${tc(film.total - film.tail)}</b></td><td class="c-s">${film.tail}</td><td colspan="4">${esc(u.end)}</td></tr>` : ''}</tbody></table></div>`).join('\n')}</section>`;

  const order = Object.keys(cams).sort((a, b) => film.shots.filter(s => s.cam === b).length - film.shots.filter(s => s.cam === a).length);
  const pick = { door: 'door-3', handle: 'handle-1', hook: 'hook-1', stairs: 'stairs-1', clock: 'clock-2', window: 'window-2', table: 'table-1', stove: 'stove-1', phone: 'phone-1' };
  const set = `<section id="set" class="sec"><h2>${esc(u.nav.set)}</h2><div class="set">${plan(l)}<ul class="cams">${order.map(c => `<li data-cam="${c}"><button type="button">${img(pick[c], cams[c].name[l])}<b>${esc(cams[c].name[l])}</b><span>${cams[c].mm} mm　${esc(u.height)} ${String(cams[c].h).replace('.', l === 'fr' ? ',' : '.')} m　${esc(u.locked)}</span><span class="used">${film.shots.filter(s => s.cam === c).map(s => s.n).join(' ')}</span></button></li>`).join('')}</ul></div>
${files.grey ? `<figure class="grey"><figcaption><h3>${esc(u.greyTitle)}</h3><p>${esc(u.greyNote)}</p></figcaption>${`<img src="${src('grey')}" alt="${esc(u.greyAlt)}" width="1440" height="900" loading="lazy" decoding="async">`}</figure>` : ''}
<div class="notes">${note[l].map(([h, ps]) => `<div><h3>${esc(h)}</h3><ul>${ps.map(p => `<li>${esc(p)}</li>`).join('')}</ul></div>`).join('')}</div></section>`;
  const making = `<section id="making" class="sec"><h2>${esc(u.nav.making)}</h2>${ready ? steps.video.filter(x => !x.get).map(vid).join('') : ''}<div class="feed" data-feed="${STORE}/films/three-emotions" data-none="${esc(u.none)}" data-pics="${esc(u.pics)}" data-older="${esc(u.older)}"><noscript><p>${esc(u.none)}</p></noscript></div></section>`;

  const url = `https://zhaoyang.fr/guides/three-emotions/${l}/`, title = card[l][0], hl = { zh: 'zh-Hans', en: 'en', fr: 'fr' };
  return `<!doctype html>
<html lang="${{ zh: 'zh-CN', en: 'en', fr: 'fr' }[l]}" data-guide="three-emotions">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="robots" content="noindex,follow">
<meta name="color-scheme" content="light dark">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc[l])}">
<link rel="canonical" href="${url}">
${L.map(k => `<link rel="alternate" hreflang="${hl[k]}" href="https://zhaoyang.fr/guides/three-emotions/${k}/">`).join('\n')}
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc[l])}">
<meta property="og:type" content="article">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${src('door-3')}">
<link rel="icon" href="/guides/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/guides/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="/guides/apple-touch-icon.png">
<link rel="preconnect" href="https://storyboard.rex31.com">
<script>(()=>{const k='guide-color-theme',m=matchMedia('(prefers-color-scheme: dark)');let p;try{p=localStorage.getItem(k)}catch{}const ok=v=>v==='light'||v==='dark';function a(){const t=ok(p)?p:m.matches?'dark':'light';document.documentElement.dataset.theme=t;document.documentElement.style.colorScheme=t;document.dispatchEvent(new Event('guide-theme-change'))}window.GuideTheme={toggle(){p=document.documentElement.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem(k,p)}catch{}a()}};m.addEventListener('change',()=>{if(!ok(p))a()});a();document.documentElement.classList.add('js')})()</script>
<style>@font-face{font-family:"TE Serif";src:url(../assets/serif.woff2?v=${fontV}) format("woff2");font-weight:600;font-display:swap}</style>
<link rel="stylesheet" href="../assets/app.css?v=${v('app.css')}">
</head>
<body>
<nav class="bar guide-navigation"><a class="home" href="/guides/${l}/" data-guide-home>${esc(u.home)}</a><div class="links">${nav}</div><div class="right">${L.map(k => `<a href="/guides/three-emotions/${k}/" hreflang="${hl[k]}" lang="${hl[k]}"${k === l ? ' aria-current="page"' : ''}>${{ zh: '中', en: 'EN', fr: 'FR' }[k]}</a>`).join('')}<button type="button" data-theme-toggle data-l="${esc(u.theme.join('|'))}" aria-label="${esc(u.theme[0])}"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.500a6.500 6.500 0 1 0 0 13z" fill="currentColor"/><circle cx="8" cy="8" r="6.500" fill="none" stroke="currentColor" stroke-width="1.300"/></svg></button></div></nav>
<main id="main">
${hero}
${ready ? filmS : planS + '\n' + filmS}
${board}
${night}
${set}
${whyS}
${refS}
${ready ? planS + '\n' : ''}${making}
</main>
<dialog class="zoom"><button type="button" data-close aria-label="×">×</button><div data-zoom-in></div></dialog>
<script id="door" type="application/json">${JSON.stringify(door.map(({ t, p, w, hear }) => ({ t, p, w, hear }))).replace(/</g, '\\u003c')}</script>
<script src="../assets/app.js?v=${v('app.js')}" defer></script>
</body>
</html>
`;
}
for (const l of L) { mkdirSync(path.join(out, l), { recursive: true }); writeFileSync(path.join(out, l, 'index.html'), page(l)); }
writeFileSync(path.join(out, 'index.html'), `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,follow"><link rel="icon" href="/guides/favicon.svg" type="image/svg+xml"><title>${esc(card.zh[0])}</title><link rel="canonical" href="https://zhaoyang.fr/guides/three-emotions/zh/"><script>(()=>{const n=(navigator.languages||[navigator.language]).map(x=>x.slice(0,2).toLowerCase()).find(x=>['zh','en','fr'].includes(x))||'zh';location.replace('/guides/three-emotions/'+n+'/'+location.search+location.hash)})()</script><noscript><meta http-equiv="refresh" content="0;url=/guides/three-emotions/zh/"></noscript></head><body><p>${L.map(k => `<a href="/guides/three-emotions/${k}/">${{ zh: '中文', en: 'English', fr: 'Français' }[k]}</a>`).join(' ')}</p></body></html>\n`);
console.log(`three pages, ${film.shots.length} shots, ${tc(film.total)}`);
if (existsSync(PIC)) for (const f of readdirSync(PIC)) if (!own.has(f.replace(/\.webp$/, ''))) rmSync(path.join(PIC, f));
