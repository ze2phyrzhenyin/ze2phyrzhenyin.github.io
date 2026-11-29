// 课件定位、书目、整理提示词。来源：《课堂笔记核对版》第 12 页，《中法对照复习手册》第 20 页。
export default {
  id: 'sources', nav: '来源', title: '课件定位与来源', fr: 'Repères et sources',
  sections: [
    {id: 's-cm', title: '四份 CM 的查阅入口', fr: 'Où relire le cours', blocks: [
      {t: {c: 'ft', h: ['课件', '和本笔记直接相关的页码 / {Passages utiles}'], r: [
        [`CM1 · Fondamentaux`, `p. 39, 72, 78–81 · 项目管理、Scrum 框架示意图及 PMBOK / {management de projet, schéma Scrum et référence PMBOK.}`],
        [`CM2 · Gestion du temps`, `p. 10–17, 22, 38, 47–48, 72–75, 81–82 · 利益相关者、协商、工作包、集体估算、跟踪和计费 / {parties prenantes, arbitrage, lots, estimation, suivi et facturation.}`],
        [`CM3 · Chef de projet manager, gestion des risques`, `p. 19–26, 43, 51–54, 56–67 · 团队职责、情绪智力、威胁与机会 / {responsabilités, intelligence émotionnelle, menaces et opportunités.}`],
        [`CM4 · Choisir sa méthode projet`, `p. 2, 10–11, 22–25, 30–31, 47 · 课程界限、敏捷活动、跟踪尺度和混合案例 / {périmètre du CM, agile, niveaux de pilotage et exemple hybride.}`],
      ]}},
      {p: `页码均按对应文件的 PDF 页序。`},
    ]},
    {id: 's-materiel', title: '材料与边界', blocks: [
      {t: {c: 'ktt', h: ['来源', '核读范围', '查找主题'], r: [
        [`{CM01 · Fondamentaux de la gestion de projet}`, `81 页`, `本学年考核期待 p. 15，项目与三角 p. 21–31、39–47，生命周期与组织 p. 48–81。原文件名以 2025–2026 开头，PDF 内文标注 2026–2027。`],
        [`{CM02 · La gestion du temps}`, `82 页`, `角色与沟通 p. 9–22，假设 p. 28–30，PBS/WBS 与估算 p. 34–50，PERT/Gantt p. 51–75，预算和合同 p. 76–82。`],
        [`{CM03 · Chef de projet manager et gestion des risques}`, `67 页`, `四个管理维度 p. 16–20，职责矩阵 p. 23–26，客户关系与团队 p. 28–54，风险 p. 55–67。`],
        [`{CM04 · Choisir sa méthode projet}`, `51 页`, `五类方法 p. 13–26，开发与管理 p. 27–31，选择步骤和加权矩阵 p. 32–37，课堂案例 p. 39–48。`],
        [`2025 年 2 月 25 日卷 · {Gestion de projet}，M1 MIAGE FI`, `既有试题文本与翻译记录`, `题意与分值根据此前发来的试题内容整理，本文用自己的话简述题干。参考答案、风险评级和分档用于示范论证。`],
      ]}},
      {p: `四份课程 PDF 共 281 页。本手册给出的复习顺序以往年卷和 CM01 的当年考核说明为依据。实际可带资料、作答方式和评分，以本次考试的最新说明及卷首要求为准。`},
    ]},
    {id: 's-biblio', title: '笔记的五项阅读', fr: 'Les cinq références des notes', blocks: [
      {p: `原笔记第 7 页列有 5 项文献。`},
      {bib: [
        {c: `DeChurch, L. A. & Marks, M. A. (2001). Maximizing the benefits of task conflict: The role of conflict management. *International Journal of Conflict Management*, 12(1), 4–22.`, p: `任务冲突的处理方式`, fr: `Gestion des conflits liés aux tâches.`},
        {c: `Greenleaf, R. (2007). The Servant as Leader. In *Corporate Ethics and Corporate Governance*, 79–85. Springer.`, p: `服务型领导`, fr: `Leadership au service d'autrui.`},
        {c: `Jit, R., Sharma, C. S. & Kawatra, M. (2016). Servant leadership and conflict resolution: A qualitative study. *International Journal of Conflict Management*, 27(4), 591–612.`, p: `领导者如何调解冲突`, fr: `Médiation des conflits.`},
        {c: `Derby, E. & Larsen, D. (2006). *Agile Retrospectives: Making Good Teams Great*. Pragmatic Bookshelf.`, p: `回顾的设计和主持`, fr: `Conception et animation des rétrospectives.`},
        {c: `Ohno, T. (1988). *Toyota Production System: Beyond Large-Scale Production*. Productivity Press.`, p: `持续改进与追问原因`, fr: `Amélioration continue et recherche des causes.`},
      ]},
      {h: '核对术语的原始来源', fr: 'Références terminologiques'},
      {fr: `Guide Scrum 2020 · version française / PMI · PMBOK® Guide / IEEE Computer Society · SWEBOK Guide`},
      {p: `CM1 文件名标注 2025–2026，课件封面与正文标注 2026–2027。`, fr: `Le nom du fichier CM1 porte 2025–2026, sa page de titre indique 2026–2027.`},
    ]},
    {id: 's-prompt', title: '本次整理使用的提示词', fr: 'Consigne', blocks: [
      {box: {b: [
        {p: `你是图卢兹第一大学 M1 MIAGE FI《Gestion de projet》的双语复习辅导老师。读完我提供的 CM01、CM02、CM03、CM04，并结合我发过的 2025 年 2 月 25 日往年卷。我的母语是中文，法语约 B1–B2，时间紧，第一目标是能够在纸上独立答题、争取及格。`},
        {p: `先核实年份、页数、试题分值和本学年 CM 明示的考核目标。安排 30 分钟、90 分钟和 3 小时的复习路线。按往年分值解释优先顺序，同时覆盖本学年明确要求的方法选择、风险、排期与预算。旧题、课堂例题、个人假设和自拟练习请分别注明。`},
        {p: `每个概念都给中文解释、法语关键词、可手写的短答案和一条案例事实。按原顺序讲解 A.1–A.6，完成 BÉCAR 九项风险的概率与严重度各 1–4 的评分、4×4 矩阵，以及最后两个风险类别的预防计划。为每个判断说明理由、责任人和触发条件。保留老师的术语和题给尺度，标出未提供的阈值。`},
        {p: `对四份 CM 标注可回查的页码。手算 PERT 的前推、后推与时差，区别理论排期和人员约束，演算 CJM、按日合同和固定总价，用给定条件分别论证生产方式与管理方式。算式与课件不一致时展示复算。用一个陌生业务做法语限时小卷，答案放在题目之后，再给我能检查自己是否掌握的标准。请直接完成整套资料。`},
      ]}},
    ]},
  ],
};
