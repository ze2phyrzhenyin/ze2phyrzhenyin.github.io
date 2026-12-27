// Interface text and record metadata for /guides/replistage-contacts/. Page text: text.mjs. Records:
// content/2026-12-27/ (46, from import.mjs) and content/china/ (archive of 8 December, from parse.mjs).
export const LANGS = ['zh', 'en', 'fr'];
export const HTML_LANG = { zh: 'zh-CN', en: 'en', fr: 'fr' };
export const HREFLANG = { zh: 'zh-Hans', en: 'en', fr: 'fr' };

export const ui = {
  zh: {
    product: '走台', productSub: 'Proscenium',
    title: { eu: '走台推广联系人', cn: '走台推广联系人：中国' },
    meta: {
      eu: '2026 年 12 月 27 日核验。法国、比利时与瑞士法语区 37 条业余剧团导演、戏剧教师和转介机构：联系顺序、按城市筛选的名单、四周安排、30 分钟试用和法语邮件。',
      cn: '2026 年 12 月 27 日核验 9 条导演与表演教学联系人，另存 12 月 8 日舞美与灯光档案 36 条：联系顺序、名单、中文邀请和试用安排。',
    },
    back: '攻略总览', brand: '走台', brandSub: '推广联系人', skip: '跳到正文',
    theme: '切换深浅色', themeDark: '深色', themeLight: '浅色', langs: '语言',
    regionLabel: '地区', region: { eu: '法国、比利时、瑞士', cn: '中国' },
    nav: {
      eu: { first: '先联系谁', order: '对象与顺序', directory: '名单', routes: '继续寻找', plan: '四周安排', session: '30 分钟试用', letters: '法语材料', claims: '对外介绍', market: '同类工具', old: '旧名单' },
      cn: { first: '先联系谁', letters: '中文邀请', directory: '名单', merge: '合并联系', routes: '继续寻找', session: '30 分钟试用', plan: '四周安排', fixes: '档案更正' },
    },
    merge: '同一机构一次只联系一人',
    record: '档案', copy: '复制', copied: '已复制', copyMail: '复制邮箱', copyLetter: '复制全文', copyLine: '复制这段', copyQuery: '复制检索式',
    search: '搜索姓名、机构、城市、邮箱', all: '全部', group: '分组', priority: '优先级', kind: '入口',
    noCity: '全国网络或城市未核实', shown: (n, t) => `显示 ${n} / ${t} 条`, clear: '清除筛选', none: '没有符合条件的记录',
    openAll: '全部展开', closeAll: '全部收起',
    groups: { toulouse: '图卢兹与 Occitanie', france: '法国其他地区', belch: '比利时与瑞士', stage: '导演与表演教学', yrd: '上海与长三角', beijing: '北京院校', practice: '从业者与行业网络', research: '数字表演研究', hk: '香港' },
    archive: '12 月 8 日档案，未重验',
    kinds: { own: '本人工作邮箱', office: '剧团或机构邮箱', phone: '办公电话', form: '联系表或官方页面' },
    f: { ask: '第一封信的请求', contact: '公开入口', role: '角色', verified: '已核实', why: '推荐原因', wave: '安排', limits: '证据与限制', sources: '来源', old: '旧编号' },
    fOld: { '已核实身份': '已核实', '匹配判断': '推荐原因', '首次请求': '第一步请求', '公开联系入口': '公开入口', '入口性质': '入口性质', '证据与局限': '局限' },
    mapLabel: '按城市筛选的地图', mapHint: '选择城市查看当地记录，再选一次取消。',
    day: (m, d) => `${m}月${d}日`, today: '今天', min: '分钟', say: '法语问法', opening: '开场', closing: '结束', during: '操作时', covers: '涉及', orderL: '顺序',
    noteL: '使用说明', short: '一句话', long: '简短介绍', dataL: '数据说明', objection: '对方', evidence: '依据',
    footer: '公开资料核验于 2026 年 12 月 27 日。邮箱未做投递测试，电话未拨打。排序为调研判断，不代表对方同意参与。',
  },
  en: {
    product: 'Proscenium', productSub: '',
    title: { eu: 'Proscenium contacts', cn: 'Proscenium contacts: China' },
    meta: {
      eu: 'Checked on 27 December 2026. 37 amateur directors, theatre teachers and support centres in France, Belgium and French-speaking Switzerland: who to write to first, records by city, a four-week plan, a 30-minute session and French letters.',
      cn: '9 directing and acting teachers in China checked on 27 December 2026, plus 36 scenography and lighting records of 8 December: who to write to first, records, Chinese drafts and the trial plan.',
    },
    back: 'All guides', brand: 'Proscenium', brandSub: 'contacts', skip: 'Skip to content',
    theme: 'Switch light or dark', themeDark: 'Dark', themeLight: 'Light', langs: 'Language',
    regionLabel: 'Region', region: { eu: 'France, Belgium, Switzerland', cn: 'China' },
    nav: {
      eu: { first: 'Who first', order: 'Order', directory: 'Records', routes: 'Where to look', plan: 'Four-week plan', session: '30-minute session', letters: 'French letters', claims: 'What can be said', market: 'Similar tools', old: 'Old list' },
      cn: { first: 'Who first', letters: 'Chinese drafts', directory: 'Records', merge: 'One mail per school', routes: 'Where to look', session: '30-minute session', plan: 'Four-week plan', fixes: 'Corrections' },
    },
    merge: 'One line of contact per institution',
    record: 'Record', copy: 'Copy', copied: 'Copied', copyMail: 'Copy address', copyLetter: 'Copy the text', copyLine: 'Copy this passage', copyQuery: 'Copy query',
    search: 'Search names, institutions, cities, addresses', all: 'All', group: 'Group', priority: 'Priority', kind: 'Contact',
    noCity: 'National network or city not checked', shown: (n, t) => `${n} of ${t} records`, clear: 'Clear filters', none: 'No matching records',
    openAll: 'Open all', closeAll: 'Close all',
    groups: { toulouse: 'Toulouse and Occitanie', france: 'Rest of France', belch: 'Belgium and Switzerland', stage: 'Directing and acting teachers', yrd: 'Shanghai and Yangtze delta', beijing: 'Beijing schools', practice: 'Practitioners and networks', research: 'Digital performance research', hk: 'Hong Kong' },
    archive: 'records of 8 December, not rechecked',
    kinds: { own: 'Own work address', office: 'Company or institution', phone: 'Office phone', form: 'Form or official page' },
    f: { ask: 'Ask of the first mail', contact: 'Public contact', role: 'Role', verified: 'Checked facts', why: 'Why them', wave: 'Timing', limits: 'Evidence and limits', sources: 'Sources', old: 'Old number' },
    fOld: { '已核实身份': 'Checked facts', '匹配判断': 'Why them', '首次请求': 'First ask', '公开联系入口': 'Public contact', '入口性质': 'Kind of contact', '证据与局限': 'Limits' },
    mapLabel: 'Map that filters by city', mapHint: 'Choose a city to see its records; choose it again to clear.',
    day: (m, d) => `${d} ${['Jan', 'Feb'][m - 1]}`, today: 'today', min: 'min', say: 'In French', opening: 'Opening', closing: 'Closing', during: 'During the task', covers: 'Covers', orderL: 'Order',
    noteL: 'How to use', short: 'One sentence', long: 'Short description', dataL: 'Data', objection: 'They say', evidence: 'Evidence',
    footer: 'Public sources checked on 27 December 2026. Addresses were not test-mailed and no phone was called. The order is a research judgement; nobody has agreed to take part.',
  },
  fr: {
    product: 'Proscenium', productSub: '',
    title: { eu: 'Proscenium : contacts', cn: 'Proscenium : contacts en Chine' },
    meta: {
      eu: 'Vérifié le 27 décembre 2026. 37 contacts en France, en Belgique et en Suisse romande : mise en scène amateur, enseignement, accompagnement. À qui écrire d’abord, fiches par ville, plan sur quatre semaines, séance de 30 minutes et courriers.',
      cn: '9 contacts d’enseignement de la mise en scène et du jeu en Chine vérifiés le 27 décembre 2026, plus 36 fiches de scénographie et de lumière du 8 décembre : ordre, fiches, modèles en chinois et essais.',
    },
    back: 'Tous les guides', brand: 'Proscenium', brandSub: 'contacts', skip: 'Aller au contenu',
    theme: 'Thème clair ou sombre', themeDark: 'Sombre', themeLight: 'Clair', langs: 'Langue',
    regionLabel: 'Région', region: { eu: 'France, Belgique, Suisse', cn: 'Chine' },
    nav: {
      eu: { first: 'Par qui commencer', order: 'Ordre', directory: 'Fiches', routes: 'Où chercher', plan: 'Quatre semaines', session: 'Séance de 30 min', letters: 'Courriers', claims: 'Ce qu’on peut dire', market: 'Outils proches', old: 'Ancienne liste' },
      cn: { first: 'Par qui commencer', letters: 'Modèles en chinois', directory: 'Fiches', merge: 'Un mail par école', routes: 'Où chercher', session: 'Séance de 30 min', plan: 'Quatre semaines', fixes: 'Corrections' },
    },
    merge: 'Une seule démarche par établissement',
    record: 'Fiche', copy: 'Copier', copied: 'Copié', copyMail: 'Copier l’adresse', copyLetter: 'Copier le texte', copyLine: 'Copier ce passage', copyQuery: 'Copier la requête',
    search: 'Chercher un nom, une structure, une ville, une adresse', all: 'Tout', group: 'Groupe', priority: 'Priorité', kind: 'Contact',
    noCity: 'Réseau national ou ville non vérifiée', shown: (n, t) => `${n} fiches sur ${t}`, clear: 'Effacer les filtres', none: 'Aucune fiche ne correspond',
    openAll: 'Tout ouvrir', closeAll: 'Tout fermer',
    groups: { toulouse: 'Toulouse et Occitanie', france: 'Reste de la France', belch: 'Belgique et Suisse', stage: 'Mise en scène et jeu', yrd: 'Shanghai et delta du Yangtsé', beijing: 'Écoles de Pékin', practice: 'Praticiens et réseaux', research: 'Recherche en performance numérique', hk: 'Hong Kong' },
    archive: 'fiches du 8 décembre, non revérifiées',
    kinds: { own: 'Adresse professionnelle', office: 'Troupe ou structure', phone: 'Téléphone du bureau', form: 'Formulaire ou page officielle' },
    f: { ask: 'Demande du premier mail', contact: 'Contact public', role: 'Rôle', verified: 'Faits vérifiés', why: 'Pourquoi ce contact', wave: 'Moment', limits: 'Preuves et limites', sources: 'Sources', old: 'Ancien numéro' },
    fOld: { '已核实身份': 'Faits vérifiés', '匹配判断': 'Pourquoi ce contact', '首次请求': 'Première demande', '公开联系入口': 'Contact public', '入口性质': 'Nature du contact', '证据与局限': 'Limites' },
    mapLabel: 'Carte qui filtre par ville', mapHint: 'Choisir une ville pour voir ses fiches ; la choisir à nouveau pour revenir à tout.',
    day: (m, d) => `${d} ${['janv.', 'févr.'][m - 1]}`, today: 'aujourd’hui', min: 'min', say: 'À dire', opening: 'Ouverture', closing: 'Conclusion', during: 'Pendant la tâche', covers: 'Concerne', orderL: 'Ordre',
    noteL: 'Mode d’emploi', short: 'En une phrase', long: 'Présentation courte', dataL: 'Données', objection: 'Réaction', evidence: 'Preuve',
    footer: 'Sources publiques vérifiées le 27 décembre 2026. Aucune adresse testée par envoi, aucun numéro appelé. L’ordre relève de l’étude ; personne n’a accepté de participer.',
  },
};

// 46 records of 27 December: [city on the map (null = national or not checked), kind of contact].
export const RECORDS = {
  OC01: ['toulouse', 'own'], OC02: ['toulouse', 'own'], OC03: ['toulouse', 'office'], OC04: ['castres', 'own'], OC05: ['toulouse', 'own'],
  OC06: ['toulouse', 'office'], OC07: ['toulouse', 'office'], OC08: ['auch', 'office'], OC09: ['gourdon', 'own'], OC10: [null, 'office'],
  OC11: ['toulouse', 'form'], OC12: ['toulouse', 'own'], OC13: ['toulouse', 'own'], OC14: ['toulouse', 'office'],
  PF01: ['brest', 'own'], PF02: ['rennes', 'office'], PF03: ['paris', 'own'], PF04: ['paris', 'office'], PF05: ['paris', 'office'], PF06: ['lyon', 'office'],
  PF07: ['lyon', 'own'], PF08: ['paris', 'office'], PF09: ['paris', 'office'], PF10: ['paris', 'own'], PF11: [null, 'own'], PF12: ['grenoble', 'own'],
  EF01: ['brussels', 'office'], EF02: ['lausanne', 'office'], EF03: ['geneva', 'office'], EF04: ['brussels', 'office'], EF05: [null, 'form'],
  EF06: ['lausanne', 'own'], EF07: ['brussels', 'office'], EF08: ['brussels', 'office'], EF09: ['lausanne', 'office'], EF10: ['brussels', 'office'], EF11: ['brussels', 'own'],
  CN01: ['shanghai', 'own'], CN02: ['shanghai', 'own'], CN03: ['shanghai', 'own'], CN04: ['shanghai', 'phone'], CN05: ['shanghai', 'office'],
  CN06: ['beijing', 'own'], CN07: ['beijing', 'office'], CN08: ['beijing', 'office'], CN09: ['nanjing', 'office'],
};
export const GROUP_OF = { OC: 'toulouse', PF: 'france', EF: 'belch', CN: 'stage' };

// Archive of 8 December: [city, kind, « one mail » chain]. Chains 0–8 are the rows of that report's merge
// table; 'nua' comes from CNE10/CNE11. CNE01, CNE12 and CNP05 are now CN01 and CN05.
export const REPLACED_CN = { CNE01: 'CN01', CNE12: 'CN01', CNP05: 'CN05' };
export const GROUP_KEYS_CN = ['yrd', 'beijing', 'practice', 'research', 'hk'];
export const RECORDS_CN = {
  CNE02: ['nanjing', 'own'], CNE03: ['shanghai', 'own', 1], CNE04: ['shanghai', 'office', 1],
  CNE05: ['shanghai', 'office', 1], CNE06: ['shanghai', 'phone', 2], CNE07: ['shanghai', 'office', 2], CNE08: ['shanghai', 'phone', 2],
  CNE09: ['shanghai', 'office', 1], CNE10: ['nanjing', 'phone', 'nua'], CNE11: ['nanjing', 'phone', 'nua'], CNE13: ['shanghai', 'own', 0],
  CNB01: ['beijing', 'own', 3], CNB02: ['beijing', 'office', 3], CNB03: ['beijing', 'office', 3], CNB04: ['beijing', 'office'],
  CNB05: ['beijing', 'office', 3], CNB06: ['beijing', 'office', 4], CNB07: ['beijing', 'office', 4], CNB08: ['beijing', 'office', 4],
  CNB09: ['beijing', 'office', 4], CNB10: ['beijing', 'office'],
  CNP01: ['shanghai', 'office', 5], CNP02: ['shanghai', 'office', 5], CNP03: ['shanghai', 'office', 5], CNP04: ['shanghai', 'office', 6],
  CNP06: ['beijing', 'office'], CNP07: ['beijing', 'office'], CNP08: ['shanghai', 'phone'],
  CNP09: ['beijing', 'phone'], CNP10: ['guangzhou', 'office'],
  CNR01: ['beijing', 'own', 7], CNR02: ['beijing', 'own', 7],
  CNP11: ['hongkong', 'own'], CNR03: ['hongkong', 'form', 8], CNR04: ['hongkong', 'form', 8], CNR05: ['hongkong', 'form', 8],
};
// New records that belong to a chain of the old table.
export const CHAIN_NEW = { 0: ['CN01'], 6: ['CN05'] };
export const CHAINS_EXTRA = [
  { name: { zh: '上海戏剧学院', en: 'Shanghai Theatre Academy', fr: 'Académie de théâtre de Shanghai' }, covers: { zh: '导演系教学团队', en: 'Directing department', fr: 'Département de mise en scène' },
    order: { zh: '先联系 CN04；舞美系与艺术科技学院留到专业评审', en: 'CN04 first; scenography and the school of arts technology wait for the expert review', fr: 'CN04 d’abord ; la scénographie et l’école des technologies de l’art attendent l’avis d’experts' }, ids: ['CN04'] },
  { name: { zh: '中央戏剧学院', en: 'Central Academy of Drama', fr: 'Académie centrale d’art dramatique' }, covers: { zh: '导演系排演教学团队', en: 'Directing department', fr: 'Département de mise en scène' },
    order: { zh: '先联系 CN07；舞美系留到专业评审', en: 'CN07 first; scenography waits for the expert review', fr: 'CN07 d’abord ; la scénographie attend l’avis d’experts' }, ids: ['CN07'] },
  { name: { zh: '上海交通大学', en: 'Shanghai Jiao Tong University', fr: 'Université Jiao Tong de Shanghai' }, covers: { zh: '刘东麟、田嘉辉', en: 'Liu Donglin, Tian Jiahui', fr: 'Liu Donglin, Tian Jiahui' },
    order: { zh: '学生团排练先写刘东麟；导演方法或中法比较写田嘉辉。首次只选一位', en: 'Liu Donglin for student rehearsals, Tian Jiahui for directing method or Chinese and French comparison. One of them first', fr: 'Liu Donglin pour les répétitions étudiantes, Tian Jiahui pour la méthode ou la comparaison entre théâtres chinois et français. Un seul au départ' }, ids: ['CN02', 'CN03'] },
  { name: { zh: '南京艺术学院数字艺术学院', en: 'Nanjing University of the Arts, School of Digital Art', fr: 'Université des arts de Nankin, école des arts numériques' }, covers: { zh: '杨杉、孙宗健', en: 'Yang Shan, Sun Zongjian', fr: 'Yang Shan, Sun Zongjian' },
    order: { zh: '合并为一次办公室转介', en: 'One referral through the office', fr: 'Un seul relais par le secrétariat' }, ids: ['CNE10', 'CNE11'] },
];
