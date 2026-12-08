// Base maps for /guides/rural-ai/ (two views: Occitanie with départements, France & Europe).
//   cd <folder with node_modules: world-atlas@2.0.2 topojson-client@3.1.0 d3-geo@3.1.1>
//   node <repo>/resources/rural-ai/map.mjs <departements.geojson> <regions.geojson>
// -> <repo>/resources/rural-ai/content/map.json
// Countries: Natural Earth 1:10m via world-atlas (public domain). Départements and régions:
// github.com/gregoiredavid/france-geojson « version simplifiée » (Etalab licence, from IGN Admin Express).
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { PLACES } from './locales.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const require = createRequire(process.cwd() + '/');
const topo = require('topojson-client');
const { geoConicConformal, geoPath, geoArea, geoCentroid } = require('d3-geo');
const world10 = require('world-atlas/countries-10m.json');
const world50 = require('world-atlas/countries-50m.json');
const dep = JSON.parse(readFileSync(process.argv[2], 'utf8'));
const reg = JSON.parse(readFileSync(process.argv[3], 'utf8'));

// d3 wants exterior rings clockwise; GeoJSON files often wind the other way.
function rewind(f) {
  const fix = rings => rings.map((r, i) => {
    const area = geoArea({ type: 'Polygon', coordinates: [r] });
    const outer = i === 0;
    return (outer ? area > 2 * Math.PI : area < 2 * Math.PI) ? r.slice().reverse() : r;
  });
  const g = f.geometry;
  if (g.type === 'Polygon') g.coordinates = fix(g.coordinates);
  if (g.type === 'MultiPolygon') g.coordinates = g.coordinates.map(fix);
  return f;
}
dep.features.forEach(rewind); reg.features.forEach(rewind);

function compact(d) {
  if (!d) return '';
  return d.replace(/M[^M]+/g, ring => {
    const pts = ring.slice(1).replace(/Z$/, '').split('L').map(p => p.split(',').map(Number));
    const kept = [];
    for (const p of pts) { const q = kept[kept.length - 1]; if (!q || Math.hypot(p[0] - q[0], p[1] - q[1]) > 0.9) kept.push(p); }
    if (kept.length < 3 && /Z$/.test(ring)) return '';
    return 'M' + kept.map(p => p.map(v => Math.round(v * 10) / 10).join(',')).join('L') + (/Z$/.test(ring) ? 'Z' : '');
  });
}
// 1:10m for the close Occitanie view, 1:50m is enough for France & Europe.
const layers = world => {
  const countries = topo.feature(world, world.objects.countries).features;
  return { notFrance: { type: 'FeatureCollection', features: countries.filter(c => c.properties.name !== 'France') },
    borders: topo.mesh(world, world.objects.countries, (a, b) => a !== b) };
};
const W10 = layers(world10), W50 = layers(world50);

const OCC = ['09', '11', '12', '30', '31', '32', '34', '46', '48', '65', '66', '81', '82'];
function view(name, W, H, box) {
  const proj = geoConicConformal().parallels([44, 49]).rotate([-3, 0])
    .fitExtent([[0, 0], [W, H]], { type: 'MultiPoint', coordinates: box }).clipExtent([[-4, -4], [W + 4, H + 4]]);
  const path = geoPath(proj).digits(2);
  const { notFrance, borders } = name === 'occ' ? W10 : W50;
  const v = { W, H, others: compact(path(notFrance)), borders: compact(path(borders)) };
  if (name === 'occ') {
    v.occ = compact(path({ type: 'FeatureCollection', features: dep.features.filter(f => OCC.includes(f.properties.code)) }));
    v.dep = compact(path({ type: 'FeatureCollection', features: dep.features }));
    // Department names where the centroid falls inside the frame.
    v.labels = dep.features.map(f => {
      const [x, y] = proj(geoCentroid(f));
      return { t: f.properties.nom, x: Math.round(x), y: Math.round(y), occ: OCC.includes(f.properties.code) };
    }).filter(l => l.x > 30 && l.x < W - 30 && l.y > 16 && l.y < H - 10);
  } else {
    v.occ = compact(path(reg.features.find(f => f.properties.nom === 'Occitanie')));
    v.reg = compact(path({ type: 'FeatureCollection', features: reg.features }));
  }
  v.places = Object.fromEntries(Object.entries(PLACES).filter(([, p]) => p.map === name).map(([k, p]) => {
    const [x, y] = proj([p.lon, p.lat]);
    return [k, { x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10 }];
  }));
  return v;
}

const out = {
  occ: view('occ', 640, 560, [[-0.45, 42.55], [3.25, 42.55], [-0.45, 45.0], [3.25, 45.0]]),
  fr: view('fr', 640, 640, [[-4.9, 41.0], [9.4, 41.0], [-4.9, 51.2], [9.4, 51.2]]),
};
writeFileSync(join(here, 'content/map.json'), JSON.stringify(out));
for (const [k, v] of Object.entries(out)) console.log(k, Object.values(v).filter(x => typeof x === 'string').reduce((a, s) => a + s.length, 0), 'chars', Object.keys(v.places).length, 'places');
