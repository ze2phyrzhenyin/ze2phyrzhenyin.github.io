# French public tenders (`/guides/achats-publics/`)

Static guide in Chinese, English and French. One page per language, every view is in the HTML, the
script only switches views. Published files: `public/guides/achats-publics/`.

    node resources/achats-publics/build.mjs            # pages, css, js (and pictures, when the renders are at hand)
    node resources/achats-publics/build.mjs --keep     # leave the published pictures alone
    node scripts/tests/achats-publics.mjs

Working files that are not in the repository live in `~/.local/state/achats-publics` (or `$ACHATS_STATE`):
esbuild in `tools/`, bake output in `bake/`, the small pictures in `minis/`, map inputs in `geo/`.

## Content

| File | Holds |
|---|---|
| `content/facts.json` | per tender: closing time (Paris), region, verdict, reference, French title, French question, links (official notice first) |
| `content/{zh,en,fr}.mjs` | title, buyer, amount, what is bought, before bidding, translation of the question |
| `content/common.mjs` | the three exhibits on the first screen, towns of the map |
| `content/ui.mjs`, `content/channels.mjs` | interface, bid preparation, other opportunities, buying platforms |

Verdicts: `S` alone, `J` jointly, `P` as subcontractor, `W` watch, `N` not advised. The build stops when a
translation, a picture or a town is missing. Days left are counted on the visitor's clock, in Paris time; tenders
move to the end of the list once closed.

## New issue

Replace the entries in the content files and the date in `ui.issue`, model the new objects in `models/minis.py`, render,
build, test. A first-screen exhibit needs its own model in `models/things.py` and a bake.

    cd resources/achats-publics/models; B=~/.local/state/achats-publics
    blender -b -P render.py -- $B/minis 960 96 [ids]
    blender -b -P bake.py -- $B/bake 2048 256 poster [only=newsite.land]
    blender -b -P denoise.py -- $B/bake
    node pack.mjs $B/bake ../../../public/guides/achats-publics/assets/s ../data

## Stage

`src/gl.js` draws the three large models with WebGL2 and no library: light is baked, the floor reflection is a blurred
mirrored pass. The poster is rendered with the same camera and stays in place without WebGL2, with data saving on or if
loading fails. Idle motion stops after 45 seconds without input, on slow machines and with reduced motion.

Sources: elevation from the public Terrarium tiles, B612 typeface (SIL Open Font License, `assets/fonts/OFL.txt`).
