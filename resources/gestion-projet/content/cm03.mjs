// CM03 · 团队、客户与风险。来源：《中法对照复习手册》第 12–14 页。
export default {
  id: 'cm03', nav: 'CM03 团队与风险', title: 'CM03 · 团队、客户与风险', fr: 'Le chef de projet et les risques',
  sections: [
    {id: 'cm03-raci', title: '谁做、谁批准、谁该被问？', fr: 'OBS, RACI, RAPVIC', ref: 'CM03 p. 22–26', blocks: [
      {p: `**中文理解** OBS（Organizational Breakdown Structure）画出团队的层级或职能关系。WBS/OT 分解项目的工作。把 WBS 的工作包放在行，把角色放在列，就能用 RACI 标清每项工作的责任。课程要求每项工作只有一个 A，可以有多位 R。例如两位开发者一起实施，也要有一个人对是否通过负责。`},
      {t: {c: 'vtt', h: ['字母', '法语与中文', '判断问题'], r: [
        ['R', `{Réalise}，实际执行`, `{Qui fait le travail ?}`],
        ['A', `{Approuve}，批准并对结果负责`, `{Qui répond du résultat ?} 一个 A`],
        ['C', `{Consulté}，决策或行动前听取意见`, `{De qui faut-il recueillir l'avis ?}`],
        ['I', `{Informé}，接收决定、进度或结果`, `{Qui doit recevoir l'information ?}`],
      ]}},
      {p: `**自拟例题** 新系统业务验收。用户代表执行测试（R），经授权的 MOA 代表批准验收（A），技术团队解释异常（C），运营负责人获知结果（I）。{Les utilisateurs réalisent les tests. Le représentant de la MOA approuve la recette. L'équipe technique est consultée en cas d'anomalie. Le responsable d'exploitation est informé du résultat.}`},
      {p: `**多服务商时的扩展** RAPVIC 中，R = {réalise}，A = {assiste}，P = {pilote}，V = {valide}，I = {informé}，C = {consulté}。注意这里的 A 指协助。每项只有一名 P 协调、一名 V 批准。{Je distingue la personne qui coordonne les travaux de celle qui les valide.}`},
      {p: `另见课堂笔记的 [责任矩阵怎么读](#n-raci)。`, own: true},
    ]},
    {id: 'cm03-spheres', title: '管理者为什么要处理四类问题？', fr: 'Les quatre sphères', ref: 'CM03 p. 16–23, 28–43', blocks: [
      {t: {c: 'ktf', h: ['维度', '拿题目中的什么事实举证', '可写的法语'], r: [
        [`{Objectifs et contraintes} 项目目标与约束`, `范围、计划、质量、变更或资源有冲突`, `Je chiffre l'effet de la modification sur le délai, le coût et la qualité avant de demander un arbitrage.`],
        [`{Parties prenantes} 干系人`, `客户、业务、技术、用户或供应商期待不同`, `Je clarifie les attentes avec la MOA et je formalise la décision.`],
        [`{Équipe} 团队`, `能力缺口、负荷、冲突、人员可用性`, `Je vérifie les disponibilités, je répartis les tâches et je prévois une formation ciblée.`],
        [`{Dimension personnelle} 管理者本人`, `紧张、沟通、倾听、把任务交给别人`, `J'écoute les deux personnes, puis je clarifie l'objectif commun et leurs responsabilités.`],
      ]}},
      {p: `管理团队包括确认人手是否到位（{constituer}）、明确职责技能与汇报关系（{planifier}）、反馈绩效与解决问题（{diriger}）、培训与改善合作（{développer}）。纵向负责人（{manager hiérarchique}）有直接职权，可依靠职位、奖励或约束。横向经理（{manager transversal}）组织多个部门完成共同目标，往往无直接行政权，矩阵组织还会有双重管理，要依靠专业可信度、沟通并协商资源。能力中心负责人（{centre de compétences}）对本专业人员可有行政人事权，同时跨项目配置专长。`},
      {p: `**案例写法** 两个部门同时需要同一名工程师。{Je vérifie sa disponibilité avec son responsable hiérarchique. Je compare les conséquences d'un décalage sur les deux projets. Si les priorités restent incompatibles, je demande un arbitrage à l'instance compétente.} 这里要指出谁能调配人手、延误影响什么、谁有权裁决。`},
    ]},
    {id: 'cm03-conseil', title: '客户坚持一个行不通的方案', fr: 'Relation MOA–MOE et devoir de conseil', ref: 'CM03 p. 28–37', blocks: [
      {p: `MOA 表达业务需求并验收，MOE 组织技术实现、保证实现质量。客户只说「界面要简单」，经过多次转述，开发人员可能交付复杂界面。这就是课程的 {syndrome du balancier}。安排用户演示，用典型任务明确「简单」的含义，在记录中确认判断标准。定期向客户报告进度，请真实用户参与设计和验收，有助于他们愿意采用系统。`},
      {p: `**课件案例** 客户指定的 no-code 工具无法承载 500 人同时在线，又缺两项关键功能。按顺序答：书面告警（{alerter par écrit}），给出事实与可行替代方案（{argumenter, proposer des alternatives}），让客户知情决定并留痕（{faire décider et tracer}），遇到客观上无法实现的目标，重谈范围或退出该项承诺。若自家产品也有缺陷，比较方案时明列限制。`},
      {p: `**考场短答** {J'alerte la MOA par écrit. L'outil demandé ne supporte pas les 500 utilisateurs simultanés prévus et ne couvre pas deux exigences critiques. Je présente deux solutions avec leur coût et leurs limites. Je demande une décision écrite. Si l'objectif reste techniquement impossible, je renégocie le périmètre ou les moyens.}`},
    ]},
    {id: 'cm03-motivation', title: '怎么解释团队动力？', fr: 'Herzberg, Maslow, Goleman', ref: 'CM03 p. 44–54', blocks: [
      {t: {c: 'ktf', h: ['模型', '中文理解', '案例用法语'], r: [
        [`Herzberg 双因素`, `工资、环境、安全、管理质量属于 {facteurs d'hygiène}，改善它们可减少不满。工作有意义、自主权、认可与成长属于 {facteurs de motivation}。一个人可以喜欢任务，同时对加班强烈不满。`, `Je corrige d'abord la surcharge. Pour renforcer la motivation, je confie ensuite au développeur la responsabilité d'un module et je reconnais son travail.`],
        [`Maslow 需要层次`, `生理 {besoins physiologiques}、安全 {sécurité}、归属 {appartenance}、尊重 {estime}、自我实现 {accomplissement}。例：收入足以生活、稳定环境、融入小组、成果受认可、独立解决难题。`, `Un nouveau membre peut avoir besoin de s'intégrer. Je lui attribue un binôme et je l'associe aux réunions de l'équipe.`],
        [`Goleman 情绪智力`, `{conscience de soi}、{maîtrise de soi}、{motivation}、{empathie}、{aptitudes sociales}。能够识别和调节情绪，处理冲突。`, `J'écoute les difficultés de chacun avant de réagir. Je reformule le désaccord et je recherche une solution avec l'équipe.`],
      ]}},
      {p: `对机械重复的任务，课件提到外在激励 {récompenses extrinsèques}，对需要探索的任务，强调内在动力 {récompenses intrinsèques}。领导力体现在分享愿景、影响团队。可以授权、认可成果、提出 SMART 目标（{spécifique, mesurable, atteignable, réaliste, temporellement défini}）。案例里要说明你会授权谁、让他完成什么、如何判断完成。`},
    ]},
    {id: 'cm03-risques', title: '风险题从哪里开始写？', fr: 'Registre, criticité, plan de prévention', ref: 'CM03 p. 55–67', blocks: [
      {p: `四步是 {identifier → évaluer → définir les réponses → suivre et réévaluer}。先把一条风险写成因果句。{Comme [cause], il est possible que [événement futur]. Cela pourrait [conséquence sur le délai, le coût, la qualité ou les utilisateurs].} 供货商还没给出接口文档属于现状，若文档继续延期，联调可能错过窗口，这才是未来事件，上线推迟是影响。技术、人、组织和外部环境都是风险来源。`},
      {t: {c: 'ktf', h: ['工具', '用中文判断', '法语'], r: [
        [`SWOT / FFOM`, `从整体看项目，内部正/负是优势/弱点，外部正/负是机会/威胁`, `Les forces et les faiblesses sont internes. Les opportunités et les menaces sont externes.`],
        [`{Matrice des risques}`, `按概率和严重性排出风险的处理先后`, `La criticité est le produit de la probabilité et de la gravité.`],
        [`{Registre et plan de prévention}`, `逐项记录工作包、事件、原因、概率、严重性、预防行动、责任人，说明如何复核`, `J'associe chaque action à un responsable et je réévalue le risque au prochain jalon.`],
      ]}},
      {p: `**评分尺度** CM03 p. 63 是 5×5 示例。2025 年 BÉCAR 题给概率和严重性各 1–4，按题面得到 1–16 的乘积。例如 P = 3、G = 4 得 12。数字要有事实支持，若是个人估计，主动标明假设。乘积相同的两个风险，也可因一个会影响硬性上线日期而有不同优先级。`},
      {p: `**自拟完整答案** {Le fournisseur doit encore transmettre la documentation de l'interface. S'il la livre en retard, les tests d'intégration risquent de dépasser la date prévue. J'estime la probabilité à 3/4 et la gravité à 4/4, soit une criticité de 12/16. Le responsable intégration organise un essai avec le fournisseur avant la recette. En cas de retard, il utilise un simulateur pour poursuivre les tests internes.} 提前联测有助于发现问题并减小其发生概率，备用模拟器用于减少等待带来的影响，最终仍须验证真实接口。`},
      {t: {c: 'ktf', h: ['威胁策略', '具体动作', '简短法语'], r: [
        [`{Éliminer / éviter} 规避`, `改方案，消除引发这条具体风险的条件`, `Nous choisissons une solution qui supprime cette dépendance.`],
        [`{Réduire la probabilité} 降低发生概率`, `提前试验、培训、选择更可靠的供应商`, `Nous réalisons un prototype avant de généraliser la solution.`],
        [`{Réduire l'impact} 降低后果`, `备用系统、回退计划、拆小上线范围`, `Nous prévoyons un retour arrière pour limiter la durée de l'interruption.`],
        [`{Transférer} 转移约定的部分责任`, `明确分给能承担的服务商，并保留接口监督`, `Un prestataire spécialisé prend en charge cette prestation avec un engagement contractuel.`],
        [`{Assumer / accepter} 接受`, `明确接受及触发条件，主动接受可预留时间、资金或人员`, `Nous acceptons ce risque et nous constituons une réserve de temps.`],
      ]}},
      {p: `机会也有四种策略：{exploiter}（主动落实机会，如排定一名已可借用的专家）、{améliorer}（增加成功概率或收益，如增加资源争取提前完成）、{partager}（与合作伙伴共同把握机会）、{accepter}（机会出现时利用）。记忆句：{Pour une menace, je cherche à réduire la probabilité ou les conséquences. Pour une opportunité, je cherche à augmenter les chances de succès ou le bénéfice attendu.}`},
      {p: `另见课堂笔记的 [风险登记册](#n-registre)、[5×5 矩阵](#n-criticite) 和 [威胁与机会的策略](#n-reponses)。`, own: true},
    ]},
  ],
};
