// Builds the two later reports of this guide: /guides/phone-automation/<lang>/{gantry,airpods}/.
//   node build-reports.mjs [--uploaded ISO] [--version 1] [--only gantry|airpods]
// Text: reports/<report>.<lang>.md (chapters, see reports/TRANSLATE.md). Figures, labels: reports/strings.mjs. Parts list: data/bom.<lang>.json.
import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import S, { SERIES, PAGES } from './reports/strings.mjs';
import { plan, PLAN_BOX, section, signal, beltPath } from './src/draw.js';

const here = dirname(fileURLToPath(import.meta.url)), out = join(here, '../../public/guides/phone-automation'), ROUTE = '/guides/phone-automation', LANGS = ['zh', 'en', 'fr'];
const arg = k => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : null; };
const VERSION = +(arg('--version') || 1), UPLOADED = new Date(arg('--uploaded') || Date.now()), V = `r${VERSION}-${UPLOADED.toISOString().replace(/[-:T]/g, '').slice(0, 12)}`;
const UI = {
  zh: { back: '返回攻略总页', skip: '跳到正文', toc: '目录', lang: '语言', dark: '切换到深色模式', light: '切换到亮色模式', tDark: '深色', tLight: '亮色', sim: '示意', replay: '再跑一次', no3d: '浏览器未开启 WebGL，三维图改为平面图。', ver: '第 {n} 版', up: '上传于', src: '本章出处' },
  en: { back: 'All guides', skip: 'Skip to the text', toc: 'Contents', lang: 'Language', dark: 'Switch to dark', light: 'Switch to light', tDark: 'Dark', tLight: 'Light', sim: 'Illustrative', replay: 'Run again', no3d: 'WebGL is off in this browser, so a flat drawing replaces the 3D view.', ver: 'Version {n}', up: 'uploaded', src: 'Sources' },
  fr: { back: 'Tous les guides', skip: 'Aller au texte', toc: 'Sommaire', lang: 'Langue', dark: 'Passer en sombre', light: 'Passer en clair', tDark: 'Sombre', tLight: 'Clair', sim: 'Illustratif', replay: 'Relancer', no3d: 'WebGL est désactivé dans ce navigateur, un dessin plat remplace la vue 3D.', ver: 'Version {n}', up: 'mise en ligne', src: 'Sources' },
};
const HTML_LANG = { zh: 'zh-CN', en: 'en', fr: 'fr' }, HREF = { zh: 'zh-Hans', en: 'en', fr: 'fr' };
const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const num = (n, l, d = 0) => Number(n).toLocaleString(l === 'zh' ? 'zh-CN' : l === 'fr' ? 'fr-FR' : 'en-GB', { minimumFractionDigits: d, maximumFractionDigits: d });
const eur = (n, l, d = 2) => l === 'fr' ? `${num(n, l, d)} €` : `€${num(n, l, d)}`, yuan = (n, l) => l === 'fr' ? `${num(n, l)} ¥` : `¥${num(n, l)}`;
const inline = s => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\[([^\]]+)\]\((https?:[^)\s]+(?:\([^)]*\))?[^)\s]*)\)/g, '<a href="$2" rel="noopener" target="_blank">$1</a>').replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
const lead = s => { const m = /^\*\*(.+?)\*\*\s*(.+)$/s.exec(s); return m ? [inline(m[1].replace(/[。.]$/, '')), m[2]] : null; };

function table(lines) {
  const cells = l => l.trim().replace(/^\||\|$/g, '').split('|').map(c => inline(c.trim())), head = cells(lines[0]), rows = lines.slice(2).map(cells);
  return tbl(head, rows);
}
const tbl = (head, rows, cls = '') => `<div class="tbl ${cls}"><table><thead><tr>${head.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => i ? `<td data-label="${head[i].replace(/<[^>]+>/g, '')}">${c}</td>` : `<th scope="row" data-label="${head[0]}">${c}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;

function parse(file) {
  const chs = [], text = readFileSync(join(here, file), 'utf8').split('\n'); let ch = null, dock = null, i = 0;
  while (i < text.length) {
    const l = text[i];
    if (!l.trim()) { i++; continue; }
    if (l.startsWith('@@ch ')) { const [a, nav, title, mode] = l.slice(5).split('|').map(x => x.trim()), [id, part] = a.split(' '); chs.push(ch = { id, part, nav, title, mode, dock, blocks: [] }); i++; continue; }
    if (l.startsWith('@@dock ')) { dock = l.slice(7).trim(); i++; continue; }
    if (l.startsWith('@@enddock')) { dock = null; i++; continue; }
    if (l.startsWith('@@w ')) { ch.blocks.push({ w: l.slice(4).trim() }); i++; continue; }
    if (l.startsWith('@@note ')) { const [t, p] = l.slice(7).split(' | '); ch.blocks.push({ note: [t, p] }); i++; continue; }
    if (l.startsWith('@@meta ')) { ch.blocks.push({ meta: l.slice(7) }); i++; continue; }
    if (l.startsWith('### ')) { ch.blocks.push({ h3: l.slice(4) }); i++; continue; }
    if (l.startsWith('|')) { const t = []; while (text[i]?.startsWith('|')) t.push(text[i++]); ch.blocks.push({ table: t }); continue; }
    const li = /^(\d+\.|-) /.exec(l);
    if (li) { const items = [], ol = li[1] !== '-'; while (i < text.length) { const m = /^(\d+\.|-) (.*)/.exec(text[i]); if (m && (m[1] !== '-') === ol) { items.push(m[2]); i++; } else if (!text[i].trim() && /^(\d+\.|-) /.test(text[i + 1] || '')) i++; else break; } ch.blocks.push({ list: items, ol }); continue; }
    if (l.startsWith('@@')) throw new Error(file + ': ' + l);
    ch.blocks.push({ p: l }); i++;
  }
  return chs;
}

// ---------- figures ----------
const FW = (name, inner, cls = '') => `<figure class="w rp rp-${name} ${cls}" data-w="${name}">${inner}</figure>`;
const REPORT = {};
const BOM = Object.fromEntries(LANGS.map(l => { const z = JSON.parse(readFileSync(join(here, 'data/bom.zh.json'))), t = l === 'zh' ? null : JSON.parse(readFileSync(join(here, `data/bom.${l}.json`))); const put = r => { const { zh, ...k } = r; return { ...k, ...(t ? t[r.id] : zh) }; }; return [l, { rows: z.rows.map(put), kit: z.kit.map(put) }]; }));
const RATE = 7.1757, r2 = n => Math.round(n * 100) / 100;
const first = BOM.zh.rows.filter(r => r.id <= 'M57'), FRONLY = ['M15', 'M16'];
const SUM = { cn: first.reduce((s, r) => s + (r.cn || 0), 0), fr: r2(first.reduce((s, r) => s + r.fr, 0)), quote: first.filter(r => r.frBasis === 'quote').reduce((s, r) => s + r.fr, 0), est: r2(first.filter(r => r.frBasis === 'est').reduce((s, r) => s + r.fr, 0)), mixCn: first.filter(r => !FRONLY.includes(r.id)).reduce((s, r) => s + (r.cn || 0), 0), mixFr: r2(first.filter(r => FRONLY.includes(r.id)).reduce((s, r) => s + r.fr, 0)), kit: BOM.zh.kit.slice(0, 3).reduce((s, r) => s + r.cn, 0) };
for (const [k, v] of Object.entries({ cn: 1048, fr: 972.55, quote: 281, est: 16.69, mixCn: 798, mixFr: 81.27, kit: 79 })) if (SUM[k] !== v) throw new Error(`sum ${k} ${SUM[k]} != ${v}`);

const W = {
  scope: (T) => `<div class="w rp-scope">${T.scope.map(([h, li]) => `<div><h4>${h}</h4><ul>${li.map(x => `<li>${x}</li>`).join('')}</ul></div>`).join('')}</div>`,
  groups: (T, l, u) => FW('groups', `<div class="gr-ctl"><div class="rng"><label for="gr-ex">${T.groups.explode}</label><input id="gr-ex" type="range" min="0" max="100" value="0"><output for="gr-ex">0 %</output></div><div class="seg" role="group">${Object.entries(T.groups.views).map(([k, n]) => `<button type="button" data-view="${k}" aria-pressed="${k === 'iso'}">${n}</button>`).join('')}</div></div><p class="rp-hint">${T.groups.hint}</p><ol class="gr-list">${T.groups.list.map(([n, s, d], i) => `<li><button type="button" data-g="${i}" aria-pressed="false"><b>${n}</b><span>${s}</span></button><p>${d}</p></li>`).join('')}</ol>`),
  corexy: (T) => FW('corexy', `<div class="cx-in"><svg viewBox="${PLAN_BOX}" role="img" aria-label="${esc(T.corexy.drag)}">${plan(0, 0)}</svg><div class="cx-side"><dl>${[['x', T.corexy.x, 'mm'], ['y', T.corexy.y, 'mm'], ['a', T.corexy.a, '°'], ['b', T.corexy.b, '°']].map(([k, n]) => `<div class="cx-${k}"><dt>${n}</dt><dd data-o="${k}">0</dd></div>`).join('')}</dl><div class="cx-btn">${T.corexy.only.map((n, i) => `<span class="cx-p"><button type="button" class="btn-line" data-move="${i}" data-s="-1" aria-label="${n} −">−</button><b>${n}</b><button type="button" class="btn-line" data-move="${i}" data-s="1" aria-label="${n} +">+</button></span>`).join('')}</div><button type="button" class="btn-line" data-home>${T.corexy.home}</button><p class="rp-hint">${T.corexy.drag}</p><p class="rp-hint">${T.corexy.calc}</p></div></div>`),
  stackfig: (T, l) => FW('stackfig', `<svg viewBox="-40 0 720 300" aria-hidden="true"></svg><div class="rp-sl"></div><p class="rp-out" aria-live="polite"></p>`),
  travel: (T) => FW('travel', `<div class="tv-n">${['l', 'r', 'f', 'b'].map(k => `<div data-m="${k}"><span>${T.travel[k]}</span><b></b></div>`).join('')}</div><div class="rp-sl two"></div><p class="rp-out" aria-live="polite"></p><p class="rp-hint">${T.travel.note}</p><button type="button" class="btn-line" data-reset>${T.travel.reset}</button>`),
  beltmap: (T, l) => { const L = beltPath('A', 0, 0, 5).len.at(-1); return `<figure class="w rp rp-beltmap">${['A', 'B'].map(k => `<div><h4 class="bk-${k}"><i></i>${T.belt[k]}</h4><svg viewBox="${PLAN_BOX}" role="img" aria-label="${esc(T.belt[k])}">${plan(0, 0, { only: k, n: true })}</svg></div>`).join('')}<figcaption><span class="lg m">${T.belt.motor}</span><span class="lg t">${T.belt.tooth}</span><span class="lg">${T.belt.plain}</span><span>${T.belt.len.replace('{n}', num(L, l))}</span></figcaption></figure>`; },
  duty: (T) => FW('duty', `<div class="rp-sl"></div><div class="dt-bar" aria-hidden="true"></div><dl class="rp-dl"><div><dt>${T.duty.on}</dt><dd data-o="on"></dd></div><div><dt>${T.duty.off}</dt><dd data-o="off"></dd></div><div><dt>${T.duty.cyc}</dt><dd data-o="cyc"></dd></div><div><dt>${T.duty.page}</dt><dd data-o="page"></dd></div></dl><p class="rp-hint" data-o="cap" data-cap="${esc(T.duty.cap)}">${T.duty.note}</p>`),
  touch45: (T, l) => FW('touch45', `<div class="t45"><div class="t45-ph"><div class="t45-hd"><b>REX45</b><span data-o="n">0 / 45</span></div><div class="t45-gr">${Array.from({ length: 45 }, (_, i) => `<i><span>${String(i + 1).padStart(2, '0')}</span><em></em></i>`).join('')}</div></div><div class="t45-side"><dl class="rp-dl"><div><dt>${T.touch.hit}</dt><dd data-o="hit">0</dd></div><div><dt>${T.touch.rep}</dt><dd data-o="rep">0</dd></div><div><dt>${T.touch.bad}</dt><dd data-o="bad">0</dd></div></dl><p class="rp-out" aria-live="polite">${T.touch.idle}</p><div class="acts"><button type="button" class="btn" data-go>${T.touch.start}</button><button type="button" class="btn-line" data-save disabled>${T.touch.save}</button></div><div class="t45-gate"><h4>${T.touch.gate}</h4><div aria-hidden="true">${'<i></i>'.repeat(450)}</div><p>${T.touch.gateTxt}</p></div><p class="rp-hint"><a href="${ROUTE}/files/REX-touch45-${l}.html" target="_blank">${T.touch.open}</a></p></div></div>`),
  takt: (T) => FW('takt', `<div class="rp-sl two"></div><dl class="rp-dl"><div class="hl"><dt>${T.takt.per}</dt><dd data-o="per"></dd></div><div><dt>${T.takt.st}</dt><dd data-o="st"></dd></div></dl>`),
  routes: (T, l) => { const c = n => n / RATE, rows = [[c(SUM.cn), 0, 0], [SUM.fr - SUM.quote - SUM.est, SUM.quote, SUM.est], [c(SUM.mixCn) + SUM.mixFr, 0, 0], [c(SUM.mixCn + SUM.kit) + SUM.mixFr, 0, 0]]; return `<figure class="w rp rp-routes">${T.routes.rows.map(([n, d], i) => { const v = rows[i], t = v.reduce((a, b) => a + b); return `<div class="rt${i === 2 ? ' pick' : ''}"><h4>${n}</h4><span class="rt-bar">${v.map((x, j) => x ? `<i class="k${j}" style="--w:${(x / SUM.fr * 100).toFixed(2)}%"></i>` : '').join('')}</span><b>${eur(t, l)}</b><p>${d}</p></div>`; }).join('')}<figcaption><span class="lg k0">${T.routes.firm}</span><span class="lg k1">${T.routes.quote}</span><span class="lg k2">${T.routes.est}</span><span>${T.routes.note}</span></figcaption></figure>`; },
  bom: (T, l) => {
    const B = BOM[l], b = T.bom, fs = x => x === 'list' ? '' : ` <small>${x === 'quote' ? b.quote : b.est}</small>`; let g = null, h = '';
    const links = a => a.map((u, i) => `<a href="${esc(u)}" rel="noopener" target="_blank">${esc(new URL(u).hostname.replace(/^(www|item|detail|gstore)\./, ''))}</a>`).join('');
    for (const r of [...B.rows, ...B.kit.map(k => ({ ...k, kit: 1, group: b.kitHead }))]) {
      if (r.group !== g) h += `${g ? '</div>' : ''}<div class="bm-g"><h3>${esc(g = r.group)}</h3>`;
      const cnEst = r.kit ? (r.cnBasis === '估算' ? 'est' : r.cnBasis === '询价' ? 'quote' : 'list') : r.cnEst ? 'est' : 'list', frB = r.kit ? (r.frBasis === '估算' ? 'est' : 'list') : r.frBasis;
      h += `<div class="bm" data-id="${r.id}"><code>${r.id}</code><button type="button" class="bm-n" aria-expanded="false"><b>${esc(r.name)}</b><span>${esc(r.cat)}</span></button><span class="bm-q">${r.qty} ${esc(r.unit)}</span><button type="button" class="bm-p" data-src="cn" aria-pressed="false"><i>${b.cn}</i>${r.cnIn ? `<small>${b.incl.replace('{id}', r.cnIn)}</small>` : `${l === 'fr' ? `${num(r.cn, l, r.cn % 1 ? 2 : 0)} ¥` : `¥${num(r.cn, l, r.cn % 1 ? 2 : 0)}`}${fs(cnEst)}`}</button><button type="button" class="bm-p" data-src="fr" aria-pressed="false"><i>${b.fr}</i>${eur(r.fr, l)}${fs(frB)}</button>
<div class="bm-more" hidden><dl><div><dt>${b.spec}</dt><dd>${esc(r.spec)}</dd></div>${r.frItem ? `<div><dt>${b.frItem}</dt><dd>${esc(r.frItem)}${r.pack ? ` · ${b.packs.replace('{need}', num(r.need, l)).replace('{packs}', `${r.packs} × ${r.pack}`)}` : ''}</dd></div>` : ''}<div><dt>${b.note}</dt><dd>${esc(r.note)}</dd></div><div><dt>${b.buyCn}</dt><dd class="lk">${links(r.cnUrl)}</dd></div><div><dt>${b.buyFr}</dt><dd class="lk">${links([r.frUrl])}</dd></div></dl></div></div>`;
    }
    return FW('bom', `<div class="bm-calc"><div class="bm-row"><span>${b.scope}</span><div class="seg" role="group" data-scope>${Object.entries(b.scopes).map(([k, n]) => `<button type="button" data-v="${k}" aria-pressed="${k === 'first'}">${n}</button>`).join('')}</div></div><div class="bm-row"><span>${b.fill}</span><div class="seg" role="group" data-fill>${Object.entries(b.fills).map(([k, n]) => `<button type="button" data-v="${k}" aria-pressed="${k === 'mix'}">${n}</button>`).join('')}</div></div><div class="bm-in">${[['rate', RATE, .0001], ['shipCn', 0, 1], ['shipFr', 0, 1], ['tax', 0, 1]].map(([k, v, s]) => `<label>${b[k]}<input type="number" inputmode="decimal" min="0" step="${s}" value="${v}" data-i="${k}"></label>`).join('')}</div><dl class="rp-dl" aria-live="polite"><div><dt>${b.goods} ${b.cn}</dt><dd data-o="cn"></dd></div><div><dt>${b.goods} ${b.fr}</dt><dd data-o="fr"></dd></div><div><dt>${b.ask}</dt><dd data-o="ask"></dd></div><div class="hl"><dt>${b.land}</dt><dd data-o="sum"></dd></div></dl></div><div class="bm-bar"><label class="sr" for="bm-q">${b.find}</label><input id="bm-q" type="search" placeholder="${b.find}" autocomplete="off" spellcheck="false"><button type="button" class="btn-line" data-csv>${b.csv}</button></div><div class="bm-list">${h}</div></div><p class="rp-hint" data-none hidden>${b.none}</p>`);
  },
  printed: (T) => tbl(T.printed.head, T.printed.rows.map(([f, n, q, d]) => [n, `<code>physiclaw_${f}</code>`, q, `<span class="mono">${d}</span>`].map((x, i) => i === 0 ? n : i === 1 ? `<code>physiclaw_${f}_x${q}</code>` : x)), '').replace(`>${T.printed.head[0]}</th><th scope="col">${T.printed.head[1]}`, `>${T.printed.head[1]}</th><th scope="col">${T.printed.head[0]}`),
  metal: (T) => tbl(T.metal.head, T.metal.rows) + `<p>${T.metal.note}</p>`,
  quote: (T) => { const t = readFileSync(join(here, 'reports/quote.txt'), 'utf8').split('\n===\n'), by = { zh: t[0], fr: t[1] }, ks = Object.keys(T.quote.tabs); return FW('quote', `<div class="lt-tabs" role="tablist">${ks.map((k, i) => `<button type="button" role="tab" data-q="${k}" aria-selected="${!i}">${T.quote.tabs[k]}</button>`).join('')}</div><div class="lt-body">${ks.map((k, i) => `<pre data-q="${k}"${i ? ' hidden' : ''}>${esc(by[k].trim())}</pre>`).join('')}<button type="button" class="btn-line" data-copy data-ok="${T.quote.copied}">${T.quote.copy}</button></div>`); },
  gantryfiles: (T, l) => files(T.files, l), podfiles: (T, l) => files(T.files, l),
  // AirPods
  four: (T) => `<div class="w rp-four">${T.four.map(([n, r, d], i) => `<div class="${i < 2 ? 'a' : 'b'}"><span>${r}</span><h4>${n}</h4><p>${d}</p></div>`).join('')}</div>`,
  unknowns: (T, l, u) => FW('unknowns', `<div class="rp-sl two"></div><div class="un-r">${T.unknowns.rows.map(n => `<div><span>${n}</span><b>0.0 dB</b><i></i></div>`).join('')}</div><p class="rp-out" aria-live="polite"></p><div class="acts"><button type="button" class="btn-line" data-cancel>${T.unknowns.cancel}</button><button type="button" class="btn-line" data-reset>${T.unknowns.reset}</button></div>`),
  section: (T, l) => FW('section', `<svg viewBox="-136 20 774 315" aria-hidden="true">${section(1, 5, T.section, n => num(n, l, 1))}</svg><div class="rp-sl two"></div><p class="rp-out" aria-live="polite"></p>`),
  chain: (T) => `<figure class="w rp-chain">${T.chain.lanes.map(([n, s], i) => `<div class="cn-l ${i ? 'b' : 'a'}"><h4>${n}</h4><ol>${s.map(([a, d]) => `<li><b>${a}</b><span>${d}</span></li>`).join('')}</ol></div>`).join('')}</figure>`,
  podbudget: (T, l) => { const b = T.budget, core = r2(b.items.reduce((s, i) => s + i[1] * i[2], 0)); if (core !== 141.58) throw new Error('core ' + core); const M = 302; return tbl(b.head, [...b.items.map(([n, q, p, u]) => [`<a href="${u}" rel="noopener" target="_blank">${n}</a>`, `${q} × ${eur(p, l)}`, eur(q * p, l)]), [b.core, '', `<b>${eur(core, l)}</b>`]], 'num2') + `<figure class="w rp rp-pod"><div class="pb"><i class="k0" style="--w:${core / M * 100}%"><b>${b.core} ${eur(core, l)}</b></i><i class="k1" style="--w:${65 / M * 100}%"><b>${b.mech} ${eur(65, l, 0)}</b></i><i class="k2" style="--w:${80 / M * 100}%"><b>${l === 'fr' ? 'à' : '–'} ${eur(145, l, 0)}</b></i><i class="k3" style="--w:${14.9 / M * 100}%"></i></div><figcaption><span class="lg k0">${b.core}</span><span class="lg k1">${b.mech}</span><span class="lg k3">${b.cable} ${eur(14.9, l)}</span><span>${b.total} ${l === 'fr' ? '207–302 €' : '€207–302'}</span></figcaption></figure>`; },
  seconds: (T) => { let t = 0; return `<figure class="w rp-sec"><div class="sx">${T.seconds.rows.map(([n, s], i) => { const a = t; t += s; return `<div class="s${i}" style="--s:${s}"><i></i><b>${s}</b></div>`; }).join('')}</div><ol>${T.seconds.rows.map(([n, s], i) => `<li class="s${i}"><i></i>${n}<b>${s} ${T.seconds.sec}</b></li>`).join('')}</ol><figcaption>${T.seconds.note}</figcaption></figure>`; },
  signal: (T) => `<figure class="w rp rp-signal"><div class="sg-sc"><svg viewBox="20 0 650 348" role="img" aria-label="${esc(T.signal.cap)}">${signal(T.signal)}</svg></div><figcaption>${T.signal.cap}</figcaption></figure>`,
  direction: (T, l, u) => FW('direction', `<div class="dr-ex"><span>${T.direction.load}</span><div class="seg" role="group">${Object.entries(T.direction.names).map(([k, n]) => `<button type="button" data-ex="${k}" aria-pressed="false">${n}</button>`).join('')}</div></div><div class="dr-two">${['L', 'R'].map(k => `<div data-r="${k}"><h4>${T.direction[k]}</h4><div class="dr-bars">${T.direction.seg.map((s, i) => `<label><span>${s}</span><input type="range" min="-60" max="-20" step="0.5" value="-40" aria-label="${T.direction[k]}, ${i + 1}, ${s}"><output></output></label>`).join('')}</div><p class="dr-d">${T.direction.D}<b></b></p></div>`).join('')}</div><div class="dr-v" aria-live="polite"><code></code><h4></h4><p></p></div><p class="rp-hint">${T.direction.drag} ${T.direction.cap}</p>`),
  baseline: (T) => FW('baseline', `<div class="bl-in"><div></div><b>${T.baseline.l}</b><b>${T.baseline.r}</b>${[['ref', -35, -38], ['test', -42, -39]].map(([k, a, b]) => `<span>${T.baseline[k]} dBFS</span><input type="number" step="1" value="${a}" data-i="${k}L" aria-label="${T.baseline[k]} ${T.baseline.l}"><input type="number" step="1" value="${b}" data-i="${k}R" aria-label="${T.baseline[k]} ${T.baseline.r}">`).join('')}</div><dl class="rp-dl"><div><dt>${T.baseline.raw}</dt><dd data-o="raw"></dd></div><div><dt>${T.baseline.dl}</dt><dd data-o="dl"></dd></div><div><dt>${T.baseline.dr}</dt><dd data-o="dr"></dd></div><div class="hl"><dt>${T.baseline.corr}</dt><dd data-o="corr"></dd></div></dl><p class="rp-out" aria-live="polite"></p><div class="acts"><button type="button" class="btn-line" data-set="-35,-38,-42,-39">${T.baseline.ex}</button><button type="button" class="btn-line" data-set="-35,-38,-42,-45">${T.baseline.both}</button></div>`),
  bound: (T) => FW('bound', `<div class="rp-sl"></div><svg viewBox="0 0 640 220" aria-hidden="true"></svg><p class="rp-out" aria-live="polite"></p>`, 'w-bound'),
  result: (T, l, u) => FW('result', `<span class="sim">${u.sim}</span><div class="rs-four">${T.result.items.map((n, i) => `<button type="button" data-k="${i}" data-s="0"><span>${n}</span><b></b><small></small></button>`).join('')}</div><p class="rs-all" aria-live="polite"></p><p class="rs-un"><b>${T.result.untested}</b> ${T.result.list}</p><p class="rp-hint">${T.result.hint}</p>`),
  allsources: (T, l, u, ctx) => `<div class="w w-sources open">${ctx.sources.map(s => `<section><h4><span>${s.n}</span>${s.title}</h4><p>${s.links.map(([t, h]) => `<a href="${esc(h)}" rel="noopener" target="_blank">${esc(t)}</a>`).join('')}</p></section>`).join('')}</div>`,
};
const files = (list, l) => `<ul class="w w-files">${list.map(([f, n]) => `<li><a href="${ROUTE}/${f === '@csv' ? `files/REX-corexy-parts-${l}.csv` : f === 'files/REX-touch45.html' ? `files/REX-touch45-${l}.html` : f}" download>${n}</a></li>`).join('')}</ul>`;

function block(b, ctx) {
  const { T, lang, u } = ctx;
  if (b.w) { if (!W[b.w]) throw new Error('figure ' + b.w); return W[b.w](T, lang, u, ctx); }
  if (b.h3) return `<h3>${inline(b.h3)}</h3>`;
  if (b.meta) return `<p class="ch-meta">${inline(b.meta)}</p>`;
  if (b.note) return `<aside class="mnote"><h4>${inline(b.note[0])}</h4><p>${inline(b.note[1])}</p></aside>`;
  if (b.table) return table(b.table);
  if (b.list) {
    const L = b.list.map(x => [lead(x), x]);
    if (L.every(([a]) => a)) return `<ol class="steps${b.ol ? '' : ' plain'}">${L.map(([[t, p]], i) => `<li>${b.ol ? `<span class="st-n">${i + 1}</span>` : ''}<h4>${t}</h4><p>${inline(p)}</p></li>`).join('')}</ol>`;
    return b.ol ? `<ol class="steps">${b.list.map((x, i) => `<li><span class="st-n">${i + 1}</span><p class="one">${inline(x)}</p></li>`).join('')}</ol>` : `<ul class="ck">${b.list.map(x => `<li>${inline(x)}</li>`).join('')}</ul>`;
  }
  const d = lead(b.p); if (d) return `<div class="runin"><h4>${d[0]}</h4><p>${inline(d[1])}</p></div>`;
  return `<p>${inline(b.p)}</p>`;
}

const OWN = { gantry: ['gantry.js', 'main'], airpods: ['airpods.js', 'fixture'] };
function page(report, lang) {
  const T = S[report][lang], u = UI[lang], chs = parse(`reports/${report}.${lang}.md`), route = `${ROUTE}/${lang}/${report}/`, n2 = i => String(i + 1).padStart(2, '0');
  const ctx = { T, lang, u, sources: chs.map((c, i) => ({ n: n2(i), title: c.title, links: [...new Map(c.blocks.flatMap(b => [b.p, b.note?.[1], ...(b.list || []), ...(b.table || [])]).filter(Boolean).flatMap(s => [...s.matchAll(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g)].map(m => [m[2], m[1]]))).entries()].map(([h, t]) => [t, h]) })).filter(s => s.links.length) };
  if (report === 'airpods') ctx.sources.push({ n: n2(chs.findIndex(c => c.id === 'budget')), title: chs.find(c => c.id === 'budget').title, links: T.budget.items.map(i => [i[0], i[3]]) });
  ctx.sources = Object.values(ctx.sources.reduce((a, s) => { (a[s.n] ||= { ...s, links: [] }).links.push(...s.links); return a; }, {})).sort((a, b) => a.n - b.n);
  const chapter = (c, i) => `<section class="ch" id="${c.id}" data-part="${c.part}"${c.mode ? ` data-mode="${c.mode}"` : ''}>\n<h2><span class="ch-n">${n2(i)}</span>${inline(c.title)}</h2>\n${c.blocks.map(b => block(b, ctx)).join('\n')}\n</section>`;
  let body = '', part = null;
  for (let i = 0; i < chs.length; i++) {
    const c = chs[i];
    const mark = c.part !== part ? `<div class="part-mark" id="part-${c.part.toLowerCase()}"><span>${c.part}</span>${T.parts[c.part]}</div>` : ''; part = c.part;
    if (!c.dock) { body += `${mark}<div class="solo">${chapter(c, i)}</div>\n`; continue; }
    let seq = chapter(c, i); while (chs[i + 1]?.dock === c.dock) { i++; const d = chs[i]; if (d.part !== part) { part = d.part; seq += `<div class="part-mark in" id="part-${part.toLowerCase()}"><span>${part}</span>${T.parts[part]}</div>`; } seq += '\n' + chapter(d, i); }
    const hint = typeof T.dock === 'string' ? T.dock : T.dock[c.dock];
    body += `${mark}<div class="dock"><div class="dock-text">${seq}</div><div class="dock-view"><div class="dock-sticky" data-slot="${c.dock}"><p class="dock-hint">${hint}</p></div></div></div>\n`;
  }
  const toc = Object.entries(T.parts).map(([p, n]) => `<li class="toc-part"><span>${n}</span><ol>${chs.map((c, i) => [c, i]).filter(([c]) => c.part === p).map(([c, i]) => `<li><a href="#${c.id}"><span>${n2(i)}</span>${inline(c.nav)}</a></li>`).join('')}</ol></li>`).join('');
  const series = SERIES[lang], nav = cls => `<nav class="series ${cls}" aria-label="${series.label}">${PAGES.map(([k, path]) => `<a href="${ROUTE}/${lang}/${path}"${k === report ? ' aria-current="page"' : ''}>${series[k]}</a>`).join('')}</nav>`;
  const up = new Intl.DateTimeFormat(HTML_LANG[lang] === 'en' ? 'en-GB' : HTML_LANG[lang], { timeZone: 'Europe/Paris', year: 'numeric', month: lang === 'zh' ? 'numeric' : 'long', day: 'numeric', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(UPLOADED);
  const log = report === 'gantry'
    ? `<div class="runlog rl45"><p class="rl-head">${T.log.head}<span data-o="n">0 / 45</span></p><div class="rl-grid" aria-hidden="true">${'<i></i>'.repeat(45)}</div><dl>${['x', 'y', 'a', 'b'].map(k => `<div><dt>${T.log[k]}</dt><dd data-o="${k}">0</dd></div>`).join('')}</dl><p class="rl-note">${T.log.note}</p><p class="rl-end">${T.log.end}</p><button type="button" class="btn-line rl-replay" hidden>${u.replay}</button></div>`
    : `<div class="runlog rlab"><p class="rl-head">${T.log.head}</p><ol>${T.log.lines.map(([k, d, c]) => `<li data-step="${k}"><span>${d}</span><code class="rc rc-PASS">${c}</code></li>`).join('')}</ol><p class="rl-end">${T.log.end}</p><button type="button" class="btn-line rl-replay" hidden>${u.replay}</button></div>`;
  const fallback = report === 'gantry' ? `<svg class="hero-fallback" viewBox="${PLAN_BOX}" aria-hidden="true">${plan(20, 10)}</svg>` : `<svg class="hero-fallback" viewBox="-136 20 774 315" aria-hidden="true">${section(1, 5, T.section, n => num(n, lang, 1))}</svg>`;
  const { hero, log: _l, meta, parts, files: _f, scope, printed, quote, routes, belt, chain, budget, seconds, signal: _s, four, dock, ...w } = T;
  if (report === 'gantry') w.rows = BOM[lang].rows.concat(BOM[lang].kit).map(r => [r.id, r.cn, r.cnIn || null, r.fr, r.frBasis === 'quote' ? 1 : 0, r.name, r.qty, r.unit, r.cnUrl[0], r.frUrl, r.group || T.bom.kitHead]);
  const P = { lang, v: V, base: `${ROUTE}/assets/`, scene: OWN[report][0], report, ui: { no3d: u.no3d }, w };
  const doc = `<!doctype html>
<html lang="${HTML_LANG[lang]}" data-locale="${lang}" data-guide="phone-automation">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<script src="/guides/theme.js?v=20260924c"></script>
<title>${esc(meta.title)} · REX</title>
<meta name="description" content="${esc(meta.description)}">
<meta name="robots" content="noindex, follow">
<meta name="theme-color" content="#f2f0ea" media="(prefers-color-scheme: light)"><meta name="theme-color" content="#0f1112" media="(prefers-color-scheme: dark)">
<link rel="canonical" href="https://zhaoyang.fr${route}">${LANGS.map(l => `<link rel="alternate" hreflang="${HREF[l]}" href="https://zhaoyang.fr${ROUTE}/${l}/${report}/">`).join('')}<link rel="alternate" hreflang="x-default" href="https://zhaoyang.fr${ROUTE}/en/${report}/">
<meta property="og:title" content="${esc(meta.title)}"><meta property="og:description" content="${esc(meta.description)}"><meta property="og:type" content="article"><meta property="og:url" content="https://zhaoyang.fr${route}">
<link rel="icon" href="/guides/favicon.svg" type="image/svg+xml"><link rel="icon" href="/guides/favicon-32.png" sizes="32x32" type="image/png"><link rel="apple-touch-icon" href="/guides/apple-touch-icon.png">
<link rel="stylesheet" href="${ROUTE}/assets/app.css?${V}"><link rel="stylesheet" href="${ROUTE}/assets/report.css?${V}">
<script type="module" src="${ROUTE}/assets/report.js?${V}"></script>
</head>
<body class="rep rep-${report}">
<a class="skip" href="#main">${u.skip}</a>
<header class="top">
<nav class="guide-navigation" aria-label="${esc(meta.title)}"><a class="top-back" data-guide-home href="/guides/${lang}/">${u.back}</a></nav>
${nav('in-top')}
<button type="button" class="top-toc" aria-controls="toc" aria-expanded="false"><span>${u.toc}</span><b data-current></b></button>
<nav class="top-langs" aria-label="${u.lang}">${LANGS.map(l => `<a href="${ROUTE}/${l}/${report}/" hreflang="${HREF[l]}" lang="${HTML_LANG[l]}"${l === lang ? ' aria-current="page"' : ''}>${l === 'zh' ? '中文' : l.toUpperCase()}</a>`).join('')}</nav>
<button type="button" class="top-theme" data-label-dark="${u.dark}" data-label-light="${u.light}" data-text-dark="${u.tDark}" data-text-light="${u.tLight}"></button>
<div class="top-progress" aria-hidden="true"><i></i></div>
</header>
<nav class="toc" id="toc" aria-label="${u.toc}">${nav('in-toc')}<ol>${toc}</ol></nav>
<main id="main">
<section class="hero" id="top">
<div class="hero-slot" data-slot="hero">${fallback}<p class="hero-how">${hero.how}</p></div>
<div class="hero-copy">
<h1>${hero.title}</h1>
<p class="hero-decision">${hero.decision}</p>
<p class="hero-meta">${hero.meta}</p>${hero.more ? `
<p class="hero-more"><a class="btn-line" href="${ROUTE}/${lang}/${hero.more[0]}/">${hero.more[1]}</a></p>` : ''}
<p class="hero-ver">${hero.ver.map(x => `<span>${x}</span>`).join('')}<span>${u.ver.replace('{n}', VERSION)} · ${u.up} ${esc(up)}</span></p>
</div>
${log}
</section>
${body}</main>
<footer class="foot"><p>REX SAS · Toulouse · ${hero.ver[0]}</p><p><a data-guide-home href="/guides/${lang}/">${u.back}</a></p></footer>
<script type="application/json" id="page-data">${JSON.stringify(P).replace(/</g, '\\u003c')}</script>
</body>
</html>
`;
  mkdirSync(join(out, lang, report), { recursive: true }); writeFileSync(join(out, lang, report, 'index.html'), doc);
}
for (const f of ['corexy.js', 'draw.js']) copyFileSync(join(here, 'src', f), join(out, 'assets', f));
for (const l of LANGS) {
  for (const r of arg('--only') ? [arg('--only')] : ['gantry', 'airpods']) page(r, l);
  const b = S.gantry[l].bom, q = v => `"${String(v ?? '').replace(/"/g, '""')}"`, h = ['#', b.scope, b.spec, b.qty, '', `${b.cn} ¥`, `${b.fr} €`, b.frItem, b.note, b.buyCn, b.buyFr];
  writeFileSync(join(out, 'files', `REX-corexy-parts-${l}.csv`), '\uFEFF' + [h.map(q).join(','), ...[...BOM[l].rows, ...BOM[l].kit].map(r => [r.id, r.name, r.spec, r.qty, r.unit, r.cnIn ? b.incl.replace('{id}', r.cnIn) : r.cn, r.fr, r.frItem, r.note, r.cnUrl.join(' '), r.frUrl].map(q).join(','))].join('\r\n'));
}
console.log('built reports', V);
