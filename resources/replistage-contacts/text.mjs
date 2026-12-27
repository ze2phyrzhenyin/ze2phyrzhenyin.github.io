// Page text of the Proscenium contacts guide, 27 December 2026, in Chinese, English and French.
// Records, addresses and the reasons for the old list come from content/2026-12-27/ (see import.mjs);
// letters come from the outreach file. No address is written here: this repository is public.
const t = (zh, en, fr) => ({ zh, en, fr });
const FR_SITE = 'https://proscenium.zhaoyang.fr/fr/';
const PRIVACY = 'https://proscenium.zhaoyang.fr/fr/privacy/';
const CN_SITE = 'https://zhauyoung.com/zoutai/';

export const hero = {
  eu: t('法语区推广对象与试点名单', 'French-speaking contacts for the first trials', 'Contacts francophones pour les premiers essais'),
  cn: t('中国推广对象与试点名单', 'Contacts in China for the first trials', 'Contacts en Chine pour les premiers essais'),
  date: t('公开资料核验：2026 年 12 月 27 日。截至当日尚未联系任何人。', 'Public sources checked on 27 December 2026. Nobody had been contacted by that date.', 'Sources publiques vérifiées le 27 décembre 2026. À cette date, personne n’avait été contacté.'),
  dateCN: t('公开资料核验：9 条为 2026 年 12 月 27 日，36 条为 12 月 8 日。截至 12 月 27 日尚未联系任何人。', 'Public sources: 9 records checked on 27 December 2026, 36 on 8 December. Nobody had been contacted by 27 December.', 'Sources publiques : 9 fiches vérifiées le 27 décembre 2026, 36 le 8 décembre. Au 27 décembre, personne n’avait été contacté.'),
  line: t(
    `开发者：隋朝阳（Zhaoyang Sui）。网址：[法国站](${FR_SITE})、[中国站](${CN_SITE})。旧版名为 RepliStage。`,
    `Developer: Zhaoyang Sui. [French site](${FR_SITE}), [Chinese site](${CN_SITE}). The former version was called RepliStage.`,
    `Développeur : Zhaoyang Sui. [Site français](${FR_SITE}), [site chinois](${CN_SITE}). L’ancienne version s’appelait RepliStage.`),
};

// ---- 1 · Who first ----
export const first = {
  title: t('先联系谁', 'Who first', 'Par qui commencer'),
  intro: t(
    '两类对象同时联系：正在带排的业余剧团导演，正在指导具体作品的教师。先约 Christine Lowy 和 André Ruiz；第三位写给 Christelle Hugonnot，或请 Benoît David（OC03）转给剧团目前的导演；再从 Flore Garcin-Marrou 与 Delphine Champagne 中选一位教学联系人。',
    'Two lines run side by side: directors who are rehearsing an amateur company, and teachers who are supervising an actual production. Start with Christine Lowy and André Ruiz, then write to Christelle Hugonnot or ask Benoît David (OC03) to pass it to the company’s current director, then one teaching contact, Flore Garcin-Marrou or Delphine Champagne.',
    'Deux pistes avancent en parallèle : les metteurs et metteuses en scène qui font répéter une troupe amateur, et les enseignants qui suivent un spectacle en cours. Commencer par Christine Lowy et André Ruiz, puis écrire à Christelle Hugonnot ou demander à Benoît David (OC03) de transmettre à la personne qui met en scène, puis un seul contact d’enseignement, Flore Garcin-Marrou ou Delphine Champagne.'),
  goal: t(
    '第一轮目标：2 至 3 个正在排戏的团队和 1 个教师小组，各完成一段短场景，下一次排练时回访是否继续使用。',
    'Aim of the first round: two or three companies in rehearsal and one teacher’s group each work on one short scene; ask at their next rehearsal whether they used the tool again.',
    'Objectif du premier tour : deux ou trois troupes en répétition et un groupe d’enseignement travaillent chacun une courte scène ; à la répétition suivante, leur demander si l’outil a resservi.'),
  batches: [t('第一批：图卢兹一带', 'First batch: Toulouse area', 'Premier envoi : Toulouse et environs'), t('第二批：第一批有反馈之后', 'Second batch: once the first has answered', 'Second envoi : après les premiers retours')],
  head: { why: t('对象与用途', 'Who they are', 'Qui est-ce'), ask: t('第一封信的请求', 'Ask of the first mail', 'Demande du premier mail'), entry: t('公开入口', 'Public contact', 'Contact public') },
  picks: [[
    ['OC01', t('L’Oiseau Moqueur 导演，FNCTA 地区联会主席', 'Directs L’Oiseau Moqueur and chairs the regional FNCTA', 'Metteuse en scène de la troupe L’Oiseau Moqueur, présidente de l’union régionale FNCTA'), t('回顾最近一次排练，做 20 分钟单场任务；认可之后再谈转介', 'Go over her latest rehearsal, then a 20-minute task on one scene; talk about referrals only if she finds it useful', 'Revenir sur sa dernière répétition, puis 20 minutes sur une seule scène ; parler de relais seulement si elle est convaincue')],
    ['OC02', t('Clair de Scène 导演', 'Directs Clair de Scène', 'Mise en scène de la troupe Clair de Scène'), t('看一部已有作品怎样恢复、调整和传达；避开 1 月 8 日演出前的准备', 'See how an existing show is picked up again, adjusted and passed on; stay clear of the run-up to the 8 January performance', 'Voir comment un spectacle existant se reprend, s’ajuste et se transmet ; éviter les jours qui précèdent la représentation du 8 janvier')],
    ['OC04', t('Éclats d’amateurs 创办者与导演', 'Founded and directs Éclats d’amateurs', 'À l’origine de la troupe Éclats d’amateurs et de ses mises en scène'), t('新剧团的一次准备与讲戏任务，与成熟剧团作对照', 'One preparation and briefing task in a new company, to compare with an established one', 'Une préparation et une transmission dans une troupe récente, à comparer avec une troupe installée')],
    ['OC12', t('图卢兹让·饶勒斯大学戏剧教学，本科二年级负责人', 'Teaches theatre at Université Toulouse–Jean Jaurès, head of second year', 'Enseigne le théâtre à l’Université Toulouse–Jean Jaurès, responsable de la L2'), t('教师先评估一段，再考虑 2 至 3 名自愿学生', 'The teacher assesses one passage first; two or three volunteer students may follow', 'L’enseignante évalue d’abord un passage ; deux ou trois étudiants volontaires ensuite')],
    ['OC07', t('FNCTA 上加龙省委员会', 'FNCTA committee for Haute-Garonne', 'Comité FNCTA de la Haute-Garonne'), t('看一页说明，介绍一两个近期排戏的自愿剧团', 'Read a one-page note and suggest one or two willing companies now in rehearsal', 'Lire une page de présentation et proposer une ou deux troupes volontaires en répétition')],
    ['OC13', t('同校 La Fabrique，学生创作项目', 'Same university, La Fabrique: student productions', 'Même université, La Fabrique : créations étudiantes'), t('评价舞台图、角色分配表和技术资料对项目准备是否有用', 'Judge whether stage plans, cast lists and technical notes help a project get ready', 'Dire si le plan de scène, la distribution et les éléments techniques aident à préparer un projet')],
  ], [
    ['PF01', t('布雷斯特戏剧之家，业余剧团辅导与培训', 'Maison du Théâtre in Brest, support and training for amateurs', 'Maison du Théâtre de Brest, accompagnement et formation des amateurs'), t('判断哪类任务合适，介绍一位在排戏的导演', 'Say which task would suit, and introduce one director in rehearsal', 'Dire quelle tâche conviendrait et présenter une personne qui met en scène en ce moment')],
    ['PF02', t('雷恩 ADEC，业余戏剧导演辅导', 'ADEC in Rennes, coaching for amateur directors', 'ADEC à Rennes, aide à la mise en scène amateur'), t('讨论一个导演准备中的问题；其辅导服务原本收费，不默认免费', 'Discuss one preparation problem; their coaching is normally paid, do not assume it is free', 'Discuter d’une difficulté de préparation ; leur accompagnement est payant, ne pas le supposer gratuit')],
    ['PF03', t('巴黎 MPAA，业余实践项目支持', 'MPAA in Paris, support for amateur projects', 'MPAA à Paris, accompagnement des projets amateurs'), t('转介一两个正在排练的项目；不通过演出征集投递', 'Refer one or two projects in rehearsal; do not go through the call for shows', 'Mettre en relation avec un ou deux projets en répétition ; ne pas passer par l’appel à spectacles')],
    ['EF03', t('Théâtre Marathon 成人班教师、导演，日内瓦地区', 'Teaches and directs the adult class Théâtre Marathon, Geneva area', 'Cours et mise en scène de l’atelier adultes Théâtre Marathon, région de Genève'), t('结合 2027 年 1 至 6 月的排练，测试一个文本片段的准备', 'Prepare one text passage within the January to June 2027 rehearsals', 'Préparer un passage de texte dans le cadre des répétitions de janvier à juin 2027')],
    ['EF10', t('CreaNova 成人班教师，布鲁塞尔', 'Teach the adult classes at CreaNova, Brussels', 'Donnent les cours pour adultes de CreaNova, Bruxelles'), t('教师先做一次任务，再选一个自愿小组', 'The teachers do the task first, then choose one willing group', 'Les enseignants font d’abord la tâche, puis choisissent un groupe volontaire')],
    ['EF02', t('Zoo-Théâtre 组织者与导演，洛桑地区', 'Run and direct Zoo-Théâtre, Lausanne area', 'Présidence et mise en scène de Zoo-Théâtre, région de Lausanne'), t('结合 2027 年 3 月复演，检查改动、恢复和资料交接', 'Around the March 2027 revival, check how changes are made, recovered and handed over', 'Autour de la reprise de mars 2027, observer les modifications, la reprise et la transmission des documents')],
  ]],
  schools: t(
    '院校备选：La Manufacture 写给 Elodie Brunner（EF06），INSAS 写给戏剧团队（EF07），ENSATT 首选 Catherine Boskowitz（PF07），Académie Charles-Dullin 写给机构邮箱（PF04）。每所学校单独写一封。',
    'Schools in reserve: Elodie Brunner at La Manufacture (EF06), the theatre team at INSAS (EF07), Catherine Boskowitz first at ENSATT (PF07), the school address at Académie Charles-Dullin (PF04). One separate mail per school.',
    'Écoles en réserve : Elodie Brunner à La Manufacture (EF06), l’équipe Théâtre de l’INSAS (EF07), Catherine Boskowitz en premier à l’ENSATT (PF07), l’adresse de l’école pour l’Académie Charles-Dullin (PF04). Un mail distinct par école.'),
};
export const firstCN = {
  intro: t(
    '先写王晶晶、刘东麟和肖薇，三位都直接承担表演教学或指导学生话剧。田嘉辉与刘东麟同校，首次只选一位。',
    'Write first to Wang Jingjing, Liu Donglin and Xiao Wei: all three teach acting or lead student drama. Tian Jiahui is at the same university as Liu Donglin; choose one of the two for the first mail.',
    'Écrire d’abord à Wang Jingjing, Liu Donglin et Xiao Wei, qui enseignent le jeu ou encadrent du théâtre étudiant. Tian Jiahui est dans la même université que Liu Donglin ; n’en choisir qu’un pour le premier mail.'),
  batches: [t('第一批', 'First batch', 'Premier envoi'), t('第二批', 'Second batch', 'Second envoi')],
  picks: [[
    ['CN01', t('上师大影视传媒学院副教授，2026–27 学年讲授演员实践与表演进阶', 'Associate professor at Shanghai Normal University, teaches acting practice in 2026–27', 'Professeure associée à l’Université normale de Shanghai, enseigne la pratique de l’acteur en 2026–27'), t('以校友身份请教一段两人戏：导演改一次走位后，演员能否理解；之后再考虑自愿学生', 'Write as a former student of the university about a two-hander: after the director changes one move, do the actors understand? Volunteer students later', 'Écrire en ancien étudiant à propos d’une scène à deux : après un changement de déplacement, les interprètes comprennent-ils ? Des étudiants volontaires ensuite')],
    ['CN02', t('上海交大讲师、导演，指导学生话剧团', 'Lecturer and director at Shanghai Jiao Tong University, leads the student drama company', 'Enseigne et met en scène à l’Université Jiao Tong de Shanghai, encadre la troupe étudiante'), t('了解最近一次排练怎样记录和传达改动', 'Ask how changes were noted and passed on at the latest rehearsal', 'Demander comment les changements ont été notés et transmis à la dernière répétition')],
    ['CN06', t('清华艺术教育中心主任，指导学生话剧队', 'Heads the arts education centre at Tsinghua and leads the student drama team', 'Dirige le centre d’éducation artistique de Tsinghua et encadre la troupe étudiante'), t('做一场从文本到舞台的任务，教师先评估，再转给小组', 'One scene from text to stage; the teacher assesses first, then passes it to a group', 'Une scène du texte au plateau ; évaluation personnelle d’abord, puis relais vers un groupe')],
  ], [
    ['CN09', t('南京大学戏剧影视艺术系，艺术硕士剧团', 'Theatre department of Nanjing University and its MFA company', 'Département de théâtre de l’Université de Nankin et sa troupe de master'), t('请系里转给本学期负责排演实践的教师', 'Ask the department to pass it to whoever teaches production practice this term', 'Demander au département de transmettre à la personne qui enseigne la pratique scénique ce semestre')],
    ['CN05', t('ACT 上海当代戏剧节联络团队', 'Contact team of the ACT Shanghai contemporary theatre festival', 'Équipe de contact du festival de théâtre contemporain ACT de Shanghai'), t('有了一个教学反馈之后，请其介绍一位话剧导演或小剧团创作者', 'Once one teacher has answered, ask for an introduction to a director or a small company', 'Après un premier retour d’enseignement, demander à rencontrer une personne qui met en scène ou une petite compagnie')],
    ['CN03', t('上海交大副教授、导演，研究中法戏剧比较', 'Associate professor and director at Shanghai Jiao Tong University, compares Chinese and French theatre', 'Enseigne et met en scène à l’Université Jiao Tong de Shanghai, compare les théâtres chinois et français'), t('评议第一版中应保留、改写和舍弃的部分', 'Say what to keep, rewrite or drop in a first version', 'Dire ce qu’il faut garder, réécrire ou écarter dans une première version')],
    ['CN04', t('上戏导演系教学团队', 'Directing department of Shanghai Theatre Academy', 'Département de mise en scène de l’Académie de théâtre de Shanghai'), t('电话确认目前的对接人，请其转介', 'Phone to find the right person, then ask for a referral', 'Téléphoner pour trouver le bon interlocuteur, puis demander un relais')],
    ['CN07', t('中戏导演系排演教学团队', 'Directing department of the Central Academy of Drama', 'Département de mise en scène de l’Académie centrale d’art dramatique'), t('校级邮箱，请转给导演系排演实践教师', 'School-wide address: ask for it to be passed to a teacher of production practice', 'Adresse générale de l’école : demander de transmettre à un enseignant de pratique scénique')],
    ['CN08', t('在场 Studio 与蓬蒿剧场的系列项目', 'Project series by Zaichang Studio and Penghao Theatre', 'Série de projets de Zaichang Studio et du Théâtre Penghao'), t('请其介绍一位排固定文本的话剧导演', 'Ask for an introduction to a director who works from a fixed text', 'Demander à rencontrer une personne qui met en scène à partir d’un texte fixe')],
  ]],
};

// ---- 2 · Who and in what order ----
export const order = {
  title: t('对象与顺序', 'Who, and in what order', 'Qui, et dans quel ordre'),
  head: [t('轮次', 'Round', 'Tour'), t('对象', 'Who', 'Qui'), t('适合验证', 'What to test with them', 'Ce qu’on vérifie avec eux'), t('进入条件', 'Condition', 'Condition')],
  rows: [
    [t('首轮', 'First', 'Premier'), t('业余剧团中实际导戏的人', 'Those who direct an amateur company', 'Metteurs et metteuses en scène de troupes amateurs'), t('准备一场戏、修改走位、向演员说明、下次接着排', 'Preparing a scene, changing the blocking, explaining it to the actors, picking it up next time', 'Préparer une scène, modifier les déplacements, les expliquer, reprendre la fois suivante'), t('有具体剧本，能约到下一次排练', 'A specific text and a date for the next rehearsal', 'Un texte précis et une date de prochaine répétition')],
    [t('首轮', 'First', 'Premier'), t('实践课教师和少量自愿学生', 'Teachers of practical classes and a few volunteer students', 'Enseignants de pratique et quelques étudiants volontaires'), t('备课、表达导演意图、空间理解、文书', 'Class preparation, stating an intention, reading the space, documents', 'Préparation du cours, expression d’une intention, lecture de l’espace, documents'), t('教师先看一个任务，再决定是否组织小组', 'The teacher sees one task first, then decides whether to form a group', 'L’enseignant voit d’abord une tâche, puis décide de réunir un groupe')],
    [t('首轮，转介', 'First, referrals', 'Premier, relais'), t('地区联会、业余实践辅导机构', 'Regional federations and amateur support centres', 'Unions régionales et lieux d’accompagnement des amateurs'), t('找到近期在排戏的剧团', 'Finding companies now in rehearsal', 'Trouver des troupes en répétition'), t('请求介绍一两个剧团，不请求群发会员', 'Ask for one or two introductions, not a mailing to members', 'Demander une ou deux mises en relation, pas un envoi aux adhérents')],
    [t('第二轮', 'Second', 'Deuxième'), t('独立职业小剧团', 'Small independent professional companies', 'Petites compagnies professionnelles indépendantes'), t('多场次改动、复排、部门交接、节省的时间', 'Changes across scenes, revivals, handover between departments, time saved', 'Modifications sur plusieurs scènes, reprises, transmission entre services, temps gagné'), t('基础流程已经可靠，或剧团本身有教学任务', 'The basic path works reliably, or the company also teaches', 'Le parcours de base est fiable, ou la compagnie enseigne aussi')],
    [t('后续评审', 'Later, expert review', 'Plus tard, avis d’experts'), t('舞美、灯光、舞台监督及相关教师', 'Scenographers, lighting designers, stage managers and their teachers', 'Scénographie, lumière, régie et leurs enseignants'), t('图纸、灯光提示、术语和交接材料是否准确易读', 'Whether plans, cues, terms and handover documents are correct and readable', 'Justesse et lisibilité des plans, des tops, des termes et des documents transmis'), t('带一份真实导出的材料和具体问题', 'Bring a real exported document and a precise question', 'Venir avec un document réellement exporté et une question précise')],
    [t('后续扩展', 'Later, wider', 'Plus tard, élargir'), t('全国组织、更多学校、英语市场、舞团', 'National bodies, more schools, English-speaking market, dance companies', 'Réseaux nationaux, autres écoles, marché anglophone, compagnies de danse'), t('能否重复推广', 'Whether the approach can be repeated', 'Si la démarche peut se répéter'), t('已有重复使用的证据，用量和支持跟得上', 'Evidence of repeated use, and enough capacity and support', 'Des usages répétés constatés, une capacité et un suivi suffisants')],
  ],
  findingsTitle: t('调研发现', 'Findings', 'Constats'),
  findings: [
    [t('Christine Lowy 既导戏，也是 FNCTA 地区联会主席。先谈本团任务，再谈转介。剧团不要求每季出新戏，不以提高产量作为卖点。', 'Christine Lowy directs and also chairs the regional FNCTA. Talk about her own company first, referrals later. The company does not put on a new show every season, so higher output is no argument.', 'Christine Lowy est metteuse en scène et préside aussi l’union régionale FNCTA. Parler d’abord de sa troupe, des relais ensuite. La troupe ne crée pas un spectacle par saison : produire plus n’est pas un argument.'), 'OC01'],
    [t('Zoo-Théâtre 由业余成员组织，导演是职业人士。首次联系请双方一起参加。', 'Zoo-Théâtre is run by amateurs and directed by a professional. Invite both to the first call.', 'Zoo-Théâtre est organisé par des amateurs ; la mise en scène est professionnelle. Inviter les deux parties au premier échange.'), 'EF02'],
    [t('CreaNova 的负责人直接带成人课，2026–27 学年课表已公布。周末班下学期排戏，2027 年 4 月 25 日演出，可进入首轮教学小组。', 'Those who run CreaNova teach the adult classes themselves. The 2026–27 timetable is published. The weekend class rehearses a show in the second term and performs on 25 April 2027, so a group can join the first round.', 'Les responsables de CreaNova donnent eux-mêmes les cours pour adultes. Le calendrier 2026–27 est publié. Le cours du week-end prépare un spectacle au second semestre et le joue le 25 avril 2027 : un groupe peut entrer dans le premier tour.'), 'EF10'],
    [t('La Fabrique 的创作支持公告要求提交角色分配表、舞美平面和技术单，截止 2027 年 2 月 12 日。申报对象是研究创作方向的硕士生和博士生，软件不在范围内；它说明这些项目需要哪些文书。', 'La Fabrique’s call for projects asks for a cast list, a set plan and a technical rider by 12 February 2027. It is open to master’s and doctoral students in research-creation, not to software; it shows which documents these projects need.', 'L’appel à projets de La Fabrique demande une distribution, un plan scénographique et une fiche technique avant le 12 février 2027. Il s’adresse aux étudiants de master et de doctorat en recherche-création, pas à un logiciel ; il montre de quels documents ces projets ont besoin.'), 'OC13'],
    [t('第一版走位可能用于排练前的构思，软件也可能更适合在排练后记录结果。两种任务分开观察。', 'A first version of the blocking may help before rehearsal; the tool may also serve better afterwards, to record what the actors found. Observe the two tasks separately.', 'Une première mise en place peut aider avant la répétition ; l’outil peut aussi mieux servir après, pour noter ce que les interprètes ont trouvé. Observer les deux tâches séparément.')],
  ],
};

// ---- 3 · Directory ----
export const directory = {
  title: t('完整名单', 'All records', 'Toutes les fiches'),
  note: t('A、B、C 表示与本轮任务的匹配程度，不表示回复率或机构排名。同一学校或联会一次只联系一人。档案中的“第一波、第二波”是调研分组，联系顺序以“先联系谁”的两批为准。', 'A, B and C say how well a contact fits this round, not how likely an answer is. Write to one person at a time per school or federation. Waves in the records are research groups; the order to follow is the two batches of “Who first”.', 'A, B et C indiquent l’adéquation avec ce premier tour, pas la probabilité d’une réponse. Écrire à une seule personne à la fois par école ou fédération. Les vagues citées dans les fiches sont des groupes d’étude ; l’ordre à suivre est celui des deux envois de la première section.'),
  noteCN: t('前 9 条于 12 月 27 日核验。其余 36 条是 12 月 8 日的档案，按旧版 RepliStage 的舞美与灯光评审整理，本轮未重验，联系前先核对任职、入口和学籍。', 'The first 9 records were checked on 27 December. The other 36 date from 8 December and were chosen to review scenography and lighting in the former version, RepliStage. They were not checked again: confirm post, contact and student status before writing.', 'Les 9 premières fiches ont été vérifiées le 27 décembre. Les 36 autres datent du 8 décembre et visaient un avis de scénographie et de lumière sur l’ancienne version, RepliStage. Elles n’ont pas été revérifiées : confirmer le poste, le contact et le statut d’étudiant avant d’écrire.'),
};

// ---- 4 · Where to look ----
export const routes = {
  title: t('继续寻找', 'Where to look next', 'Où chercher ensuite'),
  head: [t('渠道', 'Channel', 'Piste'), t('入口与查找方式', 'Where and how', 'Où et comment'), t('注意', 'Watch out', 'À savoir')],
  rows: [
    [t('图卢兹与 Occitanie', 'Toulouse and Occitanie', 'Toulouse et Occitanie'), t('[FNCTA Midi-Pyrénées 剧团目录](https://fncta-midipy.fr/)：剧团页、导演署名、排练公告', '[FNCTA Midi-Pyrénées directory](https://fncta-midipy.fr/): company pages, directing credits, rehearsal notices', '[Annuaire FNCTA Midi-Pyrénées](https://fncta-midipy.fr/) : pages des troupes, noms des metteurs en scène, annonces de répétition'), t('活动公告不表示仍有名额，也不表示可以展示软件', 'An event notice does not mean places are left or that software may be shown', 'Une annonce ne garantit ni place disponible ni droit de présenter un logiciel')],
    [t('法国各地业余剧团', 'Amateur companies elsewhere in France', 'Troupes amateurs ailleurs en France'), t('[FNCTA 地区与省级联系人](https://fncta.fr/contactez-la-fncta/)，由近及远', '[FNCTA regional and local contacts](https://fncta.fr/contactez-la-fncta/), nearest first', '[Contacts régionaux et départementaux de la FNCTA](https://fncta.fr/contactez-la-fncta/), du plus proche au plus loin'), t('总部或主席的回复不代表会员同意接收宣传', 'An answer from head office or a chair does not commit the members', 'La réponse du siège ou d’une présidence n’engage pas les adhérents')],
    [t('实践辅导机构', 'Support centres', 'Lieux d’accompagnement'), t('Maison du Théâtre、ADEC、MPAA 的剧团辅导负责人', 'Those in charge of company support at Maison du Théâtre, ADEC and MPAA', 'Responsables de l’accompagnement à la Maison du Théâtre, à l’ADEC et à la MPAA'), t('售票、场地租赁和招生邮箱不处理合作转介', 'Box office, venue hire and enrolment addresses do not handle referrals', 'Les adresses de billetterie, de location et d’inscription ne traitent pas ces demandes')],
    [t('学生创作', 'Student productions', 'Créations étudiantes'), t('导演课程、作品呈现、研究创作公告、学生剧团的正式组织页', 'Directing courses, presentations, research-creation calls, official pages of student companies', 'Cours de mise en scène, présentations de travaux, appels en recherche-création, pages officielles des troupes étudiantes'), t('旧毕业名单不能证明在读，先找课程或项目组织者', 'An old class list does not prove enrolment; go through the course or project organiser', 'Une ancienne promotion ne prouve pas l’inscription ; passer par le responsable du cours ou du projet')],
    [t('比利时法语区', 'French-speaking Belgium', 'Belgique francophone'), t('[FNCD 秘书处](https://www.fncd-theatre.be/secretariat)、地区会员剧团与具体剧目', '[FNCD secretariat](https://www.fncd-theatre.be/secretariat), member companies and their shows', '[Secrétariat de la FNCD](https://www.fncd-theatre.be/secretariat), troupes membres et leurs spectacles'), t('联合会与成员剧团有重叠，写明已经联系过谁', 'Federation and members overlap: say who has already been contacted', 'La fédération et ses troupes se recoupent : dire qui a déjà été contacté')],
    [t('瑞士法语区', 'French-speaking Switzerland', 'Suisse romande'), t('[FSSTA 联系表](https://fssta.ch/home/contact/)，请转培训负责人 Sylvain Marti；另查具体剧团', '[FSSTA contact form](https://fssta.ch/home/contact/), for Sylvain Marti who is in charge of training; also look up companies', '[Formulaire de la FSSTA](https://fssta.ch/home/contact/), à l’attention de Sylvain Marti, responsable formation ; chercher aussi les troupes'), t('历史剧团数不能当作当前市场规模', 'Past company counts are not today’s market size', 'Le nombre historique de troupes ne donne pas la taille du marché')],
    [t('数字戏剧', 'Digital theatre', 'Théâtre numérique'), t('[TMNlab 团队](https://www.tmnlab.com/equipe-et-gouvernance/)、Rémi Ronfard、AFIT', '[TMNlab team](https://www.tmnlab.com/equipe-et-gouvernance/), Rémi Ronfard, AFIT', '[Équipe de TMNlab](https://www.tmnlab.com/equipe-et-gouvernance/), Rémi Ronfard, AFIT'), t('用于方法评审或转介，不计入导演试点', 'For advice on method or referrals; does not count as a director’s trial', 'Pour un avis de méthode ou un relais ; ne compte pas comme un essai de mise en scène')],
  ],
  qTitle: t('检索式', 'Search queries', 'Requêtes'),
  queries: ['"mise en scène" "troupe amateur" "contact"', '"atelier théâtre adultes" "2026-2027"', '"master" "mise en scène" "coordination"', '"appel à projet" "recherche-création" "fiche technique"'],
  qNote: t('加上城市或机构域名。结果回到原始页面核对身份和业务入口。', 'Add a city or an institution’s domain. Check the person and the contact on the original page.', 'Ajouter une ville ou le domaine d’une institution. Vérifier la personne et le contact sur la page d’origine.'),
};
export const routesCN = {
  intro: t(
    '沿任课教师、具体排演项目、自愿学生或助理导演这条线寻找。上戏 2026 年 12 月 11 日的[教学报道](https://dy.sta.edu.cn/f6/5e/c888a128606/page.htm)强调文本、人物行动、舞台调度和反复联排，可作为试点题目的依据。',
    'Go from the teacher to an actual production, then to volunteer students or assistant directors. A [teaching report](https://dy.sta.edu.cn/f6/5e/c888a128606/page.htm) by Shanghai Theatre Academy, 11 December 2026, stresses text, action, blocking and repeated run-throughs: a good basis for the trial task.',
    'Partir de l’enseignant, puis d’un spectacle en cours, puis d’étudiants volontaires ou d’assistants à la mise en scène. Un [compte rendu de cours](https://dy.sta.edu.cn/f6/5e/c888a128606/page.htm) de l’Académie de théâtre de Shanghai, 11 décembre 2026, insiste sur le texte, l’action, la mise en place et les filages répétés : une bonne base pour la tâche d’essai.'),
  p2: t(
    '独立创作者可经 ACT 的 [2026 年工作坊与讲座](https://www.actfest.cn/talk-and-workshop)和蓬蒿剧场的项目询问转介，这些活动已经结束。中国成人业余剧团的导演暂无可靠的直接入口。',
    'For independent artists, ask for referrals through the [2026 workshops and talks](https://www.actfest.cn/talk-and-workshop) of ACT and the projects of Penghao Theatre; both are over. No reliable direct contact was found for directors of adult amateur companies in China.',
    'Pour les artistes indépendants, demander un relais par les [ateliers et rencontres 2026](https://www.actfest.cn/talk-and-workshop) d’ACT et les projets du Théâtre Penghao, déjà terminés. Aucun contact direct fiable n’a été trouvé pour les metteurs en scène de troupes amateurs adultes en Chine.'),
  old: t('舞美与灯光渠道（12 月 8 日整理）', 'Scenography and lighting (compiled on 8 December)', 'Scénographie et lumière (relevé du 8 décembre)'),
};

// ---- 5 · Plan ----
export const plan = {
  title: t('四周安排', 'Four-week plan', 'Plan sur quatre semaines'),
  start: '2027-01-04', days: 28,
  head: [t('要完成的事', 'To do', 'À faire'), t('记录与停止条件', 'What to record, when to stop', 'À noter, quand s’arrêter')],
  weeks: [
    [t('第 1 周', 'Week 1', 'Semaine 1'), 1, 7, t('整理法语入口、一页说明和短演示；图卢兹一带选 3 至 4 位联系人，中国选 1 至 2 位', 'Prepare the French entry page, a one-page note and a short demo; choose three or four contacts around Toulouse and one or two in China', 'Préparer l’entrée en français, une page de présentation et une courte démonstration ; choisir trois ou quatre contacts autour de Toulouse et un ou deux en Chine'), t('每封信只提一个请求；记录是否找到实际导戏的人', 'One request per mail; note whether the person who really directs was found', 'Une seule demande par mail ; noter si la personne qui met vraiment en scène a été trouvée')],
    [t('第 2 周', 'Week 2', 'Semaine 2'), 8, 14, t('完成几次 20 至 30 分钟的任务观察，选出 2 至 3 个剧团和 1 个教师小组', 'Run several 20 to 30-minute sessions, then choose two or three companies and one teacher’s group', 'Mener plusieurs séances de 20 à 30 minutes, puis retenir deux ou trois troupes et un groupe d’enseignement'), t('现有做法、失败的步骤、修改用时', 'Current method, steps that failed, time spent on changes', 'Méthode actuelle, étapes en échec, temps passé à modifier')],
    [t('第 3 周', 'Week 3', 'Semaine 3'), 15, 21, t('修正最共通的问题，在下一次排练时查看是否继续使用', 'Fix the most common problem and see whether the tool is used at the next rehearsal', 'Corriger le problème le plus fréquent et voir si l’outil sert à la répétition suivante'), t('回访同一批人；没有真实排练时，不作继续使用的结论', 'Go back to the same people; without a real rehearsal, draw no conclusion about repeated use', 'Revenir vers les mêmes personnes ; sans vraie répétition, ne rien conclure sur la réutilisation')],
    [t('第 4 周', 'Week 4', 'Semaine 4'), 22, 28, t('写出一页试点结果；引用姓名或评价须先征得同意', 'Write one page of results; ask permission before quoting a name or an opinion', 'Rédiger une page de résultats ; demander l’accord avant de citer un nom ou un avis'), t('有证据再联系布雷斯特、ADEC、MPAA 及比利时、瑞士；否则继续小范围修正', 'With evidence, write to Brest, ADEC, MPAA, Belgium and Switzerland; otherwise keep correcting on a small scale', 'Avec des preuves, écrire à Brest, à l’ADEC, à la MPAA, en Belgique et en Suisse ; sinon continuer à corriger à petite échelle')],
  ],
  notes: [
    t('日期为建议安排，未核对学校假期和对方时间。André Ruiz 的剧团 1 月 8 日有演出，先询问是否方便，正式观察另约。', 'The dates are suggestions and were not checked against school holidays or anyone’s diary. André Ruiz’s company performs on 8 January: ask first, and hold the session later.', 'Les dates sont des propositions, sans vérification des vacances scolaires ni des disponibilités. La troupe d’André Ruiz joue le 8 janvier : demander d’abord, observer plus tard.'),
    t('首轮使用事先由 AI 识读好的示例，按小组分批导入，不安排整班同时使用，也不承诺用量和价格。', 'In the first round use examples the AI has already processed, import in small groups, avoid a whole class at once, and promise neither volume nor price.', 'Au premier tour, utiliser des exemples déjà analysés par l’IA, importer par petits groupes, éviter une classe entière en même temps et ne promettre ni volume ni prix.'),
  ],
  notesCN: [t('北京时间比法国快 7 小时，2027 年 3 月 28 日起快 6 小时。约时间时同时写明北京时间和法国时间。', 'Beijing is 7 hours ahead of France, 6 from 28 March 2027. Give both times when arranging a call.', 'Pékin a 7 heures d’avance sur la France, 6 à partir du 28 mars 2027. Indiquer les deux heures pour chaque rendez-vous.')],
};

// ---- 6 · Session ----
export const session = {
  title: t('30 分钟试用', '30-minute session', 'Séance de 30 minutes'),
  hypo: t('要检验的假设：导演用于纠错和修改的时间，少于软件在准备和说明上省下的时间。', 'What is being tested: directors spend less time correcting and changing than the tool saves them in preparing and explaining.', 'Hypothèse à vérifier : les metteurs en scène passent moins de temps à corriger et à modifier que l’outil ne leur en fait gagner pour préparer et expliquer.'),
  prep: t('选一个 2 至 4 人、3 至 5 分钟的短场景。第一次使用自带剧目《L’Île des esclaves》，对方无需准备剧本。提前打开并保存一份副本。不录音，不现场运行 AI 识读，不导入对方的剧本，不播放音乐。说明所示走位来自示例、手动调整还是先前的自动生成。', 'Choose a scene of 3 to 5 minutes for 2 to 4 actors. For the first session use the built-in play L’Île des esclaves; they need not bring a text. Open it beforehand and keep a copy. Do not record, run a new AI reading, import their own script or play music. Say whether the blocking shown comes from the demo, from manual changes or from an earlier automatic version.', 'Choisir une scène de 3 à 5 minutes pour 2 à 4 interprètes. Pour la première séance, prendre la pièce intégrée, L’Île des esclaves ; aucun texte à fournir. L’ouvrir avant et en garder une copie. Ne pas enregistrer, ne pas lancer de nouvelle lecture par IA, ne pas importer leur texte, ne pas passer de musique. Préciser si la mise en place montrée vient de la démonstration, d’un réglage manuel ou d’une génération antérieure.'),
  prepCN: t('选一个 2 至 4 人、3 至 5 分钟的短场景。中国站自带剧目《起死》只有一场，但角色较多、篇幅较长，取庄子与汉子对话的一段。提前打开并保存一份副本。不录音，不现场运行 AI 识读，不导入对方的剧本，不播放音乐。说明所示走位来自示例、手动调整还是先前的自动生成。', 'Choose a scene of 3 to 5 minutes for 2 to 4 actors. Lu Xun’s Qi si, built into the Chinese site, has a single scene but many characters and a long text: take a passage between Zhuangzi and the man he brings back to life. Open it beforehand and keep a copy. Do not record, run a new AI reading, import their own script or play music. Say whether the blocking shown comes from the demo, from manual changes or from an earlier automatic version.', 'Choisir une scène de 3 à 5 minutes pour 2 à 4 interprètes. Qi si de Lu Xun, intégrée au site chinois, n’a qu’une scène mais beaucoup de personnages et un texte long : prendre un passage entre Zhuangzi et l’homme qu’il ramène à la vie. L’ouvrir avant et en garder une copie. Ne pas enregistrer, ne pas lancer de nouvelle lecture par IA, ne pas importer leur texte, ne pas passer de musique. Préciser si la mise en place montrée vient de la démonstration, d’un réglage manuel ou d’une génération antérieure.'),
  short: t('只有 20 分钟时，五步依次用 3、2、8、4、3 分钟。', 'With only 20 minutes, give the five steps 3, 2, 8, 4 and 3 minutes.', 'Avec 20 minutes seulement, compter 3, 2, 8, 4 et 3 minutes pour les cinq étapes.'),
  // Said at step 2 (5–8 min); the outreach file has no sentence for choosing the scene.
  scene: 'Voici une courte scène de L’Île des esclaves. Les personnages sont-ils bien reconnus ? Qu’aimeriez-vous y changer ?',
  segs: [
    [0, 5, t('请对方展示最近一次排练的准备资料：谁做、谁看、何时修改', 'Ask to see the material prepared for the latest rehearsal: who made it, who reads it, when it changes', 'Demander à voir ce qui a été préparé pour la dernière répétition : qui le fait, qui le lit, quand cela change'), t('现有工具，遇到的问题', 'Tools in use, actual problems', 'Outils utilisés, difficultés réelles')],
    [5, 8, t('确认本次场景和想改的地方，查看人物与场次', 'Agree on the scene and the change to make; look at characters and scenes', 'Se mettre d’accord sur la scène et la modification ; regarder personnages et scènes'), t('识读错漏，能否找到更正入口', 'Reading errors, and whether the way to correct them is found', 'Erreurs de lecture ; la correction est-elle trouvée ?')],
    [8, 18, t('对方自行修改一处走位、道具或事件，尽量不提示', 'They change a move, a prop or an event on their own, with as little help as possible', 'La personne modifie seule un déplacement, un accessoire ou un événement, avec le moins d’aide possible'), t('用时、求助次数、放弃的步骤；艺术选择与软件错误分开记', 'Time, requests for help, steps given up; keep artistic choices apart from software errors', 'Temps, demandes d’aide, étapes abandonnées ; séparer choix artistiques et erreurs du logiciel')],
    [18, 24, t('打开或导出一份材料，请演员或助教复述改动', 'Open or export a document and ask an actor or assistant to describe the change', 'Ouvrir ou exporter un document et demander à un interprète ou à un assistant de décrire la modification'), t('能否找到、看懂，版本是否一致', 'Found, understood, same version', 'Trouvé, compris, même version')],
    [24, 30, t('说出最大的阻碍，约定下一次真实使用的任务', 'Name the main obstacle and agree on the next real use', 'Nommer le principal obstacle et convenir du prochain usage réel'), t('是否继续、哪一步不用、谁安排试点和预算', 'Whether they go on, which step they skip, who decides on a trial and a budget', 'Suite ou non, étape laissée de côté, qui décide de l’essai et du budget')],
  ],
  qTitle: t('问题', 'Questions', 'Questions'),
  questions: [
    t('最近一次排练是怎样准备的？', 'How did you prepare your latest rehearsal?', 'Comment avez-vous préparé votre dernière répétition ?'),
    t('实际由谁准备？', 'Who actually does the preparation?', 'Qui s’en charge concrètement ?'),
    t('哪一步最费力？', 'Which step takes the most effort?', 'Quelle étape demande le plus d’effort ?'),
    t('第一版中哪些地方必须修改？', 'What has to change in the first version?', 'Que faut-il absolument changer dans la première version ?'),
    t('修改之后怎样通知其他人？', 'How do you tell the others about a change?', 'Comment prévenez-vous les autres d’un changement ?'),
    t('下一次什么时候可以使用？', 'When could you use it next?', 'Quand pourriez-vous vous en resservir ?'),
    t('什么情况会让您停止使用？', 'What would make you stop using it?', 'Qu’est-ce qui vous ferait arrêter ?'),
    t('采用与预算由谁决定？', 'Who decides on adopting it and on the budget?', 'Qui décide de l’adopter et du budget ?'),
  ],
  recTitle: t('记录方法', 'Taking notes', 'Prise de notes'),
  rec: [
    t('对方回忆的通常用时与现场观察的用时分开记录。', 'Keep the time they remember apart from the time observed.', 'Distinguer le temps déclaré du temps observé.'),
    t('比较效率时使用同一任务或难度相近的片段，注明先后顺序。', 'To compare, use the same task or passages of similar difficulty, and note which came first.', 'Pour comparer, prendre la même tâche ou des passages de difficulté proche, et noter l’ordre.'),
    t('首次导入、纠错、之后每次修改，三段用时分开记录。', 'Time the first import, the corrections and each later change separately.', 'Chronométrer à part le premier import, les corrections et chaque modification ultérieure.'),
    t('同一剧组的几名学生按一个团队计算。', 'Several students from one production count as one team.', 'Plusieurs étudiants d’un même spectacle comptent pour une équipe.'),
    t('拒绝、无回应和延期分别记录。', 'Record refusal, silence and postponement separately.', 'Noter séparément refus, silence et report.'),
  ],
  goTitle: t('继续的条件', 'When to go on', 'Conditions pour continuer'),
  go: [
    t('至少 3 个独立团队完成真实任务。', 'At least 3 independent teams complete a real task.', 'Au moins 3 équipes indépendantes terminent une tâche réelle.'),
    t('其中至少 2 个在下一次排练主动继续使用，或给出具体的使用日期。', 'At least 2 of them use it again at the next rehearsal on their own initiative, or name a date.', 'Au moins 2 d’entre elles s’en resservent d’elles-mêmes à la répétition suivante, ou donnent une date.'),
    t('至少 1 名没有参与编辑的人能看懂导出材料中的关键改动。', 'At least 1 person who did not edit understands the key change in the exported document.', 'Au moins 1 personne qui n’a pas participé aux modifications comprend le changement principal dans le document exporté.'),
  ],
  goNote: t('这是推进门槛，不作统计推断。回信、同意看演示、协会愿意转发、专家称赞，都不能代替使用证据。结果写明总数，保留失败案例。', 'These are thresholds for going on, not statistics. A reply, a yes to a demo, an offer to forward or an expert’s praise is not evidence of use. Give the total number with every result and keep the failures.', 'Ce sont des seuils de décision, pas des statistiques. Une réponse, un accord pour une démonstration, une offre de relais ou l’éloge d’un expert ne prouvent pas l’usage. Donner le total avec chaque résultat et garder les échecs.'),
  nextHead: [t('观察结果', 'What is observed', 'Constat'), t('下一步', 'Next step', 'Suite')],
  next: [
    [t('文书有用，自动排出的第一版常被推翻', 'Documents are useful, the automatic first version is often thrown out', 'Les documents servent, la première version automatique est souvent rejetée'), t('宣传以记录、空间沟通和文书为主，自动排戏作为可选入口', 'Present recording, space and documents first; automatic staging as an option', 'Mettre en avant la notation, l’espace et les documents ; la mise en place automatique en option')],
    [t('教师认可，但无法进入课程', 'The teacher likes it but cannot fit it into the course', 'L’enseignant est convaincu mais ne peut l’intégrer au cours'), t('先用于备课或课外自愿小组，记录进入正式课程的条件', 'Use it for class preparation or a volunteer group; note what the course would require', 'L’utiliser pour préparer les cours ou avec un groupe volontaire ; noter ce qu’exigerait le cours')],
    [t('业余导演演示时认可，下次不用', 'An amateur director likes the demo and does not use it next time', 'Un metteur en scène amateur apprécie la démonstration et ne s’en ressert pas'), t('核对任务频率、录入用时、设备和排练习惯', 'Check how often the task comes up, input time, devices and rehearsal habits', 'Vérifier la fréquence de la tâche, le temps de saisie, le matériel et les habitudes de répétition')],
    [t('职业小剧团明显重复使用', 'A small professional company clearly keeps using it', 'Une petite compagnie professionnelle s’en ressert nettement'), t('提前测试一次改动交接和预算，再调整对象顺序', 'Test a handover and a budget earlier, then revise the order', 'Tester plus tôt une transmission et un budget, puis revoir l’ordre')],
    [t('人物归属或修改步骤受阻', 'Speaker names or editing steps get in the way', 'L’attribution des répliques ou la modification bloque'), t('先修正流程，再扩大名单', 'Repair the path before writing to more people', 'Réparer le parcours avant d’élargir la liste')],
  ],
};

// ---- 7 · Letters ----
export const letters = {
  title: t('法语材料', 'French letters', 'Courriers et réponses'),
  note: t('发送前按对方称谓修改 Bonjour，核对姓名和邮箱。个性化开头替换正文第一段。首封邀请对方谈 20 至 30 分钟，不要求对方上传剧本，不写价格和免费承诺。', 'Before sending, adapt “Bonjour” to the person and check name and address. A personal opening replaces the first paragraph. The first mail asks for 20 to 30 minutes, requires no script and mentions neither price nor free use.', 'Avant l’envoi, adapter « Bonjour » à la personne et vérifier nom et adresse. Une ouverture personnalisée remplace le premier paragraphe. Le premier mail demande 20 à 30 minutes, ne réclame aucun texte et ne parle ni de prix ni de gratuité.'),
  tabs: { a: t('业余剧团导演', 'Amateur director', 'Mise en scène amateur'), b: t('教师', 'Teacher', 'Enseignement'), c: t('机构与联会', 'Support centre or network', 'Accompagnement et réseaux'), d: t('职业小剧团', 'Professional company', 'Compagnie professionnelle'), f: t('跟进', 'Follow-up', 'Relance') },
  followNote: t('首封之后 7 至 10 个工作日发送一次，节假日顺延。对方拒绝或表示不合适时停止。', 'Send once, 7 to 10 working days after the first mail, later if there are holidays. Stop if the person declines.', 'À envoyer une fois, 7 à 10 jours ouvrés après le premier mail, plus tard en cas de congés. S’arrêter en cas de refus.'),
  openTitle: t('个性化开头', 'Personal openings', 'Ouvertures personnalisées'),
  openings: { OC01: 'a', OC02: 'a', OC07: 'c', OC12: 'b', OC13: 'c', PF01: 'c', PF02: 'c', PF03: 'c', EF03: 'b' },
  openNote: { EF03: t('正文中的 étudiants 改为 participants adultes', 'in the letter, change étudiants to participants adultes', 'dans le courriel, remplacer étudiants par participants adultes'), OC13: t('与 Flore Garcin-Marrou 选一封发送', 'send this one or the one to Flore Garcin-Marrou, not both', 'envoyer celui-ci ou celui à Flore Garcin-Marrou, pas les deux') },
  introTitle: t('产品介绍', 'Product description', 'Présentation du produit'),
  talkTitle: t('会谈提纲', 'Interview outline', 'Trame d’entretien'),
  replyTitle: t('常见回应', 'Common reactions', 'Réponses aux réactions fréquentes'),
};
export const lettersCN = {
  title: t('中文邀请', 'Chinese drafts', 'Modèles en chinois'),
  note: t('发送前替换姓名和方括号中的内容。写给其他老师时，删去校友关系，并把“演员实践和表演进阶课程”改为对方的课程或剧团。邀请中不写仅法国站提供的场记，也不承诺价格。', 'Replace the name and the text in brackets before sending. For other teachers, leave out the line about having studied there and name their own course or company instead of Wang Jingjing’s courses. Do not mention the assistant, which only the French site has, nor any price.', 'Remplacer le nom et le texte entre crochets avant l’envoi. Pour les autres enseignants, retirer la mention d’ancien étudiant et citer leur propre cours ou leur troupe à la place des cours de Wang Jingjing. Ne pas parler de l’assistant, réservé au site français, ni de prix.'),
  tabs: { a: t('教师：王晶晶', 'Teacher: Wang Jingjing', 'Enseignement : Wang Jingjing'), b: t('舞美与灯光设计师', 'Scenographers and lighting designers', 'Scénographie et lumière'), c: t('研究者', 'Researchers', 'Recherche'), r: t('转发文案', 'Text to forward', 'Texte à faire suivre'), f: t('跟进', 'Follow-up', 'Relance') },
  later: t('用于后续专业评审。12 月 8 日的稿件，已改为走台的名称、网址和介绍。', 'For the expert review that comes later. Draft of 8 December, now with the name, address and description of Zoutai.', 'Pour l’avis d’experts, plus tard. Modèle du 8 décembre, avec le nom, l’adresse et la description de Zoutai.'),
};

// ---- 8 · What can be said ----
export const claims = {
  title: t('对外介绍', 'What can be said', 'Ce qu’on peut dire'),
  pitchTitle: t('定位', 'Positioning', 'Positionnement'),
  pitchFr: ['Proscenium, outil de préparation à la mise en scène', 'Du texte au plateau, avec une première mise en place que vous pouvez reprendre.'],
  pitchZh: '走台：把剧本变成可修改的舞台草稿，把导演的决定带到排练现场。',
  pitchNote: t('先验证是否便于修改和交流，再引用节省时间的数字。', 'Show first that it makes changing and explaining easier; quote time savings only after that.', 'Vérifier d’abord que modifier et expliquer devient plus facile ; ne citer un gain de temps qu’ensuite.'),
  tableTitle: t('功能与依据', 'Features and evidence', 'Fonctions et preuves'),
  head: [t('内容', 'Item', 'Élément'), t('依据', 'Evidence', 'Preuve'), t('对外写法', 'How to put it', 'Formulation')],
  rows: [
    [t('法语入口与自带剧目', 'French entry page and built-in plays', 'Entrée en français et pièces intégrées'), t('12 月 27 日打开首页可见，标注 Bêta', 'Seen on the home page on 27 December, marked Bêta', 'Vu sur la page d’accueil le 27 décembre, mention Bêta'), t('用法语网址邀请体验，首次演示选一个短场景', 'Invite people through the French address; show one short scene first', 'Inviter par l’adresse en français ; montrer d’abord une courte scène')],
    [t('导入格式', 'Import formats', 'Formats d’import'), t('导入窗口列出 DOCX、PDF、TXT、MD、Final Draft、Fountain、TEI XML；本轮未上传测试', 'The import window lists DOCX, PDF, TXT, MD, Final Draft, Fountain and TEI XML; no upload was tested this time', 'La fenêtre d’import cite DOCX, PDF, TXT, MD, Final Draft, Fountain et TEI XML ; aucun envoi testé cette fois'), t('只写支持的格式，不写成功率', 'List the formats, give no success rate', 'Citer les formats, sans taux de réussite')],
    [t('场记（文字助手）', 'Assistant (typed)', 'Assistant (texte)'), t('法国站可见；本轮未提交指令', 'Visible on the French site; no instruction was sent this time', 'Visible sur le site français ; aucune consigne envoyée cette fois'), t('写作法国站的文字助手；语音暂不介绍', 'Describe it as the typed assistant of the French site; leave voice out for now', 'Le présenter comme l’assistant textuel du site français ; ne pas parler de la voix pour l’instant')],
    [t('台词人物归属的准确率', 'Lines given to the right speaker', 'Répliques attribuées au bon personnage'), t('开发者内部测试：17 部公版剧本 98.4%，元杂剧与南戏 93.4%', 'Developer’s internal test: 98.4% on 17 public-domain plays, 93.4% on Yuan and southern Chinese plays', 'Test interne du développeur : 98,4 % sur 17 pièces du domaine public, 93,4 % sur des pièces chinoises anciennes (Yuan et théâtre du Sud)'), t('不写进邀请信；只放在技术附件中，注明版本、测试条件和“开发者自述”', 'Not in letters; only in a technical annex, with version, test conditions and “developer’s statement”', 'Pas dans les courriers ; seulement en annexe technique, avec version, conditions du test et « déclaration du développeur »')],
    [t('平面与 3D 修改、第一版布景道具灯光、文书', 'Editing in plan and 3D, first set, props and light, documents', 'Modification en plan et en 3D, premiers décor, accessoires et lumière, documents'), t('产品公开介绍；本轮未走完整流程', 'From the product’s own pages; the whole path was not run this time', 'D’après les pages du produit ; parcours complet non refait cette fois'), t('作为试点任务', 'Use as trial tasks', 'En faire des tâches d’essai')],
    [t('灯光控台', 'Lighting desks', 'Pupitres lumière'), t('开发者实测 grandMA3 与 QLC+ 可读入；其他控台只检查过文件', 'The developer loaded the files in grandMA3 and QLC+; for other desks only the files were checked', 'Fichiers chargés par le développeur dans grandMA3 et QLC+ ; pour les autres pupitres, seuls les fichiers ont été contrôlés'), t('不写进邀请信；技术附件中写明控台名称和版本，不写兼容所有控台', 'Not in letters; in the annex, name the desk and version and do not claim all desks', 'Pas dans les courriers ; en annexe, citer le pupitre et la version, sans annoncer tous les pupitres')],
    [t('舞剧', 'Dance', 'Danse'), t('收录 993 个动作', '993 movements in the library', '993 mouvements dans la bibliothèque'), t('首轮只介绍话剧，动作数量不写进邀请信；舞剧另行验证', 'The first round is about plays: leave this number out of letters and test dance separately', 'Le premier tour porte sur le théâtre : ne pas citer ce nombre dans les courriers, tester la danse à part')],
  ],
  dataTitle: t('数据说明（法国站）', 'Data (French site)', 'Données (site français)'),
  data: [
    t('手动导入和只读舞台提示的模式不调用 AI 模型。未登录时，剧本保存在浏览器中。', 'Manual import and the mode that reads stage directions only call no AI model. Without an account, plays stay in the browser.', 'L’import manuel et le mode « didascalies seules » n’appellent aucun modèle d’IA. Sans compte, les pièces restent dans le navigateur.'),
    t('登录后，剧本连同正文保存在法国的服务器上。', 'With an account, plays are stored with their text on a server in France.', 'Avec un compte, les pièces et leur texte sont enregistrés sur un serveur en France.'),
    t('AI 识读把剧本正文发送给 Anthropic；场记发送提问和当前打开的剧本。', 'AI reading sends the text of the play to Anthropic; the assistant sends the question and the play that is open.', 'La lecture par IA envoie le texte de la pièce à Anthropic ; l’assistant envoie la question et la pièce ouverte.'),
    t('使用听写时，录音以及人物和布景的名称发送给 OpenAI 转写。', 'Dictation sends the recording and the names of characters and set pieces to OpenAI for transcription.', 'La dictée envoie l’enregistrement et les noms des personnages et des éléments de décor à OpenAI pour la transcription.'),
    t('AI 调用记录包括发送的文字、回答和录音，加密保存，最长 90 天，仅服务器管理员可以查看。删除剧本或账号不会删除这份记录。', 'The log of AI calls holds the texts, answers and recordings sent. It is kept encrypted for up to 90 days and only the server’s administrator can read it. Deleting a play or the account does not delete it.', 'L’historique des appels à l’IA contient les textes, réponses et enregistrements transmis. Il est conservé chiffré 90 jours au plus et seul l’administrateur du serveur peut le lire. Supprimer une pièce ou le compte ne l’efface pas.'),
  ],
  dataNote: t(`依据[隐私说明](${PRIVACY})。中国站没有登录、识读和场记，剧本只存在浏览器中，两站的说明不要互相套用。`, `From the [privacy page](${PRIVACY}). The Chinese site has no account, AI reading or assistant, and plays stay in the browser: do not reuse one site’s wording for the other.`, `D’après la [page de confidentialité](${PRIVACY}). Le site chinois n’a ni compte, ni lecture par IA, ni assistant, et les pièces restent dans le navigateur : ne pas reprendre le texte d’un site pour l’autre.`),
};

// ---- 9 · Market ----
export const market = {
  title: t('同类工具与数字', 'Similar tools and figures', 'Outils proches et chiffres'),
  head: [t('工具', 'Tool', 'Outil'), t('官网所列功能与价格', 'Features and price on its site', 'Fonctions et prix affichés'), t('对定位的影响', 'What it means for us', 'Ce que cela change pour nous')],
  rows: [
    ['[Stage Write](https://www.stagewritesoftware.com/pricing)', t('走位图、剧本与舞台文书；PRO 每月 9.99 美元或每年 99.99 美元', 'Blocking charts, script and stage documents; PRO at $9.99 a month or $99.99 a year', 'Schémas de déplacements, texte et documents de scène ; PRO à 9,99 $ par mois ou 99,99 $ par an'), t('走位和文书已有成熟选择，比较重点是导演修改的用时', 'Blocking and documents are well served; compare the time a director spends on changes', 'Déplacements et documents sont déjà couverts ; comparer le temps passé à modifier')],
    ['[Blocking Studio](https://www.blockingstudio.com/), [StageWise](https://www.stagewiseapp.com/)', t('走位动画、提示本、排练与制作管理。Blocking Studio 已并入 StageWise，不另收费；StageWise 免费至 2026 年 12 月 31 日，2027 年 1 月起收费，金额尚未公布', 'Animated blocking, prompt book, rehearsal and production management. Blocking Studio is now part of StageWise at no extra cost; StageWise is free until 31 December 2026 and paid from January 2027, price not yet published', 'Déplacements animés, cahier de régie, gestion des répétitions et de la production. Blocking Studio fait désormais partie de StageWise, sans supplément ; StageWise est gratuit jusqu’au 31 décembre 2026, payant dès janvier 2027, tarif pas encore publié'), t('2027 年 1 月起重查价格', 'Check the price again from January 2027', 'Revérifier le prix dès janvier 2027')],
    ['[Quince](https://www.quince-app.com/)', t('从 PDF 拆分场次、人物和入退场，安排排练；目前免费', 'Breaks a PDF into scenes, characters, entrances and exits, and schedules rehearsals; free for now', 'Découpe un PDF en scènes, personnages, entrées et sorties, et planifie les répétitions ; gratuit pour l’instant'), t('自动读剧本已有先例；是否自动安排走位未测试', 'Automatic script reading exists already; automatic blocking was not tested', 'La lecture automatique existe déjà ; mise en place automatique non testée')],
    ['[Imparato](https://www.imparato.io/fr/blog/les-tarifs-imparato)', t('法语台词练习；个人单剧 7.99 欧元，剧团按每名演员 5.99 欧元，一次性付费', 'Line learning in French; €7.99 per play for one person, €5.99 per actor for a company, paid once', 'Apprentissage du texte ; 7,99 € par pièce en solo, 5,99 € par comédien en troupe, paiement unique'), t('面向演员练词，属相邻产品', 'For actors learning lines: a neighbour, not a rival', 'Pour apprendre son texte : un produit voisin')],
    ['[Synqro](https://synqro.app/fr/tarifs)', t('台词练习；PRO 每年 29.99 欧元，TROUPE 每年 79.99 欧元起，含 5 名演员', 'Line learning; PRO €29.99 a year, TROUPE from €79.99 a year for 5 actors', 'Apprentissage du texte ; PRO 29,99 € par an, TROUPE à partir de 79,99 € par an pour 5 comédiens'), t('面向演员练词，不据此推算导演软件的价格', 'For actors; says nothing about what directors would pay', 'Pour les comédiens ; n’indique pas ce qu’un metteur en scène paierait')],
    ['[qbuddy](https://qbuddy.ai/fr)', t('导入剧本，识别人物与对白，AI 声音对词；付费价格未核实', 'Imports a script, finds characters and lines, rehearses with AI voices; paid price not checked', 'Importe un texte, repère personnages et répliques, donne la réplique avec des voix d’IA ; prix payant non vérifié'), t('已有法语产品识读剧本，介绍时突出可修改的舞台空间和排练资料', 'A product available in French already reads scripts; stress the editable stage and the rehearsal documents', 'Un produit en français lit déjà les textes ; insister sur la scène modifiable et les documents de répétition')],
  ],
  note: t('来自各产品网页，未购买，未逐项测试。检索范围有限，对外不写“唯一”。', 'From the products’ own pages, neither bought nor tested. The search was limited: do not write “the only one”.', 'D’après les pages des produits, sans achat ni test. La recherche était limitée : ne pas écrire « le seul ».'),
  nameTitle: t('重名', 'A similar name', 'Un nom voisin'),
  name: t('[Le Proscenium](https://www.leproscenium.com/) 是与我们无关的法语剧本网站，受众重合，其[工具页](https://www.leproscenium.com/OutilRepetition.php)已列出 Imparato、Synqro 和 qbuddy。对外一律写“Proscenium, outil de préparation à la mise en scène”、网址和开发者姓名。商标状态未查。', '[Le Proscenium](https://www.leproscenium.com/) is an unrelated French library of plays with an overlapping audience; its [tools page](https://www.leproscenium.com/OutilRepetition.php) already lists Imparato, Synqro and qbuddy. Always write “Proscenium, outil de préparation à la mise en scène”, the address and the developer’s name. Trademark status was not checked.', '[Le Proscenium](https://www.leproscenium.com/) est une bibliothèque de pièces sans lien avec nous, dont le public recoupe le nôtre ; sa [page d’outils](https://www.leproscenium.com/OutilRepetition.php) cite déjà Imparato, Synqro et qbuddy. Toujours écrire « Proscenium, outil de préparation à la mise en scène », l’adresse et le nom du développeur. La marque n’a pas été vérifiée.'),
  numTitle: t('常引用的数字', 'Figures often quoted', 'Chiffres souvent cités'),
  numHead: [t('数字', 'Figure', 'Chiffre'), t('口径', 'What it counts', 'Ce qu’il compte')],
  nums: [
    [t('[FNCTA](https://www.fncta.fr/)：1,600 多个剧团，15,000 名会员', '[FNCTA](https://www.fncta.fr/): over 1,600 companies, 15,000 members', '[FNCTA](https://www.fncta.fr/) : plus de 1 600 troupes, 15 000 licenciés'), t('法国业余戏剧联合会的会员规模', 'Membership of the French amateur theatre federation', 'Adhérents de la fédération française du théâtre amateur')],
    [t('[Le Proscenium](https://www.leproscenium.com/)：8,259 个剧团', '[Le Proscenium](https://www.leproscenium.com/): 8,259 companies', '[Le Proscenium](https://www.leproscenium.com/) : 8 259 troupes'), t('网站登记条目，2026 年 12 月 27 日；是否活跃不明', 'Entries on the site on 27 December 2026; activity unknown', 'Inscriptions sur le site au 27 décembre 2026 ; activité inconnue')],
    [t('[法国文化部](https://www.culture.gouv.fr/Media/medias-creation-rapide/chiffres-cles-2024_deps_theatre-et-arts-associes_fiche.pdf)：753 个团队', '[French Ministry of Culture](https://www.culture.gouv.fr/Media/medias-creation-rapide/chiffres-cles-2024_deps_theatre-et-arts-associes_fiche.pdf): 753 companies', '[Ministère de la Culture](https://www.culture.gouv.fr/Media/medias-creation-rapide/chiffres-cles-2024_deps_theatre-et-arts-associes_fiche.pdf) : 753 équipes'), t('2023 年获资助的“théâtre et arts associés”团队，不含未获资助的剧团', 'Subsidised “théâtre et arts associés” companies in 2023; unsubsidised ones are not counted', 'Équipes de théâtre et arts associés aidées en 2023 ; les autres ne sont pas comptées')],
    [t('[Ofqual](https://www.gov.uk/government/statistics/provisional-entries-for-gcse-as-and-a-level-summer-2026-exam-series/provisional-entries-for-gcse-as-and-a-level-summer-2026-exam-series)：GCSE 戏剧 48,220 人次，A-level 6,710 人次', '[Ofqual](https://www.gov.uk/government/statistics/provisional-entries-for-gcse-as-and-a-level-summer-2026-exam-series/provisional-entries-for-gcse-as-and-a-level-summer-2026-exam-series): 48,220 GCSE and 6,710 A-level drama entries', '[Ofqual](https://www.gov.uk/government/statistics/provisional-entries-for-gcse-as-and-a-level-summer-2026-exam-series/provisional-entries-for-gcse-as-and-a-level-summer-2026-exam-series) : 48 220 inscriptions en théâtre au GCSE, 6 710 au A-level'), t('英格兰 2026 年夏季临时报名数', 'England, provisional entries for summer 2026', 'Angleterre, inscriptions provisoires de l’été 2026')],
    [t('[NODA](https://www.noda.org.uk/about-us)：官网只写 thousands', '[NODA](https://www.noda.org.uk/about-us): its site only says “thousands”', '[NODA](https://www.noda.org.uk/about-us) : le site dit seulement « thousands »'), t('约 2,500 个团体的说法未能确认，不引用', 'The figure of about 2,500 could not be confirmed; do not quote it', 'Le chiffre d’environ 2 500 n’a pas pu être confirmé ; ne pas le citer')],
  ],
  numNote: t('以上数字用于了解行业规模，不作为付费市场的估算。', 'These figures give a sense of scale; they are not an estimate of paying customers.', 'Ces chiffres donnent un ordre de grandeur, pas une estimation de clients payants.'),
};

// ---- 10 · The old list ----
export const old = {
  title: t('旧名单去向', 'What became of the old list', 'Que devient l’ancienne liste'),
  note: t('12 月 8 日的 47 条按旧版 RepliStage 的舞美与灯光评审整理。标有“未重验”的条目，联系前先核对任职和邮箱。', 'The 47 records of 8 December were chosen to review scenography and lighting in the former version, RepliStage. Where it says “not rechecked”, confirm the post and address before writing.', 'Les 47 fiches du 8 décembre visaient un avis de scénographie et de lumière sur l’ancienne version, RepliStage. Pour celles marquées « non revérifié », confirmer le poste et l’adresse avant d’écrire.'),
  merged: t('并入新名单', 'Moved to the new list', 'Reprises dans la nouvelle liste'),
  review: t('留作专业评审或后续阶段', 'Kept for expert review or a later stage', 'Gardées pour un avis d’experts ou une étape ultérieure'),
  paused: t('暂缓', 'On hold', 'En attente'),
  checked: t('已重验', 'Rechecked', 'Revérifié'), unchecked: t('未重验', 'Not rechecked', 'Non revérifié'),
};
export const oldCN = t('12 月 8 日档案的更正', 'Corrections to the records of 8 December', 'Corrections aux fiches du 8 décembre');

// Chinese drafts of the China page (sent in Chinese whatever the page language).
export const cnDrafts = {
  a: { rec: 'CN01', subject: '上师大校友请教｜走台排戏准备工具，约 20 分钟看一个短场景', body: [
    '王老师您好：',
    '我是上师大计算机本科校友，目前在法国图卢兹学习 MIAGE。我正在开发“走台”，希望帮助导演把剧本整理成可继续修改的舞台准备材料。现在最需要了解的是，它是否符合真实的排戏习惯。',
    '看到您承担演员实践和表演进阶课程，我想请您用一个两人短片段评价：导演修改一处走位后，演员是否更容易理解；哪些内容需要纠正；与目前的方法相比，这一步是否增加了工作。',
    `项目：${CN_SITE}`,
    '如果您方便，我希望约一次 20 分钟的中文远程反馈，我会先准备一个有使用权限的片段。若方向合适，再请您判断是否值得转发给两三名自愿学生。',
    '隋朝阳'] },
  b: { later: true, subject: '请一位话剧舞美或灯光设计师评价走台的一个短场景', body: [
    '您好：',
    '我目前在法国图卢兹学习 MIAGE，正在开发“走台”。导入剧本后，它先排出一版走位、布景、道具和灯光，导演可以逐项修改，再生成给各部门的文书。',
    '了解到贵团队从事话剧舞美、灯光与制作，我想请一位合适的同事看一个三分钟的短场景：人物和道具的状态是否清楚；灯光提示与台词、动作的关系是否成立；导演交接给设计师时缺少哪些信息。',
    `项目：${CN_SITE}`,
    '场景由我准备，约 20 至 30 分钟。现阶段希望得到三条具体的修改意见。若专业评审有通常的咨询方式或费用，请告知，我再确认范围。',
    '感谢您帮忙判断合适的联系人。',
    '隋朝阳',
    '[联系邮箱]'] },
  c: { later: true, subject: '请教剧本事件与舞台信息的表达方式', body: [
    '[姓名]老师您好：',
    '我正在开发“走台”，把一个话剧场景中的台词、人物位置、道具、布景和灯光放在同一条时间线上，供导演修改和交接。看到您在[有依据的研究或作品方向]的工作，我想请您看一次 20 分钟的演示，判断这种表达对排练沟通是否有价值，以及最值得验证的一个问题是什么。',
    `项目：${CN_SITE}`,
    '我计划请少量参与者完成同一个短场景任务，观察信息遗漏、理解分歧和录入成本。希望先听取您的专业批评；若方向合适，再商量共同研究的分工、署名和成果形式。',
    '如果您方便，请告诉我适合的时间。',
    '隋朝阳',
    '[联系邮箱]'] },
  r: { later: true, body: [
    `寻找 2 至 3 位有话剧舞美、舞台灯光或舞台监督经验的同学、青年从业者，参与一次“走台”试用。内容是用一个短片段讨论走位、道具、布景和灯光提示怎样记录与交接。中文远程，约 20 至 30 分钟，场景由开发者准备。自愿参加，无需提供所在剧组的内部资料。项目：${CN_SITE}。联系：[姓名、邮箱]。`] },
  f: { body: [
    '[称呼]您好：',
    '补充一下我在[日期]发出的“走台”反馈邀请，问题集中在[一项具体问题]，约 20 分钟，场景由我准备。如果您不负责这一方向，也想请教是否有合适的公开转介入口。',
    '感谢您的时间。',
    '隋朝阳'] },
};
lettersCN.follow = t('首封之后 5 至 7 个工作日发送一次。仍无回复时改换联系人，不连续询问同一办公室。', 'Send once, 5 to 7 working days after the first mail. If there is still no answer, try another contact; do not keep asking the same office.', 'À envoyer une fois, 5 à 7 jours ouvrés après le premier mail. Sans réponse, passer à un autre contact ; ne pas insister auprès du même bureau.');
