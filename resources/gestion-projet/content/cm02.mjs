// CM02 · 角色、排期与预算。来源：《中法对照复习手册》第 9–11 页。
export default {
  id: 'cm02', nav: 'CM02 排期与预算', title: 'CM02 · 角色、排期与预算', fr: 'Acteurs, délais et coûts',
  sections: [
    {id: 'cm02-acteurs', title: '找全利益相关者，分清谁能决定', ref: 'CM02 第 9–22 页', blocks: [
      {t: {c: 'ktf', h: ['角色', '职责和风险', '可直接写的法语'], r: [
        [`{Sponsor / direction} 发起人或管理层`, `支持目标、授权和资源，跨部门分歧无人裁决会拖延。`, `Le sponsor débloque les moyens et tranche les arbitrages qui dépassent le chef de projet.`],
        [`{MOA / AMOA} 业务委托方／业务方支持`, `MOA 表达及排序需求、组织验收，AMOA 可帮助业务澄清、写规格、准备验收。`, `La MOA fixe les priorités métier et prononce la recette. L'AMOA l'aide à formaliser les besoins.`],
        [`{MOE / CP MOE} 实施方／实施项目经理`, `组织人员、设计、开发、测试并交付。可为内部团队或外包商。`, `La MOE propose une solution réalisable. Son chef de projet planifie les travaux et signale les écarts.`],
        [`{Métiers / utilisateurs} 业务部门／使用者`, `提供实际用例，试用成果，反馈问题，忽略可能导致上线后无人采用。`, `Je désigne des utilisateurs référents pour essayer le produit et valider les parcours métier.`],
        [`{DSI / RSSI / exploitation} 信息部门／安全负责人／运维`, `架构集成、安全以及上线后的运维各有负责人。`, `J'associe le RSSI avant la mise en production et l'exploitation dès la préparation du déploiement.`],
        [`{Acteurs indirects} 间接受影响者`, `查“谁收到输出或依赖接口”，如不用 CRM 却使用销售数据的财务。`, `J'identifie aussi les services qui reçoivent les données en aval, puis je teste leurs interfaces.`],
      ]}},
      {p: `**原课案例** 更换销售 CRM 时，销售人员觉得软件能用，财务却无法按预期使用月末导出文件。解决方式是查清依赖关系，让财务核对客户代码、折扣算法和导出格式，并纳入端到端验收。**FR** {La comptabilité reçoit l'export mensuel. Je l'intègre au recensement des parties prenantes et à la recette d'un export réel avant la bascule.}`},
      {p: `**两个委员会** {Comité de projet} 处理日常进度、障碍、行动负责人和短期协调，{comité de pilotage (COPIL)} 在月度或里程碑审视重大风险，裁决预算、范围和大日程。**FR** {L'équipe traite le blocage technique en comité de projet. Si le décalage menace la date contractuelle, je présente au COPIL deux options chiffrées pour décision.}`},
      {p: `**沟通题** {Qui reçoit quelle information, quand, par quel canal et pour quelle décision ?} 给管理层讲成本、价值、偏差和待裁决选项，给业务部门讲流程、验收及培训，给技术团队讲依赖、任务、接口。要求对方复述重要约定，留存书面决定，分歧尽早升级。`},
    ]},
    {id: 'cm02-hypotheses', title: '按课件四步把“合理假设”变成管理措施', ref: 'CM02 第 25–31、71–75 页', blocks: [
      {p: `{Formuler → mesurer → suivre → ajuster.} 明确写出假设、负责人和日期，给它一到两个指标及阈值，定期核验，若被事实推翻则重排工期、资源或任务先后，得到确认则固定计划。假设是此刻用于推理的前提，可验证，风险是未来可能发生并影响项目的不确定事件。`},
      {p: `**课件例及法语作答** {Je fais l'hypothèse que le client fournit les prérequis sous trois semaines. Le chef de projet suit chaque semaine le délai moyen de livraison et le pourcentage des livraisons à l'heure. Si deux livraisons prennent cinq semaines, je révise l'hypothèse, je mesure l'impact sur le chemin critique et je renégocie le jalon concerné.}`},
      {p: `**另一道可算的题** 专家只能以 50% 的时间连续参加两周，假设每周五个工作日，验证工作可获得 5 人日。若工作量是 10 人日，需要更长的日历时间或额外可用且胜任的人员。**FR** {L'expert est disponible à mi-temps pendant dix jours ouvrés, soit cinq jours-personnes. Je vérifie que cette capacité couvre la charge de validation. Sinon j'ajuste la ressource ou l'échéance.}`},
      {p: `**进度监控** 定期确定 {prévu / réalisé / reste à faire}，比较计划与实际，说明偏差影响和纠偏后预计完工日。Gantt 显示各工作条带和完成度，{diagramme temps-temps} 记录历次检查时对各里程碑日期的预测，可看出同一日期是否连续后移。每个纠偏动作应有负责人和期限。`},
    ]},
    {id: 'cm02-wbs', title: '从需求到可以排期的工作', fr: 'PBS, WBS, estimation', ref: 'CM02 第 34–50 页', blocks: [
      {t: {c: 'ktt', h: ['工具', '工作方式', '食堂订餐系统例，改编自第 40–41 页'], r: [
        [`{Cahier des charges} 需求说明书`, `由 MOA 通常提供，明确范围、目标、功能及管理要求，也是沟通和招标依据。`, `学生用手机选餐、付款、到柜台取餐。`],
        [`{PBS / arborescence produit} 产品分解`, `树根为最终产品，子项为可交付组件，问“交什么”。`, `Front-office：界面、支付模块，back-office：菜单与库存、订单看板。`],
        [`{WBS / OT / SDP} 工作分解`, `树根为项目，覆盖 100% 工作，各分支不重叠，含管理、集成、测试、验收与部署。叶节点可分配、估算、检查。`, `{Développer l'interface, intégrer le paiement, tester le parcours, planifier et suivre le projet, organiser la recette.}`],
      ]}},
      {p: `**法语答句** {Le PBS décompose le produit en livrables. Pour construire le WBS, j'identifie les travaux nécessaires à chaque livrable, puis j'ajoute les travaux transverses de pilotage et de recette. Je vérifie que tout le travail est couvert une seule fois.}`},
      {p: `**估算工期** 可用 {jugement d'expert}（识别个人偏差，可借 Delphi 综合专家意见）、{estimation analogique}（参考相似项目实绩）、{estimation paramétrique}（单位产能 × 数量等模型）、{estimation à trois points} 或 {planning poker}（团队讨论差异）。资源分人力、物料和财力。10 人日是 {charge}，实际将占多少工作日是 {durée}，需看可用率、依赖和可并行的程度。`},
      {p: `**三点估算** DE = (DO + 4 × DPP + DP) / 6。DO = {optimiste}，DPP = {la plus probable}，DP = {pessimiste}。练习：最乐观 2 天、最可能 5 天、悲观 14 天，则 (2 + 4 × 5 + 14) / 6 = 6 天。**FR** {La durée estimée est de six jours. Je retiens cette valeur pour le planning et je vérifie l'estimation lorsque les conditions techniques sont connues.}`},
    ]},
    {id: 'cm02-pert', title: 'PERT 必做题', fr: 'Construire et vérifier un chemin critique', ref: 'CM02 第 51–62 页', blocks: [
      {p: `**课件画法** 每个节点代表事件 {étape}，每条实线箭头代表有时长的任务 {tâche}。虚线箭头 {tâche fictive} 用时为 0，只表达依赖。求最早日期从左往右，多条前置汇入同一点时取最大值，最晚日期从终点往左，当一个任务影响多个后续时取最小值。`},
      {p: `**宣传册原题（第 54–59 页）** 以第 0 天为起点，假设资源不限制并行，D 需 A 和 C 全部完成。`},
      {t: {c: 'ktvvv', h: ['任务', '前置／天数', '最早开始→完成', '最迟开始→完成', '总时差／自由时差'], r: [
        ['A 选择印刷商', '无／3', '0→3', '4→7', '4／4'],
        ['B 撰写内容', '无／5', '0→5', '0→5', '0／0'],
        ['C 排版', 'B／2', '5→7', '5→7', '0／0'],
        ['D 印刷', 'A、C／1', '7→8', '7→8', '0／0'],
      ]}},
      {pert: {cap: `节点依次标最早日与最迟日。虚任务耗时为零，只用于表示 D 同时等待 A 和 C。`}},
      {p: `**手算步骤** 先推 B→C 在第 7 天完成，A 在第 3 天完成，D 的最早开始日 = max(3, 7) = 7，所以第 8 天结束。反推 D 须在第 7 天开始，故 A 最迟在第 7 天完成、在第 4 天开始。关键路径 B→C→D 为 5 + 2 + 1 = 8 天。第 56 页文字把 B+C 写成 10，由题表和接下来的图可核为 7。`},
      {p: `**时差词义** {marge totale} = 最迟开始 − 最早开始（或最迟完成 − 最早完成），用掉它仍不推迟项目完工，{marge libre} 是在不推迟任何紧后任务最早开始的情况下可延迟的量，对本课这类完成—开始关系等于“最早的紧后开始 − 本任务最早完成”。课件第 59 页的虚线捷径适用于它画出的宣传册例题，换图用定义和数值更稳。`},
      {p: `**法语得分句** {Le chemin critique est B–C–D. Le projet dure huit jours. La tâche A dispose de quatre jours de marge. Si elle prend deux jours de plus, la date de fin reste inchangée. Si C prend deux jours de plus, la fin passe du jour 8 au jour 10, à ressources et dépendances identiques.}`},
      {p: `**第二题，苹果派（第 61–70 页）** 烤箱预热 E 15 分钟和面皮准备 A+B 12 分钟可以同时进行，故预烤 F 最早第 15 分钟开始，10 分钟后结束。削切苹果 C+D 为 20 分钟，铺苹果 G 须同时等 D 和 F，于第 25 分钟开始，5 分钟后结束，H 和 I 各 1 分钟，可并行，之后 J 烤 25 分钟、K 冷却 15 分钟，合计 71 分钟。两条关键路径都是 E–F–G 开头，经 H 或 I，最后都是 J–K。课件第 62 页把 C 的总时差写为 7，按第 61 页的任务表反推，D 最迟第 20 分钟开始，C 最迟第 5 分钟开始，故 C 的总时差为 5 分钟、自由时差为 0。`},
      {p: `**为什么有时算出 83 分钟？** PERT 的 71 分钟基于可并作的任务有资源执行。Gantt 用真实日历安排任务，可以表示休息日、人员占用、里程碑和实际进度。课件安排同一人先后处理重叠动作，总时长变为 83 分钟，增加 David 分担后，图中方案恢复为 71 分钟。**FR** {Le PERT donne une durée théorique de 71 minutes. Le Gantt révèle un conflit d'affectation. En décalant les travaux d'une seule personne, on obtient 83 minutes. Une seconde ressource permet de retrouver les 71 minutes prévues.}`},
    ]},
    {id: 'cm02-couts', title: '日成本、日售价与两种合同', fr: 'CJM, TJM, régie, forfait', ref: 'CM02 第 76–82 页', blocks: [
      {p: `**概念** {CJM, coût journalier moyen} 是企业为一个生产日承担的全成本，可按年度总成本除以生产性工作天数。包括工资及负担、带薪非工作时段及非计费时间的分摊、运行和结构费用。{TJM / prix de vente journalier} 是客户支付的日售价。课件第 79 页的初级／有经验／资深员工示例日成本依次为 460、580、740 欧元，属于课内示例。`},
      {t: {c: 'ktt', h: ['合同', '收入、利润额', '谁承受多花工日的影响？'], r: [
        [`{En régie / engagement de moyens} 按日`, `{Revenu = prix journalier × jours facturés.} 同一人相同成本且所用工日均计费时，{marge = (prix journalier − CJM) × jours}。`, `在课件简化模型中，额外可计费工日增加客户支出。客户需跟踪消耗和工作成果。`],
        [`{Au forfait / engagement de résultat} 固定价`, `{Revenu = prix forfaitaire. Marge = prix convenu − coûts réels.}`, `对已约定的范围，多用工日增加实施方成本。应明确范围、验收标准和变更审批。`],
      ]}},
      {p: `**课件例演算** 固定价 100 000 €，预估 100 人日、400 €/人日。预计成本 40 000 €，预计利润额 60 000 €。练习变体：若同一范围实际花 120 人日，成本变为 48 000 €，利润额变为 52 000 €，减少 8 000 €。**FR** {Au forfait, le chiffre d'affaires reste fixé à 100 000 €. Les vingt jours supplémentaires coûtent 8 000 € au prestataire et réduisent d'autant sa marge.}`},
      {p: `**常见百分比坑** 题目要 {marge en euros} 就用售价减成本。若问百分比，先写分母：毛利占销售额 {marge / prix de vente}，成本加价比例 {marge / coût}。例：CJM 580 €，售价 700 €，每日毛利 120 €，占售价 17.1%，相当于成本的 20.7%。第 80 页文字把售价 600–720 € 泛写为毛利率 15–25%，按 580 € 成本逐端重算，毛利占售价分别约 3.3% 和 19.4%。遇到给定数字要展示自己的算式。`},
    ]},
  ],
};
