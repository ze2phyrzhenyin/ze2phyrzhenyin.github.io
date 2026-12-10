# Personal-site production deployment

The English, Chinese, and French personal site has two production origins:

- `https://zhaoyang.fr/` is deployed as `siteweb-rex` to `rex`
  (`/var/www/siteweb/current`). Since 2026-10-22 Rex nginx serves the static
  site from disk, so a home-server outage no longer takes it down; dynamic
  zhaoyang.fr applications are still proxied to `zhao-zenbook`. The former
  `siteweb-zenbook` deployer is disabled (its last release stays on zenbook as a
  fallback copy) and the old `rex siteweb` deployer remains disabled.
- `https://zhauyoung.com/` is deployed as `zhauyoung-site` to `zhaoubuntu`.

Publish every personal-site change to both with one command:

```bash
npm run deploy:production
```

The command assigns one release identifier to both deployments and stops with
an error unless both inventory-backed deployment scripts succeed. The canonical
metadata remains on `zhaoyang.fr` so the second origin is an intentional mirror.

The standalone `/construction-hotel-sql/`, `/francophone-sport-careers/`, `/guides/`, `/logic-agents/`, `/man-city-ucl-away-guide-2026-27/`, `/medvedin/`, `/musee-prague/`,
`/randonnee/`, `/recruit/`, `/thesisforma/`, `/toulouse-bars/`, and `/toulouse-events/` pages are not part of the mirrored personal site. The `zhauyoung-site` build
sets `SITEWEB_PERSONAL_ONLY=1`, which removes those routes before creating its
sitemap and release artifact. A change limited to those standalone pages is
deployed only to the `siteweb-rex` application on `rex`.

The reverse case is `/intro/`: the zhauyoung.com copy of the ThesisForma invitation
(same contact as `/thesisforma/`) (`zhauyoungOnlyRoutes` in `scripts/filter-personal-site-output.mjs`).
The zhaoyang.fr build removes it, the page is `noindex` so it stays out of both
sitemaps, and a change limited to it is deployed only to `zhauyoung-site` on
`zhaoubuntu` (`./serverctl deploy --yes zhaoubuntu zhauyoung-site -- --project-dir
<this repo> --release <UTC stamp>`). Build its fonts, share card and PDF with
`resources/thesisforma-invitation/build.mjs --page intro`.
