// Europe base map for /guides/replistage-contacts/ (inline SVG in the three pages).
//   cd <folder with node_modules: world-atlas@2.0.2 topojson-client@3.1.0 d3-geo@3.1.1>
//   node <repo>/resources/replistage-contacts/map.mjs <repo>/resources/replistage-contacts/content/2026-12-27/map.json
//   node <repo>/resources/replistage-contacts/map.mjs <repo>/resources/replistage-contacts/content/china/map.json china
// Natural Earth 1:50m via world-atlas (public domain). The China map draws land and coast only, no borders.
import { createRequire } from 'node:module';
import { writeFileSync } from 'node:fs';

const require = createRequire(process.cwd() + '/');
const topo = require('topojson-client');
const { geoConicConformal, geoPath } = require('d3-geo');
const world = require('world-atlas/countries-50m.json');

const china = process.argv[3] === 'china';
export const W = 640, H = 600;
const proj = (china
  ? geoConicConformal().parallels([25, 45]).rotate([-115, 0]).fitExtent([[0, 0], [W, H]], { type: 'MultiPoint', coordinates: [[105.5, 20], [124.5, 20], [105.5, 42.5], [124.5, 42.5]] })
  : geoConicConformal().parallels([43, 51]).rotate([-2.5, 0]).fitExtent([[0, 0], [W, H]], { type: 'MultiPoint', coordinates: [[-5.3, 42.2], [8.6, 42.2], [-5.3, 51.7], [8.6, 51.7]] }))
  .clipExtent([[-2, -2], [W + 2, H + 2]]);

// Path writer that rounds to 0.1 px and drops points closer than 0.8 px to the last kept one.
function compact(d) {
  return d.replace(/M[^M]+/g, ring => {
    const pts = ring.slice(1).replace(/Z$/, '').split('L').map(p => p.split(',').map(Number));
    const kept = [];
    for (const p of pts) { const q = kept[kept.length - 1]; if (!q || Math.hypot(p[0] - q[0], p[1] - q[1]) > 1.1) kept.push(p); }
    if (kept.length < 3 && /Z$/.test(ring)) return '';
    return 'M' + kept.map(p => p.map(v => Math.round(v * 10) / 10).join(',')).join('L') + (/Z$/.test(ring) ? 'Z' : '');
  });
}
const path = geoPath(proj).digits(2);
const land = compact(path(topo.merge(world, world.objects.countries.geometries)));
const borders = china ? '' : compact(path(topo.mesh(world, world.objects.countries, (a, b) => a !== b)));

// Cities used by the records (data-city keys in the page). [lon, lat, zh, en, fr, label side]
const CITIES = china ? {
  beijing: [116.407, 39.904, '北京', 'Beijing', 'Pékin', 'r'],
  shanghai: [121.474, 31.23, '上海', 'Shanghai', 'Shanghai', 'r'],
  nanjing: [118.797, 32.06, '南京', 'Nanjing', 'Nankin', 'l'],
  guangzhou: [113.264, 23.129, '广州', 'Guangzhou', 'Canton', 'l'],
  hongkong: [114.169, 22.319, '香港', 'Hong Kong', 'Hong Kong', 'r'],
} : {
  toulouse: [1.444, 43.605, '图卢兹一带', 'Toulouse area', 'Toulouse et environs', 'b'],
  castres: [2.24, 43.606, '卡斯特尔', 'Castres', 'Castres', 'r'],
  auch: [0.587, 43.646, '欧什', 'Auch', 'Auch', 'l'],
  gourdon: [1.383, 44.737, '古尔东', 'Gourdon', 'Gourdon', 'l'],
  lyon: [4.835, 45.764, '里昂', 'Lyon', 'Lyon', 'l'],
  grenoble: [5.724, 45.188, '格勒诺布尔', 'Grenoble', 'Grenoble', 'r'],
  paris: [2.352, 48.857, '巴黎地区', 'Paris area', 'Île-de-France', 'r'],
  rennes: [-1.678, 48.117, '雷恩', 'Rennes', 'Rennes', 'r'],
  brest: [-4.486, 48.39, '布雷斯特', 'Brest', 'Brest', 'b'],
  brussels: [4.352, 50.847, '布鲁塞尔', 'Brussels', 'Bruxelles', 'l'],
  lausanne: [6.633, 46.52, '洛桑', 'Lausanne', 'Lausanne', 't'],
  geneva: [6.143, 46.204, '日内瓦', 'Geneva', 'Genève', 'l'],
};
const cities = Object.fromEntries(Object.entries(CITIES).map(([k, [lon, lat, zh, en, fr, side]]) => {
  const [x, y] = proj([lon, lat]);
  return [k, { x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10, zh, en, fr, side }];
}));
writeFileSync(process.argv[2], JSON.stringify({ W, H, land, borders, cities }));
console.log('land', land.length, 'borders', borders.length);
