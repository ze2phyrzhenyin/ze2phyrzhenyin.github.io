// Surfaces of the scale model. Colours are pale so that signs, paint on the road, lamps and the cars stand out.
import { CanvasTexture, Color, DoubleSide, MeshBasicMaterial, MeshPhysicalMaterial, MeshStandardMaterial, RepeatWrapping, SRGBColorSpace, NoColorSpace } from 'three';

const rnd = seed => { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
export { rnd };

/** Tileable height field: sum of smooth noises, or grains. */
function field(n, seed, octaves) {
  const h = new Float32Array(n * n), R = rnd(seed);
  for (const [cells, amp] of octaves) {
    const g = Float32Array.from({ length: cells * cells }, () => R() * 2 - 1), k = cells / n;
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      const u = x * k, v = y * k, i = u | 0, j = v | 0; let a = u - i, b = v - j; a = a * a * (3 - 2 * a); b = b * b * (3 - 2 * b);
      const i1 = (i + 1) % cells, j1 = (j + 1) % cells;
      h[y * n + x] += amp * ((g[j * cells + i] * (1 - a) + g[j * cells + i1] * a) * (1 - b) + (g[j1 * cells + i] * (1 - a) + g[j1 * cells + i1] * a) * b);
    }
  }
  return h;
}
function tex(n, paint, color) {
  const c = document.createElement('canvas'); c.width = c.height = n; const x = c.getContext('2d'), im = x.createImageData(n, n);
  paint(im.data); x.putImageData(im, 0, 0);
  const t = new CanvasTexture(c); t.wrapS = t.wrapT = RepeatWrapping; t.colorSpace = color ? SRGBColorSpace : NoColorSpace; t.anisotropy = 8; return t;
}
const grey = (h, base, k) => d => { for (let i = 0; i < h.length; i++) { const v = Math.max(0, Math.min(255, 255 * (base + k * h[i]))); d[4 * i] = d[4 * i + 1] = d[4 * i + 2] = v; d[4 * i + 3] = 255; } };
const normal = (h, n, k) => d => { for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const i = y * n + x, dx = (h[y * n + (x + 1) % n] - h[y * n + (x + n - 1) % n]) * k, dy = (h[((y + 1) % n) * n + x] - h[((y + n - 1) % n) * n + x]) * k, l = Math.hypot(dx, dy, 1); d[4 * i] = 127.5 - 127.5 * dx / l; d[4 * i + 1] = 127.5 + 127.5 * dy / l; d[4 * i + 2] = 127.5 + 127.5 / l; d[4 * i + 3] = 255; } };

/** Slow variation over tens of metres, so large surfaces do not look tiled. */
function macro(m, amount, scale) {
  m.onBeforeCompile = s => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWp;').replace('#include <project_vertex>', '#include <project_vertex>\nvWp = (modelMatrix * vec4(transformed, 1.)).xyz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying vec3 vWp;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
{float n = vn(vWp.xz*${scale.toFixed(3)})*.6+vn(vWp.xz*${(scale * 3.7).toFixed(3)}+7.)*.4; diffuseColor.rgb *= 1. + (n-.5)*${amount.toFixed(3)};}`);
  };
  m.customProgramCacheKey = () => `macro${amount}${scale}`;
  return m;
}

let made;
export function materials() {
  if (made) return made;
  const n = 256, R = rnd(5);
  const grain = field(n, 1, [[256, 0.55], [128, 0.45], [32, 0.2]]);
  const fine = field(n, 2, [[256, 0.5], [64, 0.3], [16, 0.35]]);
  const soft = field(n, 3, [[128, 0.4], [32, 0.4], [8, 0.4]]);
  const rep = (t, m) => { t.repeat.set(1 / m, 1 / m); return t; };
  const std = o => new MeshStandardMaterial(o);
  const M = {
    asphalt: macro(std({ color: 0x74767a, roughness: 0.93, map: rep(tex(n, grey(grain, 0.86, 0.24), true), 1.6), normalMap: rep(tex(n, normal(grain, n, 1.6)), 1.6) }), 0.3, 0.11),
    grass: macro(std({ color: 0xa5ad92, roughness: 1, map: rep(tex(n, grey(fine, 0.86, 0.3), true), 3), normalMap: rep(tex(n, normal(fine, n, 2.6)), 3) }), 0.34, 0.09),
    pavement: macro(std({ color: 0xc6c3bb, roughness: 0.95, map: rep(tex(n, d => { grey(soft, 0.92, 0.1)(d); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (x % 64 < 1 || y % 64 < 1) { const i = 4 * (y * n + x); d[i] *= 0.9; d[i + 1] *= 0.9; d[i + 2] *= 0.9; } }, true), 2.4) }), 0.12, 0.13),
    kerb: std({ color: 0xd9d6ce, roughness: 0.9 }),
    base: std({ color: 0x8d8981, roughness: 1, map: rep(tex(n, grey(grain, 0.8, 0.5), true), 2) }),
    soil: std({ color: 0xa3937e, roughness: 1, map: rep(tex(n, grey(soft, 0.84, 0.3), true), 4) }),
    wall: macro(std({ color: 0xe9e4d9, roughness: 0.96 }), 0.09, 0.2),
    wall2: macro(std({ color: 0xe0d5c6, roughness: 0.96 }), 0.09, 0.2),
    wall3: macro(std({ color: 0xd9cbb9, roughness: 0.96 }), 0.09, 0.2),
    trim: std({ color: 0xf3f0e9, roughness: 0.9 }),
    shutter: std({ color: 0xb7bdb6, roughness: 0.8 }),
    pane: std({ color: 0x4b5358, roughness: 0.18, metalness: 0.1 }),
    roof: std({ color: 0xc08e74, roughness: 0.95 }),
    leaf: macro(std({ color: 0x94a37c, roughness: 0.95, side: DoubleSide }), 0.5, 1.6),
    bark: std({ color: 0xa69c8d, roughness: 1 }),
    paint: std({ color: 0xf6f6f2, roughness: 0.7, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }),
    paintYellow: std({ color: 0xf2b705, roughness: 0.7, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }),
    paintGreen: std({ color: 0x2f7d57, roughness: 0.8, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }),
    steel: std({ color: 0xb4b8ba, roughness: 0.42, metalness: 0.75 }),
    dark: std({ color: 0x26292b, roughness: 0.7 }),
    rubber: std({ color: 0x1b1d1e, roughness: 0.9 }),
    glass: new MeshPhysicalMaterial({ color: 0x1b2226, roughness: 0.06, metalness: 0, transparent: true, opacity: 0.72, envMapIntensity: 1.3 }),
  };
  // Tile rows on the roofs: ribs down the slope.
  { const t = document.createElement('canvas'); t.width = 64; t.height = 64; const x = t.getContext('2d'); const im = x.createImageData(64, 64);
    for (let y = 0; y < 64; y++) for (let i = 0; i < 64; i++) { const a = Math.cos(i / 64 * 2 * Math.PI) , e = y < 5 ? 0.8 : 1; const l = Math.hypot(a * 0.8, 1); const q = 4 * (y * 64 + i); im.data[q] = 127.5 + 127.5 * a * 0.8 / l * e; im.data[q + 1] = 127.5 + (y < 6 ? 70 : 0); im.data[q + 2] = 127.5 + 127.5 / l; im.data[q + 3] = 255; }
    x.putImageData(im, 0, 0); const nt = new CanvasTexture(t); nt.wrapS = nt.wrapT = RepeatWrapping; nt.anisotropy = 8; nt.repeat.set(1 / 0.28, 1 / 0.42); M.roof.normalMap = nt; M.roof = macro(M.roof, 0.26, 0.35); }
  void R; void Color;
  return (made = M);
}
/** Soft dark patch under a car or round a house: stands in for the light the object keeps off the ground. */
let blobT;
export function shadeTexture() {
  if (blobT) return blobT;
  const n = 128, c = document.createElement('canvas'); c.width = c.height = n; const x = c.getContext('2d'), im = x.createImageData(n, n), e = 0.2;
  const f = u => { const d = Math.abs(u - 0.5) * 2, k = Math.min(1, Math.max(0, (1 - d) / (2 * e))); return k * k * (3 - 2 * k); };
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) im.data[4 * (j * n + i) + 3] = 255 * f(i / (n - 1)) * f(j / (n - 1));
  x.putImageData(im, 0, 0); return (blobT = new CanvasTexture(c));
}
export const shade = (() => { let m; return () => m ??= new MeshBasicMaterial({ color: 0x14181c, map: shadeTexture(), transparent: true, opacity: 0.5, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }); })();
export const carPaint = color => new MeshPhysicalMaterial({ color, roughness: 0.38, metalness: 0.05, clearcoat: 1, clearcoatRoughness: 0.08 });
