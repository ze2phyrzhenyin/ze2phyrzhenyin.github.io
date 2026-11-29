// CM04 · 怎么选项目方法。来源：《中法对照复习手册》第 15–16 页。
export default {
  id: 'cm04', nav: 'CM04 选方法', title: 'CM04 · 怎么选项目方法', fr: 'Choisir sa méthode projet',
  sections: [
    {id: 'cm04-deux', title: '两个决定，各给一个理由', fr: 'Fabriquer et piloter', ref: 'CM04 p. 6–7, 13–15, 27–31', blocks: [
      {p: `**{Fabrication du SI}** 说明团队怎样把业务需要变成可验收软件：按什么周期、先做哪部分、何时测试、交什么、用户何时反馈。**{Gestion / pilotage}** 说明怎样确保整个项目达到目标：进度和预算怎么跟、谁裁决、风险什么时候检查、哪些里程碑要求批准。{Pour la fabrication, je choisis… car… Pour le pilotage, je prévois… Les deux se rejoignent lors de…}`},
      {p: `用“任务的目的”判断。编码、写功能规格、执行功能验收属于产品生命周期，确定依赖、审查计划偏差、制作启动说明、项目结项复盘属于管理。既分析架构弱点又把它录入风险计划，前者是技术活动，后者是管理活动。同一里程碑上，两者可以同时发生。`},
      {p: `**Gantt 与敏捷能否共存？** 可以。高层 Gantt 可标出 MVP、业务验收、培训和上线窗口，具体用户故事由 backlog 排序，团队在短周期内调整。六个月前就给每条用户故事锁死内容和日期，会消除重新排序的空间。{Le Gantt sert à coordonner les dates de recette et de déploiement. Le backlog permet d'ajuster le contenu selon les retours des utilisateurs.}`},
    ]},
    {id: 'cm04-familles', title: '五种方法', fr: 'Cinq familles de méthodes', ref: 'CM04 p. 15–26', blocks: [
      {t: {c: 'ktt', h: ['方法', '适用事实与交付方式', '好处和代价，可以抄写的法语论证'], r: [
        [`{Prédictif / cycle en V} 预测式、V 模型`, `需求完整稳定，合同或法规要求可追溯。先依次完成需求、规格、设计与实现，再用对应层级的测试、确认和验收验证。客户主要在里程碑参与。`, `{Je retiens le cycle en V car les règles sont stables et la recette doit être tracée. Un changement tardif coûterait cher.}`],
        [`{Itératif} 迭代`, `同一部分反复细化。比如对同一录入界面做三个原型，每轮分析、制作、测试并获取反馈。适于前期不确定，又可以请业务按轮评审。`, `{Je prévois deux itérations sur le même parcours. Nous arrêterons le prototypage lorsque les utilisateurs auront validé les étapes de saisie.} 缺退出条件就可能一直修改。`],
        [`{Incrémental} 增量`, `总范围与架构有框架，按价值或优先级交付能够使用、彼此补充的模块。每一增量都测试并能投入使用。如先交申请，再交审批。`, `{Le premier incrément permet déjà de déposer une demande. Le suivant ajoute sa validation. L'architecture commune facilite l'intégration.}`],
        [`{Agile} 敏捷`, `短周期迭代并增量交付。需求会变，客户/PO 能持续排序，团队有足够自主权与能力。backlog、用户故事、持续测试、评审及回顾支持反馈。`, `{La MOA peut arbitrer régulièrement et l'équipe est dédiée. À chaque sprint, nous présentons un incrément utilisable et nous adaptons les priorités.} 若无人决策，优先级失真。`],
        [`{Hybride} 混合`, `不同部分或不同层面有不同约束。可用 V 管迁移、迭代做 UX，也可宏观按合同里程碑、开发用 sprint。必须说明怎么衔接。`, `{Je conserve les jalons contractuels et j'organise le développement en sprints. Au jalon de recette, la MOA valide les incréments livrés.} 会议重复、权力冲突都会加重协调负担。`],
      ]}},
      {p: `**辨析** 迭代问“同一项东西如何越做越准确”，增量问“这次多交付了哪项能用的能力”。三次改好同一界面是迭代，先开放申请，再增加审批是增量，两者都可以出现在同一项目。分批部署（按四个地区上线同一个已验收系统）与分功能交付也要区分，前者直接说明的是 {déploiement par vagues}。`},
    ]},
    {id: 'cm04-choix', title: '怎么有理有据地做选择？', fr: 'Démarche, matrice, critères éliminatoires', ref: 'CM04 p. 32–37', blocks: [
      {p: `依序写五步：① **{contexte}**，谁要什么、有什么合同或法规，② **{exigences}**，是否稳定、完整、改动代价多大，③ **{contraintes organisationnelles}**，MOA 真能投入多久、团队是否专职成熟，④ **{options}**，分别比较开发与管理选择，⑤ **{décision documentée et révisable}**，写明决定、理由、复核节点。其余线索包括产品出错会有多严重、用户多久需要可用成果、预算和期限能否谈判。`},
      {p: `**权重题** 总分 = 各项「权重 × 与条件的适配评分」相加，权重总计 100%。若没有可持续参与的产品负责人，不能指望“团队成熟”的高分自动补上这个先决条件。矩阵用于展示取舍。{La faible disponibilité de la MOA empêche un arbitrage régulier du backlog. Je documente ce critère éliminatoire et je réévalue notre choix si un représentant disponible est nommé.}`},
      {p: `**教材勘误** CM04 p. 35 受监管的信息系统示例中，V 模型为 4,05/5，Agile 列逐项复算为 0,30 × 2 + 0,25 × 1 + 0,25 × 2 + 0,20 × 4 = **2,15/5**，页内印为 1,15。结论仍是此题条件更支持 V 模型。下面校园案例使用另一组权重，两张表不要混算。`},
    ]},
    {id: 'cm04-stages', title: '老师给过的完整选型题', fr: 'Application de gestion des stages', ref: 'CM04 p. 39–42', blocks: [
      {p: `**题干** 大学实习管理应用，法规已确定，MOA 每周只有半天，团队为四名学生，四个月必须交付，并且必须正式验收。先从每个事实推决定：规则稳定、强验收支持 V，每周半天可以集中评审，很难持续排序 backlog，学生有课业冲突，需管理可用性和计划风险。课件给 V **3,55**、混合 **3,45**、Agile **2,40**。V 与轻度混合接近，可论证不同方案。`},
      {ans: {h: '法语参考答', b: [
        {fr: `Je choisis un cycle en V pour la fabrication, car les règles sont stables et la recette est obligatoire. La MOA dispose d'une demi-journée par semaine. Je réserve ce créneau pour les validations. Pour piloter les quatre mois, je prépare un WBS, un Gantt et un RACI pour les quatre étudiants. Les jalons sont la validation des spécifications, la revue à mi-parcours et la recette. Un premier parcours de saisie au deuxième mois peut donner à la MOA un résultat à tester. Pour protéger la date de recette, je vérifie les disponibilités des étudiants et je priorise les exigences indispensables.`},
      ]}},
      {p: `**换一个条件再答一次** 若题干改成“需求未知，但有专职业务代表，每两周都要测试可用功能”，选择敏捷的理由就成立。{Les utilisateurs peuvent tester un incrément toutes les deux semaines. Le représentant métier est disponible pour prioriser le backlog. Je propose donc des sprints courts avec une revue régulière.}`},
    ]},
    {id: 'cm04-cas', title: '三个案例，记住各自能证明什么', fr: 'Cas du cours', ref: 'CM04 p. 44–50', blocks: [
      {t: {c: 'ktf', h: ['课堂案例', '面对的矛盾与选择', '可写进答卷的结论'], r: [
        [`Louvois，军人工资`, `各军种规则异质且变化，但规格被统一冻结，又很晚才整合。课件用它解释项目失败风险。`, `Un déploiement progressif par armée, avec une qualification avant chaque bascule, aurait permis de détecter les écarts plus tôt.`],
        [`Chorus，国家财务系统`, `预算会计规则较稳定，使用套装软件做预测式实施，各部门分批切换，培训不足仍造成困难。`, `Les vagues de déploiement permettent d'adapter la formation avant la vague suivante.`],
        [`COBOL 银行支付后台`, `每项变更并行走一个小 V，保留测试、正式验收和审计记录，管理层用 backlog 和有节奏的发布应对持续到来的变更。`, `La recette du mini-cycle en V coïncide avec la revue et la livraison. La MOA priorise les évolutions et la conformité conserve son droit de veto.`],
      ]}},
      {p: `**最后自测** 拿到一个陌生案例，能否在法语里说出“开发方式、治理方式、两个题干事实、一个代价、一个衔接点”？可用句式：{Cette solution présente un risque de… Pour le limiter, je prévois… Je réexaminerai ce choix lors de…}`},
    ]},
  ],
};
