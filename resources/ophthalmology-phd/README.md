# 眼科博士申请 (zhaoyang.fr/guides/ophthalmology-phd/)

Owner request 2026-12-14: 「做一个非常牛逼哇塞的 放到个人网站的guides里面 要求必须无ai味道」, then
「交互和动画什么的希望做得世界级」 and 「同时清晰完整」.

Source: the second-round research package of 2026-12-14 (tracker CSV, 95-row evidence CSV, report,
toolkit, supervisor dossier). Only the evidence CSV is kept in `source/`; the tracker CSV holds
personal application status and lives outside the repo (~/Documents/private-sources/ophthalmology-phd/).
The page is public and says nothing about the person who asked for it: no school, degree status,
contact status or nationality of a particular applicant. HUST appears only as the example university
in the CSC chapter and in source titles. check.mjs fails on the old wording.

## Files

- `data.zh.mjs`: all page text in Chinese, the master copy. Every fact carries its source ids.
- `data.zh.json`: export of the master copy, the input for translators.
  `node -e "import('./resources/ophthalmology-phd/data.zh.mjs').then(m => require('fs').writeFileSync('resources/ophthalmology-phd/data.zh.json', JSON.stringify(m.default, null, 1)))"`
- `i18n/data.{en,fr}.json`: translations, same shape. `node resources/ophthalmology-phd/check-i18n.mjs en`
  checks shape, untranslated Chinese, and that non-Chinese strings (emails, URLs, English templates) are unchanged.
- `sources.base.json` (from `make-sources.mjs` and `source/sources.csv`) and `i18n/sources.{zh,en,fr}.json`:
  the 95 sources with facts and limits in each language.
- `app.css`, `app.js`: inlined into every page by the build. No other requests apart from `/guides/theme.js`
  and `/guides/entry.js`.
- `build.mjs`: writes `public/guides/ophthalmology-phd/{index.html,zh,en,fr}`.
  `node resources/ophthalmology-phd/build.mjs --stamp` moves the version stamp to now.
- `check.mjs`: browser check of the three pages at 1440 and 390 px (filters, timeline, deep links,
  source popovers, template tabs, copy, timer, search, theme, overflow, Chinese leaks on en/fr, console).

## Page

- Static HTML first; the script only adds behaviour, so the page reads fully without it and prints.
- Timeline: deadlines and intake windows on one axis, a today line and live day counts. Hovering a row
  turns the globe to its places; clicking it filters the routes.
- Routes: a globe (the hub land mask, arcs from Wuhan) next to filters by country, tier and research
  interest. Filters are kept in the URL (`?country=uk&interest=neuro`), cards can be linked as `#r-CX03`.
- Every claim has a source chip; clicking it opens the source entry in place.
- Motion runs only on load of the globe and on user action, and `prefers-reduced-motion` turns it off.
- Dates follow the visitor's clock (owner 2026-12-14: 天数必须自动变化). The HTML carries the state on the research day
  (`RESEARCH_DAY` in build.mjs); app.js then recomputes day counts, turns a passed firm deadline into closed
  (open projects: tier A → D; 在招 open/fund → 已截止; 全球项目 open → 这一轮已截止, counting down to a later round from
  the dates list when there is one), recounts chips, bars and the contents line, re-sorts the lists and shows how many days
  ago the research was done. Undated or 「最早」 dates keep their status. Write data text with absolute dates, never
  今天/明天/this week. check.mjs runs the page at 2027-01-20 to test this.

## Updating

Change `data.zh.mjs`, export `data.zh.json`, update the same keys in both translations, run the three
`check-i18n` commands, build, run `check.mjs`, and lint each page:
`node ~/.claude/skills/no-ai-flavor/scripts/lint-copy.mjs public/guides/ophthalmology-phd/zh/index.html`.
The em dashes left in the lint output are inside the titles of real documents and stay.

## Coverage of the source package (checked 2026-12-14)

All seven files were compared with the page. The PDF is the docx report with page headers; the workbook's
tracker and evidence sheets are the two CSVs. The workbook's 材料任务 (M01–M20) is the task list under
Materials, its 关键日期 (D01–D11) is the timeline plus its notes (UoADS result dates, Otago quarterly rounds).
Left out on purpose: navigation lines of the report, the paragraph addressed to the person helping the
applicant (the page speaks to the applicant), and first-round items that this package only names (UEF etc.).

## Weekly report (周报)

Each Monday the monitoring task produces a package: report (md/docx/pdf), workbook, CSVs and JSON state.
The page shows the latest issue in the 周报 section; files live in `weekly/`:

- `<date>.zh.json`: `text` (the issue written for the applicant, by hand from the report) and `rows` (the observations).
- `<date>.log.zh.json`: `log` (source and search log) and `archive` (long-term entity index).
- `<date>.{en,fr}.json`, `<date>.log.{en,fr}.json`: translations, same shape.

To add an issue:

1. `python3 -I weekly/import.py <监测工作簿.xlsx> <机会与变更.csv> <date>` fills `rows`, `log` and `archive`
   (it maps status codes, funding fields, countries and links to route cards; extend its `GUESS` dates and `FIX` list when needed).
2. Write `text` for the new date, using the previous issue as the template. Address the applicant as 你; leave out
   anything about who asked for the research, task IDs, file IDs and agent names.
3. Translate both files to en and fr, then `node weekly/check-i18n.mjs en` and `fr`.
4. Build, run `check.mjs` (it expects the counts of the latest issue: update the 50/140/88 numbers and the record IDs it clicks).

Left out of the page on purpose: the automation prompt and its file IDs, `queries.json`, `opportunity_state.json`,
`source_registry.json`, raw agent outputs, and the applicant-profile template (the six questions are in the issue text).
The first issue (2026-12-14) was checked against its PDF, docx and md report and the four workbook sheets.

## Application process (申请流程)

`process/<date>.{zh,en,fr}.json` holds the application-process report of 2026-12-14: CSC and school endorsement, five-country steps after an offer, PhD systems, language tests, personal statement, supervisor and student interviews, plan B through 2028, official story pages, open questions, and its own 127 sources (ids CSC, UK, NZ, US, DE, AU, LANG, PLAN, SUP, EXP; no clash with the guide's ids). `build.mjs` reads the latest date and places each module in a chapter (`moduleHTML(id)`); it fails if a module is left unplaced or a source id is unknown. Block types: p, tip, h, table, list, steps, tabs, draft.

- Edit the Chinese file, then have en/fr updated and run `node process/check-i18n.mjs en` and `fr`. The Chinese draft to the graduate office stays in Chinese in every language.
- Left out on purpose: the report's prompt and framework file, who asked for it and their own background, section 10 (what the round covered), CSV/JSON ledgers that were not supplied.

## Programmes worldwide (全球项目, `#programmes`)

`programmes/<date>.{zh,en,fr}.json` holds the expansion package of 2026-12-14 (report, opportunity register, search framework): 74 records (69 entry points, 5 watch lines) in six regions, the dated-window sheet, 6 CERA projects, 28 Asian supervisor leads, a method shortlist, the search rounds and query templates, and what could not be confirmed. Records carry their own official links (`urls`) and `see` ids that point at existing `#r-`/`#w-` items; `#x-ID` opens a record. `state` is open / annual / closed / route / watch; `iso` is only a date with an explicit year. Block `src` may hold an official URL (shown as a host chip).

- Left out on purpose: the master prompt (it describes the requester), anything about who asked, the report's notes on the old site, "new vs deepened" counts.
- Edit the Chinese file, update en/fr, run `node programmes/check-i18n.mjs en` and `fr`.

## Layout (2026-12-14 restructure)

See `DESIGN.md`. The contents are a logarithmic visual acuity chart: chapter i sits on row 4.0 + i/10, optotype size 64 × 10^(−i/10) px. Adding a chapter means adding it to `ui.nav` in all three languages and to `chartFact` in `build.mjs`; `ROW_O`/`ROW_N` already cover ten rows. Optician Sans (OFL, `fonts/`) is inlined as base64 for the acuity values and step codes only.

### The weekly data is shown as 在招项目 (2026-12-14)

Owner: 「不需要显示周报什么的…周报只是我上传的 看的人不需要知道」「只需要信息足够全面就可以」. The `#weekly` chapter is titled 在招项目 / Open positions / Postes ouverts; the page shows no issue number, next date, cadence, monitoring profile request or search log, and the records and text avoid 本期 / this issue / ce numéro (check.mjs fails if they come back). A new GPT issue still goes through `weekly/import.py`, but rewrite its `text` and any issue wording in the rows the same way before building.
