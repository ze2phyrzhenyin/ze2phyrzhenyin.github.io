// /guides/rex-pitch/ : the collection of presentation decks. The address keeps its first name (the REX pitch was the first deck).
//   /guides/rex-pitch/<locale>/            the collection: one cover per deck
//   /guides/rex-pitch/<locale>/<slug>/     one deck: player, how to present it, files of every version, and the script when there is one
// Deck content lives in content.mjs (REX pitch, with the shared constants) and ai-methods.mjs. The text every page shares is here.
import {deck as pitch} from './content.mjs';
import {deck as aiMethods} from './ai-methods.mjs';

export const decks = [pitch, aiMethods];

// Slide languages, written in their own language: they name the deck's language, not the page's.
export const deckLanguageNames = {zh: '中文', en: 'English', es: 'Español', fr: 'Français'};
// Query parameter that keeps the slide language in the address (?deck=es).
export const deckParam = 'deck';

export const ui = {
  zh: {
    title: '演讲 PPT',
    description: 'REX 3 分钟英文路演和「用 AI 做项目的方法」两套幻灯片：网页里直接放，也可以下载 PPTX 和 MP4。',
    skip: '跳到正文',
    guides: '攻略总览',
    topbar: '攻略导航',
    languages: '语言',
    theme: {dark: '深色', light: '浅色', toDark: '切换为深色模式', toLight: '切换为浅色模式'},
    slides: '{n} 页',
    release: '第 {n} 版',
    versionLine: '第 {n} 版 · {uploaded} 上传（巴黎时间）',
    uploaded: '{uploaded} 上传',
    withScript: '有讲稿',
    deckLanguage: '幻灯片语言',
    player: {frame: '{title}，动画版', fullscreen: '全屏', video: '播放视频', newTab: '在新标签页打开'},
    downloads: '下载',
    kinds: {animated: '动画版', compat: '兼容版', staticPptx: '图片版', staticPdf: '图片版', video: '视频'},
    play: '播放',
    playLabel: '播放 {name}',
    close: '关闭',
    mb: 'MB', kb: 'KB',
    shared: {
      browser: '在这一页的浏览器里放动画版：点「全屏」，按 {{空格}} 开始，整段连续播放，页与页之间不停；再按 {{空格}} 暂停，{{→}} 跳到下一页，{{←}} 回到上一页。播放条右边的「1×」可以切换倍速（0.75× 到 2×）。',
      powerpoint: '有 PowerPoint：[[k:animated]]，每一页里的动画自己播完，翻页时点一下。Keynote 或旧版 PowerPoint：[[k:compat]]。',
      untested: 'PowerPoint 里的播放还没在我们的电脑上测过。到会场先在那台电脑上走一遍。'
    },
    footer: '2026-11-29 整理。'
  },

  en: {
    title: 'Presentation decks',
    description: 'Two slide decks, the 3-minute English pitch of REX and “Methods for working with AI”: play them in the browser or download PPTX and MP4.',
    skip: 'Skip to content',
    guides: 'All guides',
    topbar: 'Guide navigation',
    languages: 'Language',
    theme: {dark: 'Dark', light: 'Light', toDark: 'Switch to dark mode', toLight: 'Switch to light mode'},
    slides: '{n} slides',
    release: 'Version {n}',
    versionLine: 'Version {n} · uploaded {uploaded} (Paris time)',
    uploaded: 'uploaded {uploaded}',
    withScript: 'with script',
    deckLanguage: 'Slide language',
    player: {frame: '{title}, animated deck', fullscreen: 'Full screen', video: 'Play video', newTab: 'Open in a new tab'},
    downloads: 'Downloads',
    kinds: {animated: 'Animated', compat: 'Compatible', staticPptx: 'Pictures', staticPdf: 'Pictures', video: 'Video'},
    play: 'Play',
    playLabel: 'Play {name}',
    close: 'Close',
    mb: 'MB', kb: 'kB',
    shared: {
      browser: 'Animated deck in this browser, above: press Full screen, then {{Space}} to start. It plays straight through without stopping between slides; {{Space}} again pauses, {{→}} jumps to the next slide, {{←}} goes back one. The “1×” button on the right of the bar changes the speed (0.75× to 2×).',
      powerpoint: 'With PowerPoint: [[k:animated]]. Each slide plays its animation by itself; one click moves to the next slide. With Keynote or an older PowerPoint: [[k:compat]].',
      untested: 'Playback in PowerPoint has not been tested on our machines. Rehearse once on the venue computer.'
    },
    footer: 'Updated 29 November 2026.'
  },

  fr: {
    title: 'Présentations',
    description: 'Deux présentations, le pitch de 3 minutes en anglais de REX et « Méthodes pour travailler avec l’IA » : lecture dans le navigateur, PPTX et MP4 à télécharger.',
    skip: 'Aller au contenu',
    guides: 'Tous les guides',
    topbar: 'Navigation du guide',
    languages: 'Langue',
    theme: {dark: 'Sombre', light: 'Clair', toDark: 'Passer en mode sombre', toLight: 'Passer en mode clair'},
    slides: '{n} diapositives',
    release: 'Version {n}',
    versionLine: 'Version {n} · mise en ligne le {uploaded} (heure de Paris)',
    uploaded: 'mise en ligne le {uploaded}',
    withScript: 'avec le texte',
    deckLanguage: 'Langue des diapositives',
    player: {frame: '{title}, version animée', fullscreen: 'Plein écran', video: 'Lire la vidéo', newTab: 'Ouvrir dans un nouvel onglet'},
    downloads: 'Téléchargements',
    kinds: {animated: 'Animée', compat: 'Compatible', staticPptx: 'Images', staticPdf: 'Images', video: 'Vidéo'},
    play: 'Lire',
    playLabel: 'Lire {name}',
    close: 'Fermer',
    mb: 'Mo', kb: 'ko',
    shared: {
      browser: 'Version animée dans ce navigateur, ci-dessus : bouton Plein écran, puis {{Espace}} pour lancer. Elle se déroule d’un bout à l’autre sans pause entre les diapositives ; {{Espace}} met en pause, {{→}} passe à la suivante, {{←}} revient à la précédente. Le bouton « 1× » à droite de la barre change la vitesse (de 0,75× à 2×).',
      powerpoint: 'Avec PowerPoint : [[k:animated]]. Chaque diapositive joue son animation toute seule ; un clic passe à la suivante. Avec Keynote ou un ancien PowerPoint : [[k:compat]].',
      untested: "La lecture dans PowerPoint n'a pas été testée sur nos machines. Prévoir une répétition sur l'ordinateur de la salle."
    },
    footer: 'Mis à jour le 29 novembre 2026.'
  }
};
