// One question as HTML. The build uses it under every lesson, the page "questions" uses it in the browser.
import { LAMP } from './draw.js';
export const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const YES = { fr: ['OUI', 'NON'], zh: ['是', '否'], en: ['Yes', 'No'] };
const say = (s, l) => s === 'O' ? YES[l][0] : s === 'N' ? YES[l][1] : s;
const fine = s => s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u202f').replace(/ ([;!?»])/g, '\u202f$1').replace(/« /g, '«\u202f').replace(/ :/g, '\u00a0:').replace(/(\d) (?=(?:km\/h|m|cm|mm|mg|g|kg|euros|mètres?|points?|secondes?|jours?|ans?|minutes?)\b)/g, '$1\u00a0');
const space = s => s.replace(/([\u4e00-\u9fff])(?=[A-Za-z0-9])/g, '$1 ').replace(/([A-Za-z0-9%])(?=[\u4e00-\u9fff])/g, '$1 ');
/** [id, ok, sources, picture, fr, whyFr, tr, whyTr] → parts with lettered choices */
export function parse(q, lang) {
  const [id, ok, src, pic, fr, whyFr, tr, why] = q, parts = []; let k = 0;
  fr.forEach((s, i) => { const t = lang === 'fr' ? null : tr[i], z = x => lang === 'zh' ? space(x) : x; if (i === 0 || s.startsWith('| ')) parts.push({ q: fine(s.replace('| ', '')), t: t && z(t.replace('| ', '')), o: [] }); else parts.at(-1).o.push({ k: 'ABCDEFGH'[k++], fr: fine(say(s, 'fr')), t: t && z(say(t, lang)) }); });
  return { id, ok, src, pic, parts, lesson: id.replace(/-\d+$/, ''), why: lang === 'fr' ? fine(whyFr) : lang === 'zh' ? space(why) : why, whyFr: lang === 'fr' ? '' : fine(whyFr), many: ok.length > 1 };
}
/** A road sign or a warning lamp is drawn inside the card; everything else is a picture of the road. */
export const isDrawn = pic => /^signs=|^lamp=\w+-\w+$/.test(pic ?? ''), isPhoto = pic => !!pic && !isDrawn(pic);
export function figure(pic, assets) {
  if (!isDrawn(pic)) return ''; const [k, v] = pic.split('='); if (k === 'signs') return `<img class="q-sign" src="${assets}/signs/${v}.svg" alt="" width="150" height="150">`;
  if (k === 'lamp') { const [l, c] = v.split('-'); return `<div class="q-lamp is-${c}">${LAMP[l]}</div>`; }
}
/** t: the strings of content/<lang>/questions.mjs, src: HTML of the sources. */
export function card(q, lang, t, { src = '', assets = '..', fig = true, tag = 'h3', cls = '', n = '' } = {}) {
  const p = parse(q, lang), one = p.parts.length > 1 || !p.many;
  return `<form class="q ${cls}" data-q="${p.id}" data-ok="${p.ok}" novalidate>
<p class="q-how">${n ? `<b>${n}</b>` : ''}<span lang="fr">${p.parts.length > 1 ? 'Une réponse à chaque question' : p.many ? 'Plusieurs réponses' : 'Une réponse'}</span>${lang === 'fr' ? '' : `<button type="button" class="q-tr" aria-pressed="false">${esc(t.tr)}</button>`}<button type="button" class="q-say" hidden>${esc(t.say)}</button></p>
${fig ? figure(p.pic, assets) : ''}${p.parts.map((x, i) => `<fieldset><legend><${tag} lang="fr">${esc(x.q)}</${tag}></legend>${x.t ? `<p class="tr">${esc(x.t)}</p>` : ''}${x.o.map(o => `<label data-k="${o.k}"><input type="${one ? 'radio' : 'checkbox'}" name="${p.id}-${i}" value="${o.k}"><b>${o.k}</b><span><span lang="fr">${esc(o.fr)}</span>${o.t ? `<span class="tr">${esc(o.t)}</span>` : ''}</span></label>`).join('')}</fieldset>`).join('')}
<button class="q-go" type="submit">${esc(t.answer)}</button>
<div class="q-why" hidden aria-live="polite"><p class="q-res"></p><p>${esc(p.why)}${src}</p>${p.whyFr ? `<p class="q-fr" lang="fr">${esc(p.whyFr)}</p>` : ''}</div>
</form>`;
}
