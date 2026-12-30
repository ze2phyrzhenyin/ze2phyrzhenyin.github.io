// node resources/tous-les-jours/build.mjs   writes public/guides/tous-les-jours/ from site/, jours/ and media/
import { cpSync, mkdirSync, rmSync, existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'; import { createHash } from 'node:crypto';
const here = new URL('.', import.meta.url).pathname, OUT = new URL('../../public/guides/tous-les-jours/', import.meta.url).pathname;
rmSync(OUT, { recursive: true, force: true }); mkdirSync(OUT, { recursive: true });
for (const d of ['fonts', 'images', 'mots', 'audio']) if (existsSync(here + 'media/' + d)) cpSync(here + 'media/' + d, OUT + d, { recursive: true, filter: f => !/\.DS_Store|liste-/.test(f) });
mkdirSync(OUT + 'jours'); for (const f of readdirSync(here + 'jours')) writeFileSync(OUT + 'jours/' + f, JSON.stringify(JSON.parse(readFileSync(here + 'jours/' + f))));
const v = createHash('sha1').update(['style.css', 'app.js', 'voix.js', 'sons.js'].map(f => readFileSync(here + 'site/' + f)).join('')).digest('hex').slice(0, 8);
for (const f of readdirSync(here + 'site')) writeFileSync(OUT + f, readFileSync(here + 'site/' + f, 'utf8').replace(/(["'])(\.\/)?(style\.css|app\.js|voix\.js|sons\.js)\1/g, (_, q, d, n) => `${q}${d || ''}${n}?v=${v}${q}`));
// the page shows a play button only where a recording exists
const miss = []; for (const f of readdirSync(here + 'jours')) { const J = JSON.parse(readFileSync(here + 'jours/' + f)), dir = `${OUT}audio/${J.id}/`; mkdirSync(dir, { recursive: true }); writeFileSync(dir + 'sons.json', JSON.stringify(readdirSync(dir).filter(x => x.endsWith('.mp3')).map(x => x.slice(0, -4)))); const S = existsSync(dir + 'sources.json') ? JSON.parse(readFileSync(dir + 'sources.json')) : {}; miss.push(...readdirSync(dir).filter(x => /^[mxp]\d+\.mp3$/.test(x) && !S[x.slice(0, -4)]).map(x => 'no author for ' + x), ...J.scenes.filter(s => !existsSync(`${OUT}images/${s.image}.webp`)).map(s => 'no picture ' + s.image)); }
console.log('built', v, miss.join('; ') || 'complete'); if (miss.length) process.exitCode = 1;
