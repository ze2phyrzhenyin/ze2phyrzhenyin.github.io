import test from 'node:test'; import assert from 'node:assert/strict';
import { ORDER } from '../pages/lexique.mjs';
for (const l of ['zh', 'en', 'fr']) test('word groups keep one order: ' + l, async () => {
  const plan = (await import(`../content/${l}/plan.mjs`)).default.wordsGroups, lex = (await import(`../content/${l}/lexique.mjs`)).default.groups;
  assert.deepEqual(ORDER.map(k => lex[k].toLowerCase()), plan.map(x => x.toLowerCase()));
});
