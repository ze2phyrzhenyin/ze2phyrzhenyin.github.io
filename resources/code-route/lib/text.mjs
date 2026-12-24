// The small markup of the content files. Everything is escaped first.
//   _priorité à droite_   French word        **…**  strong        :AB4:  small road sign
//   [text](?sign=AB4)     sets the model     [text](/panneaux#AB4) page of the guide     [text](https://…)
//   {c4-stop R415-6}      sources of the sentence before
import { SOURCES } from '../content/sources.mjs';
import { signAlt } from './signs.mjs';
export const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export const used = new Map(); // source id -> set of "lang/page"
export const problems = [];
export function refs(ids, ctx) {
  const seen = new Set(), out = [];
  for (const id of ids) {
    const s = SOURCES[id]; if (!s) { problems.push(`${ctx.lang}/${ctx.page}: no source ${id}`); continue; }
    if (!used.has(id)) used.set(id, new Set()); used.get(id).add(ctx.page); if (seen.has(s[0])) continue; seen.add(s[0]);
    if (s[0][0] === '@') { out.push(ctx.page === 'experiences' ? `<span class="nb">${esc(ctx.ui.own[s[0].slice(1)])}</span>` : `<a class="nb" href="${esc(link(s[1], ctx))}">${esc(ctx.ui.own[s[0].slice(1)])}</a>`); continue; }
    out.push(`<a${s[0].length < 27 ? ' class="nb"' : ''} href="${esc(s[1])}" target="_blank" rel="noopener noreferrer">${esc(s[0])}</a>`);
  }
  if (!out.length) return ''; if (ctx.page === 'home') out.splice(2); const few = out.length > 3 ? 2 : 3;
  return `<span class="src">${out.slice(0, few).join(' ')}${out.length > few ? ` <button type="button" class="src-all" aria-expanded="false">${esc(ctx.ui.srcMore)}</button><span class="src-rest" hidden> ${out.slice(few).join(' ')}</span>` : ''}</span>`;
}
export const link = (to, ctx) => { const [path, hash] = to.split('#'), p = path.replace(/^\/|\/$/g, ''); return (ctx.page === 'home' ? './' : '../') + (p ? p + '/' : '') + (hash ? '#' + hash : ''); };
export function md(s, ctx) {
  if (s == null) { problems.push(`${ctx.lang}/${ctx.page}: empty text`); return ''; }
  const keep = [], hold = h => `\u0000${keep.push(h) - 1}\u0000`;
  let t = String(s).replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, a, to) => {
    const inner = md(a, ctx);
    if (to.startsWith('?')) return hold(`<button type="button" class="put" data-put="${esc(to.slice(1))}">${inner}</button>`);
    if (to.startsWith('/') || to.startsWith('#')) return hold(`<a href="${esc(to.startsWith('#') ? to : link(to, ctx))}">${inner}</a>`);
    return hold(`<a href="${esc(to)}" target="_blank" rel="noopener noreferrer">${inner}</a>`);
  });
  t = t.replace(/\s?\{((?:c\d+-|[LRD]\d)[^{}]*)\}/g, (_, ids) => (r => r && ' ' + hold(r))(refs(ids.trim().split(/[\s,]+/), ctx)));
  t = t.replace(/:([A-Z][A-Za-z0-9]*):/g, (_, c) => hold(`<img class="sg" src="${ctx.assets}/signs/${c}.svg" alt="${esc(signAlt(c, ctx.lang))}" loading="lazy" decoding="async">`));
  t = esc(t).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/(^|[^\w])_([^_\n]+)_(?!\w)/g, (_, b, w) => `${b}<i lang="fr">${w}</i>`);
  if (ctx.lang === 'zh') t = t.replace(/([\u4e00-\u9fff])(?=[A-Za-z0-9])/g, '$1 ').replace(/([A-Za-z0-9%])(?=[\u4e00-\u9fff])/g, '$1 ').replace(/([\u4e00-\u9fff])(<i lang="fr">)/g, '$1 $2').replace(/(<\/i>)([\u4e00-\u9fff])/g, '$1 $2');
  if (ctx.lang !== 'en') t = t.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u202f');
  if (ctx.lang === 'fr') t = t.replace(/ ([;!?»])/g, '\u202f$1').replace(/« /g, '«\u202f').replace(/ :/g, '\u00a0:').replace(/(\d) (?=(?:km\/h|m|cm|mm|g|kg|€|ans?|mois|jours?|heures?|points?|questions?|%|s)\b|€|%)/g, '$1\u00a0');
  const back = x => x.replace(/\u0000(\d+)\u0000/g, (_, i) => back(keep[i]));
  return back(t);
}
export const ps = (list, ctx) => [].concat(list ?? []).map(p => Array.isArray(p) ? `<ul>${p.map(x => `<li>${md(x, ctx)}</li>`).join('')}</ul>` : `<p>${md(p, ctx)}</p>`).join('\n');
export const plain = s => String(s ?? '').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/\s?\{(?:c\d+-|[LRD]\d)[^{}]*\}/g, '').replace(/[*_]/g, '').replace(/:[A-Z][A-Za-z0-9]*:/g, '');
