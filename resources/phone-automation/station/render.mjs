// Shared by the tutorial page (build-station.mjs), the AirPods section of the first page (build.mjs) and the PDF (station/pdf.mjs).
import { readFileSync, writeFileSync, statSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { LANGS, SHOP, shopOf, ROWS, PLATES, STEPS, WIRES, UI, KIT } from './content.mjs';
const here = dirname(fileURLToPath(import.meta.url));
export const pub = join(here, '../../../public/guides/phone-automation'), R = '/guides/phone-automation', HTML = { zh: 'zh-CN', en: 'en', fr: 'fr' };
export const read = f => JSON.parse(readFileSync(join(here, f), 'utf8'));
const bom = read('bom.json'), plates = Object.values(read('plates.json'));
const hash = f => createHash('sha256').update(readFileSync(join(pub, 'assets', f))).digest('hex').slice(0, 8);
export const asset = f => `${R}/assets/${f}?v=${hash(f)}`;
export const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const size = f => { const b = existsSync(join(pub, 'files', f)) ? statSync(join(pub, 'files', f)).size : 0; return n => b > 1e6 ? `${n(b / 1e6, 1)} MB` : `${n(b / 1e3, 0)} KB`; };
const FR_SHOPS = { zh: '西班牙', en: 'Spain', fr: 'Espagne' };
export const IDS = ['trial', 'buy', 'print', 'build', 'wire', 'software', 'first', 'test', 'trouble', 'files'];

export function station(lang) {
  const T = UI[lang], K = KIT[lang], i = LANGS.indexOf(lang) - 1, num = (x, d = 2) => new Intl.NumberFormat(HTML[lang], { minimumFractionDigits: d, maximumFractionDigits: d }).format(x);
  const eur = x => lang === 'en' ? `€${num(x)}` : `${num(x)} €`;
  const rows = bom.rows.map((r, n) => {
    const k = Object.keys(ROWS).filter(k => r.name.startsWith(k)); if (k.length !== 1) throw new Error(`row without one translation: ${r.name}`);
    const [name, spec] = lang === 'zh' ? [r.name, r.spec] : ROWS[k[0]][i], key = shopOf(r.fr.shop), shop = SHOP.find(s => s[0] === key); if (!shop) throw new Error(`shop: ${key}`);
    return { n, name, spec, r, key, batch: shop[1] };
  });
  const li = x => {
    const { fr, cn, q1, q2, unit } = x.r, u = lang === 'zh' ? unit : ['m', 'kg'].includes(unit) ? unit : '', q = v => `${lang === 'zh' ? `${v} ${u}` : u ? `${v} ${u}` : `× ${v}`}`;
    const mark = fr.basis === '预估' ? T.est : fr.basis === '摘要' ? T.recheck : '';
    const price = v => `<b>${eur(fr.price * v)}</b>`;
    return `<li data-row${q1 ? '' : ' class="only2"'}><label><input type="checkbox" data-ck="b${x.n}"><span class="b-name">${esc(x.name)}</span></label><span class="b-q"><span class="q1">${q(q1)}</span><span class="q2">${q(q2)}</span></span><span class="b-p"><span class="q1">${price(q1)}</span><span class="q2">${price(q2)}</span></span><p>${esc(x.spec)}${fr.url ? `<a href="${esc(fr.url)}" rel="noopener nofollow" target="_blank">${esc(x.key === '@hw' ? T.hw : x.key)}</a>` : ''}${mark ? `<i>${mark}</i>` : ''}<span class="b-cn">${T.buyHead[3]} ${cn ? `${cn.url ? `<a href="${esc(cn.url)}" rel="noopener nofollow" target="_blank">` : ''}${cnPrice(cn)}${cn.url ? '</a>' : ''}` : T.noPrice}</span></p></li>`;
  };
  const cnPrice = c => /1688/.test(c.shop) ? `1688 ¥${num(c.price, c.price % 1 ? 2 : 0)}` : `AliExpress ${eur(c.price)}`;
  const batches = [1, 2, 3].map(b => `<div class="b-batch"><h3>${T.batch[b]}</h3>${SHOP.filter(s => s[1] === b).map(([key]) => { const l = rows.filter(x => x.key === key); if (!l.length) return ''; const sub = q => eur(l.reduce((a, x) => a + x.r[q] * x.r.fr.price, 0)); return `<section class="b-shop"><h4>${key === '@hw' ? T.hw : key === 'Feroca' ? `Feroca, ${FR_SHOPS[lang]}` : key}<span class="q1">${sub('q1')}</span><span class="q2">${sub('q2')}</span></h4><ul>${l.map(li).join('')}</ul></section>`; }).join('')}</div>`).join('');
  const t = bom.totals, sum = [['one', 'q1'], ['two', 'q2']].map(([k, c]) => `<dl class="b-sum ${c}"><div><dt>${T.total}</dt><dd>${eur(t[k])}</dd></div><div><dt>${T.ship}</dt><dd>${eur(t.ship)}</dd></div><div><dt>${T.sum}</dt><dd>${eur(t[k] + t.ship)}</dd></div></dl>`).join('');
  const file = (f, text, note = '') => `<p class="b-file"><a href="${R}/files/${f}" download>${text}</a><span>${size(f)(num)}${note ? ` · ${note}` : ''}</span></p>`;
  const pr = PLATES.map(([f, name, a, b], n) => ({ f, name: name[lang], a, b, ...plates[n] }));
  const totals = k => [pr.reduce((s, p) => s + p.grams * p[k], 0), pr.reduce((s, p) => s + p.hours * p[k], 0)];
  const tb = (head, body, cls = '') => `<div class="tbl ${cls}"><table><thead><tr>${head.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${body.map(r => `<tr${r.cls ? ` class="${r.cls}"` : ''}>${(r.c ?? r).map((c, n) => n ? `<td data-label="${head[n]}">${c}</td>` : `<th scope="row">${c}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  const printTable = tb(T.printHead, [...pr.map(p => ({ cls: p.a ? '' : 'only2', c: [p.f.split('-')[0], `${p.name}<a class="b-3mf" href="${R}/files/airpods-station-3mf/${p.f}.3mf" download>3MF, ${size(`airpods-station-3mf/${p.f}.3mf`)(num)}</a>`, p.material, num(p.grams, 0), num(p.hours, 1), `<span class="q1">${p.a}</span><span class="q2">${p.b}</span>`] })),
    ...['a', 'b'].map((k, n) => ({ cls: `sum q${n + 1}`, c: [T.tot, '', '', num(totals(k)[0], 0), num(totals(k)[1], 1), ''] }))], 'num b-print');
  const ol = a => `<ol class="b-ol">${a.map(x => `<li>${x}</li>`).join('')}</ol>`, ck = (a, id) => `<ol class="b-ck">${a.map((x, n) => `<li><label><input type="checkbox" data-ck="${id}${n}"><span>${x}</span></label></li>`).join('')}</ol>`;
  const run = a => a.map(([h, p]) => `<div class="runin"><h4>${h}</h4><p>${p}</p></div>`).join('');
  const seg = `<div class="seg b-boxes" role="group" aria-label="${T.buyHead[1]}"><button type="button" data-boxes="1" aria-pressed="true">${T.boxes[0]}</button><button type="button" data-boxes="2" aria-pressed="false">${T.boxes[1]}</button></div>`;
  // the CSV and the print edition list both quantities side by side
  const list = [[...K.listHead], ...rows.map(x => [x.name, x.spec, x.key === '@hw' ? T.hw : x.key, x.r.q1, x.r.q2, lang === 'zh' || ['m', 'kg'].includes(x.r.unit) ? x.r.unit : '', x.r.fr.price, x.r.fr.basis === '预估' ? T.est : x.r.fr.basis === '摘要' ? T.recheck : '', x.r.fr.url || '', x.r.cn ? x.r.cn.price : '', x.r.cn ? (/1688/.test(x.r.cn.shop) ? '1688, CNY' : 'AliExpress, EUR') : T.noPrice, x.r.cn?.url || '', x.batch])];
  if (lang !== 'zh') writeFileSync(join(pub, 'files', `airpods-station-parts-${lang}.csv`), '\uFEFF' + list.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\r\n'));
  const FILES = [['airpods-station-all.zip', K.all, K.allNote], [`airpods-station-tutorial-${lang}.pdf`, K.pdf, ''], ['airpods-station-parts.xlsx', K.xlsx, ''], ...(lang === 'zh' ? [] : [[`airpods-station-parts-${lang}.csv`, K.csv, '']]), ['airpods-station-print.zip', K.print, K.printNote], ['airpods-station-software.zip', K.soft, K.softNote]].filter(([f]) => existsSync(join(pub, 'files', f)));
  const filesList = `<ul class="b-files">${FILES.map(([f, t, n]) => `<li><a href="${R}/files/${f}" download>${t}</a><span>${n ? `${n} · ` : ''}${size(f)(num)}</span></li>`).join('')}</ul>`;
  const body = {
    trial: `<p>${T.trial[0]}</p>${ol(T.trial[1])}${run([T.trialEnd, T.trialNo, T.trialBad])}`,
    buy: `<div class="b-bar">${seg}${sum}</div>${batches}<p>${T.cnNote}</p>${run([T.tools])}${file('airpods-station-parts.xlsx', T.xlsx)}${lang === 'zh' ? '' : file(`airpods-station-parts-${lang}.csv`, K.csv)}<p class="src">${T.priceDate} ${T.saved}${lang === 'zh' ? '。' : '.'}</p>`,
    print: `<p>${T.printIntro[0]}</p>${ol(T.printOrder)}<div class="b-bar">${seg}</div>${printTable}${file('airpods-station-print.zip', T.dl, T.dlSrc)}`,
    build: `<div class="b-asm"><div class="b-stage" data-slot="build"></div><ol class="b-steps">${STEPS.map((s, n) => `<li data-step="${n}" id="step-${n + 1}"><span class="st-n">${n + 1}</span><div><h3>${s.t[lang]}</h3><p>${s.d[lang]}</p><label><input type="checkbox" data-ck="s${n}"><span class="sr">${s.t[lang]}</span></label><button type="button" class="btn-line" data-see="${n}">${T.see}</button></div></li>`).join('')}</ol></div>`,
    wire: `${ol(T.wireNote)}${tb(T.wireHead, WIRES[lang])}`,
    software: `<p>${T.softReq}</p>${ol(T.soft)}${file('airpods-station-software.zip', T.softDl)}`,
    first: `${run(T.first)}<p>${T.firstNote}</p>`,
    test: `${ol(T.test)}<p>${T.testNote}</p>${tb(T.resHead, T.res)}${run([T.not])}`,
    trouble: run(T.trouble),
    files: filesList,
  };
  const counts = ['a', 'b'].map(k => [pr.reduce((s, p) => s + p[k], 0), ...totals(k)]);
  return { T, K, body, eur, num, sum: t, rows, list, plates: pr, counts, steps: STEPS.map(s => ({ t: s.t[lang], d: s.d[lang] })), filesList, totals, asset, tb, ol, run };
}
