// CM01 · 项目的基础。来源：《中法对照复习手册》第 7–8 页。
export default {
  id: 'cm01', nav: 'CM01 基础', title: 'CM01 · 项目的基础', fr: 'Les fondamentaux',
  sections: [
    {id: 'cm01-projet', title: '用四个要素证明一个案例是项目', ref: 'CM01 第 21–31 页', blocks: [
      {p: `**中文** 先写项目要解决的需要，再写独特成果、起止条件和有限资源。持续运营与项目的边界尤其重要。例如，建立一个供多个国家使用的订货系统是项目，上线后每天处理订单属于运营。同一家公司完全可以同时开展两类工作。`},
      {p: `**可默写的法语** {Un projet réunit des activités coordonnées pour produire un résultat unique, dans un délai donné et avec des ressources limitées. Ici, le livrable attendu est un système de commande validé par les métiers. Le projet se termine à son acceptation. Le traitement quotidien des commandes relève ensuite de l'exploitation.}`},
      {t: {c: 'ftt', h: ['法语词', '中文意思', '在案例里面写什么'], r: [
        [`Besoin / objectif`, `业务需要／希望实现的目标`, `需要及时看到库存，目标是上线可供销售人员查询的库存系统。`],
        [`Exigence`, `可验证的要求`, `{Une recherche de produit doit aboutir en moins de deux secondes.} 产品查询应在两秒以内返回结果。`],
        [`Livrable`, `能交付、能核验的工作成果`, `{Un prototype validé, un dossier de tests, une application en production.} 原型、测试报告、已上线应用均可。`],
        [`Tâche / phase / jalon`, `要做的动作／一组相关工作／关键确认时点`, `{Exécuter les tests}（动作）、{phase de recette}（阶段）、{recette approuvée}（里程碑）。写里程碑时说清谁依据什么批准。`],
        [`Moyens / délai`, `人力、物料、财力／时限`, `人员能投入多少、外部接口何时可用、客户指定哪天交付。项目临时，成果可以长期使用。`],
      ]}},
    ]},
    {id: 'cm01-triangle', title: '三角约束与仲裁', fr: 'Triangle projet et arbitrage', ref: 'CM01 第 31、39–47、49–53 页', blocks: [
      {p: `课件的三个顶点是 {objectif/qualité}、{moyens}、{délai}。题目问 {Comment arbitrez-vous ?}，要写被固定的约束、仍可改变的变量、谁批准及后果。写“加人”之前要确认人手能解决哪项瓶颈，缩小范围时须保留业务可用性和必要验收。`},
      {p: `**例题** 客户要求提前上线，又不愿增加预算。客户最急的是让买家能联系销售，线上支付可以延期。**作答** {La date et le budget sont imposés. Je propose de livrer le catalogue et le formulaire de contact au premier jalon, puis le paiement en ligne dans un second lot. La MOA valide ce périmètre. Je conserve les tests de la prise de contact avant l'ouverture du site.}`},
      {p: `**为什么课件强调尽早决策？** 启动时不确定性最高，同时能调整方案的空间也最大。项目越往后，设计、开发和测试越多地依赖先前决定，改错成本随之上升。**FR** {Je fais valider tôt le besoin le plus incertain, par exemple au moyen d'un prototype. Une modification tardive imposerait de reprendre la conception, le développement et les tests.}`},
      {p: `**根据约束选做法** {Design to cost} 指按既定成本设计可实现的方案，{time boxing} 指固定时间窗口，按价值安排其中可交付的工作。二者都要具体说明可以调整的范围。课件还提到交付方式与团队组织也会影响生命周期。`},
    ]},
    {id: 'cm01-exigences', title: '从业务需要写出可验收的要求', fr: 'Exigences et recette', ref: 'CM01 第 44–46、74、76–77 页，CM02 第 34–35 页', blocks: [
      {t: {c: 'kft', h: ['类别', '法语案例句', '中文判断'], r: [
        [`{Exigence fonctionnelle}`, `Le système permet au vendeur de rechercher un article par référence.`, `规定系统要让谁做什么。`],
        [`{Exigence non fonctionnelle}`, `La recherche doit afficher le résultat en moins de deux secondes.`, `规定性能、安全性、可用性、兼容性等条件，最好可测。`],
        [`{Critère de recette}（练习示例）`, `Pour une référence présente dans le catalogue, le vendeur retrouve le bon article en moins de deux secondes dans l'environnement convenu.`, `将功能、环境、预期结果和阈值组成可执行的验收检查。`],
      ]}},
      {p: `**谁做什么？** {La MOA exprime le besoin, prépare la recette et accepte la solution après vérification des critères convenus. La MOE traduit le besoin en solution, développe, teste et livre. Le cahier des charges fixe les objectifs, le périmètre et les exigences. La MOA et la MOE s'en servent pour discuter une modification et ses effets.}`},
      {p: `**项目管理与生产** 编写程序、做集成测试是 {activités de production}，制定排期、分析偏差、请客户裁决是 {activités de pilotage}。验证功能在技术上正确，可写 {vérifier le fonctionnement}，判断产品是否满足业务需要，可写 {valider la réponse au besoin}。上线后，维护可分为 {corrective}（修错）、{perfective}（改善性能或功能）、{adaptative}（适应环境变化）。`},
    ]},
    {id: 'cm01-cycle', title: '生命周期、阶段与里程碑', fr: 'Cycle de vie, phases et jalons', ref: 'CM01 第 55–74、78–79 页', blocks: [
      {t: {c: 'ktf', h: ['组织项目的阶段', '阶段末可交出的东西', '可写的法语'], r: [
        [`{Démarrage} 启动`, `明确目标、范围和授权的项目章程`, `La charte de projet formalise les objectifs et autorise le démarrage.`],
        [`{Organisation et préparation} 准备`, `项目管理计划，包括排期、资源、风险与职责`, `Le plan de management précise qui réalise quoi, avec quels moyens et à quelle date.`],
        [`{Exécution du travail} 执行`, `经评审的成果或最终产品`, `L'équipe réalise les lots et la MOA valide les livrables selon les critères convenus.`],
        [`{Clôture} 收尾`, `验收记录、归档与经验总结`, `Je fais constater l'acceptation, j'archive les décisions et je capitalise les enseignements.`],
      ]}},
      {p: `**常见辨析** 软件开发可以按 {analyse des besoins → conception → développement → tests → mise en production} 划分阶段。管理过程则有 {démarrage, planification, exécution, surveillance et maîtrise, clôture} 五组，可以在不同阶段反复用。例如测试阶段内部也要排期、控制缺陷、收尾。**FR** {Une phase produit un ou plusieurs livrables. Les processus de management servent à la piloter. La surveillance et la maîtrise s'exercent pendant l'exécution des travaux.}`},
      {t: {c: 'ktf', h: ['生命周期', '区分这个词的细节', '短法语'], r: [
        [`{Prédictif / cascade} 预测式／瀑布`, `早期明确范围、时间、成本，上一阶段成果成为下一阶段输入。客户反馈太晚有 {effet tunnel}。`, `Les phases s'enchaînent, avec un livrable validé à chaque passage.`],
        [`{Cycle en V} V 模型`, `需求 ↔ 业务验收，规格 ↔ 验证，总体设计 ↔ 集成测试，详细设计 ↔ 单元测试。可预先准备验证证据。`, `Je prépare les tests en regard des spécifications et j'organise la recette avec les utilisateurs.`],
        [`{Itératif} 迭代`, `多次改进同一成果，如前台搜索原型不断修改。螺旋模型每轮辨识目标、分析风险和做原型、开发测试、计划下一轮。`, `Chaque itération affine la solution à partir des résultats de la précédente.`],
        [`{Incrémental} 增量`, `逐次增加互补的可用能力，如先目录、再下单、最后付款。`, `Chaque incrément ajoute une partie utilisable du produit.`],
        [`{Itératif et incrémental} 迭代且增量`, `既从反馈中优化已有功能，又逐次增加能力。Agile 四项价值对应人员互动、可运行成果、客户协作、应对变化。`, `On livre une première version utilisable puis on ajuste et on enrichit le produit avec les utilisateurs.`],
      ]}},
      {p: `**加深记忆** CM01 所用 PMBOK 框架的十个知识领域是 {intégration, contenu, délais, coûts, qualité, ressources humaines, communication, risques, approvisionnements, parties prenantes}。时间紧时，优先练习用其中两三项解释一个决定，如“这次变更影响范围、预算和上线时间，需要客户裁决”。`},
    ]},
  ],
};
