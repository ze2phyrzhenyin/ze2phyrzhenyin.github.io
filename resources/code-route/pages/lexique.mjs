import { md, esc } from '../lib/text.mjs'; import { doc, paras } from '../lib/doc.mjs'; import { WORDS } from '../content/words.mjs';
/** Same order as `wordsGroups` in the plan: the calendar links to #g1 … #g13. */
export const ORDER = ['陷阱词', '道路和车道', '动作', '路口和让行', '标志标线信号', '速度和距离', '停车', '路上的人和车', '灯光和天气', '车和部件', '驾驶人', '事故和急救', '环保和手续'];
const EAR = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 6v4H5l3.5 3V3L5 6z" fill="currentColor"/><path d="M10.8 5.6a3.4 3.4 0 0 1 0 4.8M12.7 3.8a6 6 0 0 1 0 8.4" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>';
export default function render(c, ctx) {
  const i = { zh: [1, 5, 8], en: [2, 6, 9], fr: [null, null, 7] }[ctx.lang], G = ORDER, by = G.map(g => WORDS.filter(w => w[3] === g));
  const row = w => `<li data-w="${esc((w[0] + ' ' + (i[0] ? w[i[0]] : '')).toLowerCase())}"><div class="w"><button type="button" class="say" lang="fr" data-say="${esc(w[0].split(/[,;(]/)[0].trim())}" title="${esc(c.listen)}">${esc(w[0])}${EAR}</button>${i[0] ? `<span class="tr">${esc(w[i[0]])}</span>` : ''}</div><div class="ph"><button type="button" class="say" lang="fr" data-say="${esc(w[4])}" title="${esc(c.listen)}">${esc(w[4])}${EAR}</button>${i[1] ? `<span class="tr">${esc(w[i[1]])}</span>` : ''}${w[i[2]] ? `<p>${esc(w[i[2]])}</p>` : ''}</div></li>`;
  const tools = `<div class="lx-tools"><label><span>${esc(c.find)}</span><input type="search" name="q" autocomplete="off" spellcheck="false" placeholder="${esc(c.hintFind)}"></label>${i[0] ? `<button type="button" class="cover" aria-pressed="false" data-on="${esc(c.uncover)}" data-off="${esc(c.cover)}">${esc(c.cover)}</button>` : ''}<p class="lx-none" hidden>${esc(c.none)}</p></div>`;
  return doc(c, ctx, G.map((g, k) => ['g' + (k + 1), c.groups[g], (k ? '' : '') + `<ul class="lx">${by[k].map(row).join('')}</ul>`, 'wide']).concat([['apprendre', c.howName, paras(c.how, ctx)]]), { lead: tools, cls: 'lex' }) + `<p class="toast" role="status" hidden>${esc(c.noVoice)}</p>`;
}
export const need = { css: ['doc', 'lexique'], js: ['lexique'] };
