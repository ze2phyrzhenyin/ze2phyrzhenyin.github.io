# Translating /guides/gestion-projet/

The page is a revision handbook for the course « Gestion de projet » (M1 MIAGE FI, Université Toulouse Capitole).
The exam is handwritten in French. The source is Chinese explanation with the French to write beside it.
Three editions are published: Chinese (the source), English and French.

## Files

- `src/<part>.json` lists the strings of one part, in reading order: `{id, kind, zh, fr?, row?}`.
  - `zh` is the string to translate.
  - `fr` is the French that the page shows beside this string (a model answer, a French title). It is never translated and you do not copy it.
  - `row` gives the other cells of the same table row, for context.
- You write `en/<part>.json` or `fr/<part>.json`: one object mapping every `id` to its translation, in the same order.
- `node resources/gestion-projet/check.mjs en` (or `fr`) from the repository root checks your files. Add `--warnings` to list the figure differences and read each one.

## Marks inside a string

- `{…}` is French text inside the sentence (a term, a sentence to write in the exam). Keep every segment exactly, braces included, character for character. Build your sentence around it.
- `**…**` is bold, mostly a run-in label at the start of a paragraph. Keep the label, translated. `*…*` is a title in italics.
- `[label](#anchor)` is a link. Translate the label, keep the anchor.
- Keep digits as digits when the source has digits (`3 个月` gives `3 months`, `3 mois`). Keep `×`, `→`, `≤`, formulas and page references (`p. 22–26`, `CM3`). Chinese page references such as `CM1 第 21–25 页` become `CM1 pp. 21–25` in English and `CM1 p. 21–25` in French.
- Amounts keep the source form: `100 000 €`, `50 万欧元` gives `€500,000` in English and `500 000 €` in French.
- No Chinese characters or full-width punctuation may remain.

## What each edition shows

English: translate everything. Nothing is left empty. Course terms that the student must write in French stay in French inside `{…}`; when the Chinese glosses such a term, gloss it in English.

French: the reader already reads the French beside the text.
- A string with an `fr` field of kind `title`, `heading` or `question`: return `""` when the French title is enough on its own, and the page shows that French title. If the Chinese title carries something the French one lacks (« A 部分 »), write the full French title instead; the page then shows yours alone.
- A string with an `fr` field of kind `pair`, `note` or `gloss`: the page shows the French first, then your text under it. Write only what the Chinese adds: a correction of the class notes, a page reference, a tip, an explanation, an example. If it adds nothing, return `""`. Do not restate the French.
- A table cell (`kind: cell`) whose row already says the same thing in French: return `""`. A whole column left empty is removed, so do this for a column only when every cell in it duplicates the French (then leave its `head` empty too). A cell that explains, where the French cell is a sentence to write, is not a duplicate: translate it.
- In key cells such as `{Éviter / Éliminer} 规避`, the Chinese gloss disappears: `{Éviter / Éliminer}`.
- Everything else is translated in full.

## Voice

Revision notes written by a student for students: direct, concrete, short sentences. Address the reader as « you » / « vous », as the source does. Translate what is there; add nothing and drop nothing. The source's own remarks about errors in the slides or the notes are facts to keep.

Follow `~/.claude/skills/no-ai-flavor/SKILL.md` and its `references/fr-en.md`. In particular: no dash as punctuation (neither the long dash nor a short dash between spaces), no decorative arrows beyond those of the source, no filler openers, no rule-of-three padding, no exclamation marks. French: guillemets « », vouvoiement, sentence case in headings, no anglicisms where the course has a French term. English: plain British-neutral spelling is fine, sentence case in headings.

## Terms

| 中文 | English | Français |
|---|---|---|
| 往年卷 | past paper | annales, sujet du 25 février 2025 |
| 课件 | lecture slides (CM) | le CM, les supports du cours |
| 笔记、课堂笔记 | class notes | les notes de cours |
| 本手册 | this handbook | ce guide |
| 题干、题目 | the question, the case text | l'énoncé, le sujet |
| 阅卷老师 | the marker | le correcteur |
| 分（分值） | marks | points |
| 利益相关者、利益相关方、干系人 | stakeholders | parties prenantes |
| 发起人 | sponsor | sponsor |
| 业务方、业务委托方 | the business side (MOA) | la MOA, le métier |
| 实施方 | the delivery side (MOE) | la MOE |
| 验收 | acceptance (recette) | recette |
| 里程碑 | milestone | jalon |
| 交付物、成果 | deliverable | livrable |
| 工作包 | work package | lot de travail |
| 工作分解结构 | work breakdown structure (WBS) | organigramme des tâches (WBS, OT) |
| 需求说明书 | requirements specification (cahier des charges) | cahier des charges |
| 关键路径 | critical path | chemin critique |
| 总时差 / 自由时差 | total float / free float | marge totale / marge libre |
| 最早、最迟 开始、完成 | earliest, latest start, finish | début, fin au plus tôt, au plus tard |
| 虚任务 | dummy task | tâche fictive |
| 人日 | person-days | jours-personnes |
| 工作量 / 工期 | workload (charge) / duration | charge / durée |
| 按日计费、按日合同 | time and materials (régie) | régie |
| 固定总价、固定价 | fixed price (forfait) | forfait |
| 毛利、利润额 | margin | marge |
| 日成本 / 日售价 | daily cost (CJM) / daily rate (TJM) | CJM / TJM |
| 风险登记册 | risk register | registre des risques |
| 概率 / 严重度、严重性 | probability / severity | probabilité / gravité |
| 风险等级评分 | criticality score | criticité |
| 威胁 / 机会 | threat / opportunity | menace / opportunité |
| 规避、转移、缓解、接受 | avoid, transfer, mitigate, accept | éviter, transférer, atténuer, accepter |
| 促成、增强、共享 | exploit, enhance, share | exploiter, améliorer, partager |
| 预防计划 / 备用方案 | prevention plan / fallback plan | plan de prévention / plan de secours |
| 触发信号、触发条件 | trigger | signal déclencheur |
| 仲裁、裁决、取舍 | arbitration, ruling, trade-off | arbitrage |
| 指导委员会 | steering committee (COPIL) | comité de pilotage (COPIL) |
| 冲刺 | sprint | sprint |
| 冲刺评审 / 回顾 / 计划 | sprint review / retrospective / planning | revue / rétrospective / planification du sprint |
| 增量 / 迭代 | increment / iteration | incrément / itération |
| 速率 / 燃尽图 | velocity / burndown chart | vélocité / burndown |
| 服务型领导 | servant leadership | servant leadership |
| 展会 | trade show | salon |
| 上线 | go-live | mise en production, ouverture du site |
| 假设 | assumption | hypothèse |
| 手写 | handwritten | manuscrit |
| 自测 | self-test | entraînement |
| 遮住、盖住答案 | cover the answers | cacher les réponses |
| 询价 | quote request | demande de devis |
| 瓷砖 | tiles | carrelage |
