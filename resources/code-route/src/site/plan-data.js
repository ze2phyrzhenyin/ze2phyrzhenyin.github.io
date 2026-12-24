// What to do on each day. Shared by the page as built and by the calendar in the browser.
export const LESSONS = ['prio', 'gauche', 'rond', 'agent', 'zone', 'pieton', 'garer', 'doubler', 'inser', 'ecart', 'arreter', 'angle', 'feux', 'panne', 'alcool', 'fatigue', 'passagers', 'voiture', 'charge', 'ecologie', 'secours', 'papiers'];
/** Words in each group, in the order they are learnt. */
export const WORDS = [41, 23, 22, 9, 12, 10, 9, 14, 16, 17, 12, 9, 6];
const words = (from, n) => { const g = []; let s = 0; WORDS.forEach((k, i) => { if (s < from + n && s + k > from) g.push(i); s += k; }); return { k: 'words', n: Math.min(n, 200 - from), g }; };
const cut = sizes => { let i = 0; return sizes.map(n => LESSONS.slice(i, i += n)); };
export function days(n, noNumber) {
  const out = [], L = cut(n === 7 ? [6, 6, 5, 5] : n === 21 ? [4, 3, 3, 3, 3, 3, 3] : [2, 2, 1, 2, 1, 2, 1, 2, 2, 1, 2, 1, 2, 1]);
  const add = (...t) => out.push(t.filter(Boolean));
  if (n === 7) {
    for (let d = 0; d < 4; d++) add(d && { k: 'old', n: [0, 20, 30, 40][d] }, { k: 'lessons', ids: L[d] }, { k: 'fresh', n: 60 }, words(d * 25, 25), d === 1 && { k: 'signs' });
    add({ k: 'set', n: 2 }, { k: 'fix' }, words(100, 25)); add({ k: 'set', n: 3 }, { k: 'weak' }, { k: 'book' }); add({ k: 'set', n: 1 }, { k: 'last' }, { k: 'bring' });
  } else if (n === 21) {
    for (let d = 0; d < 7; d++) add(d && { k: 'old', n: d < 3 ? 10 : 20 }, { k: 'lessons', ids: L[d] }, { k: 'fresh', n: 20 }, words(d * 10, 10));
    for (let d = 7; d < 14; d++) add({ k: 'old', n: 25 }, { k: 'mixed', n: 25 }, words(d * 10, 10), d === 8 && { k: 'signs' }, d === 13 && { k: 'weak' });
    for (let d = 14; d < 20; d++) add({ k: 'old', n: 20 }, { k: 'set', n: 1 }, { k: 'fix' }, d === 15 && { k: 'other' }, d === 18 && { k: 'book' });
    add({ k: 'last' }, { k: 'bring' });
  } else {
    for (let d = 0; d < 14; d++) add(d && { k: 'old', n: 10 }, d === 0 && { k: 'readZh' }, { k: 'lessons', ids: L[d] }, { k: 'fresh', n: 10 }, words(d * 12, 12));
    for (let d = 14; d < 28; d++) add({ k: 'old', n: 20 }, { k: 'mixed', n: 15 }, d < 18 && words(168 + (d - 14) * 8, 8), (d === 15 || d === 22) && { k: 'signs' }, (d === 20 || d === 27) && { k: 'weak' });
    for (let d = 28; d < 35; d++) add({ k: 'old', n: 25 }, d === 31 || d === 34 ? { k: 'set', n: 1 } : { k: 'mixed', n: 20 }, (d === 31 || d === 34) && { k: 'fix' }, d === 33 && { k: 'other' });
    for (let d = 35; d < 41; d++) add({ k: 'old', n: 20 }, { k: 'set', n: 1 }, { k: 'fix' }, d === 39 && { k: 'book' });
    add({ k: 'last' }, { k: 'bring' });
  }
  add({ k: noNumber ? 'hold' : 'go' }); if (noNumber) out[0].push({ k: 'neph' }); return out;
}
/** Test centres are shut on Sundays and public holidays. day: days since 1970-01-01. */
export function shut(day) {
  const d = new Date(day * 864e5), y = d.getUTCFullYear(), md = (d.getUTCMonth() + 1) * 100 + d.getUTCDate(); if (!d.getUTCDay() || [101, 501, 508, 714, 815, 1101, 1111, 1225].includes(md)) return true;
  const a = y % 19, b = y / 100 | 0, c = y % 100, h = (19 * a + b - (b >> 2) - ((b - ((b + 8) / 25 | 0) + 1) / 3 | 0) + 15) % 30, l = (32 + 2 * (b % 4) + 2 * (c >> 2) - h - c % 4) % 7, m = (a + 11 * h + 22 * l) / 451 | 0, n = h + l - 7 * m + 114, easter = Date.UTC(y, (n / 31 | 0) - 1, n % 31 + 1) / 864e5;
  return [1, 39, 50].includes(day - easter);
}
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
/** One task as HTML. T: strings, N: lesson names by id, G: names of the word groups, page(id): 'regles' or 'personnes'. */
export function line(task, { T, N, G, sep }) {
  const f = (s, o) => esc(s).replace(/\{(\w+)\}/g, (_, k) => o[k] ?? '').replace(/\[([^\]]+)\]\(\/([a-z]+)(#[a-z]+)?\)/g, (_, a, p, h) => `<a href="../${p}/${h ?? ''}">${a}</a>`);
  if (task.k === 'lessons') return f(T.lessons, { x: task.ids.map(i => `<a href="../${LESSONS.indexOf(i) < 14 ? 'regles' : 'personnes'}/#${i}">${LESSONS.indexOf(i) + 1} ${esc(N[i])}</a>`).join(sep) });
  if (task.k === 'words') return f(T.words, { n: task.n, x: task.g.map(i => `<a href="../lexique/#g${i + 1}">${esc(G[i])}</a>`).join(sep) });
  return f(T[task.k], { n: task.n });
}
