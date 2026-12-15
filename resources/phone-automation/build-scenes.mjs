// Bundles src/scenes.js (three.js, tree-shaken) into public/guides/phone-automation/assets/scenes.js.
//   node build-scenes.mjs <node_modules dir with esbuild and three@0.187.0>
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url));
const nm = process.argv[2];
const esbuild = await import(join(nm, 'esbuild/lib/main.js'));
const r = await esbuild.build({ entryPoints: [join(here, 'src/scenes.js')], bundle: true, format: 'esm', minify: true, target: 'es2022', nodePaths: [nm], outfile: join(here, '../../public/guides/phone-automation/assets/scenes.js'), legalComments: 'eof', metafile: true });
console.log(Object.entries(r.metafile.outputs).map(([f, o]) => `${f} ${o.bytes}`).join('\n'));
