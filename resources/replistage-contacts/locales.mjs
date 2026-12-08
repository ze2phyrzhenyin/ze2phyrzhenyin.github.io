// Interface text and record metadata for /guides/replistage-contacts/. The report text itself comes from
// content/strings.zh.json (Chinese source) and translate/{en,fr}.json.
export const LANGS = ['zh', 'en', 'fr'];
export const HTML_LANG = { zh: 'zh-CN', en: 'en', fr: 'fr' };
export const HREFLANG = { zh: 'zh-Hans', en: 'en', fr: 'fr' };

export const ui = {
  zh: {
    pageTitle: 'RepliStage 合作联系',
    metaDescription: '2026 年 12 月 8 日核验。法国与欧洲 47 条戏剧、舞美、舞台灯光评估者与合作入口：先联系的十个、完整档案、14 天行动和可直接改写的邮件。',
    back: '攻略总览', brand: 'RepliStage', brandSub: '合作联系', skip: '跳到正文',
    theme: '切换深浅色', themeDark: '深色', themeLight: '浅色', langs: '语言',
    nav: { first: '先联系谁', product: '产品与验证', reading: '名单说明', directory: '完整名单', students: '学生与博士', routes: '去哪找', plan: '14 天行动', session: '30 分钟评估', mails: '邮件', open: '待确认' },
    batch1: '第一批', batch2: '第二批', record: '档案',
    copy: '复制', copied: '已复制', copyMail: '复制邮箱', copyLetter: '复制全文', copyLine: '复制这句', copyQuery: '复制检索式',
    search: '搜索姓名、机构、城市、邮箱', all: '全部', group: '分组', priority: '优先级', kind: '入口', city: '城市',
    noCity: '全国网络或城市未核实', shown: (n, t) => `显示 ${n} / ${t} 条`, clear: '清除筛选', none: '没有符合条件的记录。',
    openAll: '全部展开', closeAll: '全部收起',
    groups: { toulouse: '图卢兹与 Occitanie', france: '法国舞美、灯光与行业', research: '数字戏剧与研究', europe: '欧洲其他地区' },
    kinds: { own: '本人职业邮箱', office: '机构或协会转介', form: '联系表' },
    prio: { A: 'A', B: 'B', C: 'C' },
    fields: { '机构/地区': '机构/地区', '已核实身份': '已核实身份', '匹配判断': '匹配判断', '首次请求': '首次请求', '公开联系入口': '公开联系入口', '入口性质': '入口性质', '证据与局限': '证据与局限' },
    sources: '来源', merge: '合并联系', mapLabel: '按城市筛选的地图', mapHint: '点城市只看那里的记录，再点一次取消。',
    offMap: '地图外', day: d => `12月${d}日`, today: '今天', min: '分钟', letter: '模板', subject: '主题',
    mergeRules: {
      ensatt: 'ENSATT 四条记录合并为一次转介',
      tns: 'TNS 两个专业先从同一学校入口协调',
      manufacture: 'La Manufacture 教师和 Lou 先用一封办公室转介',
      cite: 'Théâtre de la Cité 先联系 Cyril',
      ut2j: 'UT2J 先 Flore，再按反馈决定是否转向 Élise / Monique',
      research: '研究线 Rémi / Axel / AFIT 避免发送几乎相同的重复请求',
      vents: '13 vents 同一 CDN 体系，不宜重复群发',
    },
    footer: '数据核验于 2026 年 12 月 8 日（Europe/Paris）。邮箱未做投递测试；名单排序是研究判断，不代表对方已同意参与。',
    updated: '更新',
  },
  en: {
    pageTitle: 'RepliStage contacts',
    metaDescription: 'Checked 8 December 2026. 47 theatre, scenography and stage lighting reviewers and partner contacts in France and Europe: the ten to write to first, full records, a 14-day plan and mail drafts.',
    back: 'All guides', brand: 'RepliStage', brandSub: 'Contacts', skip: 'Skip to content',
    theme: 'Switch light or dark', themeDark: 'Dark', themeLight: 'Light', langs: 'Language',
    nav: { first: 'Who first', product: 'Product', reading: 'Reading the list', directory: 'All records', students: 'Students & PhDs', routes: 'Where to look', plan: '14-day plan', session: '30-min session', mails: 'Mails', open: 'To confirm' },
    batch1: 'First batch', batch2: 'Second batch', record: 'Record',
    copy: 'Copy', copied: 'Copied', copyMail: 'Copy address', copyLetter: 'Copy the mail', copyLine: 'Copy this line', copyQuery: 'Copy query',
    search: 'Search names, institutions, cities, addresses', all: 'All', group: 'Group', priority: 'Priority', kind: 'Contact', city: 'City',
    noCity: 'National network or city not checked', shown: (n, t) => `${n} of ${t} records`, clear: 'Clear filters', none: 'No record matches.',
    openAll: 'Open all', closeAll: 'Close all',
    groups: { toulouse: 'Toulouse & Occitanie', france: 'French scenography & lighting', research: 'Digital theatre research', europe: 'Rest of Europe' },
    kinds: { own: 'Own work address', office: 'Via an institution', form: 'Contact form' },
    prio: { A: 'A', B: 'B', C: 'C' },
    fields: { '机构/地区': 'Institution / place', '已核实身份': 'Checked role', '匹配判断': 'Why them', '首次请求': 'First ask', '公开联系入口': 'Public contact', '入口性质': 'Kind of contact', '证据与局限': 'Evidence and limits' },
    sources: 'Sources', merge: 'One mail for', mapLabel: 'Map that filters by city', mapHint: 'Tap a city to see only its records; tap again to clear.',
    offMap: 'off map', day: d => `${d} Dec`, today: 'today', min: 'min', letter: 'Draft', subject: 'Subject',
    mergeRules: {
      ensatt: 'ENSATT: the four records go through one referral',
      tns: 'TNS: both programmes through one school contact first',
      manufacture: 'La Manufacture: one mail to the office for the teacher and Lou',
      cite: 'Théâtre de la Cité: Cyril first',
      ut2j: 'UT2J: Flore first, then Élise or Monique depending on her answer',
      research: 'Research line Rémi / Axel / AFIT: no near-identical repeat requests',
      vents: '13 vents: same CDN, do not send the same mail twice',
    },
    footer: 'Data checked on 8 December 2026 (Europe/Paris). Addresses were not test-mailed; the order is a research judgement and no one has agreed to take part.',
    updated: 'Updated',
  },
  fr: {
    pageTitle: 'RepliStage, contacts',
    metaDescription: 'Vérifié le 8 décembre 2026. 47 contacts en France et en Europe pour évaluer RepliStage en théâtre, scénographie et lumière : les dix à écrire d’abord, les fiches, un plan sur 14 jours et des modèles de mail.',
    back: 'Tous les guides', brand: 'RepliStage', brandSub: 'Contacts', skip: 'Aller au contenu',
    theme: 'Thème clair ou sombre', themeDark: 'Sombre', themeLight: 'Clair', langs: 'Langue',
    nav: { first: 'Qui d’abord', product: 'Le produit', reading: 'Lire la liste', directory: 'Toutes les fiches', students: 'Étudiants et doctorants', routes: 'Où chercher', plan: 'Plan sur 14 jours', session: 'Séance de 30 min', mails: 'Mails', open: 'À confirmer' },
    batch1: 'Premier envoi', batch2: 'Second envoi', record: 'Fiche',
    copy: 'Copier', copied: 'Copié', copyMail: 'Copier l’adresse', copyLetter: 'Copier le mail', copyLine: 'Copier la phrase', copyQuery: 'Copier la requête',
    search: 'Chercher un nom, une institution, une ville, une adresse', all: 'Tout', group: 'Groupe', priority: 'Priorité', kind: 'Contact', city: 'Ville',
    noCity: 'Réseau national ou ville non vérifiée', shown: (n, t) => `${n} fiches sur ${t}`, clear: 'Effacer les filtres', none: 'Aucune fiche ne correspond.',
    openAll: 'Tout ouvrir', closeAll: 'Tout fermer',
    groups: { toulouse: 'Toulouse et Occitanie', france: 'Scénographie et lumière en France', research: 'Recherche en théâtre numérique', europe: 'Reste de l’Europe' },
    kinds: { own: 'Adresse pro personnelle', office: 'Via une institution', form: 'Formulaire' },
    prio: { A: 'A', B: 'B', C: 'C' },
    fields: { '机构/地区': 'Institution / lieu', '已核实身份': 'Fonction vérifiée', '匹配判断': 'Pourquoi cette personne', '首次请求': 'Première demande', '公开联系入口': 'Contact public', '入口性质': 'Nature du contact', '证据与局限': 'Preuves et limites' },
    sources: 'Sources', merge: 'Un seul mail', mapLabel: 'Carte qui filtre par ville', mapHint: 'Touchez une ville pour ne voir que ses fiches ; touchez-la encore pour revenir à tout.',
    offMap: 'hors carte', day: d => `${d} déc.`, today: 'aujourd’hui', min: 'min', letter: 'Modèle', subject: 'Objet',
    mergeRules: {
      ensatt: 'ENSATT : les quatre fiches passent par un seul relais',
      tns: 'TNS : les deux formations d’abord par un seul contact de l’école',
      manufacture: 'La Manufacture : un mail au secrétariat pour l’enseignante et Lou',
      cite: 'Théâtre de la Cité : Cyril d’abord',
      ut2j: 'UT2J : Flore d’abord, puis Élise ou Monique selon sa réponse',
      research: 'Recherche Rémi / Axel / AFIT : pas de demandes presque identiques',
      vents: '13 vents : même CDN, ne pas envoyer deux fois le même mail',
    },
    footer: 'Données vérifiées le 8 décembre 2026 (Europe/Paris). Les adresses n’ont pas été testées par envoi ; l’ordre est un jugement de recherche et personne n’a encore accepté de participer.',
    updated: 'Mis à jour',
  },
};

// Record metadata the report states in prose: city on the map (null = national network or city not
// checked), kind of public contact, and the "one mail" rule from section 3.
export const RECORDS = {
  T01: ['toulouse', 'form'], T02: ['toulouse', 'own', 'ut2j'], T03: ['toulouse', 'own', 'ut2j'], T04: ['toulouse', 'own', 'ut2j'],
  T05: ['toulouse', 'own', 'cite'], T06: ['toulouse', 'office', 'cite'], T07: ['toulouse', 'own'], T08: ['toulouse', 'own'],
  T09: ['toulouse', 'own'], T10: ['toulouse', 'office'], T11: ['montpellier', 'office', 'vents'], T12: ['montpellier', 'own', 'vents'],
  FR01: ['nantes', 'own'], FR02: ['lyon', 'office', 'ensatt'], FR03: ['lyon', 'office', 'ensatt'], FR04: ['strasbourg', 'form', 'tns'],
  FR05: ['strasbourg', 'form', 'tns'], FR06: ['paris', 'own'], FR07: [null, 'own'], FR08: [null, 'office'], FR09: ['paris', 'own'],
  FR10: [null, 'office'], FR11: [null, 'form'], FR12: ['paris', 'own'], FR13: ['paris', 'office'], FR14: ['lyon', 'office', 'ensatt'],
  FR15: ['lyon', 'office', 'ensatt'],
  R01: ['grenoble', 'own', 'research'], R02: ['paris', 'office', 'research'], R03: ['paris', 'office'], R04: ['rennes', 'own'],
  R05: ['rennes', 'own'], R06: [null, 'office', 'research'], R07: [null, 'own'],
  EU01: ['brussels', 'own'], EU02: ['brussels', 'own'], EU03: ['barcelona', 'office'], EU04: ['lausanne', 'office', 'manufacture'],
  EU05: ['lausanne', 'office', 'manufacture'], EU06: ['zurich', 'form'], EU07: ['helsinki', 'own'], EU08: ['helsinki', 'own'],
  EU09: ['leeds', 'own'], EU10: ['london', 'own'], EU11: ['london', 'office'], EU12: [null, 'office'], EU13: [null, 'form'],
};
export const GROUP_KEYS = ['toulouse', 'france', 'research', 'europe'];
// Section 1 rows → the records they refer to.
export const TOP_TEN = [['T03'], ['T05'], ['T01'], ['FR01'], ['FR02', 'FR03', 'FR14', 'FR15'], ['FR06'], ['R01', 'R02'], ['EU01'], ['EU07'], ['EU09']];
// Section 7: day ranges of the 14-day plan, day 1 = 8 December 2026.
export const PLAN_DAYS = [[1, 2], [3, 4], [5, 7], [8, 11], [12, 14]];
export const PLAN_START = '2026-12-08';
// Section 9 targeted lines → records.
export const LINE_RECORDS = ['T03', 'T05', 'T01', 'FR01', 'FR02', 'FR06', 'R01', 'EU07'];
