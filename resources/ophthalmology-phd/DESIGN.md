# Design brief (2026-12-14 restructure)

Owner: 「界面非常有创意…非常有特色，但是别乱套和恶心」. One idea, carried everywhere, nothing else added.

## The idea: the page is an eye chart

Every reader of this guide is an ophthalmology student. The Chinese standard logarithmic visual acuity chart
(标准对数视力表, tumbling E, GB 11533) is the object the reader looks at every working day. The page uses it as its
table of contents and as its only ornament.

- Hero, right side: a real chart. One row per chapter, E optotypes drawn on a 5 × 5 grid, sizes stepping by
  10^-0.1 like the printed chart, five-point value on the left (4.0, 4.1 …), decimal value on the right
  (0.1, 0.12 …), chapter name and one fact next to each row. Hover or focus a row: the other rows blur
  (like a lens that is not yet right) and a pointer line marks the row, as the examiner's stick does.
  Click: go to the chapter. Keyboard: rows are links.
- Each chapter heading carries its row value and one E in that row's orientation. Nothing else.
- Acuity values and step codes (UK-A, NZ-F …) use Optician Sans (OFL, a typeface drawn from historic eye
  charts, inlined, 13 KB). Everything else stays in the system fonts.
- Colour comes from the duochrome test used in refraction: red marks deadlines and things to act on, green
  marks what is open now and the 建议 label. Everything else is ink on paper.

## Chapters (in the order the reader will need them)

| Row | id | 中文 | content |
|---|---|---|---|
| 4.0 | timeline | 截止 | deadline timeline |
| 4.1 | weekly | 在招 | open positions (weekly data, never called a weekly report) |
| 4.2 | routes | 路线 | main findings, route explorer |
| 4.3 | programmes | 全球项目 | 74 entry points in the US, Europe, Australia, Hong Kong, Macau, Singapore: dated windows, region notes (tabs), filterable list, method shortlist, search frame |
| 4.4 | materials | 材料 | first three things, four weeks, four documents, profile, CV, interest, personal statement, tasks |
| 4.5 | csc | CSC 和语言 | CSC and school endorsement, language tests |
| 4.6 | contact | 联系 | contact rules, templates, interview, supervisor and student interviews, official story pages |
| 4.7 | offer | 录取后 | one-page offer check, five-country steps (tabs), PhD systems |
| 4.8 | plan | 备选 | not admitted / no funding / 2028, open questions, what is still unknown |
| 4.9 | sources | 来源 | guide sources, process sources |

## Rules kept

- Motion only on user action (hover row, open details, filters); `prefers-reduced-motion` turns it off. No pulsing
  dots, no scroll fade-ins added.
- Tables stay tables, lists stay lists. No cards around everything, no icon per heading.
- Measure alignment in the browser at 1506, 1280 and 390 px in zh, en, fr before release.
