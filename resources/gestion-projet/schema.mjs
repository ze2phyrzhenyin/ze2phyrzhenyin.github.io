// Content model of /guides/gestion-projet/ and the one traversal shared by extract, check and build.
//
// A part is {id, nav, title, fr?, ref?, sections}. A section is {id, title, fr?, ref?, n?, pts?, blocks}.
// Blocks:
//   {p, fr?}            text in the reader's language, with the French that goes beside it
//   {fr}                French only
//   {h, fr?}            small heading
//   {t: {c, h, r, cover?}}  table. c has one letter per column: k key, t text, f French, v as is. cover lists hidden columns.
//   {box: {h?, fr?, b}} framed remark holding blocks
//   {ans: {h, fr?, b}}  model answer holding blocks, hidden while answers are masked
//   {q: {n, pts, fr, h, a, p}}  past-paper question: French title, title, French answer, note
//   {ask: {h, p}}       self-check prompt
//   {risks: {h, r}}     the nine BÉCAR risks: r = [{n, fr, h, P, G, a, p}]
//   {becar: {axis}}     the 4 × 4 matrix, drawn from the risks block of the same part
//   {fix: [{bad, good, p}]}  vague answer and its rewrite
//   {l: [...], o?}      list (o: numbered)
//   {terms: {h, r}}     French word and its meaning
//   {bib: [{c, p, fr}]} reference, what it covers
//   {m5: {axis, cols, rows}}  the 5 × 5 criticality grid
//   {pert: {cap}}       the brochure network
// Inline marks in a string: {French}, **bold**, *title*, [label](#anchor).
// Strings under fr, a, c, bad, good and in f/v columns are French or figures and are the same in every language.
import {createHash} from 'node:crypto';

export const partNames = ['plan', 'annales', 'cm01', 'cm02', 'cm03', 'cm04', 'notes', 'test', 'french', 'sources'];

export async function loadParts() {
  const parts = [];
  for (const name of partNames) parts.push({name, part: structuredClone((await import(`./content/${name}.mjs`)).default)});
  return parts;
}

export const key = text => createHash('sha1').update(text).digest('hex').slice(0, 10);

// visit(holder, property, info) for every string that changes with the language.
// info: {kind, fr?} where fr is the French shown next to it (so a translator can leave a duplicate empty), row for table cells.
export function walk(part, visit) {
  visit(part, 'nav', {kind: 'nav'});
  visit(part, 'title', {kind: 'title', fr: part.fr});
  if (part.ref) visit(part, 'ref', {kind: 'ref'});
  for (const section of part.sections) {
    visit(section, 'title', {kind: 'title', fr: section.fr});
    if (section.ref) visit(section, 'ref', {kind: 'ref'});
    blocks(section.blocks, visit);
  }
}

function blocks(list, visit) {
  for (const block of list) {
    if ('h' in block) visit(block, 'h', {kind: 'heading', fr: block.fr});
    else if ('p' in block) visit(block, 'p', {kind: block.fr ? 'pair' : 'text', fr: block.fr});
    if (block.t) table(block.t, visit);
    for (const name of ['box', 'ans']) if (block[name]) {
      if (block[name].h) visit(block[name], 'h', {kind: 'heading', fr: block[name].fr});
      blocks(block[name].b, visit);
    }
    if (block.q) {
      visit(block.q, 'h', {kind: 'question', fr: block.q.fr});
      visit(block.q, 'p', {kind: 'note', fr: block.q.a});
    }
    if (block.ask) {
      visit(block.ask, 'h', {kind: 'label'});
      visit(block.ask, 'p', {kind: 'text'});
    }
    if (block.risks) {
      block.risks.h.forEach((_, index) => visit(block.risks.h, index, {kind: 'head'}));
      for (const risk of block.risks.r) {
        visit(risk, 'h', {kind: 'gloss', fr: risk.fr});
        visit(risk, 'p', {kind: 'note', fr: risk.a});
      }
    }
    if (block.fix) for (const item of block.fix) visit(item, 'p', {kind: 'note', fr: `${item.bad} → ${item.good}`});
    if (block.l) block.l.forEach((_, index) => visit(block.l, index, {kind: 'item'}));
    if (block.terms) {
      block.terms.h.forEach((_, index) => visit(block.terms.h, index, {kind: 'head'}));
      for (const row of block.terms.r) visit(row, 1, {kind: 'gloss', fr: row[0]});
    }
    if (block.bib) for (const entry of block.bib) visit(entry, 'p', {kind: 'note', fr: entry.fr});
    if (block.m5) visit(block.m5, 'axis', {kind: 'label'});
    if (block.pert) visit(block.pert, 'cap', {kind: 'caption'});
  }
}

function table(t, visit) {
  t.h.forEach((_, index) => visit(t.h, index, {kind: 'head'}));
  for (const row of t.r) {
    if (row.length !== t.c.length) throw new Error(`table row has ${row.length} cells for columns "${t.c}": ${row[0]}`);
    row.forEach((cell, index) => {
      if ('kt'.includes(t.c[index])) visit(row, index, {kind: 'cell', row: row.filter((_, other) => other !== index).join(' | ')});
    });
  }
}

// Every string of a part, language-dependent or not, for the coverage check against the PDFs.
export function allStrings(value, out = []) {
  if (typeof value === 'string') out.push(value);
  else if (Array.isArray(value)) for (const item of value) allStrings(item, out);
  else if (value && typeof value === 'object') for (const item of Object.values(value)) allStrings(item, out);
  return out;
}
