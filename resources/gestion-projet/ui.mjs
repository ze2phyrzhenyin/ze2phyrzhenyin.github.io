// Addresses, release line and interface copy of /guides/gestion-projet/. The course content is in content/ and translate/.
export const base = '/guides/gestion-projet/';
export const origin = 'https://zhaoyang.fr';
export const locales = ['zh', 'en', 'fr'];
export const htmlLang = {zh: 'zh-CN', en: 'en', fr: 'fr'};
export const hreflang = {zh: 'zh-Hans', en: 'en', fr: 'fr'};
export const languageNames = {zh: '中文', en: 'EN', fr: 'FR'};

// Shown under the title. Raise `version` and set `date` (Paris time) at each upload.
export const release = {version: 1, date: '2026-11-29', time: '14:15'};

export const ui = {
  zh: {
    title: '项目管理 · 中法复习手册',
    tab: '项目管理中法复习手册｜M1 MIAGE',
    description: 'M1 MIAGE FI《Gestion de projet》复习：2025 年往年卷六道简答与 BÉCAR 风险案例，CM01–CM04，课堂笔记核对，PERT 与成本演算，30 分钟自测。法语答句保留原文，讲解用中文。',
    meta: 'Gestion de projet · M1 MIAGE FI · Université Toulouse Capitole',
    origin: '整理自两份 PDF，共 32 页：《课堂笔记核对版》12 页，《中法对照复习手册》20 页。',
    version: (n, date, time) => `第 ${n} 版 · ${date.replace(/^(\d+)-(\d+)-(\d+)$/, (_, y, m, d) => `${y} 年 ${+m} 月 ${+d} 日`)} ${time}（巴黎时间）`,
    back: '攻略总览', skip: '跳到正文', bar: '页面工具', languages: '语言', toc: '目录',
    cover: {hide: '遮住答案', show: '显示答案'},
    reveal: '显示答案', revealRow: '显示评分',
    points: n => `${n} 分`,
    theme: {dark: '深色', light: '浅色', toDark: '切换为深色模式', toLight: '切换为浅色模式'},
    pertTitle: '宣传册例题的 PERT 网络图',
    foot: '法语答句与课件术语保留原文。考试形式、可带资料与评分以当次考试说明为准。',
  },
  en: {
    title: 'Project management revision',
    tab: 'Project management revision · M1 MIAGE',
    description: 'Revision handbook for the M1 MIAGE FI course « Gestion de projet »: the 2025 past paper with model answers, the BÉCAR risk case, lectures CM01 to CM04, checked class notes, PERT and cost calculations, a 30-minute test. Model answers stay in French.',
    meta: 'Gestion de projet · M1 MIAGE FI · Université Toulouse Capitole',
    origin: 'Compiled from two PDFs, 32 pages: the checked class notes (12 pages) and the Chinese and French revision handbook (20 pages).',
    version: (n, date, time) => `Version ${n} · ${new Date(`${date}T12:00:00Z`).toLocaleDateString('en-GB', {day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC'})}, ${time} Paris time`,
    back: 'All guides', skip: 'Skip to content', bar: 'Page tools', languages: 'Language', toc: 'Contents',
    cover: {hide: 'Hide answers', show: 'Show answers'},
    reveal: 'Show answer', revealRow: 'Show rating',
    points: n => `${n} marks`,
    theme: {dark: 'Dark', light: 'Light', toDark: 'Switch to dark mode', toLight: 'Switch to light mode'},
    pertTitle: 'PERT network of the brochure exercise',
    foot: 'Model answers and course terms are kept in French. The exam format, the documents allowed and the marking are those announced for the sitting.',
  },
  fr: {
    title: 'Révisions · Gestion de projet',
    tab: 'Révisions Gestion de projet · M1 MIAGE',
    description: 'Guide de révision du cours Gestion de projet, M1 MIAGE FI : annales 2025 avec réponses rédigées, cas BÉCAR sur les risques, CM01 à CM04, notes de cours vérifiées, calculs PERT et coûts, épreuve de 30 minutes.',
    meta: 'Gestion de projet · M1 MIAGE FI · Université Toulouse Capitole',
    origin: 'D\'après deux PDF, 32 pages : les notes de cours vérifiées (12 pages) et le guide de révision chinois-français (20 pages).',
    version: (n, date, time) => `Version ${n} · ${new Date(`${date}T12:00:00Z`).toLocaleDateString('fr-FR', {day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC'})}, ${time.replace(':', ' h ')} (heure de Paris)`,
    back: 'Tous les guides', skip: 'Aller au contenu', bar: 'Outils de la page', languages: 'Langue', toc: 'Sommaire',
    cover: {hide: 'Masquer les réponses', show: 'Afficher les réponses'},
    reveal: 'Afficher la réponse', revealRow: 'Afficher la cotation',
    points: n => `${n} points`,
    theme: {dark: 'Sombre', light: 'Clair', toDark: 'Passer au mode sombre', toLight: 'Passer au mode clair'},
    pertTitle: 'Réseau PERT de l\'exercice de la brochure',
    foot: 'Le format de l\'épreuve, les documents autorisés et le barème sont ceux annoncés pour la session.',
  },
};
