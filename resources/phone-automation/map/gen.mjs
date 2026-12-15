// Europe map for /guides/phone-automation/.
//   node gen.mjs <node_modules dir with world-atlas@2.0.2 topojson-client@3.1.0 d3-geo@3.1.1> <cities.json> <out map.json>
// Natural Earth 1:50m via world-atlas (public domain). Projection: Lambert azimuthal equal-area centred on 5°E 46.5°N.
// Output: country outlines as SVG path data (viewBox 0 0 1000 860), the five study countries flagged, projected city points.
import { readFileSync, writeFileSync } from 'node:fs';
const [nm, citiesFile, out] = process.argv.slice(2);
const topo = await import(`${nm}/topojson-client/src/index.js`);
const { geoAzimuthalEqualArea, geoPath } = await import(`${nm}/d3-geo/src/index.js`);
const w = JSON.parse(readFileSync(`${nm}/world-atlas/countries-50m.json`, 'utf8'));
const feats = topo.feature(w, w.objects.countries).features;
const STUDY = { '250': 'FR', '724': 'ES', '276': 'DE', '056': 'BE', '380': 'IT' };
const W = 1000, H = 860;
const frame = { type: 'Feature', geometry: { type: 'MultiPoint', coordinates: [[-9.6, 36.0], [16.8, 36.6], [15.5, 54.9], [-5.5, 52.6]] } };
const proj = geoAzimuthalEqualArea().rotate([-4.5, -46.2]).fitExtent([[24, 24], [W - 24, H - 24]], frame).clipExtent([[-4, -4], [W + 4, H + 4]]);
const clip = { type: 'Polygon', coordinates: [[[-16, 33], [-16, 60], [24, 60], [24, 33], [-16, 33]]] };
const path = geoPath(proj).digits(1);
const countries = [];
for (const f of feats) {
  const d = path(f); if (!d) continue;
  const b = path.bounds(f); if (b[1][0] < -50 || b[0][0] > W + 50 || b[1][1] < -50 || b[0][1] > H + 50) continue;
  countries.push({ id: f.id, name: f.properties.name, study: STUDY[f.id] || null, d });
}
const cities = Object.fromEntries(Object.entries(JSON.parse(readFileSync(citiesFile, 'utf8'))).map(([k, c]) => [k, proj(c).map(v => +v.toFixed(1))]));
const graticule = [];
for (let lon = -10; lon <= 20; lon += 5) graticule.push(path({ type: 'LineString', coordinates: Array.from({ length: 41 }, (_, i) => [lon, 34 + i * 0.5]) }));
for (let lat = 35; lat <= 55; lat += 5) graticule.push(path({ type: 'LineString', coordinates: Array.from({ length: 61 }, (_, i) => [-12 + i * 0.5, lat]) }));
const km = (() => { const a = proj([1.4442, 43.6047]), b = proj([1.4442, 44.5047]); return +(Math.hypot(a[0] - b[0], a[1] - b[1]) / 100.08).toFixed(4); })();
writeFileSync(out, JSON.stringify({ w: W, h: H, pxPerKm: km, countries, graticule, cities }));
console.log(countries.length, 'countries', Object.keys(cities).length, 'cities', 'px/km', km);
