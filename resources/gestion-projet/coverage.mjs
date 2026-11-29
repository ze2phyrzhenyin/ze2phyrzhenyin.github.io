// Checks that the text of the two source PDFs is all in content/.
//   pdftotext -layout <pdf> notes.txt ; pdftotext -layout <pdf> manual.txt
//   node resources/gestion-projet/coverage.mjs notes.txt manual.txt
// Each PDF line is cut at wide gaps, spaces and separators are removed, and the rest is matched greedily against the
// content. What is left over is printed. Page furniture and the text the page replaces on purpose are listed below.
import {readFile} from 'node:fs/promises';
import {allStrings, loadParts} from './schema.mjs';

const squeeze = text => text.normalize('NFC').replace(/\[([^\]]+)\]\(#[\w-]+\)/g, '$1').replace(/[’‘]/g, "'")
  .replace(/[\s  {}*—·/|｜→]/g, '');
const strings = [];
for (const {part} of await loadParts()) allStrings(part, strings);
const haystack = strings.map(squeeze).join('\u0001');

// Running heads, page numbers and titles of the PDFs.
const furniture = [
  /^M1MIAGEFIGESTIONDEPROJET/, /^GestiondeprojetM1MIAGEFI\d*$/, /^RÉVISIONS中法对照$/, /^\d{1,2}$/,
  /^(Planderévision|Sixquestionsdecours|ÉtudedecasLesrisques|Lesfondamentaux|Acteurs,délaisetcoûts|Lechefdeprojetetlesrisques|Choisirsaméthodeprojet|Épreuved'?entraînement|Corrigéindicatif|Écriresanscherchersesmots|Consigneetrepères)\d*$/,
  /^(往年卷A部分六道简答|往年卷B部分BÉCAR|CM0\d.{2,12}|30分钟闭卷自测|自测参考答案|考场法语|整理提示词与来源)(\d\d)?$/,
];
// Labels the page shows another way: the FR and 中 tags, points, numbering of the manual's sections.
const leftover = [/^FR$/, /^中文?$/, /^[（(]\d分[）)]$/, /^\d?\.$/, /^[\p{P}\p{S}]{1,2}$/u, /^[A-K]$/, /^\dj?$/, /^[（(]$/, /^[）)]$/,
  // question, section and risk numbers, shown as badges; the labels of the network, drawn in the figure
  /^[AB]\d\.?$/, /^R\d$/, /^[A-D]\dj?$/,
  // titles of the two PDFs, the page index and the column of PDF page numbers that the page replaces
  /^R$/, /^–chin$/, /^手册$/, /^6,10$/, /^威胁$/, /^机会$/, /^笔记原书$/, /^CMet$/, /^graph$/, /^UNIVERSITÉTOULOUSECAPITOLE$/, /^中法对照复习$/, /^按需跳读$/];

const longest = (text, from) => {
  let low = 0, high = text.length - from;
  while (low < high) {
    const middle = Math.ceil((low + high) / 2);
    if (haystack.includes(text.slice(from, from + middle))) low = middle; else high = middle - 1;
  }
  return low;
};

const report = [];
let fragments = 0;
for (const file of process.argv.slice(2)) {
  const lines = (await readFile(file, 'utf8')).split('\n');
  lines.forEach((line, index) => {
    for (const piece of line.split(/\s{2,}/)) {
      const text = squeeze(piece);
      if (!text || furniture.some(pattern => pattern.test(text))) continue;
      fragments += 1;
      const runs = [];
      let position = 0, run = '';
      while (position < text.length) {
        const length = longest(text, position);
        if (length >= Math.min(4, text.length - position) && length > 0) {
          if (run) runs.push(run);
          run = '';
          position += length;
        } else {
          run += text[position];
          position += 1;
        }
      }
      if (run) runs.push(run);
      const real = runs.filter(item => !leftover.some(pattern => pattern.test(item)));
      if (real.length) report.push(`${file.split('/').pop()}:${index + 1}  [${real.join('] [')}]  ←  ${piece.trim()}`);
    }
  });
}
console.log(`${fragments} fragments checked, ${report.length} with text not found`);
for (const line of report) console.log(line);
