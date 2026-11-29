// Lists the strings to translate, one file per part: translate/src/<part>.json = [{id, kind, zh, fr?, row?}].
//   node resources/gestion-projet/extract.mjs
// A translation file translate/<en|fr>/<part>.json maps each id to its text.
import {mkdir, writeFile} from 'node:fs/promises';
import {key, loadParts, walk} from './schema.mjs';

const out = new URL('./translate/src/', import.meta.url);
await mkdir(out, {recursive: true});
let total = 0, characters = 0;
for (const {name, part} of await loadParts()) {
  const seen = new Set(), items = [];
  walk(part, (holder, property, info) => {
    const zh = holder[property];
    if (typeof zh !== 'string') throw new Error(`${name}: ${info.kind} is not a string`);
    const id = key(zh);
    if (seen.has(id)) return;
    seen.add(id);
    const item = {id, kind: info.kind, zh};
    if (info.fr) item.fr = info.fr;
    if (info.row) item.row = info.row;
    items.push(item);
    characters += zh.length;
  });
  total += items.length;
  await writeFile(new URL(`${name}.json`, out), JSON.stringify(items, null, 1) + '\n');
}
console.log(`gestion-projet: ${total} strings, ${characters} characters, in translate/src/`);
