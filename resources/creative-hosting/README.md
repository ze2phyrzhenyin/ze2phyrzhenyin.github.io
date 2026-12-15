# 创意主持 (/guides/creative-hosting/)

Chinese only. The root path redirects to `/guides/creative-hosting/zh/` (same pattern as eye-trials).

## Concept (v2, 2026-12-15)

The page runs like script C. It opens on a camera monitor with two knocks to guess (Web Audio, on demand),
gives methods, facts and scripts in between, and pays the guess off in the dark 「开头那两声」 block at the end
(the guess is kept in sessionStorage). Sections: exam lengths as bars against the 2:30 target, four jobs as
TV channels (dial or swipe), method tables as situation pickers, the fact trail as a chain and the
「能说与不能说」 table as a desk of claims to check, an edit timeline of the eight scripts on a 3:00 axis with a
scrub that says what every script is doing at that second, the reader with a prompter (scrolls at
190/212.5/235 字/分, scrub, pause) and a split timer, the C shot plan as cards with a position bar, and the
library as a card table (two decks, draw, redraw, countdown). Scripts are written to about 2:30 at the middle
rate; the build stops if any script runs past 3:00 at the slow rate.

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
