// The AI methods deck at /guides/rex-pitch/<locale>/ai-methods/. No script: the page has the player, how to present it and the files.
// Source: ppt-studio on rex-cli, decks/ai-methods (v3 = commit a3a068d). Players: `scripts/export_web.py decks/ai-methods/deck.py zh en es`,
// copied to public/guides/rex-pitch/ai-methods/demo/{zh,en,es}/ and demo/assets/. Files keep the owner's names as download names.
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
  languages: ['zh', 'en', 'es'],
  defaultLanguage: {zh: 'zh', en: 'en', fr: 'en'},
  player: 'demo/{lang}/index.html',
  cover: {zh: 'cover/zh.webp', en: 'cover/en.webp', es: 'cover/es.webp'},
  preview: {zh: 'cover/zh-preview.mp4', en: 'cover/en-preview.mp4', es: 'cover/es-preview.mp4'},
  // The deck's own title (DECK_TITLE in deck.py); the French page translates the English one.
  title: {zh: '用 AI 做项目的方法', en: 'Methods for working with AI', fr: 'Méthodes pour travailler avec l’IA'},
  script: false,
  releases: [
    {n: 3, uploaded: '2026-11-27 18:50', slides: 15, seconds: {zh: 220.1, en: 220.1, es: 220.1},
      files: {
        zh: files(3, 'zh', 'AI方法-v3-中文', '-兼容版'),
        en: files(3, 'en', 'AI-methods-v3-English', '-compat'),
        es: files(3, 'es', 'Metodos-IA-v3-Espanol', '-compat')
      },
      note: {
        zh: '新增第 6–11 页「标杆与研究驱动的 AI 开发方法」（例子是瓷砖店官网）和第 12–15 页「基于计算机操作的 AI 自动化」。',
        en: 'Adds slides 6–11, “Benchmark & Research-Driven AI Development” (example: a tile shop website), and slides 12–15, “Computer Use & Workflow Automation”.',
        fr: 'Ajoute les diapositives 6 à 11, « Benchmark & Research-Driven AI Development » (exemple : le site d’un magasin de carrelage), et 12 à 15, « Computer Use & Workflow Automation ».'
      }},
    {n: 2, uploaded: '2026-11-27 17:27', slides: 5, seconds: {en: 76.1, es: 76.1},
      files: {
        en: files(2, 'en', 'AI-methods-v2-English', '-compat'),
        es: files(2, 'es', 'Metodos-IA-v2-Espanol', '-compat')
      },
      note: {
        zh: 'Meta-Prompting 和 Agentic Engineering。',
        en: 'Meta-Prompting and Agentic Engineering.',
        fr: 'Meta-Prompting et Agentic Engineering.'
      }}
  ],
  copy: {
    zh: {
      description: '用 AI 做项目的方法：15 页动画幻灯片，中文、英文、西班牙文，可在网页里放，PPTX 和 MP4 可下载。',
      stage: {
        heading: '现场放映',
        ways: [
          '{browser}',
          '{powerpoint}'
        ],
        video: '什么都点不了时：[[k:video]] 自己播放。',
        untested: '{untested}'
      },
      footer: '2026-11-29 整理。'
    },
    en: {
      description: 'Methods for working with AI: a 15-slide animated deck in Chinese, English and Spanish, to play in the browser or download as PPTX and MP4.',
      stage: {
        heading: 'On stage',
        ways: ['{browser}', '{powerpoint}'],
        video: 'If nothing can be clicked: [[k:video]] plays by itself.',
        untested: '{untested}'
      },
      footer: 'Updated 29 November 2026.'
    },
    fr: {
      description: 'Méthodes pour travailler avec l’IA : 15 diapositives animées en chinois, anglais et espagnol, à lire dans le navigateur ou à télécharger en PPTX et MP4.',
      stage: {
        heading: 'Sur scène',
        ways: ['{browser}', '{powerpoint}'],
        video: 'Si rien ne peut être cliqué : [[k:video]] se lit tout seul.',
        untested: '{untested}'
      },
      footer: 'Mis à jour le 29 novembre 2026.'
    }
  }
};
