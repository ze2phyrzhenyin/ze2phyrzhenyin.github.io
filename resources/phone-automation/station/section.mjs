// The AirPods station on the first page: every list, step and file, folded by chapter. Same source as the tutorial page.
import { station, asset, R } from './render.mjs';
const url = h => h.startsWith('#') ? h : `${R}/${h}`;
export function section(lang) {
  const { T, K, body, eur, num, sum, counts, steps, rows, filesList } = station(lang), tut = `${R}/${lang}/airpods-build/`;
  const two = f => `<span class="q1">${f(0)}</span><span class="q2">${f(1)}</span>`;
  const meta = { trial: K.trial, buy: two(i => K.price(eur([sum.one, sum.two][i]), eur([sum.one, sum.two][i] + sum.ship))), print: two(i => K.plates(counts[i][0], num(counts[i][2], 1))), build: K.step(steps.length), files: '' };
  const asm = `<p><a href="${tut}#build">${K.open}</a></p><ol class="k-steps">${steps.map((s, n) => `<li><img src="${asset(`steps/${n + 1}.webp`)}" width="960" height="720" alt="" loading="lazy" decoding="async"><div><label><input type="checkbox" data-ck="s${n}"><b><span>${n + 1}</span>${s.t}</b></label><p>${s.d}</p></div></li>`).join('')}</ol>`;
  const ids = ['trial', 'buy', 'print', 'build', 'wire', 'software', 'first', 'test', 'trouble'];
  const link = ([t, h]) => `<a href="${h.startsWith('#') || h.startsWith('files/') ? url(h) : `${R}/${lang}/${h}`}"${h.startsWith('files/') ? ' download' : ''}>${t}</a>`;
  return `<div class="solo"><section class="ch kit" id="airpods">
<h2>${T.title}</h2>
<div class="k-top"><a class="k-pic" href="${tut}"><img src="${asset('station-poster.webp')}" width="1200" height="800" alt="${K.open}" loading="lazy" decoding="async"></a><div><p>${T.state}</p><p class="k-open"><a class="btn" href="${tut}">${K.open}</a></p>${filesList}</div></div>
<div class="k-bar"><button type="button" class="btn-line" data-expand data-on="${K.expand[1]}" data-off="${K.expand[0]}">${K.expand[0]}</button></div>
${ids.map((id, n) => `<details id="airpods-${id}"${id === 'buy' ? ' open' : ''}><summary><span class="k-n">${n + 1}</span><h3>${T.h[n]}</h3><span class="k-m">${meta[id] ?? ''}</span></summary><div class="k-body">${id === 'build' ? asm : body[id]}</div></details>`).join('\n')}
<h3 class="k-other">${K.other}</h3>
<div class="tbl k-tbl"><table><thead><tr>${K.otherHead.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${K.others.map(([name, ...cols]) => `<tr><th scope="row">${name}</th>${cols.map((c, i) => `<td data-label="${K.otherHead[i + 1]}">${c.map(link).join('')}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
</section></div>`;
}
export const toc = lang => { const { T, K } = station(lang); return `<li class="toc-part"><span>${K.files === '文件' ? '清单、教程、文件' : `${K.otherHead[1]}, ${K.otherHead[2].toLowerCase()}, ${K.files.toLowerCase()}`}</span><ol><li><a href="#airpods"><span></span>${T.title}</a></li></ol></li>`; };
export const jump = lang => { const { T, K } = station(lang); return `<p class="hero-kit"><a class="btn" href="#airpods">${T.title}</a><span>${K.otherHead.slice(1).map((h, i) => `<a href="${['#airpods-buy', '#airpods-build', '#airpods'][i]}">${h}</a>`).join('')}</span></p>`; };
