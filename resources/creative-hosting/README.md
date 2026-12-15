# 创意主持 (/guides/creative-hosting/)

Chinese only. The root path redirects to `/guides/creative-hosting/zh/` (same pattern as eye-trials).

## Concept (v3, 2026-12-15)

A broadcast control room. The first screen is a multiview wall: the programme monitor (PGM) carries the
rundown of the eight scripts (title, first line in the script's own words, 2:30-ish time, a bar showing
where each technique lands, a play button that opens the teleprompter); four preview monitors show
channels 2 to 5 with real content (exam limit and bars, method list, two decks, fact range and files).
Tapping a monitor puts that channel on air: the new view grows out of the tapped monitor (View Transitions,
instant under reduced motion or without support); the bar and the keys 0 to 5 switch channels with a slide.
Channels: 1 串联单 (reader with versions, copy, Word, prompter, split timer; structure timeline with scrub and
finger drag; rehearsal), 2 考场 (length bars, rules, definition, four ways to tell one fact), 3 方法 (basics,
four methods), 4 抽题 (card table with swipe to redraw, countdown, 48 cards), 5 资料 (fact trail, can and
cannot say side by side, rewrite, workflow, prompt, downloads, sources). Without JavaScript every view is
shown in order. Nothing is hidden behind a guess: the knock is an optional sound inside script C and its
explanation is a note on C.

## Files

- `content/text.mjs`: all prose (lead, four tasks, methods, research trail, rehearsal, workflow, prompt).
- `content/scripts.mjs`: the eight example scripts on one topic, the 30 s and 60 s versions, the C shot plan.
  Line markup: `fn|text`, `[cue]`, `#` = column-name slot, `{-cut in the short version-}`, `{+added in the short version+}`.
- `content/cards.mjs`: 48 case and topic cards. `content/sources.mjs`: topic sources S, method sources P, exam rules R.
- `build.mjs`: writes `public/guides/creative-hosting/{index.html,zh/index.html,files/*}` and stamps `?v=` hashes
  on `assets/app.css` and `assets/app.js`. Rebuild after editing the assets.
- `assets/serif.woff2`: Noto Serif SC SemiBold (OFL) subset for headings. `serif-chars.txt` lists the subset;
  the build only re-subsets when a heading uses a new character (needs `PYFTSUBSET` and `NOTO_SERIF`).
- `files/creative-hosting-scripts.docx` is built with pandoc.

## Checks

```
python3 -m http.server 4393 --directory public
GUIDE_URL=http://127.0.0.1:4393 GUIDE_PLAYWRIGHT_MODULE=<playwright index> node resources/creative-hosting/browser-check.mjs
node ~/.claude/skills/no-ai-flavor/scripts/lint-copy.mjs public/guides/creative-hosting/zh/index.html
```

The linter reports errors that are quoted material and stay as written: source article titles
(诠释, 助力, 突破自我！, ——, Harness), a coach's words in C07, the try-it line of M10,
and the titles and spoken lines of the example scripts (questions and 「现在，」 are spoken lines).

## Content rules

- Public page: nothing that identifies the person it was made for (no column name, school or "your draft").
  `browser-check.mjs` greps the page, the downloads and `content/` for it.
- Sources were opened and checked on 2026-12-15. Claims that could not be opened were dropped
  (one Limerick Leader card, 403).
