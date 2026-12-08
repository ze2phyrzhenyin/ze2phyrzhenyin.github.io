# RepliStage contacts guide

Public routes: `https://zhaoyang.fr/guides/replistage-contacts/{zh,en,fr}/` (France & Europe) and
`…/{zh,en,fr}/china/` (China), noindex, nofollow. A region switch at the top of each page links the two.
Sources: `source.zh.md` (France & Europe, copy of `~/Downloads/huawei/RepliStage_contact_report_2026-12-08.md`)
and `source.china.zh.md` (copy of `~/Downloads/huawei/RepliStage_China_contact_report_2026-12-08.md`), both
of 8 December 2026. Brief written before building: `BRIEF.md`.

## Pipeline

```sh
node resources/replistage-contacts/parse.mjs         # source.zh.md -> content/blocks.json + content/strings.zh.json
node resources/replistage-contacts/parse.mjs china   # source.china.zh.md -> content/china/{blocks,strings.zh}.json
# translate/{en,fr}.json and translate/china.{en,fr}.json: same keys as the strings files (sha1 of the Chinese string, 10 hex)
node resources/replistage-contacts/build.mjs         # -> {zh,en,fr}/index.html, {zh,en,fr}/china/index.html, index.html, map.svg, map-china.svg
GUIDE_URL=http://127.0.0.1:4329 GUIDE_PLAYWRIGHT_MODULE=<module exporting chromium> \
  node resources/replistage-contacts/browser-check.mjs   # 84 checks; GUIDE_URL defaults to production
```

- The build stops (exit 1, list of keys) when a Chinese string has no English or French. After an edit to
  `source.zh.md`, rerun `parse.mjs`; changed strings get new keys and must be translated again.
- Strings without Chinese (names, institutions, addresses) are used as they are; on en/fr pages the
  full-width `；，：（）` are turned into Latin punctuation. French gets no-break spaces before `; : ? !`.
- Mail templates and the targeted lines stay in their original French/English on all three pages.
- China page (`build-china.mjs`, called by `build.mjs` with its helpers): the Chinese mail drafts, the
  pitch, the text to forward, the follow-up and the search queries are shown and copied in Chinese on every
  page (`lang="zh-CN"`); their usage notes are translated. In a translation, `⟦…⟧` keeps Chinese words
  (names, phrases to use as written) and renders them as `<span lang="zh">`. Contact kinds add « office
  phone only ». « One mail » chains are the rows of the report's merge table (index in `RECORDS_CN`), plus
  the two NUA records.
- `locales.mjs`: interface text, and per-record metadata the report states only in prose: city on the map,
  kind of contact (own address / via an institution / form) and the « one mail » groups of section 3.
- Addresses are written reversed + base64 in `data-m` and decoded by `app.js`, so the HTML is not a
  harvesting source; the raw report (addresses in clear) is not published.
- `map.mjs` makes `content/map.json` (Natural Earth 1:50m through world-atlas, conic conformal, western
  Europe; Helsinki is drawn at the edge); `map.mjs <out> china` makes `content/china/map.json` (eastern
China, land only, no borders drawn). Run it from a folder with world-atlas@2.0.2, topojson-client@3.1.0,
  d3-geo@3.1.1 installed (see the header).
- `style.css` and `app.js` in the output folder are hand-written; their cache query is a hash of the file.
- Hub cards: section `tools` of `public/guides/{zh,en,fr}/index.html`; screenshots
  `public/guides/hub/shots/guides-replistage-contacts-*.webp` (`resources/guides-hub/shots.mjs --only replistage`).

## Not in git

`source*.md`, `content/` and `translate/` hold the addresses in clear and are ignored (the repository is
public); they live only in this folder on the Mac. The built pages in `public/guides/replistage-contacts/`
are committed.
