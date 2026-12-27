# Proscenium contacts guide (route `replistage-contacts`)

Public routes: `https://zhaoyang.fr/guides/replistage-contacts/{zh,en,fr}/` (France, Belgium, Switzerland) and
`…/{zh,en,fr}/china/`, noindex, nofollow. The route keeps the former product name; the pages say 走台 / Proscenium.

## Sources

- `source-20261227/`: the five files of 27 December 2026 (report, 46 contacts, what became of the 47 old
  European records, French letters, research prompts).
- `source.china.zh.md`: the China report of 8 December. 36 of its 39 records stay on the China page as an
  archive that was not checked again; CNE01, CNE12 and CNP05 were replaced by CN01 and CN05.
- `source-20261208/`: the first European version (report, parsed content, translations), kept for reference.

## Pipeline

```sh
node resources/replistage-contacts/import.mjs        # CSV files -> content/2026-12-27/{records,old47,strings.zh}.json
node resources/replistage-contacts/parse.mjs china   # source.china.zh.md -> content/china/{blocks,strings.zh}.json
# translate/records.{en,fr}.json and translate/china.{en,fr}.json: same keys (sha1 of the Chinese string, 10 hex);
# translate/records.zh.json: Chinese strings reworded for the page
# translate/fixes.json: {key: {zh, en, fr}}, corrections made after the translation; applied last
node resources/replistage-contacts/build.mjs         # -> the six pages, index.html, map.svg, map-china.svg
GUIDE_URL=http://127.0.0.1:4329 GUIDE_PLAYWRIGHT_MODULE=<module exporting chromium> \
  node resources/replistage-contacts/browser-check.mjs   # about 20 s; GUIDE_URL defaults to production
```

- `text.mjs`: page text in the three languages (order, plan, session, claims, market, Chinese drafts). A fact
  changes here in three places at once. `locales.mjs`: interface text, city and contact kind of each record,
  « one mail » chains.
- The French letters, openings, replies and interview phrases are read from the outreach file at build time and
  shown in French on every page; the Chinese drafts are shown in Chinese on every page.
- The build stops (exit 1, list of keys) when a Chinese string has no English or French.
- Addresses are written reversed + base64 in `data-m` and decoded by `app.js`; none stands in clear in the HTML.
- `map.mjs` makes `content/2026-12-27/map.json` and, with `china`, `content/china/map.json` (Natural Earth 1:50m
  through world-atlas). Run it from a folder with the three packages named in its header.
- `#T05` and the other old numbers open the old list; `#CNE01`, `#CNE12`, `#CNP05` open the record that replaced them.
- `style.css` and `app.js` in the output folder are hand-written; their cache query is a hash of the file.
- Hub cards: section `tools` of `public/guides/{zh,en,fr}/index.html`; screenshots
  `public/guides/hub/shots/guides-replistage-contacts-*.webp` (`resources/guides-hub/shots.mjs --only replistage`).

## Left out of the pages

Daily AI budget and cost per play, and any account or play that is not public.

## Not in git

`source*.md`, `source-*/`, `content/` and `translate/` hold addresses in clear and are ignored (the repository is
public); they live only in this folder on the Mac.
