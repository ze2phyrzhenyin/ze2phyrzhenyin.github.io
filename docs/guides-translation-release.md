# Guide translation and navigation release

The guide index and all eleven standalone guides now have English, French and
Simplified Chinese paths. The Toulouse bars bibliography is translated as well:
39 content pages in total. Legacy root URLs resolve to the corresponding locale
and retain explicit language, query parameters and section anchors.

Every guide includes a same-language return link to `/guides/`, language controls
and a light/dark mode button. The initial theme follows the device preference;
an explicit choice is stored across guide pages, languages and refreshes. The
theme is applied in the document head before rendering. Blocked storage still
allows switching on the current page.

The shared language-navigation handler only touches language controls. Ordinary
section links keep their destinations, including the sports directory's four
sections and the Prague document's three tabs. Prague table cards also use the
available mobile width.

Translated data retain source identifiers, URLs, numbers and dates: 375 events,
26 bars, three Pyrenees routes and 24 school programmes. The source snapshots
were translated, not refreshed as a new check of availability or opening hours.
Search and filter state, bookmarks, expanded school cards and football calculator
selections survive language navigation. Calendar exports use the selected language.

Validation:

- `node scripts/tests/guides-content.mjs`: local links, canonical/alternate paths,
  theme wiring, locale coverage and source-data invariants.
- `GUIDE_PLAYWRIGHT_MODULE=<playwright module> node scripts/tests/guides-i18n.mjs`:
  36 main pages and three bibliographies; mobile and desktop rendering;
  all index/return links; actual sports/museum tab clicks; search, filters,
  bookmarks, calendar export, calculator and both theme overrides/persistence.
- `npm run build`: Astro build, sport locale parity and canonical sitemap.

Production is the inventory-backed `rex/siteweb` target at `zhaoyang.fr`.
Standalone guides are excluded from the personal-site mirror.

Released 2026-09-24 as `guides-theme-20260924T171800Z` using
`serverctl deploy --yes rex siteweb`. The atomic deploy and public smoke checks
succeeded. The complete browser gate also passed against `https://zhaoyang.fr`,
including all section tabs and both theme overrides. All 39 public content pages
and five shared navigation/theme assets match the validated local files byte for
byte. Desktop sports tabs and the light-mode control received an additional live
click check.

## 2026-11-26: three more trilingual guides

- `/guides/rex-opportunities/{zh,en,fr}/`: generator `resources/rex-opportunities/build.mjs`,
  tests `node scripts/tests/rex-opportunities.mjs` and
  `GUIDE_URL=… GUIDE_PLAYWRIGHT_MODULE=… node resources/rex-opportunities/browser-check.mjs`.
- `/guides/claude-3d/{zh,en,fr}/` (five pages each, former addresses redirect through
  `claude-3d/entry.js`): generator `resources/claude-3d/build.mjs` (part of `npm run build`),
  tests `node scripts/tests/claude-3d.mjs` and `scripts/tests/claude-3d-browser.mjs`.
- `/guides/deck-methods/{zh,en,fr}/`, new: generator `resources/deck-methods/build.mjs`
  (part of `npm run build`), tests `node scripts/tests/deck-methods.mjs` and
  `resources/deck-methods/browser-check.mjs`. The reel under `demo/` and the files under
  `files/` come from the ppt-studio project on rex-cli (`scripts/export_web.py`); the
  generator marks the player pages `noindex` so the sitemap skips them.
- `/guides/rex-pitch/{zh,en,fr}/`: the owner's presentation decks (演讲 PPT). Since 2026-11-29 the
  address is the collection (one cover per deck) and each deck has its own page,
  `/guides/rex-pitch/<locale>/<slug>/`: `pitch/` (REX pitch, new 2026-11-26: script, static slides,
  animated deck; old `#anchor` links on the collection are sent there) and `ai-methods/` (zh/en/es slides,
  no script). Decks are described in `resources/rex-pitch/content.mjs` (pitch, shared constants) and
  `ai-methods.mjs`, listed in `collection.mjs`; a new deck is one more module there. Generator
  `resources/rex-pitch/build.mjs --strict` (part of `npm run build`), check
  `GUIDE_PLAYWRIGHT_MODULE=… node resources/rex-pitch/browser-check.mjs`. Players (`demo/`), files,
  covers and slide pictures come from ppt-studio on rex-cli (`decks/rex-pitch/export.py`,
  `scripts/export_web.py decks/ai-methods/deck.py zh en es`); drop new `slides/slide-NN.png` files in and
  the generator turns them into WebP. Since 2026-11-29 every `/guides/` file is stored and served on rex-cli,
  not on rex-ovh (see AGENTS.md); `siteweb-rex` publishes it there.
- `/guides/achats-publics/{zh,en,fr}/`, new 2026-12-30: French public tenders, first issue. Generator
  `resources/achats-publics/build.mjs` (run by hand, the published files are committed; not part of
  `npm run build` because the pictures come from Blender renders outside the repository), notes in
  `resources/achats-publics/README.md`, test `node scripts/tests/achats-publics.mjs`.
- `/guides/tous-les-jours/`, new 2026-12-31: everyday French for Chinese speakers, day 1 (thirty words, one
  picture each). One page, Chinese help with French first, `noindex`, no index card yet. Generator
  `resources/tous-les-jours/build.mjs` (run by hand, the published files are committed). `api/` under this
  address is a service on rex-cli and is not part of the static files.

The guide index cards link each guide in the reader's language.
