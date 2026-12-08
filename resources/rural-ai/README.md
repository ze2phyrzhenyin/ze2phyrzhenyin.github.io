# Rural AI guide

Public routes: `https://zhaoyang.fr/guides/rural-ai/{zh,en,fr}/`, noindex, nofollow. Report « 法国小城市与
乡村 AI 普及计划 » for zhao and REX, checked 8 December 2026. Brief written before building: `BRIEF.md`.

Sources (copies of `~/Downloads/huawei/REX_Rural_AI_*_2026-12-08.*`): `source.zh.md` (report; the .docx
has the same text), `prompt.zh.md` (research prompt), `contacts.csv` (56 records; the directory is built
from the CSV, which has more fields than the report's record list).

## Pipeline

```sh
node resources/rural-ai/parse.mjs     # -> content/{report,prompt,records,strings.zh}.json
# translate/{en,fr}.json: same keys as content/strings.zh.json (sha1 of the Chinese string, 10 hex);
# translate/extra.{en,fr}.json: strings added after the first translation (phone notes)
cd <folder with world-atlas@2.0.2 topojson-client@3.1.0 d3-geo@3.1.1> && \
  node <repo>/resources/rural-ai/map.mjs departements-version-simplifiee.geojson regions-version-simplifiee.geojson
node resources/rural-ai/build.mjs     # -> public/guides/rural-ai/{zh,en,fr}/index.html, index.html, map-occ.svg, map-fr.svg
GUIDE_URL=http://127.0.0.1:4331 GUIDE_PLAYWRIGHT_MODULE=<module exporting chromium> \
  node resources/rural-ai/browser-check.mjs   # 86 checks; GUIDE_URL defaults to production
```

- The build stops (exit 1, list of keys) when a Chinese string has no English or French. After an edit
  to a source, rerun `parse.mjs`; changed strings get new keys and must be translated again.
- en/fr were translated by four sub-agents (report + prompt, records × two languages) and spot-checked;
  « 用户 » in the CSV (= zhao) became « zhao » in both languages.
- French materials (mails, phone opening, event brief, six questions, handout, opening lines of the
  records) stay in French on every page and copy without « Objet : ».
- `locales.mjs`: interface text and what the report states only in prose: map places (two views; the
  Occitanie dot on the France map opens the Occitanie view; Wallonie-Luxembourg and Ripoll-Olot are
  clusters), kind of body per record (my grouping), the three batches of four (report §9), backups,
  second-round order, Gers week dates, plan windows on the Dec 2026 – Mar 2027 axis, département label
  offsets. Contact kind (named / role / no public email) is derived from the CSV.
- Maps: Natural Earth via world-atlas (countries 1:10m for Occitanie, 1:50m for France & Europe),
  départements and régions from github.com/gregoiredavid/france-geojson (simplified, Etalab licence).
  The geojson is rewound for d3. The base maps are shared SVG images; dots are inline per page.
- Addresses are reversed + base64 in `data-m` and decoded by `app.js`; `style.css` and `app.js` in the
  output folder are hand-written (cache query = hash of the file).
- Hub cards: section `tools` of `public/guides/{zh,en,fr}/index.html`; screenshots
  `public/guides/hub/shots/guides-rural-ai-*.webp` (`resources/guides-hub/shots.mjs --only rural-ai`).

## Not in git

`source.zh.md`, `prompt.zh.md`, `contacts.csv`, `content/` and `translate/` hold the addresses in clear
and are ignored (the repository is public); they live only in this folder on the Mac. The built pages in
`public/guides/rural-ai/` are committed.
