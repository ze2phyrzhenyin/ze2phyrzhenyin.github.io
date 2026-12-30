const d3 = (zh, en, fr) => ({ zh, en, fr });
export const LANGS = ['zh', 'en', 'fr'];
export const ui = {
  site: d3('法国公共采购周报', 'French public tenders weekly', 'Marchés publics de la semaine'),
  h1: d3('法国公共机构|正在招标的项目', 'What French public bodies are buying now', 'Les marchés publics du moment'),
  desc: d3('第 1 期，2026 年 12 月 29 日。法国大学、科研机构和地方政府正在招标的网站、软件、互动内容和数据项目，附截止时间、投标前要问的问题和官方公告。', 'Issue 1, 29 December 2026. Websites, software, interactive content and data projects put out to tender by French universities, research bodies and local authorities, with deadlines, questions to ask and official notices.', 'Numéro 1, 29 décembre 2026. Sites, logiciels, contenus interactifs et données : les consultations des universités, organismes de recherche et collectivités, avec échéances, questions à poser et avis officiels.'),
  issue: d3('第 1 期，2026 年 12 月 29 日发布', 'Issue 1, published 29 December 2026', 'Numéro 1, publié le 29 décembre 2026'),
  back: d3('攻略总览', 'All guides', 'Tous les guides'), skip: d3('跳到正文', 'Skip to content', 'Aller au contenu'), menu: d3('页面', 'Pages', 'Pages'),
  nav: { top: d3('优先项目', 'Top picks', 'À voir d’abord'), all: d3('全部项目', 'All tenders', 'Tous les marchés'), map: d3('地图', 'Map', 'Carte'), prep: d3('投标准备', 'Preparing a bid', 'Préparer sa réponse'), sources: d3('渠道', 'Where to look', 'Où chercher'), about: d3('说明', 'About', 'À propos') },
  solo: d3('小公司可考虑单独投标', 'A small company could bid alone', 'Une petite entreprise peut répondre seule'), nextUp: d3('最近截止，适合与其他公司合作', 'Closing next, best bid with a partner', 'Prochaines échéances, plutôt à plusieurs'), seeAll: d3('查看全部项目', 'See all tenders', 'Voir tous les marchés'),
  left: d3('还剩', '', ''), days: d3('天', 'days left', 'jours restants'), day: d3('天', 'day left', 'jour restant'), today: d3('今天截止', 'Closes today', 'Clôture aujourd’hui'), closed: d3('已截止', 'Closed', 'Clos'), until: d3('截止', 'closes', 'jusqu’au'), apply: d3('资格申请截止', 'applications close', 'candidatures jusqu’au'),
  amount: d3('金额待核实', 'Amount to be checked', 'Montant à vérifier'), ask: d3('投标前先问', 'Ask first', 'À demander d’abord'), more: d3('查看详情', 'Details', 'Détails'), close: d3('关闭', 'Close', 'Fermer'), prev: d3('上一个', 'Previous', 'Précédent'), nextb: d3('下一个', 'Next', 'Suivant'), turn: d3('按住模型左右拖动，可以转动', 'Drag the model sideways to turn it', 'Faites glisser le modèle pour le tourner'),
  f: { buyer: d3('采购方', 'Buyer', 'Acheteur'), money: d3('金额与期限', 'Amount and duration', 'Montant et durée'), what: d3('内容', 'What is bought', 'Contenu'), tip: d3('投标前', 'Before bidding', 'Avant de répondre'), q: d3('向采购方提问', 'Question for the buyer', 'Question à l’acheteur'), ref: d3('编号', 'Reference', 'Référence'), name: d3('法文名称', 'French title', 'Intitulé'), send: d3('提交与附件', 'Submission and files', 'Dépôt et pièces') },
  open: d3('打开官方公告', 'Open the official notice', 'Ouvrir l’avis officiel'), other: d3('其他来源', 'Other source', 'Autre source'), copyq: d3('复制法语提问', 'Copy the question in French', 'Copier la question'), copy: d3('复制', 'Copy', 'Copier'), copied: d3('已复制', 'Copied', 'Copié'),
  v: { S: d3('可考虑单独投标', 'Could bid alone', 'Répondre seul'), J: d3('适合联合投标', 'Bid jointly', 'En groupement'), P: d3('适合做分包', 'As subcontractor', 'En sous-traitance'), W: d3('先跟踪', 'Watch', 'À suivre'), N: d3('不建议投标', 'Not advised', 'Déconseillé') },
  every: d3('全部', 'All', 'Tous'), zones: { all: d3('全部地区', 'All of France', 'Toute la France'), T: d3('图卢兹及周边', 'Toulouse area', 'Toulouse et environs'), M: d3('南法其他地区', 'Rest of the south', 'Autres régions du Sud'), F: d3('法国其他地区', 'Rest of France', 'Reste de la France') },
  search: d3('搜索项目、采购方或编号', 'Search tender, buyer or reference', 'Marché, acheteur ou référence'), none: d3('没有符合条件的项目', 'No matching tender', 'Aucun marché ne correspond'), clear: d3('清除筛选', 'Clear filters', 'Effacer les filtres'),
  relief: d3('地形数据：', 'Relief:', 'Relief :'),
  mapHow: d3('每个方块是一个项目，黄色的可以考虑单独投标，灰色的不建议投标。点击方块或地名查看。', 'Each square is a tender. Yellow: could be bid for alone. Grey: not advised. Select a square or a town.', 'Chaque carré est un marché. En jaune, réponse seule possible ; en gris, déconseillé. Choisissez un carré ou une ville.'), unchecked: d3('本期未查', 'Not checked this week', 'Non vérifié cette semaine'),
  over: d3('以下三个项目已经截止', 'These three tenders have closed', 'Ces trois consultations sont closes'), drag: d3('左右拖动可以转动', 'Drag to turn', 'Glisser pour tourner'),
};
export const prep = {
  steps: d3('投标前核对', 'Before you bid', 'Avant de répondre'),
  list: { zh: [
    ['采购文件', '从官方入口下载全部文件和更正。先看是资格申请还是报价，再核对分包限制、电子签名、必须参加的现场查看、样品、营业额、案例和保险。需要哪些表格以文件为准。'],
    ['能力证据', '把每条硬性要求对应到证据、负责人、工时和缺口。研究原型、个人经历、公司合同和验收证明分开列。演示材料去掉客户信息。'],
    ['合同条款', '核对知识产权、源代码、移交、响应时间、罚则、付款节奏、备份成本和分包条件。涉及个人信息、外部模型或受限场所时，核对数据出境和人员准入要求。'],
    ['提交', '通过平台提问和提交。留出上传、签名和核对回执的时间，避免在截止当日提交。没有分标的项目仍可能允许分包，允许分包也不等于可以只投其中一部分。']],
   en: [
    ['Tender documents', 'Download every file and correction from the official page. See whether it is an application or a bid, then check lot limits, e-signature, mandatory visits, samples, turnover, references and insurance. The documents say which forms are needed.'],
    ['Evidence', 'Match each mandatory requirement to evidence, a person, hours and gaps. List research prototypes, personal experience, company contracts and acceptance certificates separately. Remove client data from demos.'],
    ['Contract terms', 'Check intellectual property, source code, handover, response times, penalties, payment schedule, backup costs and subcontracting. With personal data, external models or restricted sites, check data transfer and access rules.'],
    ['Submission', 'Ask and submit through the platform. Leave time for upload, signature and receipt, and avoid submitting on the last day. A tender without lots may still allow subcontracting; allowing it does not mean you can bid for one part.']],
   fr: [
    ['Dossier', 'Télécharger toutes les pièces et les rectificatifs depuis la page officielle. Candidature ou offre ? Vérifier ensuite limites par lot, signature, visites obligatoires, échantillons, chiffre d’affaires, références et assurances. Le dossier précise les formulaires.'],
    ['Preuves', 'Associer chaque exigence à une preuve, une personne, des heures et un manque éventuel. Séparer prototypes de recherche, expériences personnelles, contrats de l’entreprise et procès-verbaux. Retirer les données de clients des démonstrations.'],
    ['Contrat', 'Vérifier propriété intellectuelle, code source, réversibilité, délais, pénalités, paiements, sauvegardes et sous-traitance. En cas de données personnelles, de modèles externes ou de sites protégés, vérifier transferts et accès.'],
    ['Dépôt', 'Questions et dépôt sur la plateforme. Prévoir le temps de l’envoi, de la signature et de l’accusé de réception, sans attendre le dernier jour. Un marché non alloti n’interdit pas la sous-traitance ; l’autoriser ne permet pas de répondre pour une seule partie.']] },
  dates: d3('提问和资格申请截止', 'Question and application deadlines', 'Questions et candidatures'),
  dl: [['2027-01-04T11:00', 26, 'q', 1], ['2027-01-08T12:00', 13, 'c'], ['2027-01-10T11:00', 37, 'q'], ['2027-01-15T12:00', 34, 'q', 1], ['2027-01-20T12:00', 34, 'c', 1], ['2027-01-22T17:00', 40, 'c']],
  q: d3('提问截止', 'Questions close', 'Fin des questions'), c: d3('资格申请截止', 'Applications close', 'Fin des candidatures'), rep: d3('转载日期，以采购文件为准', 'From a republished notice; the documents prevail', 'Date d’un avis republié ; le dossier fait foi'),
  mails: d3('法语邮件', 'E-mails in French', 'Courriels types'),
  mail: [
    { t: d3('寻找合作伙伴', 'Finding a partner', 'Proposer un groupement'), fr: 'Bonjour,\nNous sommes [nom de l’entreprise], société de développement logiciel basée à [ville]. Nous étudions la consultation [référence et lot] publiée par [acheteur]. Nous pourrions prendre en charge [périmètre précis], avec une démonstration et un plan de recette. Constituez-vous actuellement un groupement ou recherchez-vous un sous-traitant sur ce volet ? Nous pouvons vous transmettre une fiche de compétences et échanger cette semaine.\nBien cordialement,\n[nom]',
      zh: '您好，我们是［公司名称］，位于［城市］的软件公司，正在研究［采购方］发布的［编号和分包］。我们可以承担［具体范围］，并提供演示和验收计划。贵公司是否正在组建联合体，或者需要这一部分的分包商？我们可以发送能力说明，并在本周沟通。', en: 'Hello, we are [company], a software company based in [town]. We are studying tender [reference and lot] published by [buyer]. We could take on [exact scope], with a demo and an acceptance plan. Are you forming a consortium or looking for a subcontractor for this part? We can send a capability sheet and talk this week.' },
    { t: d3('询问人员准入条件', 'Asking about staff access', 'Demander les conditions d’accès'), fr: 'Bonjour,\nAvant de constituer notre dossier, pourriez-vous préciser les conditions d’accès aux locaux, aux données et aux systèmes pour nos intervenants ? Quelles tâches peuvent être réalisées à distance et à quel stade les justificatifs sont-ils demandés ?\nMerci par avance.',
      zh: '您好，在准备投标材料之前，想请您说明：我们的工作人员进入场所、接触数据和使用系统需要满足哪些条件？哪些工作可以远程完成，在哪个阶段需要提交证明？谢谢。', en: 'Hello, before preparing our bid, could you explain the conditions for our staff to access premises, data and systems? Which tasks can be done remotely, and at what stage are supporting documents required? Thank you.' }],
  terms: d3('招标文件用语', 'Terms used in the documents', 'Sigles du dossier'),
  gloss: [['DCE', '全部采购文件', 'The full set of tender documents', 'Dossier de consultation des entreprises'], ['RC', '投标规则', 'Bidding rules', 'Règlement de la consultation'], ['CCTP', '技术要求', 'Technical specification', 'Cahier des clauses techniques particulières'], ['CCAP', '合同特别条款', 'Special contract terms', 'Cahier des clauses administratives particulières'], ['HT', '未税', 'Excluding VAT', 'Hors taxes'], ['MAPA', '适配程序，金额较低、规则较灵活', 'Adapted procedure, for smaller amounts with lighter rules', 'Marché à procédure adaptée'], ['TMA', '第三方应用维护', 'Third-party application maintenance', 'Tierce maintenance applicative'], ['CPV', '欧盟采购分类代码', 'EU procurement classification code', 'Vocabulaire commun pour les marchés publics']],
};
export const sources = {
  other: d3('招标以外的机会', 'Beyond tenders', 'Au-delà des appels d’offres'), dir: d3('采购平台和机构', 'Platforms and buyers', 'Plateformes et acheteurs'),
  list: [
    { u: 'https://www.ut-capitole.fr/accueil/universite/marches-publics/marches-publics-devenez-fournisseur', t: d3('在图卢兹卡皮托勒大学登记为供应商', 'Register as a supplier with Toulouse Capitole', 'Se signaler auprès de Toulouse Capitole'), p: d3('可以请采购处联系。准备一页法语介绍，列出软件维护、教学门户等已获准公开的案例。', 'Ask the purchasing office to call back. Prepare one page in French with references you are allowed to share, such as software maintenance or teaching portals.', 'Demander à être rappelé. Préparer une page avec des références autorisées, par exemple maintenance logicielle ou portail pédagogique.') },
    { u: 'https://www.ugap.fr/devenir-editeur-de-logiciel-reference-ugap-c4589171?parentId=4467722', t: d3('申请进入 UGAP 软件目录', 'Apply for the UGAP software catalogue', 'Demander le référencement UGAP'), p: d3('要求独立销售自有软件，财务状况稳定。不接受分包、硬件和转售。', 'You must sell your own software and be financially stable. No subcontracting, hardware or resale.', 'Il faut vendre son propre logiciel et avoir des finances stables. Ni sous-traitance, ni matériel, ni revente.') },
    { u: 'https://cnes.fr/entreprises/connect-by-cnes', t: d3('与航天局讨论产品 Connect by CNES', 'Discuss a product with Connect by CNES', 'Présenter un projet à Connect by CNES'), p: d3('可以讨论农业遥感等产品是否可行。', 'For instance, whether a farm remote-sensing product is feasible.', 'Par exemple la faisabilité d’un produit de télédétection agricole.') },
    { u: 'https://www.iter.org/industry/procurement/overview-tenders/forthcoming-tenders', t: d3('ITER 控制系统软件维护', 'ITER control system software maintenance', 'Maintenance logicielle du contrôle-commande d’ITER'), p: d3('计划 2027 年第一季度招标，金额分档最高 400,000 欧元，等待正式文件。', 'Planned for the first quarter of 2027, price band up to €400,000; documents not yet published.', 'Prévue au premier trimestre 2027, tranche jusqu’à 400 000 € ; dossier à paraître.') },
    { u: 'https://www.ill.eu/fr/industrie/business-avec-lill/', t: d3('格勒诺布尔中子研究所采购服务器', 'Servers for the ILL in Grenoble', 'Serveurs de l’ILL à Grenoble'), p: d3('预计 2027 年下半年采购高性能服务器和冷却设备，以硬件为主。', 'High-performance servers and cooling expected in the second half of 2027, mostly hardware.', 'Serveurs de calcul et refroidissement prévus au second semestre 2027, surtout du matériel.') },
    { u: 'https://www.boamp.fr/pages/avis/?q=idweb%3A26-111468', t: d3('图卢兹停车缴费项目已公布结果', 'Toulouse parking payment has been awarded', 'Stationnement à Toulouse : marché attribué'), p: d3('2026 年 11 月 18 日公布，FLOWBIRD、Indigo Neo 和 PayByPhone 入选。', 'Announced on 18 November 2026: FLOWBIRD, Indigo Neo and PayByPhone.', 'Résultat du 18 novembre 2026 : FLOWBIRD, Indigo Neo et PayByPhone.') }],
};
export const about = {
  h: d3('本期说明', 'About this issue', 'À propos de ce numéro'),
  list: { zh: [
    ['检索范围', '2026 年 12 月 29 日检索，重点查看 11 月 29 日以后发布或更正的项目，也包括更早发布但仍在接收投标的项目。一个采购程序只列一次。'],
    ['投标建议', '按一家小型软件公司的能力判断：能否单独完成，是否需要伙伴，是否要求专门的资质、设备或产品。没有取得全部项目的资格和合同附件，投标前以采购文件为准。'],
    ['截止时间', '均为巴黎时间，剩余天数按您打开页面的日期计算。采购方可能延期、更正或取消，提交前请在官方公告上核对。'],
    ['转载数据', '标明「转载」的金额、评分和期限来自第三方网站，没有在采购方文件中核对。「金额待核实」不代表没有预算。'],
    ['未覆盖范围', '没有覆盖需要登录的页面和地方小额询价。科西嘉、海外省和部分医院集团尚未检查。']],
   en: [
    ['What was searched', 'Searched on 29 December 2026, mainly for tenders published or corrected since 29 November, plus older ones still open. Each procedure is listed once.'],
    ['Advice', 'Judged for a small software company: can it do the work alone, does it need a partner, are special licences, equipment or products required. Not all qualification and contract files were obtained; the tender documents prevail.'],
    ['Deadlines', 'All in Paris time. Days left are counted from the date you open the page. Buyers may extend, correct or cancel; check the official notice before submitting.'],
    ['Republished notices', 'Amounts, scoring and durations from a “republished notice” come from third-party sites and were not checked against the buyer’s files. “Amount to be checked” does not mean there is no budget.'],
    ['Not covered', 'Pages behind a login and small local requests for quotes. Corsica, overseas departments and some hospital groups have not been checked yet.']],
   fr: [
    ['Recherche', 'Effectuée le 29 décembre 2026, surtout sur les avis publiés ou rectifiés depuis le 29 novembre, et sur les plus anciens encore ouverts. Chaque procédure figure une fois.'],
    ['Conseils', 'Établis pour une petite société de logiciels : peut-elle répondre seule, faut-il un partenaire, des habilitations, du matériel ou un produit ? Toutes les pièces n’ont pas été obtenues ; le dossier fait foi.'],
    ['Échéances', 'Heure de Paris. Les jours restants sont comptés à partir de la date d’ouverture de la page. Une consultation peut être prolongée, rectifiée ou annulée : vérifier l’avis officiel.'],
    ['Avis republiés', 'Les montants, notations et durées tirés d’un « avis republié » viennent de sites tiers et n’ont pas été vérifiés dans le dossier. « Montant à vérifier » ne signifie pas absence de budget.'],
    ['Non couvert', 'Pages avec connexion et petites demandes de devis locales. Corse, outre-mer et certains groupes hospitaliers restent à vérifier.']] },
};
