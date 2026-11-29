# /guides/gestion-projet/

Revision handbook for the course « Gestion de projet » (M1 MIAGE FI, Université Toulouse Capitole), published at
`https://zhaoyang.fr/guides/gestion-projet/{zh,en,fr}/`. The pages are `noindex`.

## Source

Two PDFs from the owner, 2026-11-29 (kept outside the repository, in `~/Downloads/huawei/`):

- `Gestion_de_projet_CM_notes_FR-ZH.pdf`, 12 pages, « 项目管理 · 课堂笔记核对版 »
- `Gestion_de_projet_M1_MIAGE_ZH_FR.pdf`, 20 pages, « 项目管理 · 中法对照复习手册 »

Everything in them is on the page. `content/*.mjs` holds the Chinese source and the French that goes with it, one
file per part: plan, annales, cm01–cm04 and test, french (handbook), notes (class notes), sources (both).

Left out or changed on purpose:

- running heads, page numbers and the handbook's page index « 按需跳读 » (the contents list replaces it);
- the column « 手册页 » of the notes' first table, which pointed to PDF pages, now links to the sections;
- section numbers of the handbook (1–9, then 1–5 twice) are dropped, the titles stay;
- two « 另见 » lines link the CM03 sections to the matching class notes (`own: true` in the content).

`coverage.mjs` proves the rest: it matches every line of `pdftotext -layout` against the content.

## Files

| File | Role |
|---|---|
| `schema.mjs` | block types, and the one traversal used by extract, check and build |
| `content/*.mjs` | Chinese source, French model text, figures |
| `translate/GUIDE.md` | rules and terms for translators |
| `translate/{en,fr}/*.json` | the id of each Chinese string with its translation |
| `extract.mjs` | writes `translate/src/*.json`, the strings to translate (not committed) |
| `check.mjs` | checks a translation: nothing missing, French segments and links kept, no Chinese left |
| `ui.mjs` | addresses, interface copy, version line |
| `build.mjs` | writes `public/guides/gestion-projet/` |
| `style.css`, `page.js`, `early.js` | copied as they are |
| `browser-check.mjs` | browser checks, three languages |
| `coverage.mjs` | PDF text against the content |

A string's id is a hash of its Chinese text. Editing a Chinese string makes its translations missing: run
`extract.mjs`, translate the new ids in both languages, run `check.mjs`.

In the French edition a translation may be empty where the French model text already says it; a title left empty
shows the French title, and a table column left empty is removed.

## Commands

```sh
node resources/gestion-projet/check.mjs en && node resources/gestion-projet/check.mjs fr
node resources/gestion-projet/build.mjs            # part of npm run build
GUIDE_PLAYWRIGHT_MODULE=<playwright module> node resources/gestion-projet/browser-check.mjs
pdftotext -layout notes.pdf notes.txt && pdftotext -layout manual.pdf manual.txt
node resources/gestion-projet/coverage.mjs notes.txt manual.txt
```

## Release

Raise `release.version` and set the date and Paris time in `ui.mjs`, build, commit, push, then
`./serverctl deploy --yes rex siteweb-rex -- --project-dir ~/Developer/siteweb` from `~/Developer/server-ops`.
The hub cards are in `public/guides/{zh,en,fr}/index.html` (section 学习资料).
