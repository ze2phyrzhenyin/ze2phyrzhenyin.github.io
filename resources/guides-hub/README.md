# Guides hub (zhaoyang.fr/guides/{zh,en,fr}/)

Owner request 2026-12-08: 「布局 设计 交互 动画 全部都做成非常哇塞」.

## Brief I wrote for myself before building

- The hub is an atlas of real pages. What makes it striking must be real: a screenshot of every page,
  a globe with the actual places the guides are about, arcs from Toulouse (where the pages are made).
- Desktop: a sticky left column (title, counts, globe, search, index) and the cards on the right.
  Hovering a card turns the globe to its places and scrolls its screenshot through the page.
  Phone: title, globe, search, a sticky row of category chips, one card per row.
- Copy stays as it was: card titles, one paragraph, tags. No line under the title, no slogans,
  no emoji icons, no count-up numbers.
- Speed (owner rule 2026-12-03): text and layout come first. No Google Fonts (one 15 KB self-hosted
  Latin serif, CJK from the system). Screenshots are lazy (≈18 KB each); the tall preview loads only
  on a desktop hover. The globe is a 4 KB land mask drawn on a canvas after the page is usable.
- Motion: title reveal, cards rise once as they enter, globe arcs on first load, filter changes and
  language switches use view transitions. `prefers-reduced-motion` turns all of it off.
- Counts are computed (owner rule 2026-12-07): page and category totals, per-section counts and the
  update date are written by `scripts/build-guides-hub-stats.mjs` and recounted in the browser.

## Files

- `public/guides/hub/hub.css`, `hub.js`: shared by the three hub pages.
- `public/guides/hub/shots/<slug>.webp` and `<slug>-tall.webp`: page screenshots, slug from the card href
  (`/toulouse-events/zh/` → `toulouse-events-zh`). Regenerate with `resources/guides-hub/shots.mjs`.
- `public/guides/hub/fonts/`: Instrument Serif (OFL).

## Adding a card

Copy an existing `<a class="card">` into the right `<section>` of all three pages, then:

1. `data-place="toulouse prague …"` if the page is about places (keys in `PLACES` at the top of `hub.js`;
   add a key there with its coordinates and three names if needed). Leave it out otherwise.
2. `GUIDE_PLAYWRIGHT_MODULE=… node resources/guides-hub/shots.mjs --missing` (captures production, so deploy the
   new page first; `GUIDE_URL` for another origin).
3. `node scripts/build-guides-hub-stats.mjs` (also part of `npm run build`).

A new section needs an `id` and the same order in the three languages.
