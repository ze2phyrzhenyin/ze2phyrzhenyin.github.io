// Bundles the three 3D scenes (three.js, tree-shaken) into public/guides/phone-automation/assets/{scenes,gantry,airpods}.js.
//   node build-scenes.mjs <node_modules dir with esbuild and three@0.187.0>
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url));
const nm = process.argv[2];
const esbuild = await import(join(nm, 'esbuild/lib/main.js'));
for (const [src, out] of [['scenes', 'scenes'], ['gantry', 'gantry'], ['airpods', 'airpods']]) {
const r = await esbuild.build({ entryPoints: [join(here, `src/${src}.js`)], bundle: true, format: 'esm', minify: true, target: 'es2022', nodePaths: [nm], outfile: join(here, `../../public/guides/phone-automation/assets/${out}.js`), legalComments: 'eof', metafile: true });
console.log(Object.entries(r.metafile.outputs).map(([f, o]) => `${f} ${o.bytes}`).join('\n'));
}
