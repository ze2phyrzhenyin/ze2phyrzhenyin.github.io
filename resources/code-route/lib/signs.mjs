import { existsSync } from 'node:fs';
const f = new URL('../content/signs.mjs', import.meta.url); const { SIGNS = [] } = existsSync(f) ? await import(f) : {}; export { SIGNS };
const by = new Map(SIGNS.map(s => [s.code, s])); export const sign = c => by.get(c); export const signAlt = (c, l) => by.get(c)?.[l] ?? c;
