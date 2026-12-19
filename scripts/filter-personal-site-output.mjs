#!/usr/bin/env node

import { readFile, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const personalOnly = process.env.SITEWEB_PERSONAL_ONLY === '1';

// These are independent, zhaoyang.fr-only pages rather than part of the
// trilingual personal site. Keep this list explicit so the zhauyoung.com
// release cannot accidentally start mirroring a newly discovered directory.
export const zhaoyangOnlyRoutes = [
  'construction-hotel-sql',
  'francophone-sport-careers',
  'guides',
  'logic-agents',
  'man-city-ucl-away-guide-2026-27',
  'medvedin',
  'musee-prague',
  'pyrenees-guide',
  'randonnee',
  'recruit',
  'summer-schools-religion',
  'thesisforma',
  'toulouse-bars',
  'toulouse-events',
];

// The other way round: zhauyoung.com-only pages, removed from the zhaoyang.fr build.
// `intro` is the zhauyoung.com copy of the ThesisForma invitation (same contact as
// /thesisforma/ since 2026-12-10); the zhaoyang.fr copy stays at /thesisforma/.
export const zhauyoungOnlyRoutes = [
  'intro',
];

if (personalOnly) {
  await Promise.all(zhaoyangOnlyRoutes.map((route) => (
    rm(fileURLToPath(new URL(`../dist/${route}/`, import.meta.url)), {
      recursive: true,
      force: true,
    })
  )));
  // The regional gateway serves these links locally on the six listing pages.
  // Write their public form into the artifact so byte-for-byte release checks work.
  for (const prefix of ['', 'zh/', 'fr/']) {
    for (const section of ['projects', 'life']) {
      const file = new URL(`../dist/${prefix}${section}/index.html`, import.meta.url);
      const source = await readFile(file, 'utf8');
      const localized = source
        .replace(/href="https:\/\/demos\.rex31\.com\/(en\/|fr\/)?"/g, 'href="/demos/$1"')
        .replaceAll('href="https://films.rex31.com/', 'href="/films/')
        .replaceAll('href="https://zhaoyang.fr/guides/', 'href="/guides/');
      if (localized !== source) await writeFile(file, localized);
    }
  }
  // 分镜室（演示版） has a Beijing copy at zhauyoung.com/fenjing/: its card and its project page open that one.
  for (const prefix of ['', 'zh/', 'fr/']) {
    for (const page of ['projects/index.html', 'projects/rex-storyboard/index.html']) {
      const file = new URL(`../dist/${prefix}${page}`, import.meta.url);
      const source = await readFile(file, 'utf8');
      const localized = source.replaceAll('href="https://demos.rex31.com/fenjing/', 'href="/fenjing/');
      if (localized !== source) await writeFile(file, localized);
    }
  }
  // 走台 / Proscenium is served in Beijing too, at zhauyoung.com/zoutai/.
  for (const prefix of ['', 'zh/', 'fr/']) {
    for (const page of ['projects/index.html', 'projects/zoutai/index.html']) {
      const file = new URL(`../dist/${prefix}${page}`, import.meta.url);
      const source = await readFile(file, 'utf8');
      const localized = source.replaceAll('href="https://proscenium.zhaoyang.fr/', 'href="/zoutai/');
      if (localized !== source) await writeFile(file, localized);
    }
  }
  console.log(`Excluded ${zhaoyangOnlyRoutes.length} zhaoyang.fr-only routes from the personal-site mirror.`);
} else {
  await Promise.all(zhauyoungOnlyRoutes.map((route) => (
    rm(fileURLToPath(new URL(`../dist/${route}/`, import.meta.url)), {
      recursive: true,
      force: true,
    })
  )));
  console.log(`Kept zhaoyang.fr-only routes and excluded ${zhauyoungOnlyRoutes.length} zhauyoung.com-only route from the primary site build.`);
}
