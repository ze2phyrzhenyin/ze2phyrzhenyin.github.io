// The AI methods deck at /guides/rex-pitch/<locale>/ai-methods/. No script: the page has the player, how to present it and the files.
// Source: ppt-studio on rex-cli, decks/ai-methods (v3 = commit a3a068d; v2 removed from the page on 2026-11-29 at the owner's request). Players: `scripts/export_web.py decks/ai-methods/deck.py zh en es fr`,
// copied to public/guides/rex-pitch/ai-methods/demo/{zh,en,es,fr}/ and demo/assets/. French added 2026-12-15 to v3 (same slides, ppt-studio
// change on top of a3a068d: fr strings in each table, SerifFont with OpenType pwid so Noto Serif SC draws ’ proportional). Files keep the owner's names as download names.
// New upload: put a release at the top of `releases`, files in ai-methods/files/ as ai-methods-v<n>-<lang>[-compat].{pptx,mp4},
// players and covers rebuilt from the same commit (cover/<lang>.webp = the player at ?capture=1&t=6.1, 1280 px).

const files = (n, lang, stem, compat) => [
  {kind: 'animated', file: `ai-methods-v${n}-${lang}.pptx`, name: `${stem}.pptx`},
  {kind: 'compat', file: `ai-methods-v${n}-${lang}-compat.pptx`, name: `${stem}${compat}.pptx`},
  {kind: 'video', file: `ai-methods-v${n}-${lang}.mp4`, name: `${stem}.mp4`}
];

export const deck = {
  slug: 'ai-methods',
  dir: 'ai-methods/',
  languages: ['zh', 'en', 'es', 'fr'],
  defaultLanguage: {zh: 'zh', en: 'en', fr: 'fr'},
  player: 'demo/{lang}/index.html',
  cover: {zh: 'cover/zh.webp', en: 'cover/en.webp', es: 'cover/es.webp', fr: 'cover/fr.webp'},
  preview: {zh: 'cover/zh-preview.mp4', en: 'cover/en-preview.mp4', es: 'cover/es-preview.mp4', fr: 'cover/fr-preview.mp4'},
  // The deck's own title (DECK_TITLE in deck.py); the French page translates the English one.
  title: {zh: '用 AI 做项目的方法', en: 'Methods for working with AI', fr: 'Méthodes pour travailler avec l’IA'},
  script: false,
  releases: [
    {n: 3, uploaded: '2026-11-27 18:50', slides: 15, seconds: {zh: 220.1, en: 220.1, es: 220.1, fr: 220.1},
      files: {
        zh: files(3, 'zh', 'AI方法-v3-中文', '-兼容版'),
        en: files(3, 'en', 'AI-methods-v3-English', '-compat'),
        es: files(3, 'es', 'Metodos-IA-v3-Espanol', '-compat'),
        fr: files(3, 'fr', 'Methodes-IA-v3-Francais', '-compat')
      },
      note: {
        zh: '第 1–5 页 Meta-Prompting 和 Agentic Engineering；第 6–11 页「标杆与研究驱动的 AI 开发方法」，例子是瓷砖店官网；第 12–15 页「基于计算机操作的 AI 自动化」。法文版 2026-12-15 上传。',
        en: 'Slides 1–5: Meta-Prompting and Agentic Engineering; 6–11: “Benchmark & Research-Driven AI Development”, with a tile shop website as the example; 12–15: “Computer Use & Workflow Automation”. French version uploaded on 2026-12-15.',
        fr: 'Diapositives 1 à 5 : Meta-Prompting et Agentic Engineering ; 6 à 11 : « Développement avec l’IA guidé par les références et la recherche », avec le site d’un magasin de carrelage comme exemple ; 12 à 15 : « Automatisation par l’IA qui utilise l’ordinateur ». Version française mise en ligne le 2026-12-15.'
      }}
  ],
  copy: {
    zh: {
      description: '用 AI 做项目的方法：15 页动画幻灯片，中文、英文、西班牙文、法文，可在网页里放，PPTX 和 MP4 可下载。',
      stage: {
        heading: '现场放映',
        ways: [
          '{browser}',
          '{powerpoint}'
        ],
        video: '什么都点不了时：[[k:video]] 自己播放。',
        untested: '{untested}'
      },
      footer: '2026-12-15 整理。'
    },
    en: {
      description: 'Methods for working with AI: a 15-slide animated deck in Chinese, English, Spanish and French, to play in the browser or download as PPTX and MP4.',
      stage: {
        heading: 'On stage',
        ways: ['{browser}', '{powerpoint}'],
        video: 'If nothing can be clicked: [[k:video]] plays by itself.',
        untested: '{untested}'
      },
      footer: 'Updated 15 December 2026.'
    },
    fr: {
      description: 'Méthodes pour travailler avec l’IA : 15 diapositives animées en chinois, anglais, espagnol et français, à lire dans le navigateur ou à télécharger en PPTX et MP4.',
      stage: {
        heading: 'Sur scène',
        ways: ['{browser}', '{powerpoint}'],
        video: 'Si rien ne peut être cliqué : [[k:video]] se lit tout seul.',
        untested: '{untested}'
      },
      footer: 'Mis à jour le 15 décembre 2026.'
    }
  }
};
