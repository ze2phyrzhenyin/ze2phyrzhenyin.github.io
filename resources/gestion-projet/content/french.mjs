// 考场法语。来源：《中法对照复习手册》第 19 页。
export default {
  id: 'french', nav: '考场法语', title: '考场法语', fr: 'Écrire sans chercher ses mots',
  sections: [
    {id: 'f-verbes', title: '题目里的动词', blocks: [
      {t: {c: 'ftf', h: [`{Quand l'énoncé demande…}`, '中文要做什么', '可以直接起笔'], r: [
        [`Définissez / caractérisez`, `下定义，指出可识别的特征`, `Un projet se caractérise par un objectif précis, une durée limitée et des moyens donnés.`],
        [`Distinguez / comparez`, `用相同维度比较，写清区别`, `La charge s'exprime en jours-personnes. La durée dépend aussi de la disponibilité des ressources.`],
        [`Justifiez / argumentez`, `引用一个题干事实，解释为什么支持你的判断`, `Le client n'est disponible que le vendredi. Je réserve donc ce créneau à la validation des livrables.`],
        [`Faites une hypothèse`, `补一个会改变判断的信息，说明如何核验`, `Je suppose que les deux tâches peuvent être réalisées en parallèle. Je vérifie la disponibilité des deux personnes.`],
        [`Arbitrez / proposez`, `指出固定约束、可调整的内容及决策人`, `Pour tenir la date, je propose de reporter ce lot. Je chiffre l'impact et je fais valider le choix par la MOA.`],
        [`Évaluez / hiérarchisez`, `写尺度、评分与理由，找出优先处理项`, `Je retiens une gravité de 4 car une panne empêcherait la prise de commande.`],
        [`Élaborez un plan`, `落实到动作、负责人、日期或触发条件`, `Le responsable métier teste le parcours avant la recette. Si le test échoue, la MOE corrige l'anomalie et organise un nouvel essai.`],
        [`Calculez / interprétez`, `列式、单位、数值，然后解释对项目的影响`, `Le retard dépasse la marge de deux jours. Sans action corrective, le jalon sera donc décalé de deux jours.`],
      ]}},
    ]},
    {id: 'f-mots', title: '十二个容易卡住的词', blocks: [
      {terms: {h: ['{Français}', '在这门课里怎么理解'], r: [
        [`la recette`, `业务验收`],
        [`un arbitrage`, `约束冲突时作取舍、裁决`],
        [`un jalon`, `关键节点，常伴随验证或批准`],
        [`une échéance`, `到期日、最后期限`],
        [`la charge`, `对一项工作投入的劳动量`],
        [`la durée`, `这项工作跨越的时间`],
        [`le périmètre`, `本项目涵盖的范围`],
        [`un livrable`, `能交付、能验证的成果`],
        [`un écart`, `实际或预测与基准的偏差`],
        [`un aléa`, `可能改变计划的不确定因素`],
        [`une marge`, `视上下文是工期余量或毛利`],
        [`la bascule`, `切换至新系统或新版本`],
      ]}},
      {p: `**交卷前最后一分钟** 圈出来的题干条件有没有进入答案？公式有没有单位？风险分数与矩阵格是否一致？写了 {on} 但不清楚谁执行时，改成 {la MOA, la MOE, le chef de projet} 或具体业务角色。`},
    ]},
  ],
};
