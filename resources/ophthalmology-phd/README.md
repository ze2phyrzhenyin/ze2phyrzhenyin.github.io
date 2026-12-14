# 眼科博士申请 (zhaoyang.fr/guides/ophthalmology-phd/)

Owner request 2026-12-14: 「做一个非常牛逼哇塞的 放到个人网站的guides里面 要求必须无ai味道」, then
「交互和动画什么的希望做得世界级」 and 「同时清晰完整」.

Source: the second-round research package of 2026-12-14 (tracker CSV, 95-row evidence CSV, report,
toolkit, supervisor dossier). The two CSVs are kept in `source/`. The applicant stays anonymous:
only 「华中科技大学眼科学硕士在读」 appears.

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
