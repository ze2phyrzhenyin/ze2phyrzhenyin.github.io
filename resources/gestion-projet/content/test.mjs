// 30 分钟闭卷自测与参考答案。来源：《中法对照复习手册》第 17–18 页。
export default {
  id: 'test', nav: '30 分钟自测', title: '30 分钟闭卷自测', fr: `Épreuve d'entraînement`,
  sections: [
    {id: 't-sujet', title: '题干', fr: 'Sujet', blocks: [
      {p: `**自编，30 分钟，先遮住后面的答案。** 下面用你熟悉的瓷砖网站做一份新题。所有数量、时间和角色均为练习设定。目的是把课堂方法迁移到陌生案例。`},
      {fr: `Une entreprise de carrelage souhaite recevoir des demandes de devis avant un salon qui aura lieu dans quatre semaines. Le catalogue complet pourra être publié plus tard. La responsable commerciale est disponible chaque vendredi après-midi. Un prestataire gère le catalogue. Son format d'export n'a pas encore été confirmé. Le client exige une recette avant l'ouverture du site.`,
        p: `瓷砖企业要在四周后的展会前通过网站收到询价，完整目录可以晚些发布。销售负责人每周五下午有空，目录由第三方管理，导出格式待确认。上线前必须由客户验收。`},
      {t: {c: 'ft', h: ['{Question}', '你要在纸上交付什么'], r: [
        [`1 · 6 min. Que livrez-vous en premier ? Comment pilotez-vous le projet ?`, `法语写四句，区分产品怎么交付、项目怎么管理。指出一个利益相关方及一个验收条件。`],
        [`2 · 8 min. Calculez la durée minimale, le chemin critique et la marge totale de B.`, `工作日从 0 起算。A 需求确认 2 天，B 表单样式 3 天、C 邮件配置 4 天，二者均依赖 A，D 端到端验收 2 天，同时依赖 B 和 C。资源可并行。`],
        [`3 · 6 min. Évaluez le risque lié au catalogue. Proposez une prévention et un plan de secours.`, `概率与严重度各按 1–4 分，自选并解释。写出原因、事件、后果、负责人及启动备用方案的信号。`],
        [`4 · 5 min. Comparez la marge en régie et au forfait.`, `CJM 为 400 €，报价 650 €/人日，估算 8 人日，实际 10 人日。固定总价是 5 200 €。假设按日合同实际 10 天均可计费。`],
        [`5 · 5 min. Distinguez le PBS, le WBS et le RACI à partir d'un même livrable.`, `用“询价表单”各写一句。给“表单业务验收”这一行分配一个 A。`],
      ]}},
    ]},
    {id: 't-phrases', title: '别看答案，先说这五句', blocks: [
      {l: [
        `{Je livre d'abord … parce que …} 我先交付什么，为什么？`,
        `{La tâche D ne peut commencer qu'après …} 为什么不能把两条并行支线的工期相加？`,
        `{Si … n'est pas confirmé avant …, je …} 目录仍无结果时，怎样保住展会目标？`,
        `{Le risque de dépassement est supporté par …} 哪一方承担多出的工作量？`,
        `{La MOA valide le résultat lorsque …} 什么结果足以让客户签字？`,
      ], o: true},
    ]},
    {id: 't-corrige', title: '自测参考答案', fr: 'Corrigé indicatif', blocks: [
      {ans: {h: '1 先交付什么，如何验收', b: [
        {fr: `Je choisis une fabrication incrémentale. Le premier lot permet au visiteur d'envoyer une demande de devis, car le salon impose une date fixe. Pour le pilotage, je prévois une revue avec la responsable commerciale chaque vendredi et un jalon de recette avant le salon. La MOA accepte le lot lorsqu'une demande test arrive dans la boîte prévue avec les coordonnées du prospect et la référence demandée.`,
          p: `第一版从访客填写到销售收到邮件，形成一条完整可用的业务流程。第二版再扩充目录。客户每周可参加评审，项目经理用评审和验收节点跟踪四周期限。若写“混合模式”，也要交代哪部分按批交付，哪部分由里程碑管控。`},
      ]}},
      {ans: {h: '2 算工期，写出理由', b: [
        {p: `A 为 0–2，B 为 2–5，C 为 2–6。D 要等两条支线，故在第 6 天开始，第 8 天结束。倒推时 D 最迟第 6 天开始，B 最迟第 3 天开始。B 总时差 = 3 − 2 = 1 天。A、C、D 总时差为零。`},
        {fr: `La durée minimale est de huit jours ouvrés. Le chemin critique est A–C–D. B dispose d'une marge totale d'un jour. Si C prend un jour de retard sans action corrective, la fin du projet passe au jour 9.`},
      ]}},
      {ans: {h: '3 风险应对要对准具体后果', b: [
        {fr: `Le format d'export reste inconnu. J'estime la probabilité à 3/4. Comme le devis peut fonctionner sans catalogue complet, je retiens une gravité de 2/4 pour l'objectif du salon, soit une criticité de 6. Le chef de projet demande un échantillon au prestataire dès le lancement et fait tester l'import. Si l'échantillon manque à la fin de la première semaine, la MOA valide une sélection de références saisies manuellement pour le salon.`,
          p: `重要的是给严重度指定参照物。“整个目录上线”受到的影响可能很大，但第一阶段目标只是“能收到询价”。索取样本降低接口不兼容的概率，手工录入首批型号限制延期造成的影响。一周是本答案为触发备用方案设定的时限。`},
      ]}},
      {ans: {h: '4 同样多做两天，两份合同结果不同', b: [
        {t: {c: 'kvvf', h: ['合同', '预计毛利（8 人日）', '实际毛利（10 人日）', '法语解释'], r: [
          [`{Régie} 按日`, '(650 − 400) × 8 = 2 000 €', '(650 − 400) × 10 = 2 500 €', `Le client paie les dix jours facturables.`],
          [`{Forfait} 固定总价`, '5 200 − 400 × 8 = 2 000 €', '5 200 − 400 × 10 = 1 200 €', `Le prix reste fixé à 5 200 €. Le prestataire absorbe 800 € de coût supplémentaire.`],
        ]}},
      ]}},
      {ans: {h: '5 从同一份交付物分辨三个工具', b: [
        {p: `**PBS** {Le formulaire de demande de devis est un composant du site.} 写产品有什么。**WBS** {Concevoir le formulaire, le développer et tester son envoi sont des lots ou des tâches.} 写要干哪些工作。**RACI** {Pour la recette métier du formulaire, le commercial référent réalise le test (R) et la responsable commerciale approuve le résultat (A).} 给具体活动分配角色，一项活动只有一个 A。`},
      ]}},
      {ask: {h: '闭卷验收', p: `重新做第 2、4 题时，把 4 天改成 5 天，把实际工时改成 11 人日。你应得到工期 9 天、B 时差 2 天、按日实际毛利 2 750 €、固定总价实际毛利 800 €。若数字算对，再用法语解释数字为什么变了。`}},
    ]},
  ],
};
