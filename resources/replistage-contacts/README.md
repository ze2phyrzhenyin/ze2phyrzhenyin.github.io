# RepliStage contacts guide

Public routes: `https://zhaoyang.fr/guides/replistage-contacts/{zh,en,fr}/` (noindex, nofollow).
Source: `source.zh.md`, the Chinese report of 8 December 2026 (copy of
`~/Downloads/huawei/RepliStage_contact_report_2026-12-08.md`). Brief written before building: `BRIEF.md`.

## Pipeline

```sh
node resources/replistage-contacts/parse.mjs     # source.zh.md -> content/blocks.json + content/strings.zh.json
# translate/en.json, translate/fr.json: same keys as strings.zh.json (sha1 of the Chinese string, 10 hex)
node resources/replistage-contacts/build.mjs     # -> public/guides/replistage-contacts/{zh,en,fr}/index.html, index.html, map.svg
GUIDE_URL=http://127.0.0.1:4329 GUIDE_PLAYWRIGHT_MODULE=<module exporting chromium> \
  node resources/replistage-contacts/browser-check.mjs   # 43 checks; GUIDE_URL defaults to production
```

- The build stops (exit 1, list of keys) when a Chinese string has no English or French. After an edit to
  `source.zh.md`, rerun `parse.mjs`; changed strings get new keys and must be translated again.
- Strings without Chinese (names, institutions, addresses) are used as they are; on en/fr pages the
  full-width `；，：（）` are turned into Latin punctuation. French gets no-break spaces before `; : ? !`.
- Mail templates and the targeted lines stay in their original French/English on all three pages.
- `locales.mjs`: interface text, and per-record metadata the report states only in prose: city on the map,
  kind of contact (own address / via an institution / form) and the « one mail » groups of section 3.
- Addresses are written reversed + base64 in `data-m` and decoded by `app.js`, so the HTML is not a
  harvesting source; the raw report (addresses in clear) is not published.
- `map.mjs` makes `content/map.json` (Natural Earth 1:50m through world-atlas, conic conformal, western
  Europe; Helsinki is drawn at the edge). Run it from a folder with world-atlas@2.0.2, topojson-client@3.1.0,
  d3-geo@3.1.1 installed (see the header).
- `style.css` and `app.js` in the output folder are hand-written; their cache query is a hash of the file.
- Hub cards: section `tools` of `public/guides/{zh,en,fr}/index.html`; screenshots
  `public/guides/hub/shots/guides-replistage-contacts-*.webp` (`resources/guides-hub/shots.mjs --only replistage`).
