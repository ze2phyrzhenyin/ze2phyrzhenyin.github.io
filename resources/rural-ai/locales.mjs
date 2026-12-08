// Interface text and record metadata for /guides/rural-ai/. The report text itself comes from
// content/strings.zh.json (Chinese source) and translate/{en,fr}.json.
export const LANGS = ['zh', 'en', 'fr'];
export const HTML_LANG = { zh: 'zh-CN', en: 'en', fr: 'fr' };
export const HREFLANG = { zh: 'zh-Hans', en: 'en', fr: 'fr' };

// Places on the two maps. `ids` are the records the dot filters; a dot with `to` switches map.
// Coordinates: town centres (Wikipedia / INSEE); clusters sit between their towns.
export const PLACES = {
  // Occitanie view
  toulouse: { map: 'occ', lon: 1.444, lat: 43.605, name: 'Toulouse · Labège', side: 'r', ids: ['O11', 'O18', 'O19'] },
  carbonne: { map: 'occ', lon: 1.225, lat: 43.299, name: 'Carbonne', side: 'r', ids: ['O01', 'O02', 'O21', 'O22'] },
  auch: { map: 'occ', lon: 0.586, lat: 43.647, name: 'Auch · Pavie', side: 'l', ids: ['O03', 'O08', 'O10', 'O12'] },
  foix: { map: 'occ', lon: 1.605, lat: 42.965, name: 'Foix', side: 'r', ids: ['O04', 'O20'] },
  pamiers: { map: 'occ', lon: 1.611, lat: 43.117, name: 'Pamiers', side: 'r', ids: ['O14'] },
  oust: { map: 'occ', lon: 1.218, lat: 42.873, name: 'Oust', side: 'l', ids: ['O07'] },
  saintgaudens: { map: 'occ', lon: 0.723, lat: 43.108, name: 'Saint-Gaudens', side: 'l', ids: ['O09'] },
  mane: { map: 'occ', lon: 0.951, lat: 43.079, name: 'Mane', side: 't', ids: ['O13'] },
  montauban: { map: 'occ', lon: 1.353, lat: 44.018, name: 'Montauban', side: 'r', ids: ['O05'] },
  albi: { map: 'occ', lon: 2.149, lat: 43.929, name: 'Albi · Castres', side: 'r', ids: ['O06'] },
  rodez: { map: 'occ', lon: 2.575, lat: 44.351, name: 'Rodez', side: 'r', ids: ['O15'] },
  figeac: { map: 'occ', lon: 2.032, lat: 44.609, name: 'Figeac', side: 'r', ids: ['O16'] },
  gourdon: { map: 'occ', lon: 1.383, lat: 44.737, name: 'Gourdon', side: 'l', ids: ['O17'] },
  // France & Europe view
  occitanie: { map: 'fr', lon: 1.6, lat: 43.55, name: 'Occitanie', side: 'b', to: 'occ', cluster: true },
  monbalen: { map: 'fr', lon: 0.717, lat: 44.317, name: 'Monbalen', side: 'r', ids: ['FR07'] },
  perigueux: { map: 'fr', lon: 0.722, lat: 45.184, name: 'Périgueux', side: 'l', ids: ['FR08', 'FR09'] },
  gueret: { map: 'fr', lon: 1.872, lat: 46.171, name: 'Guéret', side: 'r', ids: ['FR10', 'FR11'] },
  stjulien: { map: 'fr', lon: -1.227, lat: 44.081, name: 'Saint-Julien-en-Born', side: 'b', ids: ['FR12'] },
  rouille: { map: 'fr', lon: 0.040, lat: 46.420, name: 'Rouillé', side: 'l', ids: ['FR13'] },
  neuvy: { map: 'fr', lon: 0.592, lat: 47.602, name: 'Neuvy-le-Roi', side: 'l', ids: ['FR14'] },
  orleans: { map: 'fr', lon: 1.839, lat: 47.889, name: 'La Chapelle-St-Mesmin', side: 'r', ids: ['FR15'] },
  gourin: { map: 'fr', lon: -3.607, lat: 48.140, name: 'Gourin', side: 't', ids: ['FR16'] },
  mortagne: { map: 'fr', lon: 0.549, lat: 48.520, name: 'Mortagne-au-Perche', side: 't', ids: ['FR17'] },
  nevers: { map: 'fr', lon: 3.159, lat: 46.991, name: 'Nevers', side: 'r', ids: ['FR18'] },
  alixan: { map: 'fr', lon: 5.028, lat: 44.974, name: 'Alixan', side: 'r', ids: ['FR19'] },
  lourmarin: { map: 'fr', lon: 5.363, lat: 43.764, name: 'Lourmarin', side: 'r', ids: ['FR20'] },
  stomer: { map: 'fr', lon: 2.252, lat: 50.750, name: 'Saint-Omer', side: 'r', ids: ['FR21'] },
  wallonie: { map: 'fr', lon: 5.62, lat: 49.98, name: 'Wallonie · Luxembourg', side: 'b', ids: ['EU01', 'EU02', 'EU03', 'EU04', 'EU05', 'EU06'], cluster: true },
  porrentruy: { map: 'fr', lon: 7.076, lat: 47.415, name: 'Porrentruy', side: 'r', ids: ['EU07'] },
  orsieres: { map: 'fr', lon: 7.148, lat: 46.030, name: 'Orsières', side: 'r', ids: ['EU08'] },
  ripoll: { map: 'fr', lon: 2.33, lat: 42.19, name: 'Ripoll · Olot', side: 'r', ids: ['EU09', 'EU10'], cluster: true },
  mora: { map: 'fr', lon: 0.644, lat: 41.091, name: 'Móra d’Ebre', side: 'r', ids: ['EU11'] },
};
// Département names on the Occitanie map moved off the place labels [dx, dy].
export const DEP_SHIFT = { Gers: [-10, -46], 'Hautes-Pyrénées': [-14, 52], Ariège: [30, 44], Aveyron: [0, 40], 'Haute-Garonne': [-72, -16] };
export const NETWORK_IDS = ['FR01', 'FR02', 'FR03', 'FR04', 'FR05', 'FR06', 'FR22', 'EU12'];

// Kind of body, my grouping of the report's « 机构类型 » (one per record).
export const BODY = {
  business: 'O03 O04 O05 O06 O10 O11 O12 O20 O21 O22 FR08 FR09 FR10 FR18',
  public: 'O01 O08 O17 FR16 EU04 EU09',
  third: 'O07 O09 O16 FR07 FR11 FR12 FR15 FR19 FR20 FR21 EU01 EU02 EU06 EU10',
  library: 'O02 O18 FR17',
  school: 'O13 O14 O15 FR13 FR14 EU03 EU05 EU07 EU08',
  network: 'O19 FR01 FR02 FR03 FR04 FR05 FR06 FR22 EU11 EU12',
};
export const tierOf = id => id.startsWith('O') ? 'occ' : id.startsWith('EU') ? 'europe' : NETWORK_IDS.slice(0, 6).includes(id) ? 'national' : 'france';
// The report's §9: « 首轮分三批联系，每批四家 ».
export const BATCHES = [[1, 4], [5, 8], [9, 12]];
export const BACKUPS = ['O22', 'O04', 'O05', 'O09'];
export const SECOND_FR = ['FR08', 'FR09', 'FR07', 'FR15', 'FR18', 'FR21'];
export const SECOND_EU = ['EU01', 'EU05', 'EU02', 'EU07', 'EU11', 'EU12'];
// Gers Numérique, Numérique en Commun week (report §5).
export const GERS_WEEK = [['2026-12-07', 'Auch'], ['2026-12-08', ''], ['2026-12-09', 'Riscle'], ['2026-12-10', 'Auch'], ['2026-12-11', 'Mirande']];
// Report §10: the four phases as windows on a Dec 2026 – Mar 2027 axis.
export const PHASES = [['2026-12-01', '2026-12-31'], ['2027-01-01', '2027-01-15'], ['2027-01-16', '2027-02-28'], ['2027-02-01', '2027-03-31']];
export const AXIS = ['2026-12-01', '2027-04-01'];
// Report §7 cost table: activity order in the hour bars.
export const ACTS = ['备课', '协调', '交通', '准备', '授课', '跟进'];

export const ui = {
  zh: {
    pageTitle: '法国小城市与乡村 AI 普及计划',
    metaDescription: '2026 年 12 月 8 日核查。到图卢兹周边、法国其他地区和法语欧洲的小城市与乡村讲 AI：可行性、首轮 12 家、56 个公开联络入口、课程、成本、规则、试点计划和法语联络材料。',
    back: '攻略总览', brand: '乡村 AI 普及', brandSub: 'REX · zhao', skip: '跳到正文',
    theme: '切换深浅色', themeDark: '深色', themeLight: '浅色', langs: '语言',
    nav: { conclusion: '结论', first: '首轮 12 家', directory: '56 个入口', feasibility: '可行性', whom: '联系谁', regions: '地域与扩展', courses: '课程', money: '费用', rules: '规则', plan: '计划', materials: '法语材料', risks: '失败方式', decision: '最后判断', method: '方法' },
    h: { first: '首轮 12 个对象', directory: '56 个联络入口', regions: '地域：从图卢兹周边到法国其他地区和欧洲', whomIntro: '你的现有人脉' },
    figures: { entries: '联络入口', first: '首轮对象', occ: 'Occitanie', france: '法国其他地区', national: '全国网络', europe: '欧洲', a: 'A 级' },
    batch: n => `第 ${n} 批`, backups: '首轮受阻时的替补', record: '档案',
    gersWeek: 'Gers Numérique · Numérique en Commun 周', past: '已过', today: '今天',
    copy: '复制', copied: '已复制', copyMail: '复制邮箱', copyLetter: '复制全文', copyLine: '复制这句', copyList: '复制问题',
    search: '搜索机构、人名、城镇', all: '全部', tier: '范围', priority: '优先级', body: '机构', contact: '入口',
    tiers: { occ: 'Occitanie', france: '法国其他地区', national: '全国网络', europe: '欧洲' },
    bodies: { business: '商会与行业组织', public: '地方政府与公共机构', third: '第三空间与协会', library: '图书馆', school: '学校与成人教育', network: '网络与转介' },
    contacts: { named: '有公开姓名', role: '岗位或总入口', noemail: '无公开邮箱' },
    shown: (n, t) => `显示 ${n} / ${t} 条`, clear: '清除筛选', none: '没有符合条件的记录。', openAll: '全部展开', closeAll: '全部收起',
    mapTabs: { occ: 'Occitanie', fr: '法国与欧洲' }, mapLabel: '按地点筛选的地图', mapHint: '点地点只看那里的记录，再点一次取消。', networks: '全国或跨国网络，无固定地点', toOcc: '看 Occitanie 详图',
    f: { who: '找谁', entry: '公开入口', evidence: '已核实', ask: '建议合作', model: '方式', fit: '为什么适合', opening: '法语开场', confirm: '待确认', network: '关联与去重', audience: '受众', next: '下次行动', sources: '来源', checked: '核查', type: '机构性质', place: '地点' },
    firstRound: '首轮', phone: '电话',
    can: '目前适合承诺', cannot: '暂不宜承诺',
    agendaTotal: '120 分钟', min: '分钟',
    prices: { title: '报价起点与参照（欧元）', cafe: 'Café IA 服务价参照（Familles Rurales Loiret，机构价）', small: '两小时企业小班 HT', half: '半天行业工作坊 HT', assume: '成本示例中的付费场假设', note: '都是试探预算的起点，不是当地均价。' },
    acts: { 备课: '备课', 协调: '协调', 交通: '交通', 准备: '准备', 授课: '授课', 跟进: '跟进' },
    hours: '小时', result: '计入时间后',
    months: ['12 月', '1 月', '2 月', '3 月'],
    matTabs: { a: '企业组织', b: '第三空间与图书馆', c: '学校', f: '跟进', p: '电话开场', brief: '活动简介', q6: '六个问题', handout: '学员一页纸' },
    phoneLabel: '电话开场', promptTitle: '研究提示词全文', promptNote: '这份提示词生成了本报告，可在更新研究时重用。',
    sourcesNote: '原始报告、Word 版和 CSV 含明文邮箱，不在网上提供。',
    footer: '核查于 2026 年 12 月 8 日（Europe/Paris）。56 条都尚未联系；顺序和优先级是研究判断，不代表对方同意合作。价格与成本都是试点假设。',
  },
  en: {
    pageTitle: 'AI for small towns and rural France',
    metaDescription: 'Checked 8 December 2026. Teaching AI in small towns and rural areas around Toulouse, elsewhere in France and in French-speaking Europe: feasibility, the first 12, 56 public contact entries, courses, costs, rules, a pilot plan and French outreach texts.',
    back: 'All guides', brand: 'Rural AI', brandSub: 'REX · zhao', skip: 'Skip to content',
    theme: 'Switch light or dark', themeDark: 'Dark', themeLight: 'Light', langs: 'Language',
    nav: { conclusion: 'Conclusion', first: 'First 12', directory: 'All 56', feasibility: 'Feasibility', whom: 'Whom to contact', regions: 'Beyond Toulouse', courses: 'Courses', money: 'Money', rules: 'Rules', plan: 'Plan', materials: 'French texts', risks: 'What can fail', decision: 'Decision', method: 'Method' },
    h: { first: 'The first 12', directory: 'The 56 contact entries', regions: 'From the Toulouse area to the rest of France and Europe', whomIntro: 'Your existing contacts' },
    figures: { entries: 'contact entries', first: 'first round', occ: 'Occitanie', france: 'rest of France', national: 'national networks', europe: 'Europe', a: 'priority A' },
    batch: n => `Batch ${n}`, backups: 'Backups if the first round stalls', record: 'Record',
    gersWeek: 'Gers Numérique · Numérique en Commun week', past: 'past', today: 'today',
    copy: 'Copy', copied: 'Copied', copyMail: 'Copy address', copyLetter: 'Copy the text', copyLine: 'Copy this line', copyList: 'Copy the questions',
    search: 'Search bodies, names, towns', all: 'All', tier: 'Area', priority: 'Priority', body: 'Body', contact: 'Entry',
    tiers: { occ: 'Occitanie', france: 'Rest of France', national: 'National networks', europe: 'Europe' },
    bodies: { business: 'Chambers & trade bodies', public: 'Local authorities', third: 'Tiers-lieux & associations', library: 'Libraries', school: 'Schools & adult education', network: 'Networks & referral' },
    contacts: { named: 'Named person', role: 'Role or general entry', noemail: 'No public email' },
    shown: (n, t) => `${n} of ${t} entries`, clear: 'Clear filters', none: 'No entry matches.', openAll: 'Open all', closeAll: 'Close all',
    mapTabs: { occ: 'Occitanie', fr: 'France & Europe' }, mapLabel: 'Map that filters by place', mapHint: 'Tap a place to see only its entries; tap again to clear.', networks: 'National or European networks, no fixed place', toOcc: 'Open the Occitanie map',
    f: { who: 'Whom to ask', entry: 'Public entry', evidence: 'Checked', ask: 'Suggested collaboration', model: 'Model', fit: 'Why it fits', opening: 'Opening line in French', confirm: 'To confirm', network: 'Network & duplicates', audience: 'Audience', next: 'Next step', sources: 'Sources', checked: 'Checked', type: 'Kind of body', place: 'Place' },
    firstRound: 'First round', phone: 'Phone',
    can: 'Can promise now', cannot: 'Do not promise yet',
    agendaTotal: '120 minutes', min: 'min',
    prices: { title: 'Starting prices and references (euros)', cafe: 'Café IA service price (Familles Rurales Loiret, price charged by the body)', small: 'Two-hour small-business group, excl. VAT', half: 'Half-day sector workshop, excl. VAT', assume: 'Paid session assumed in the cost example', note: 'Starting points to test budgets, not local market rates.' },
    acts: { 备课: 'Preparation', 协调: 'Coordination', 交通: 'Travel', 准备: 'Set-up', 授课: 'Teaching', 跟进: 'Follow-up' },
    hours: 'h', result: 'After time is counted',
    months: ['Dec', 'Jan', 'Feb', 'Mar'],
    matTabs: { a: 'Business bodies', b: 'Tiers-lieux & libraries', c: 'Schools', f: 'Follow-up', p: 'Phone opening', brief: 'Event brief', q6: 'Six questions', handout: 'Handout' },
    phoneLabel: 'Phone opening', promptTitle: 'The research prompt in full', promptNote: 'This prompt produced the report and can be reused to update it.',
    sourcesNote: 'The original report, its Word version and the CSV hold the addresses in clear and are not published.',
    footer: 'Checked on 8 December 2026 (Europe/Paris). None of the 56 has been contacted; order and priority are research judgements, not agreements. Prices and costs are pilot assumptions.',
  },
  fr: {
    pageTitle: 'L’IA dans les petites villes et les campagnes',
    metaDescription: 'Vérifié le 8 décembre 2026. Animer des ateliers d’IA dans les petites villes et les territoires ruraux autour de Toulouse, ailleurs en France et en Europe francophone : faisabilité, les 12 premiers, 56 contacts publics, ateliers, coûts, règles, calendrier pilote et textes de prise de contact.',
    back: 'Tous les guides', brand: 'IA rurale', brandSub: 'REX · zhao', skip: 'Aller au contenu',
    theme: 'Mode clair ou sombre', themeDark: 'Sombre', themeLight: 'Clair', langs: 'Langue',
    nav: { conclusion: 'Conclusion', first: 'Les 12 premiers', directory: 'Les 56', feasibility: 'Faisabilité', whom: 'Qui contacter', regions: 'Au-delà de Toulouse', courses: 'Ateliers', money: 'Budget', rules: 'Règles', plan: 'Calendrier', materials: 'Textes en français', risks: 'Risques', decision: 'Décision', method: 'Méthode' },
    h: { first: 'Les 12 premiers contacts', directory: 'Les 56 points de contact', regions: 'Des environs de Toulouse au reste de la France et à l’Europe', whomIntro: 'Vos contacts actuels' },
    figures: { entries: 'points de contact', first: 'premier tour', occ: 'Occitanie', france: 'reste de la France', national: 'réseaux nationaux', europe: 'Europe', a: 'priorité A' },
    batch: n => `Lot ${n}`, backups: 'Remplaçants si le premier tour bloque', record: 'Fiche',
    gersWeek: 'Gers Numérique · semaine Numérique en Commun', past: 'passé', today: 'aujourd’hui',
    copy: 'Copier', copied: 'Copié', copyMail: 'Copier l’adresse', copyLetter: 'Copier le texte', copyLine: 'Copier cette phrase', copyList: 'Copier les questions',
    search: 'Chercher une structure, un nom, une ville', all: 'Tous', tier: 'Zone', priority: 'Priorité', body: 'Structure', contact: 'Contact',
    tiers: { occ: 'Occitanie', france: 'Reste de la France', national: 'Réseaux nationaux', europe: 'Europe' },
    bodies: { business: 'Chambres et organisations pro', public: 'Collectivités et établissements publics', third: 'Tiers-lieux et associations', library: 'Médiathèques', school: 'Écoles et formation d’adultes', network: 'Réseaux et orientation' },
    contacts: { named: 'Personne nommée', role: 'Fonction ou accueil général', noemail: 'Sans adresse publique' },
    shown: (n, t) => `${n} sur ${t}`, clear: 'Effacer les filtres', none: 'Aucun contact ne correspond.', openAll: 'Tout ouvrir', closeAll: 'Tout fermer',
    mapTabs: { occ: 'Occitanie', fr: 'France et Europe' }, mapLabel: 'Carte qui filtre par lieu', mapHint: 'Touchez un lieu pour n’afficher que ses contacts ; touchez à nouveau pour annuler.', networks: 'Réseaux nationaux ou européens, sans lieu fixe', toOcc: 'Voir la carte de l’Occitanie',
    f: { who: 'À qui s’adresser', entry: 'Contact public', evidence: 'Vérifié', ask: 'Collaboration proposée', model: 'Formule', fit: 'Pourquoi cette structure', opening: 'Phrase d’ouverture', confirm: 'À confirmer', network: 'Réseau et doublons', audience: 'Public', next: 'Prochaine étape', sources: 'Sources', checked: 'Vérifié le', type: 'Nature', place: 'Lieu' },
    firstRound: 'Premier tour', phone: 'Téléphone',
    can: 'Possible dès maintenant', cannot: 'À ne pas promettre pour l’instant',
    agendaTotal: '120 minutes', min: 'min',
    prices: { title: 'Tarifs de départ et repères (euros)', cafe: 'Prestation Café IA (Familles Rurales Loiret, tarif de la structure)', small: 'Atelier de deux heures en petit groupe, HT', half: 'Demi-journée sectorielle, HT', assume: 'Séance payante retenue dans l’exemple de coûts', note: 'Des points de départ pour tester les budgets, pas des prix du marché local.' },
    acts: { 备课: 'Préparation', 协调: 'Coordination', 交通: 'Trajet', 准备: 'Installation', 授课: 'Animation', 跟进: 'Suivi' },
    hours: 'h', result: 'Temps compris',
    months: ['déc.', 'janv.', 'févr.', 'mars'],
    matTabs: { a: 'Organisations d’entreprises', b: 'Tiers-lieux et médiathèques', c: 'Établissements scolaires', f: 'Relance', p: 'Appel', brief: 'Présentation', q6: 'Six questions', handout: 'Fiche participants' },
    phoneLabel: 'Ouverture au téléphone', promptTitle: 'Le cahier des charges de la recherche', promptNote: 'Ce texte a servi à produire le rapport ; il peut être repris pour le mettre à jour.',
    sourcesNote: 'Le rapport d’origine, sa version Word et le CSV contiennent les adresses en clair et ne sont pas publiés.',
    footer: 'Vérifié le 8 décembre 2026 (Europe/Paris). Aucun des 56 contacts n’a été sollicité ; l’ordre et les priorités sont des jugements de recherche, pas des accords. Les prix et les coûts sont des hypothèses de pilote.',
  },
};
