# Translating the two report pages

Chinese (`*.zh.md`, `data/bom.zh.json`) is the source. English and French are written natively for a technical reader
(test engineer, workshop), not word by word. Existing vocabulary: `content/en.mjs` and `content/fr.mjs` of this guide.

Rules
- Keep every fact, number, unit, part number, URL, file name, command, code value and limit. Add nothing, drop nothing.
- Same structure, line for line: same headings level, lists, tables (same rows and columns), bold leads, links and order.
- Lines starting with `@@` are directives. Keep them in place. Translate only the text after the first `|` separators:
  `@@ch id PART | nav label | chapter title | mode`: keep `@@ch id PART`, translate nav (1 to 3 words) and title, keep `mode`.
  `@@note title | text` and `@@meta text`: translate. `@@w name`, `@@dock name`, `@@enddock`: leave unchanged.
- Links to support.apple.com/zh-cn: use /en-us/ (English) or /fr-fr/ (French) in the path only when the rest of the path
  can stay the same; the same for docs.physiclaw.ai/zh/ (English: docs.physiclaw.ai/en/; French: also the English pages).
  zhaoyang.fr/guides/phone-automation/zh/ becomes /en/ or /fr/.
- Decimal comma and « 1 048 » style in French, point and « 1,048 » in English. Currency: « 972,55 € » / « €972.55 »; yuan « ¥1,048 » / « 1 048 ¥ ».
- Voice: short plain sentences, imperative for instructions. No slogans, no rhetorical questions, no « not X but Y », no em or en dash
  as punctuation (ranges such as 5–6 mm are fine), no exclamation marks, no bold beyond the source.
- REX « 声音检测 » is the name of a screen in REX's software: "Sound check" / « Contrôle audio ».
- No Chinese characters may remain, except in the names of Chinese files quoted as such; prefer to describe those files.
- English: British spelling as in content/en.mjs. French: vous-form or infinitive, real apostrophes ’ and non-breaking spaces are optional.
