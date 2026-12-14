// Source: ~/Downloads/huawei/眼科博士_*_2026-12-14 (执行报告、导师与项目详细档案、申请材料与联系工具包、跟踪表、来源 CSV).
// Chinese is the source language. en/fr live in i18n/data.{en,fr}.json with the same shape (check with check-i18n.mjs).
// Text fields only are translated; ids, urls, emails, dates, src lists and numbers stay identical.

const s = text => text.split(/\s+/).filter(Boolean);

export default {
  lang: 'zh',
  title: '眼科博士申请',
  docTitle: '眼科博士申请：导师、项目与截止日期',
  description: '新西兰 11 条导师路线，英国、澳大利亚、德国、美国 9 个项目；截止日期、资金条件、联系渠道和联系前要读的论文。研究日 2026-12-14。',
  meta: [
    '研究日 2026 年 12 月 14 日',
    '按华中科技大学眼科学硕士在读的情况整理',
    '名单上的人都还没有联系过'
  ],
  unknowns: '学硕还是专硕、毕业时间、成绩、英语、科研产出、统计和编程水平都还没填。所以这里只写在什么条件下合适，不估录取概率。',

  findings: [
    { title: 'Jay South 公开欢迎咨询', text: '奥克兰 Jay South 的官方指导页写明欢迎弱视、双眼视、儿童筛查、神经性视损、视觉康复和眼健康服务方向的研究生咨询，本人有博士指导资格。2027/28 有没有名额和资金，页面没写。', src: s('R2ROOT10'), route: 'NZ2-05' },
    { title: '爱丁堡五个课题 1 月 11 日截止', text: 'Precision Medicine 有遗传性视网膜病、眼微血管与脑小血管病、青光眼机制等带题目的眼科交叉课题。国际生可以竞争资助，入选者免国际学费差额。五个课题共用一个资助池，一份申请最多选三个。', src: s('R2ROOT11 R2ROOT12 R2ROOT13 R2ROOT14'), timeline: 'edinburgh' },
    { title: '硕士里的研究部分要拿材料证明', text: '学校看不出「眼科硕士」做了多少独立研究。奥塔哥写明研究部分的工作量和成绩要求，奥克兰要求实质研究经历。专硕不用先排除，也不能自己认定合格：先做研究证据包，再请学校判断。', src: s('R2ROOT01 R2ROOT05'), section: 'materials' },
    { title: '2027 和 2028 分开准备', text: '奥克兰 UoADS 2027 年 2 月、5 月、8 月三轮，对应不同的入学月；正式递交后九个月内必须入学。想 2028 年入学，现在可以联系导师，正式申请等到对应的轮次。', src: s('R2ROOT02 R2ROOT06'), timeline: 'uoads-feb' }
  ],

  tiers: [
    { k: 'A', name: '具体开放课题', meaning: '公开项目、招募时间或申请入口可以核实', next: '本人资格、项目匹配、资助竞争、材料是否齐全' },
    { k: 'B', name: '可以联系，需要核实', meaning: '有指导意向、具体研究或可靠的联系入口，还没有完整的岗位证据', next: '收不收人、有没有经费、主导师和注册单位' },
    { k: 'C', name: '方向线索', meaning: '能证明团队在做这个方向，不能证明正在招博士', next: '等正式招募，或按允许的渠道确认' },
    { k: 'D', name: '历史或已关闭', meaning: '已过截止、旧项目、招募已结束', next: '只用来追踪团队后续' },
    { k: 'E', name: '未核实', meaning: '证据不够或互相矛盾', next: '继续核实；未知不等于不能申请' }
  ],
  fourThings: '「资助项目接受国际生」「导师有研究经费」「导师愿意指导」「你拿到资金 offer」是四件事。导师的研究总经费不是学生的生活费；奖学金网页开着，也不说明有一个眼科名额。',

  interests: [
    { id: 'clinical', label: '临床视觉、弱视斜视、儿童或神经性视损', routes: ['NZ2-05', 'NZ2-02', 'NZ2-04'], gap: '心理物理、研究测量、统计；临床研究任务的培训和许可' },
    { id: 'cornea', label: '角膜、接触镜、眼压测量', routes: ['CX03'], gap: '测量重复性和一致性研究；设备和样本从哪来' },
    { id: 'retina', label: '眼底病、视网膜机制，有实验训练', routes: ['NZ2-01', 'CX04', 'R2G04'], gap: '细胞、动物、分子方法到底熟到什么程度；Macquarie 还要纳米合成功底' },
    { id: 'myopia', label: '近视与视觉发育', routes: ['NZ2-03', 'NZ2-04'], gap: '纵向设计、功能测量、图像和统计分析' },
    { id: 'public', label: '眼健康服务、公共卫生、就医可及性', routes: ['NZ2-06'], gap: '流行病学、定性或混合方法、社区合作和数据治理' },
    { id: 'data', label: '眼底影像、遗传或临床数据，愿意补定量方法', routes: ['CX01', 'R2G01'], gap: '可复现的分析、遗传和预测设计；分清临床问题和算法实现' },
    { id: 'optics', label: '仪器、光学或生物工程', routes: ['CX02', 'NZ2-07', 'R2G05'], gap: '数学、物理、信号和图像分析；有没有互补的共同导师' },
    { id: 'neuro', label: '神经眼科，愿意跨出传统眼科结局', routes: ['R2G08', 'R2G02', 'R2G07'], gap: '神经或精神科结局、混杂、纵向验证；实际眼科工作占多少' }
  ],
  interestNote: '这是按研究方法给的匹配建议，不是学校的承诺，也不说明临床背景天然占优。',

  countries: { nz: '新西兰', uk: '英国', au: '澳大利亚', de: '德国', us: '美国' },
  places: {
    wuhan: '武汉', auckland: '奥克兰', dunedin: '达尼丁', edinburgh: '爱丁堡', bradford: '布拉德福德',
    sydney: '悉尼', munich: '慕尼黑', birmingham: '伯明翰（阿拉巴马）'
  },

  nzCommon: {
    funding: '2027/28 指导容量和资金未确认。现有证据支持联系导师、走正式博士路线，不是带资助的招聘；校奖、CSC、项目经费都不能预设。',
    ask: '在我预计毕业后、2027 或 2028 年的目标入学月，您是否有指导容量？如果方向合适，有没有覆盖国际生生活费、学费和必要研究费用的资助路径，还是需要我去竞争校奖或其他资助？起始月、主导师和共同导师、经费覆盖期能否确认？',
    route: 'SOVS 博士页欢迎相关方向的研究建议，Monica Acosta 也是 SOVS 博士方向的通用咨询人；ABI 有自己的研究生办公室。按导师实际所在的单位联系和申请，全校流程不完全一样。',
    clinical: '研究岗位如果要在当地做临床操作，训练、监督和权限要由学校写明，不能从医学硕士或 PhD 身份推出来。',
    pick: '不要用同一个模板同时联系七位。先挑和你实际经历最近的 2–3 位，准备好能说明「我具体做过什么、想解决什么、还需要什么训练」的材料。',
    src: s('NZD01 NZD02 NZD23')
  },

  routes: [
    {
      id: 'NZ2-01', prev: 'NZ06', tier: 'B', country: 'nz', place: 'auckland',
      name: 'Monica Acosta', uni: 'University of Auckland', unit: 'School of Optometry and Vision Science（SOVS），FMHS',
      role: 'Associate Professor，Cell and Molecular Biology of the Retina（CMBR）Laboratory 负责人',
      topic: '视网膜退变、神经炎症、OCT 和 ERG 与细胞分子机制',
      signal: '官方个人页同时列出博士指导资格和「Has Current Supervision Opportunity」；这个标签不写年份、课题和资助。',
      summary: '2023 年的研究把糖尿病视网膜病大鼠的 OCT 高反射点、局灶 ERG 和炎症标记联系起来；2025 年又参与离体近视视网膜神经化学研究。做过眼底影像或实验的话，可以从结构与功能的验证切入，写清楚自己真正掌握的方法。动物证据要谨慎外推。',
      deadline: null, start: null,
      contact: [{ email: 'm.acosta@auckland.ac.nz', note: '个人公开校邮；也是 SOVS 博士方向的通用咨询入口' }],
      rule: 'SOVS 官方博士页欢迎相关研究建议。',
      read: [
        { title: 'Hyper-reflective dots in optical coherence tomography imaging and inflammation markers in diabetic retinopathy', url: 'https://doi.org/10.1111/joa.13889', date: '2023-05-24 在线；2023-10 卷期', who: 'Monica L Acosta 为作者和通讯作者', what: '高血糖、DR 大鼠模型，把 OCT 高反射点、局灶 ERG 和炎症、胶质细胞标记联系起来。', use: '围绕影像表型和组织机制之间缺的那一环提问。', limit: '动物模型证据，不能说已经建立人体诊断标准。', src: s('NZD11') },
        { title: 'Atropine restores retinal glutamate / γ-aminobutyric acid levels in vitro in an experimental chick model of myopia', url: 'https://doi.org/10.1016/j.visres.2025.108656', date: '2025-06-19 在线；2025-09 卷期', who: 'Monica L Acosta 和 John R Phillips 都是共同作者', what: '雏鸡近视模型的离体视网膜神经化学研究。', use: '说明这个实验室也做近视机制和视网膜神经递质；用来判断自己愿不愿意走实验路线。', limit: '离体药理结果不能外推到儿童临床剂量和疗效。', src: s('NZD12') }
      ],
      contribute: [
        { if: '参与过眼底影像、OCT 分层或 DR、AMD 病例表型整理', then: '把临床问题变成可重复的影像终点、盲法标注规则和表型分组；在有权限的数据上做结构与功能关联。', evidence: '一页方法说明，标出独立完成和协助完成的部分；可以给脱敏示例或公开数据演示。' },
        { if: '做过视网膜动物模型、免疫染色、细胞实验或 ERG', then: '更容易提出 OCT、ERG 和分子机制联动的实验设计。', evidence: '实验流程图、对照设置、失败排查经历和自己负责的步骤。' },
        { if: '目前以临床轮转为主，实验和定量经验少', then: '先问能不能从影像或功能表型切入，以及实验训练和共同指导怎么安排；平台现成，不等于可以跳过方法训练。', evidence: '列出愿意补的技能和能投入的时间，不虚报动物或实验操作能力。' }
      ],
      skills: ['按课题补实验设计、重复性、盲法和定量分析。', '湿实验课题一般要学动物、组织、细胞技术和实验伦理；影像课题也要会可复现的图像测量和基础统计。'],
      question: { zh: 'DR 中的 OCT 高反射点，能不能做一个博士课题：看它随时间的变化和微胶质活性、局灶视网膜功能的关系，区分炎症活动和不可逆的结构损伤？团队现有模型和数据能不能支持这种验证？', en: 'Could a PhD investigate how OCT hyper-reflective foci track microglial activity and local retinal function over time in diabetic retinopathy, and whether this distinguishes inflammatory activity from irreversible structural damage?' },
      next: ['在两篇论文里选一篇和你经历最近的，写 150–200 字的方法理解和一个没解决的问题。', '准备一页研究意向：硕士类型、论文题目、预计毕业时间、已掌握的方法、想补的技术。', '用上面的邮箱问方向、目标入学月和资金；有回复后再按 FMHS 流程走。'],
      gaps: ['你愿不愿意做动物或离体研究还不知道。', '具体项目、主导师容量、数据和实验资源、2027/28 经费都没确认。'],
      src: s('NZD01 NZD03 NZD11 NZD12 NZD23'), url: 'https://profiles.auckland.ac.nz/m-acosta'
    },
    {
      id: 'NZ2-02', prev: 'NZ07', tier: 'B', country: 'nz', place: 'auckland',
      name: 'Steven Dakin', uni: 'University of Auckland', unit: 'SOVS，FMHS',
      role: 'Professor（不是现任 Head of School）',
      topic: '视觉心理物理、弱视、视觉神经科学、客观视觉测量',
      signal: '官方个人页显示「Has Current Supervision Opportunity」；SOVS 博士页列出他的指导方向和往届弱视检测课题。',
      summary: '2024 年参与 BALANCE 儿童弱视可行性试验：32 名入组，20 名完成末次访问，依从性和保留率本身就是研究问题。2025 年还发表了心理物理和 fMRI 研究。偏临床弱视的话，先准备视觉终点和统计方案；心理物理或成像方向另外核对训练要求。',
      deadline: null, start: null,
      contact: [{ email: 's.dakin@auckland.ac.nz', note: '个人公开校邮；归属或流程不清时，可以走 SOVS 博士页的 Acosta 通用咨询入口' }],
      rule: 'SOVS 欢迎相关方向的研究建议。国际合著论文不等于可以跨校培养。',
      read: [
        { title: 'Feasibility of a new ‘balanced binocular viewing’ treatment for unilateral amblyopia in children aged 3–8 years (BALANCE): results of a phase 2a randomised controlled feasibility trial', url: 'https://doi.org/10.1136/bmjopen-2023-082472', date: '2024-07-30', who: 'Steven C Dakin 为共同作者', what: '32 名儿童入组的可行性随机试验，20 名完成 16 周末次访问；评估依从性、保留率和视觉结局。', use: '把问题落在家庭实施、依从性和视觉功能测量上，不只问某种治疗有没有效。', limit: '不能据此说双眼观看治疗优于标准治疗；国际合作论文不代表奥克兰现在有同一个试验名额。', src: s('NZD13') },
        { title: 'Spatial frequency adaptation modulates population receptive field sizes', url: 'https://doi.org/10.7554/eLife.100734', date: '2025-09-26 正式发表；2025-10-31 更正', who: '作者包括 Steven C Dakin 和 D Samuel Schwarzkopf', what: '结合视觉心理物理和 fMRI 群体感受野建模的人类研究。', use: '眼科和认知、计算神经科学交叉的具体方法入口。', limit: '不是弱视临床试验。读修正版：更正改的是方法文字，原分析和结果没变。', src: s('NZD14 NZD15') }
      ],
      contribute: [
        { if: '做过斜弱视、双眼视或儿童视觉评估', then: '参与临床表型、可重复的视觉终点、儿童研究流程和依从性问题的定义。', evidence: '写清用过哪些检查、研究职责是什么、病人相关的工作是不是在监督下完成的训练。' },
        { if: '愿意发展编程和定量能力', then: '视觉实验设计、心理物理数据处理、眼动或成像分析。', evidence: '一个小型可复现分析，或在公开、模拟数据上做心理测量曲线拟合。' },
        { if: '对神经影像有兴趣，但没有 MRI 或编程经历', then: '先问有没有临床视觉和神经科学共同指导的训练路径，不要直接说自己适合独立做 fMRI 建模。', evidence: '列出统计、Python 或 MATLAB、信号处理的实际水平和补足计划。' }
      ],
      skills: ['心理物理实验、重复测量统计、可靠性分析是好的起点。', '计算或成像路线要较强的编程、数学和实验控制，强度看课题。', '儿童临床研究要懂依从性、缺失数据和可行性终点，不能只看显著性。'],
      question: { zh: '弱视双眼干预研究里，能不能把基线双眼抑制和客观的家庭依从性放进预先设定的分析模型，更好地解释视觉改善的个体差异，并提高后续试验的可行性？', en: 'Could a PhD combine baseline interocular suppression with objective home-treatment adherence to explain variation in visual improvement and improve the feasibility of future binocular amblyopia trials?' },
      next: ['在临床弱视和计算视觉两条路里选一条，作为第一封信的重点。', '读 BALANCE 的可行性和失访部分；选成像方向的话，再读 eLife 修正版和更正。', '用一页研究意向说明你能带来的临床问题和需要补的定量训练，问 2027/28 的目标月份。'],
      gaps: ['临床路线和计算路线要的技能差别很大，你目前的水平还不知道。', '国际合作者、共同导师、数据权限、2027/28 容量没确认。'],
      src: s('NZD01 NZD04 NZD13 NZD14 NZD15 NZD23'), url: 'https://profiles.auckland.ac.nz/s-dakin'
    },
    {
      id: 'NZ2-03', prev: 'NZ08', tier: 'B', country: 'nz', place: 'auckland',
      name: 'John Phillips', uni: 'University of Auckland', unit: 'SOVS，FMHS；Auckland Myopia Laboratory',
      role: 'Dr，Senior Lecturer，Auckland Myopia Laboratory PI（称呼 Dr Phillips，不是 Professor）',
      topic: '近视机制、近视控制、视网膜电生理、流行病学',
      signal: '官方页有博士指导资格和「Has Current Supervision Opportunity」；SOVS 博士页还列出他以前的近视控制课题。',
      summary: '2023 年和 Turnbull 研究双焦点接触镜对视网膜电生理的影响；2025 年在线发表的驾照数据研究提供了人群研究的入口，但它说的不是儿童近视趋势。熟悉近视随访、眼轴或 OCT 的话，突出临床终点和数据质量，并先分清机制研究和长期治疗效果。',
      deadline: null, start: null,
      contact: [{ email: 'j.phillips@auckland.ac.nz', note: '个人公开校邮；带一个具体的近视研究问题联系' }],
      rule: 'SOVS 博士研究入口存在。',
      read: [
        { title: 'Dual-focus contact lenses for myopia control modify central retinal electrophysiology in humans', url: 'https://doi.org/10.1111/opo.13163', date: '2023-05-15 在线；2023-09 卷期', who: '作者 Philip R K Turnbull、Lucy K Goodman、John R Phillips', what: '20 名受试者，比较不同接触镜条件下的多焦 ERG 反应。', use: '近视控制的结构、功能和生物标志物问题，是眼科训练能切入的机制研究。', limit: '短期电生理变化不能直接当作儿童长期眼轴控制疗效的替代终点。', src: s('NZD16') },
        { title: 'Stable myopia prevalence in New Zealand from 2001 to 2023 estimated from national driver licence data on unaided visual acuity', url: 'https://doi.org/10.1080/08164622.2025.2491440', date: '2025-04-22 在线；2026-01 卷期', who: 'Wanyu Xu、Andrew V Collins、John R Phillips 共同作者', what: '用 25–44 岁驾照数据和裸眼视力限制条件估计近视趋势。', use: '讨论行政数据和实际验光之间的校准、选择偏倚和验证。', limit: '不是新西兰儿童近视率研究；代理指标不是逐人验光诊断。', src: s('NZD17') }
      ],
      contribute: [
        { if: '参与过近视随访、屈光和眼轴资料整理', then: '提出临床相关的纵向研究问题，统一终点和协变量定义。', evidence: '脱敏的数据字典、随访设计说明，写明数据使用权限。' },
        { if: '有电生理、OCT 或基础实验经验', then: '可以衔接近视控制中的视网膜反应机制。', evidence: '说明能不能独立采集、清洗信号，有没有重复性和质量控制经验。' },
        { if: '更擅长统计或人群研究', then: '从近视代理指标、人群异质性和纵向统计切入。', evidence: '针对驾照研究写一页偏倚分析，不把成人行政数据说成儿童现患趋势。' }
      ],
      skills: ['近视临床研究要理解屈光、眼轴、年龄和随访时间的关系。', '纵向或重复测量统计、信号质量控制，看课题而定。', '不必把临床眼科背景包装成接触镜验配或当地独立执业资格。'],
      question: { zh: '双焦点接触镜引起的早期 gmfERG 变化，能不能预测之后的眼轴增长？团队有没有能验证这个关联的纵向数据，或者愿不愿意做一个以结构与功能关系为核心的博士课题？', en: 'Could early gmfERG responses to dual-focus lenses predict subsequent axial growth, and does the team have longitudinal data or a feasible study design to test that relationship?' },
      next: ['先确定你的兴趣是近视临床队列、视觉电生理还是动物机制，一封信不要覆盖所有路线。', '用一个实际做过的研究步骤证明你的贡献，附一页研究意向。', '问拟入学月、可用的纵向数据、共同导师，以及和校奖或其他资助申请怎么衔接。'],
      gaps: ['2027/28 指导容量没有按年份确认。', '数据能不能给新博士用、实验设备训练、国际生资助都待确认。'],
      src: s('NZD01 NZD05 NZD16 NZD17 NZD23'), url: 'https://profiles.auckland.ac.nz/j-phillips'
    },
    {
      id: 'NZ2-04', prev: 'NZ09', tier: 'B', country: 'nz', place: 'auckland',
      name: 'Phil Turnbull', uni: 'University of Auckland', unit: 'SOVS，FMHS；Virtual Eyes Lab',
      role: 'Associate Professor（官方履历自 2026-02-01）',
      topic: '眼动、VR、AI、客观视觉评估和设备公平性',
      signal: '官方页列出博士指导资格，写明指导 Masters 和 PhD；没有公布具体的 2027/28 岗位。',
      summary: '2025 年的研究用平板眼动评估色觉缺陷，样本是 33 名 17–65 岁受试者，还不能算儿童筛查已经验证。想从眼科转向设备或 AI，可以先贡献参照标准、临床分层和失败案例分析，再说清编程训练；不要只报总体准确率。',
      deadline: null, start: null,
      contact: [{ email: 'p.turnbull@auckland.ac.nz', note: '个人公开校邮；带一个临床测量问题联系，不要泛泛地写「医学加 AI」' }],
      rule: '官方个人页写明有 PhD 指导经历；当前有没有具体空缺未核实。Virtual Eyes Lab 的介绍不是职位广告。',
      read: [
        { title: 'Diagnosing Colour Vision Deficiencies Using Eye Movements (Without Dedicated Eye-Tracking Hardware)', url: 'https://doi.org/10.3390/jemr18050051', date: '2025-10-02', who: 'Philip R K Turnbull 和 Steven C Dakin 为共同作者', what: '33 名 17–65 岁受试者，用未改装的 iPad Pro 内置功能和自动分析评估红绿色觉缺陷。', use: '围绕低成本视觉测量的外部验证、失败模式和设备差异提问。', limit: '不是已经充分验证的儿童筛查方案；只有 10 名色觉缺陷受试者，小样本分类性能不能直接推广。', src: s('NZD18') },
        { title: 'Dual-focus contact lenses for myopia control modify central retinal electrophysiology in humans', url: 'https://doi.org/10.1111/opo.13163', date: '2023-05-15 在线；2023-09 卷期', who: 'Philip R K Turnbull 为第一作者', what: '用多焦 ERG 观察不同接触镜条件下的视网膜功能。', use: '他的工作也涉及生理信号和临床视觉测量，医学训练能和工程方法接上。', limit: '生理信号差异不是长期临床疗效的证明。', src: s('NZD16') }
      ],
      contribute: [
        { if: '擅长眼科检查、病例分层和临床研究设计', then: '为设备开发定义参照标准、临床终点、失败案例和可用性要求。', evidence: '一页诊断验证方案：目标人群、参照标准、纳排标准、主要指标、缺失怎么处理。' },
        { if: '有 Python、MATLAB 或图像、信号处理经验', then: '眼动数据清洗、重复性分析、跨设备测试、算法验证。', evidence: '一个能跑的小分析或公开代码样例，标明独立完成的部分。' },
        { if: '没有工程背景但想转向 AI 或 VR', then: '先问临床验证型博士或共同指导是否可行，说清哪些算法和开发由自己做。', evidence: '用一个临床问题定义技术需求，不只写「想学 AI」。' }
      ],
      skills: ['统计评价、参照标准、重复性、外部验证和错误分析，比只报准确率有用。', '算法开发型课题要编程和信号、图像处理；临床验证型也要基础数据能力。'],
      question: { zh: '把平板眼动色觉测量扩展到儿童或真实眼科人群时，哪些因素最可能造成测量失败和准确性下降？能不能设计跨设备、跨照明条件、带重复测量的外部验证研究？', en: 'When extending tablet-based colour-vision assessment to children or clinical populations, could a PhD examine failure modes and repeatability across devices, lighting conditions and participant characteristics?' },
      next: ['读 2025 论文的方法和受试者构成，写出一个超出它适用范围的临床场景。', '准备诊断验证草案或小型数据作品，说明你想做临床、统计还是算法部分。', '问 2027/28 容量、共同指导、项目或校奖经费。'],
      gaps: ['你的编程和数学基础还不知道。', '具体项目要不要独立开发硬件或算法未知。', '2027/28 资金、数据、指导安排待确认。'],
      src: s('NZD01 NZD06 NZD18 NZD16 NZD23'), url: 'https://profiles.auckland.ac.nz/p-turnbull'
    },
    {
      id: 'NZ2-05', prev: '新增', tier: 'B', country: 'nz', place: 'auckland',
      name: 'Jay South', uni: 'University of Auckland', unit: 'SOVS，FMHS',
      role: 'Dr，Research Fellow；官方写明是 accredited doctoral supervisor',
      topic: '斜弱视和双眼视、治疗依从性、卒中后视功能和康复',
      signal: '七位里公开咨询邀请最直接的一位：有博士指导资格，明确欢迎弱视、双眼视、儿童筛查、神经性视损、康复等方向的研究生咨询。',
      summary: '官方指导页明确欢迎相关研究生咨询；现行研究页写的是卒中后视功能和康复，也列着眼镜佩戴依从性监测项目。MAGNIFY 试验已经完成，旧方案不是结果，也不是招生公告。偏斜弱视或神经眼科，先选一条主线，项目处在哪个阶段要问清。',
      deadline: null, start: null,
      contact: [{ email: 'jay.south@auckland.ac.nz', note: '现行官方 profile 上的邮箱；不要用旧论文里的邮箱或卒中门诊的患者联系邮箱' }],
      rule: 'Teaching & supervision 页明确欢迎相关研究生咨询。欢迎咨询不等于能做任何题目的唯一主导师，也不保证经费和名额。',
      read: [
        { title: 'Visual Dysfunction Following Stroke', url: 'https://profiles.auckland.ac.nz/jay-south/grants', date: '起止日期未公开；2026-12-14 现行页面', who: 'Jay South 本人研究页描述的研究计划；学校 Stroke Research Clinic 团队页也列了她', what: '卒中后视觉功能、专科评估和康复障碍、神经可塑性和康复的跨专业研究。', use: '神经眼科、康复和服务路径交叉的具体切口。', limit: '项目描述没写 2027/28 学生职位、可用数据或奖学金；也不能说是 2026 年新启动的。', src: s('NZD08 NZD24') },
        { title: 'SpecsOn – Objective Monitoring of Spectacle Wear', url: 'https://profiles.auckland.ac.nz/jay-south/grants', date: '起止日期未公开；2026-12-14 仍在现行研究页', who: '列在 Jay South 个人官方 Selected Research Projects 中', what: '眼镜佩戴依从性的客观监测系统研发和评价，和儿童弱视治疗相关。', use: '衔接临床依从性、传感器数据和真实生活中的治疗过程。', limit: '这轮没核实到新的 2023–2026 结果论文或 2027/28 博士计划；先问项目现在的阶段。', src: s('NZD08') }
      ],
      history: 'MAGNIFY 的 2022 年论文是试验方案，现行项目页写着试验已完成、结果准备发表。它不是 2026 年的结果，不是还在招募的试验，也不是已经开放的数据课题。',
      historySrc: s('NZD08 NZD25'),
      contribute: [
        { if: '参与过斜弱视、双眼视或儿童眼科研究', then: '提出治疗依从性和功能结局的问题，制定可重复的表型和随访指标。', evidence: '说明研究检查经验和独立负责的内容，把临床训练和研究方法分开写。' },
        { if: '对神经眼科、卒中康复或服务研究有兴趣', then: '卒中后视觉障碍的识别、患者路径、没被满足的康复需求和结局测量。', evidence: '一页「人群、测量、转诊和康复结局」框架，写明需要的统计或质性训练。' },
        { if: '想加入已完成的 MAGNIFY 数据分析', then: '只有导师确认了数据权限、剩下的问题和独立的博士贡献之后才能设计。', evidence: '先读 2022 试验方案，知道它不是结果论文。' }
      ],
      skills: ['临床视觉和双眼视测量、重复性、纵向统计、依从性和传感器数据质量控制。', '神经康复或服务路径课题可能要患者报告结局和混合方法训练。', '当地临床操作权限和博士录取要另外确认。'],
      question: { zh: '在卒中患者中加上标准化的视野、眼位和双眼视评估，能不能发现常规路径漏掉的康复需求？这些需求和之后的转诊、功能结局有什么关系？团队现在最需要哪类研究设计？', en: 'Could a PhD test whether standardised visual-field, ocular-motility and binocular assessments identify unmet rehabilitation needs after stroke, and how these findings relate to referral and functional outcomes?' },
      next: ['兴趣在斜弱视，就把重点放在客观依从性；在神经眼科，就用卒中这个问题。两条不要写成一长串。', '在信里直接问项目现在处在开发、招募、分析还是后续研究阶段。', '问她愿不愿意做主导师、需要哪些共同导师，以及 2027/28 的资助和起始时间。'],
      gaps: ['没有把未核实的新论文当成 2023–2026 成果；证据用的是现行官方研究计划。', '主导师安排、项目阶段、国际生资金、2027/28 容量都待确认。'],
      src: s('NZD01 NZD07 NZD08 NZD24 NZD25 NZD23'), url: 'https://profiles.auckland.ac.nz/jay-south/teaching'
    },
    {
      id: 'NZ2-06', prev: 'NZ10', tier: 'B', country: 'nz', place: 'auckland',
      name: 'Jacqueline (Jacqui) Ramke', uni: 'University of Auckland', unit: 'SOVS，FMHS；Community Eye Health',
      role: 'Associate Professor；博士指导资格；另在 LSHTM 有联合任职',
      topic: '眼健康公平、服务研究、流行病学、定性和定量方法',
      signal: '官方个人页有 PhD/Doctoral Accredited Supervisor；SOVS 博士页列出她的眼健康服务、常规大数据和公平性方向。',
      summary: '2025 年访谈 30 名服务中断的患者，研究糖尿病眼科就诊障碍；2026 年参与多国白内障有效覆盖分析。适合愿意把临床问题变成流行病学或混合方法研究的人。参与 HRC 团队项目不等于有博士经费；方法训练要单独问。',
      deadline: null, start: null,
      contact: [{ email: 'j.ramke@auckland.ac.nz', note: '申请奥克兰 PhD 用这个校邮，先讨论具体研究和归属' }],
      rule: 'LSHTM 联合任职不代表双学位、联合培养或两校同时出经费。',
      read: [
        { title: 'Barriers and enablers of access to diabetes eye care in Auckland, New Zealand: a qualitative study', url: 'https://doi.org/10.1136/bmjopen-2024-087650', date: '2025-01-30', who: 'Jacqueline Ramke 为共同作者', what: '访谈 30 名经历过糖尿病眼科服务中断的患者，用主题分析和行为理论框架研究就诊障碍。', use: '从临床疾病延伸到「患者为什么没法持续得到服务」，医学训练能帮助定义路径和结局。', limit: '质性发现不能当作障碍的总体发生率；参与者主要是 Pacific 和 Māori，当地社区合作和研究治理不能省。', src: s('NZD19') },
        { title: 'Effective cataract surgical coverage in adults aged 50 years and older: empirical estimates from population-based surveys in 68 countries and modelled estimates for 2000–30', url: 'https://doi.org/10.1016/S2214-109X(25)00435-8', date: '2026-02-10 在线；2026-03 卷期', who: 'Jacqueline Ramke 在作者名单中', what: '68 国人群调查数据的白内障有效手术覆盖分析和建模。', use: '医学、公共卫生和统计建模交叉的明确入口。', limit: '合著不等于学生能拿到同一个数据库；数据和独立的博士问题要另外确认。', src: s('NZD20') }
      ],
      lead: { text: 'HRC 官方项目「Improving eye health among the most underserved populations in Aotearoa」：2025 年，36 个月，预算 NZ$399,783.50，Ramke 是研究团队成员之一。这是团队研究经费线索，不是开放的博士资助；确切起止月份未公开。', src: s('NZD22') },
      contribute: [
        { if: '熟悉 DR、白内障或眼科随访流程', then: '准确界定就诊路径、疾病严重程度、治疗结局和潜在混杂。', evidence: '用真实经历画一条患者路径，分清观察和有数据支持的结论。' },
        { if: '偏定量，有队列或统计经验', then: '服务数据清洗、链接、缺失和选择偏倚分析，或人群覆盖指标。', evidence: '一个 R 或 Python 分析加数据字典，说明抽样、混杂和不确定性。' },
        { if: '偏患者沟通、质性或混合方法', then: '访谈问题设计、主题分析、服务实施评价；实际工作需要当地团队指导和合作。', evidence: '一页访谈和研究者反思说明；中国的临床经验不等于理解 Māori 和 Pacific 的服务环境。' }
      ],
      skills: ['流行病学、研究设计、偏倚；定量路线要统计编程，质性路线要系统的方法和反思。', '涉及 Māori 或 Pacific 研究时，要在当地合作者指导下学习文化安全、社区合作和数据治理。', '临床知识是研究设计的资源，替代不了公共卫生方法训练。'],
      question: { zh: '能不能把糖尿病眼科转诊、筛查记录和患者路径访谈结合起来，找出最能改变的服务障碍，并以就诊完成率、及时治疗和公平性作为预先设定的评价结局？', en: 'Could a PhD combine diabetes eye-care pathway data with patient interviews to identify modifiable service barriers and evaluate effects on attendance, timely treatment and equity?' },
      next: ['在 DR 服务研究和白内障人群覆盖建模之间选一条，不用把自己包装成全部方法都会。', '准备一页：研究问题、可能的数据类型、你的临床贡献、要学的方法。', '可以具体问 HRC 2025 项目里有没有适合新博士的独立课题和资金衔接，但不要写成这个项目已经提供名额。'],
      gaps: ['博士的数据权限、社区合作安排、共同导师没确认。', '2027/28 容量和资金待确认。'],
      src: s('NZD01 NZD09 NZD19 NZD20 NZD22 NZD23'), url: 'https://profiles.auckland.ac.nz/j-ramke'
    },
    {
      id: 'NZ2-07', prev: 'NZ11', tier: 'B', country: 'nz', place: 'auckland',
      name: 'Jason Turuwhenua', uni: 'University of Auckland', unit: 'Auckland Bioengineering Institute（ABI）',
      role: 'Dr，Senior Research Fellow；博士指导资格',
      topic: '客观视觉测试、视动性眼震（OKN）、眼动信号和图像算法、医疗器械验证',
      signal: '官方页有博士指导资格；ABI 博士页列出他指导过的自动 OKN 检测博士题目，说明有真实的指导经历，不说明现在有名额。',
      summary: '2026 年的原始研究在 22 名正常视力成人中比较视动性眼震检测方法，为客观视觉测试提供技术依据。医学背景能贡献目标人群、参照标准和误判后果；算法型课题要额外的定量训练，录取由 ABI 评估，共同导师安排也要确认。',
      deadline: null, start: null,
      contact: [
        { email: 'j.turuwhenua@auckland.ac.nz', note: '个人公开校邮，讨论课题' },
        { email: 'bioeng-pgoffice@auckland.ac.nz', note: 'ABI 研究生办公室：医学背景能不能申请 Bioengineering、流程问题' }
      ],
      rule: '按 ABI 的博士路线确认，不套用 FMHS 或 SOVS 的内部提交步骤。',
      read: [
        { title: 'A Comparison of Centroid Tracking and Image Phase for Improved Optokinetic Nystagmus Detection', url: 'https://doi.org/10.3390/jemr19010012', date: '2026-01-26', who: 'Jason Turuwhenua 为第一和通讯作者，署 ABI 和 SOVS', what: '22 名正常视力成人，比较商用眼动信号、质心追踪和图像相位方法对低幅度、短时程 OKN 的检测。', use: '真实临床人群的外部验证、测量失败和设备可用性，是医学和生物工程交叉的具体问题。', limit: '正常成人样本推不出儿童或低视力患者已经验证；没有博士招聘信息。', src: s('NZD21') }
      ],
      contribute: [
        { if: '熟悉儿童、低视力或难配合患者的视觉检查', then: '定义客观测试真正要解决的临床场景、参照标准和可接受的误差。', evidence: '一页说明目标人群、现有测量的困难、主要结局和误判后果，不带患者身份信息。' },
        { if: '有编程、信号处理或图像分析经验', then: '原始眼动视频或时间序列的处理和算法评价。', evidence: '公开或模拟数据上的可复现代码，讲清滤波、检测和验证流程。' },
        { if: '没有工程基础', then: '先谈临床验证型课题和 ABI、SOVS 共同指导；要不要补先修训练由学院决定。', evidence: '如实列出数学和编程基础，问主要研究责任和培训安排。' }
      ],
      skills: ['算法路线要 Python 或 MATLAB、图像或信号处理和定量验证；临床验证路线也要基础统计。', '检测到 OKN、准确估计视力、改善临床决策，是三件不同的事。', '医学硕士能不能满足某个工程博士的准备要求，要 ABI 书面评估。'],
      question: { zh: '在儿童或低视力临床人群中，图像相位辅助的 OKN 检测还能不能减少漏检，同时保持可接受的重复性和测试时间？有没有条件做一个和标准视力测试对照的前瞻验证？', en: 'Could a prospective study test whether image-phase-assisted OKN detection reduces missed responses in children or low-vision patients while preserving repeatability and practical testing time against a clinical reference?' },
      next: ['写一页 2026 论文的阅读摘要，说清正常成人验证和目标临床人群之间差在哪。', '准备临床验证方案或小型信号分析作品，说明你想承担哪部分。', '一起核实主导师和共同导师、ABI 的学术资格认定、工程训练、2027/28 入学月份和经费来源；流程问题问研究生办公室。'],
      gaps: ['临床问题、工程独立工作能力、共同指导要具体匹配。', 'ABI 是否接受你的研究训练背景还没评估。', '数据权限、设备、2027/28 容量和资金没确认。'],
      src: s('NZD02 NZD10 NZD21 NZD23'), url: 'https://profiles.auckland.ac.nz/j-turuwhenua'
    },
    {
      id: 'CX01', tier: 'B', country: 'nz', place: 'auckland',
      name: 'William Schierding / Helen Danesh-Meyer', title: '视力损失与青光眼风险',
      uni: 'University of Auckland', unit: 'Department of Ophthalmology，FMHS',
      role: '公开的 PhD 或次博士指导项目，共同导师 Helen Danesh-Meyer 和 Schierding',
      topic: 'Worried about your eyes? Machine/Deep Learning to Develop a Risk Score for Vision Loss',
      signal: 'Schierding 官方指导页公开列出这个项目，用大规模临床、环境和遗传信息研究视力损失和青光眼进展；展示日期 2024-07-01 至 2034-04-01。这个日期范围是条目的展示信息，不保证十年内随时收人或有资助。',
      summary: '团队 2026 年比较了诊断型和治疗型的青光眼病例定义，给「临床标签怎么选」提供了切口；它没有验证未来失明的预测。做过 OCT、视野或病历研究的话，可以讨论表型、时间轴和模型校准。名额和资金目前未确认。',
      deadline: null, start: null,
      contact: [{ email: 'w.schierding@auckland.ac.nz', note: '只用于这个具体公开项目目前允许的联系' }],
      rule: '眼科系公开说明不回应关于潜在博士或博士后岗位的一般性询问。只有这个公开条目当前允许邮件联系，或学院确认了渠道，才写信；网上有邮箱不等于可以绕过系里的流程。',
      ruleSrc: s('CXS01 CXS02'),
      read: [
        { title: 'Glaucoma in the UK Biobank: A Comparison of Diagnostic-Based versus Treatment-Based Definitions', url: 'https://doi.org/10.1016/j.ophtha.2026.06.012', date: '2026-06-17 在线；2026-11 卷期', who: 'Schierding、Danesh-Meyer 均为作者', what: '原始观察性研究，比较只看诊断记录和「诊断加治疗证据」两种病例定义；后者和已知风险、严重程度指标的关联更强。', use: '引出「研究标签怎样影响结果」。', limit: '不能说明哪种定义已经是金标准。', src: s('CXS04') },
        { title: 'Neurodegeneration in Glaucoma: Microstructural Magnetic Resonance Imaging Evidence Within and Beyond the Visual Pathway', url: 'https://doi.org/10.1167/iovs.67.8.34', date: '2026-07；UK Biobank 记在线 2026-07-13', who: 'Zhang、Kwon、Danesh-Meyer、Schierding', what: '多模态 MRI 与青光眼、OCT 指标的观察性关联研究。', use: '说明眼科训练能和视觉神经科学接上。', limit: '没有验证个体未来失明的预测，也不能确定退变的因果方向。只核对了摘要、作者和日期，面试前要读全文，尤其是病例定义、时间点和排除标准。', src: s('CXS05') }
      ],
      dataNote: { text: 'UK Biobank 项目 76765 标为 Current，PI 是 Danesh-Meyer，主机构奥克兰；页面同时保留「2021 年开始、为期三年」的文字。新学生能不能加入、能访问哪些数据、费用谁出，都要导师说明。', src: s('CXS06') },
      contribute: [
        { if: '做过青光眼临床研究、OCT 和视野判读或病历整理', then: '把证据整理成：怎样确定真实病例、怎样区分可疑和确诊、怎样记录治疗和随访时间、怎样定义对患者真正重要的进展。', evidence: '表型和时间轴说明；不要在信里自称能独立开发复杂的遗传深度学习模型。' },
        { if: '还没有编程基础', then: '把「临床表型、可靠的统计、外部评价」作为训练主线来谈。', evidence: '统计和计算的日常训练由谁负责，要先问。' }
      ],
      angle: '在导师已获授权的队列里，研究不同的青光眼病例或进展定义对风险模型校准和可迁移性的影响。先做可解释的临床基线，再看遗传或影像信息带来多少增量。治疗变量用于病例确定时，要分清它在预测时点是否已知，不能把未来的治疗或结局放进基线。',
      firstYear: '团队认可的表型和时间轴说明、一份数据质量报告、可重复的临床基线和校准结果、一个外部或时间独立的评价计划。事件数或随访不够时，改做表型可靠性或测量问题，不要用更复杂的模型掩盖数据不足。',
      skills: [],
      question: { zh: '怎样让有临床意义的表型支持预测，又不引入预测时点还拿不到的信息？以临床表型、统计基线和独立验证为主的博士，适不适合这个项目现在的范围？', en: 'How can clinically meaningful phenotypes support prediction without introducing information unavailable at the prediction time?' },
      asks: ['这个条目现在打算招 PhD，还是主要给短期或次博士学生？新生和在读学生的研究边界怎么分？', '现有 UK Biobank 项目覆盖哪些数据、时间点和疾病定义？加入项目、计算平台、原始影像和遗传数据的费用和培训由谁负责？', '预测对象到底是新发青光眼、手术、视野进展还是实际视力损失？有哪些可用的事件和外部评价数据？', '如果你的强项是临床表型，统计和计算训练谁来日常指导？入学前是否要求能独立用 R、Python 或遗传分析工具？', '谁支持奖学金申请？竞争 FMHS 的 UoADS 时，导师要认可研究意向，并在截止前提交 Supervisor Environment Letter。'],
      next: ['先确认这个公开条目现在是否接受博士申请、应该走哪个指定渠道。', '读两篇 2026 论文的全文，重点看病例定义、时间点和排除标准。', '准备表型和时间轴的一页说明。'],
      gaps: ['UK Biobank 新成员权限、计算平台和费用。', '实际能访问的原始或派生 OCT、遗传、MRI 数据。', '预测时点、事件数、随访窗口；时间独立或外部评价数据。'],
      src: s('CXS01 CXS02 CXS03 CXS04 CXS05 CXS06'), url: 'https://profiles.auckland.ac.nz/w-schierding/teaching'
    },
    {
      id: 'CX02', tier: 'B', country: 'nz', place: 'auckland',
      name: 'Frédérique Vanholsbeeck', title: 'OCT 与多模态成像，2027 CSC',
      uni: 'University of Auckland', unit: 'Department of Physics',
      role: 'Professor；博士指导资格，有 Current Supervision Opportunity 标识',
      topic: 'Using optical coherence tomography and multimodal imaging to detect and understand non-communicable diseases',
      signal: '2026-10-01 版的 2027 CSC 名单明确列出她，方向是 OCT 和多模态成像研究非传染性疾病。流程要求先联系导师取得支持，在 2 月 1 日截止前提交大学申请，并在校方推荐 CSC 前满足英语条件。',
      summary: '导师进了 CSC 名单，不等于学生拿到资助。2026 年的偏振敏感 OCT 光轴可视化研究提供了方法切口，还不是人眼诊断验证。医学背景能贡献临床问题和质量控制，光学、编程或信号处理仍要按课题补。',
      deadline: { date: '2027-02-01', note: '大学申请在截止前提交，具体时刻未公布' }, start: null,
      contact: [{ email: 'f.vanholsbeeck@auckland.ac.nz', note: '2027 CSC 名单上指定的邮箱' }],
      rule: '2027 CSC 名单明确允许先联系导师。CSC 只在你满足国籍和各项资格、愿意接受协议义务时适用；不适用 CSC 的话，要另外问有没有别的资助，本轮没有确认这个团队另有带薪名额。',
      ruleSrc: s('CXS07 CXS09'),
      read: [
        { title: 'Enhanced Optical Axis Visualization in Polarization-Sensitive OCT Using Density-Encoded Line Integral Convolution', url: 'https://doi.org/10.1109/TVCG.2026.3737078', date: '官方成果页 2026-10-09', who: 'Tharan 等，Vanholsbeeck 为共同作者', what: '研究 PS-OCT 光轴场的可视化，在多种组织上评价。', use: '可以谈测量、可视化和定量解释。', limit: '现有摘要不能证明已完成人眼疾病诊断验证；只看到书目信息和原始摘要。', src: s('CXS10 CXS08') },
        { title: 'Low-cost reversible tandem lens mesoscope for brain imaging in rodents', url: 'https://doi.org/10.1117/1.NPh.11.1.014306', date: '2024-03-08 在线', who: 'Jose 等，Vanholsbeeck 与 Cheyne 为共同通讯作者', what: '装置开发和啮齿动物脑成像原始研究，光学、硬件和生理实验一起做。', use: '看这个组的工作方式。', limit: '这是脑成像，不是眼病或临床 OCT 论文。', src: s('CXS11') }
      ],
      dataNote: { text: '学校以前的访谈确实谈到 AMD 和眼组织，但近期论文也涵盖软骨、脑和其他组织。先确认「2027 有没有围绕眼病的课题」，不能把物理系的 OCT 团队当成在招眼底 AI 博士。', src: s('CXS12 CXS08') },
      contribute: [
        { if: '做过 OCT 图像质量控制、分层、病变特征定义或临床量化', then: '你的优势是知道该测什么、什么变化有临床意义、哪些伪影会让结论失真。', evidence: '实际项目要求的信号处理、数学、编程或光学仍要补。从头搭光路和分析现有原始数据，是两种很不同的博士训练。' }
      ],
      angle: '在团队已有的成像平台和合法的眼组织或临床合作基础上，研究一个 OCT 指标的重复性、对图像质量的敏感性和与明确眼病表型的关联。围绕 PS-OCT 的话，要确认确实采集了所需的原始偏振、相位信息，任何临床 OCT 截图都复现不了这个方法。如果平台目前只做非眼部组织，先想清楚自己愿不愿意做非眼部的生物医学成像。',
      firstYear: '平台和数据可用性核查、一个标定和重复性方案、对已有数据的可复现分析、眼科共同导师认可的临床评价目标。眼组织或临床数据迟迟落实不了的话，接受 offer 前问清替代项目会不会完全离开你的职业主线。',
      skills: [],
      question: { zh: '现在的项目能不能支持一个以眼病为中心、着重测量重复性或有临床意义的 OCT 特征、有眼科共同导师的博士？', en: 'Would your current programme support an eye-focused PhD emphasizing measurement repeatability or clinically meaningful OCT features, with an ophthalmology co-supervisor?' },
      asks: ['2027 的工作计划里是否已有眼病或眼组织课题和临床合作，而不只是一般的 OCT 技术方向？', '你主要做仪器开发、信号处理、可视化还是临床验证？哪些能力是入学门槛，哪些团队可以培训？', '医学硕士适合注册 Physics、Medical Imaging 还是别的博士学科？谁能正式确认学历和研究训练等同？', '需要哪些原始数据通道、标定装置、实验样本和许可？临床合作推迟时的替代课题是什么？', 'CSC 提名、学费之外，光学耗材、成像平台、样本处理、软件和计算、会议费用由谁出？支持信和研究计划什么时候必须完成？'],
      next: ['先确认 CSC 是否适用于你。', '读 PS-OCT 论文摘要和大学访谈，写出一个你真正关心的眼病问题。', '在 2 月 1 日之前联系导师取得支持。'],
      gaps: ['是否真有眼病课题和眼科共同导师。', '仪器和现有数据任务怎么分工；需要的原始偏振、相位通道。', '设备标定、组织或临床数据许可和培训。'],
      src: s('CXS07 CXS08 CXS09 CXS10 CXS11 CXS12'), url: 'https://profiles.auckland.ac.nz/f-vanholsbeeck/about'
    },
    {
      id: 'CX03', tier: 'B', country: 'nz', place: 'dunedin',
      name: 'Kelechi Ogbuehi / Logan Mitchell', title: '角膜测量与临床量化',
      uni: 'University of Otago', unit: 'Department of Medicine，Ophthalmology',
      role: 'Medicine 现行研究生页面在 Ophthalmology 下列出两人',
      topic: '角膜测量、交联相关实验、临床量化',
      signal: 'Otago Department of Medicine 现行研究生页面鼓励医学和非医学毕业生做研究，在 Ophthalmology 下列出 Ogbuehi 和 Mitchell。是明确的系里研究入口；没有找到带 2027 截止和完整资金包的新职位。',
      summary: '2025 年两人合作的论文测量接触镜材料的 UVA 吸收特性，可以引出重复性、标定和实验单位的问题；体外光学结果不能证明治疗安全有效。有角膜、眼压或仪器研究经历的话，从一个窄的测量问题接上。',
      deadline: null, start: null,
      contact: [
        { email: 'medicine.research-administrator@otago.ac.nz', note: '先确认当前项目和注册路径' },
        { email: 'kelechi.ogbuehi@otago.ac.nz', note: '页面列出的研究联系邮箱' },
        { email: 'logan.mitchell@otago.ac.nz', note: '页面列出的研究联系邮箱' }
      ],
      rule: '沿 Medicine 官方研究入口问具体的当前项目和注册路径。',
      read: [
        { title: 'Ultraviolet A absorption coefficients of contact lenses for use in contact lens assisted corneal crosslinking for thin Corneas', url: 'https://doi.org/10.1038/s41598-025-18056-0', date: '2025-09-29', who: 'Ogbuehi、Wynn-Williams、Qu、Mitchell', what: '比较接触镜材料和条件变化下的 UVA 吸收特性，并和已有人体角膜数据比较；是材料和光学测量研究。', use: '引出重复性、标定和实验单位的问题。', limit: '不能直接证明某个临床治疗方案安全或有效。', src: s('CXS15') },
        { title: 'Profiling and factors associated with glaucoma diagnostic practice in sub-Saharan Africa—a cross sectional study of Nigerian and Ghanaian optometrists', url: 'https://doi.org/10.1186/s12886-023-03083-0', date: '2023-08-08', who: 'Ocansey 等；Ogbuehi 为共同作者，Mitchell 不在作者名单', what: '横断面问卷、抽样加权和回归，研究诊断实践。', use: '理解眼科训练怎样衔接卫生服务研究。', limit: '不描述新西兰现状，也不说明 Otago 现在有同样的患者或调查数据。', src: s('CXS16') }
      ],
      contribute: [
        { if: '有角膜、眼压、仪器测量或实验经历', then: '提一个「测量误差、组织或材料差异、临床解释」的窄问题：先做好重复性、仪器标定、实验单位和批次控制，再研究一个变量的效应。', evidence: '你测过的指标、重复测量记录、标定流程。' },
        { if: '更擅长病历分析和临床流程', then: '问团队有没有能合法使用的角膜或青光眼临床数据，不要为了转方向重建整个实验系统。', evidence: '一页临床数据研究设计。' }
      ],
      angle: '切口 A：在已建好的实验台上，检验一个可测指标跨材料、跨批次的重复性，并评估它和组织功能之间还缺哪一层证据。这只是实验设计方向，不建议自己对患者做任何交联方案。切口 B：在现有服务或数据库里研究诊断流程、检查质量或随访完成，用适合新西兰本地问题的设计；非洲合作论文不说明当地项目、伦理或合作方已经落实。',
      skills: [],
      question: { zh: '哪个具体课题已经具备设备、样本、日常指导和实验预算？', en: 'Which specific project already has the equipment, samples, day-to-day supervision and laboratory budget in place?' },
      asks: ['两人各自负责什么指导？谁这一期有博士指导容量，日常实验谁带？', '现在能用的是体外材料、动物或人源组织，还是医院临床资料？设备在哪个部门，学生能不能接受培训、有稳定的使用时段？', '主终点是光学吸收、组织形态或力学，还是患者功能？它们之间的验证链哪些已经有，哪些要新博士补？', '统计中的独立单位是镜片、组织供体、患者还是眼？批次和同一人双眼相关怎么处理？', '生活津贴、学费申请和实验耗材经费分别由谁负责？奖学金批了但实验经费不够，主课题还能做吗？'],
      next: ['先写信给研究行政邮箱，问当前项目、注册路径和合适的第一联系人。', '准备你在角膜、眼压或仪器上的实际经历清单。'],
      gaps: ['体外材料或组织的来源和审批。', '仪器、技术员和使用时段；测量标定和独立重复。', '临床数据权限和本地服务合作。'],
      src: s('CXS13 CXS14 CXS15 CXS16'), url: 'https://www.otago.ac.nz/dsm-medicine/postgraduate/postgraduate-research-opportunities-at-the-department-of-medicine'
    },
    {
      id: 'CX04', tier: 'C', country: 'nz', place: 'dunedin',
      name: 'Tania Slatter / Francesc March', title: '视网膜转化研究',
      uni: 'University of Otago', unit: 'Medical Laboratory Science；Eye Research Otago',
      role: 'Slatter 现为 Department of Medical Laboratory Science 系主任（Faculty of Health Professional Programmes），OMNI Histology academic leader；March 现为 Honorary Associate Professor',
      topic: '视网膜炎症、退变、药物机制、临床影像',
      signal: '「Translational retinal research」旧广告 2025-06-09 截止，列在 Pathology（Dunedin）下，属于历史线索。Eye Research Otago 页面还在列视网膜炎症、退变、药物机制和临床服务研究，但它也是募捐页，不能推出有新名额或经费，募捐负责人也不是招生联系人。',
      summary: '旧项目已截止，团队还在，注册归属和新名额要重新核实。March 合著的 2026 年 OCTA 研究控制了图像质量和双眼相关；横断面差异不能证明是治疗造成的。和 Slatter 合作的机制工作，目前只核实到会议摘要。按真实经验选临床影像或细胞机制一条主线。',
      deadline: null, start: null,
      contact: [
        { email: 'tania.slatter@otago.ac.nz', note: '学术联系' },
        { email: 'admin.mlsc@otago.ac.nz', note: '当前部门行政邮箱，确认注册和申请路径' },
        { email: 'francesc.marchderibot@otago.ac.nz', note: '需要临床共同导师信息时' }
      ],
      rule: '问「有没有新版项目、现在的指导安排」，不要写成「申请贵组当前开放的 2025 岗位」。旧广告的 Pathology 归属不能直接用于新申请；March 的头衔和署名推不出驻校安排或主导师资格。',
      ruleSrc: s('CXS18 CXS24 CXS19'),
      read: [
        { title: 'Macular superficial capillary plexus perfusion density after panretinal photocoagulation in diabetic retinopathy: an OCT angiography study', url: 'https://doi.org/10.1186/s40942-026-00937-9', date: '2026-09-11', who: 'Gonzalez-Cortes 等，March 为共同作者，署名 Girona 和 Otago', what: '97 只眼的横断面 OCTA 比较，处理了双眼相关和图像质量；没有特定研究资金。', use: '临床影像分支的方法参考。', limit: '缺治疗前 OCTA，作者明确说不能把灌注差异解释为 PRP 造成。不是 Slatter 的合著论文。', src: s('CXS21') },
        { title: 'Pro Re Nata brolucizumab for early onset and treatment-naïve diabetic macular edema: A prospective study', url: 'https://doi.org/10.1177/11206721241276576', date: '2024-08-14 在线；2025-05 卷期', who: 'Bilgic 等，March 为共同作者并署 Otago', what: '前瞻性临床研究，记录视力、OCT 结构和治疗过程。', use: '可以讨论纵向临床结局的训练。', limit: '摘要没有显示随机对照；小样本里没看到某种不良事件，推不出充分安全。不说明其数据能给 Otago 新博士用。', src: s('CXS22') }
      ],
      dataNote: { text: '联合的视网膜机制线索只来自官方成果目录里的两份 2024 会议摘要：Cresswell、Walker、March、Slatter「Effects of amiloride and avastin on retinal pigmented epithelial cell fate pathways」（NZ Journal of Medical Laboratory Science 78(3):152）；March、Dolan、Slatter「Amiloride in the retina: Fibrosis and inflammation modulation」（RANZCO NZ Branch 会议）。只核实到摘要书目，没有同行评议全文。', src: s('CXS23') },
      contribute: [
        { if: '有细胞培养、组织学或定量成像经历（机制分支）', then: '讨论视网膜或 RPE 细胞状态、炎症或纤维化表型的可重复验证。问清细胞模型、样本来源、疾病相关性、毒性和功能读数、独立重复是否已有基础。', evidence: '细胞存活或标志物改变不等于患者视力获益。' },
        { if: '更擅长临床研究（临床影像分支）', then: '讨论 OCT、OCTA 质量、治疗时间轴、重复测量和视觉结局。先确定真正能拿到的授权数据和临床监督。', evidence: '这一支可能由 Medicine 或临床团队承接，不能默认和 Slatter 的机制实验是同一个资助项目。' }
      ],
      firstYear: '入学前写清一个主分支、一个具体问题、主副导师、注册单位、可用平台和资金；第一年完成方法质量核查、核心模型或队列建立，和一个判断「继续还是转线」的节点。任何一项依赖还没批的药企合作或新队列，就要有已获许可的备用路线。',
      skills: [],
      question: { zh: '现在由谁、在哪个部门担任主导师和日常指导？', en: 'Who would currently act as primary supervisor and provide day-to-day supervision, and in which department would the PhD be registered?' },
      asks: ['2025 旧项目有没有续项或新公告？现在由 Medical Laboratory Science、Pathology 还是 Medicine 注册？', '谁是符合学校要求的主导师，谁在 Dunedin 带日常，March 以什么形式参与？', '联合会议摘要对应的工作到了哪一步，哪些材料已经建立，博士题目和在读学生的工作怎么分？', 'OMNI、组织学、细胞平台的培训、预约、耗材和技术员费用能不能进项目预算？', '临床合作中的数据控制方、伦理许可和新学生访问流程是什么？拿不到国际合作数据时还有没有能完成的题目？', '有没有明确的项目经费和奖学金提名支持？「可能有药企合作」「欢迎捐助」代替不了资金文件。'],
      next: ['写信问新版项目、当前注册单位和指导安排。', '在机制和临床影像两条分支里选一条主线。'],
      gaps: ['旧项目是否续项、当前注册单位。', '常驻主导师和日常实验指导。', 'OMNI、细胞、样本资源和收费；跨机构临床数据的控制方、伦理和新成员权限。'],
      src: s('CXS17 CXS18 CXS19 CXS20 CXS21 CXS22 CXS23 CXS24'), url: 'https://www.otago.ac.nz/dsm-medicine/research/ophthalmology/eye-research-otago'
    },
    {
      id: 'R2G01', tier: 'A', country: 'uk', place: 'edinburgh', pool: 'edinburgh',
      name: 'PR-BIRD', title: 'Precision Retinal Biomarkers for Inherited Retinal Diseases',
      uni: 'University of Edinburgh', unit: 'Edinburgh–Glasgow Precision Medicine DTP',
      role: '主导师 Roly Megaw，合作导师 Tom MacGillivray、Chloe Stanton',
      topic: '遗传性视网膜病；影像、视觉功能和基因型；疾病进展预测；临床试验终点',
      signal: '官方项目页，2027 cohort。',
      summary: '整合遗传性视网膜病的影像、基因型和临床数据，做进展预测和更敏感的试验终点，需要纵向统计和图像分析。适合做过眼底病例、OCT、FAF 或视功能随访的眼科硕士。和其他爱丁堡 Precision Medicine 课题共用名额，一份申请最多列三个。',
      deadline: { date: '2027-01-11', note: '页面没给具体时刻' }, start: '2027-09-13',
      contact: [{ email: 'Roly.Megaw@ed.ac.uk', note: '主导师' }, { email: 'precision.medicine@ed.ac.uk', note: '流程咨询' }],
      rule: '正式申请走 EUCLID。',
      read: [{ title: 'Precision Retinal Biomarkers for Inherited Retinal Diseases (PR-BIRD)', url: 'https://usher.ed.ac.uk/precision-medicine-doctoral-training-programme/precision-retinal-biomarkers-for-inherited-retinal', date: '2027/28 项目', who: 'Roly Megaw、Tom MacGillivray、Chloe Stanton', what: '原始项目页。', use: '医学背景在这里有实际用处；还要证明能学或已掌握纵向统计和图像分析。', limit: '不用为了贴 AI 标签临时声称有深度学习经验。', src: s('R2GS05') }],
      contribute: [{ if: '整理过视网膜病例、OCT、FAF、视功能和随访资料', then: '准备一个「临床问题、数据来源、你做过的分析、发现、局限」的真实研究实例。', evidence: '纵向病例或影像数据分析实例。' }],
      skills: ['纵向统计、图像分析；R 或 Python 基础。'],
      next: ['对照你的论文，整理一个纵向病例或影像数据分析实例。', '查导师近期研究，列出你能处理的临床问题和技能缺口。', '和招生方核对学位完成时间和英语补交条件。', '准备 Recruitment Form。'],
      gaps: ['你的硕士研究方向、OCT、FAF、视功能经验、R 或 Python 基础未知。', '英国 2:1 等同和硕士缩短路线还没个别评估。', '国际竞争比例和个人录取概率不能从项目数推算。'],
      src: s('R2GS04 R2GS08 R2GS09 R2GS10 R2GS11 R2GS12 R2GS05'), url: 'https://usher.ed.ac.uk/precision-medicine-doctoral-training-programme/precision-retinal-biomarkers-for-inherited-retinal'
    },
    {
      id: 'R2G02', tier: 'A', country: 'uk', place: 'edinburgh', pool: 'edinburgh',
      name: '眼微血管反应与脑小血管病', title: 'Deciphering the vasoreactivity signature in the human eye for personalised stratification and treatment response in cerebral small vessel disease',
      uni: 'University of Edinburgh', unit: 'Edinburgh–Glasgow Precision Medicine DTP',
      role: '导师 Ian MacCormick、Tom MacGillivray、Stuart King、Susanne van Veluw、Joanna Wardlaw',
      topic: '视网膜血管反应；脑小血管病；动态影像和信号处理；临床队列和随机试验生物标志物',
      signal: '官方项目页，2027 cohort。',
      summary: '用 DVA 动态视网膜血管记录连接脑小血管病、脑 MRI 和治疗反应，方法包括信号处理、多变量分析和纵向建模。适合愿意从临床眼科转向神经科学、流行病学和数据研究的人；临床经验替代不了计算能力。',
      deadline: { date: '2027-01-11', note: '页面没给具体时刻' }, start: '2027-09-13',
      contact: [{ email: 'imaccorm@exseed.ed.ac.uk', note: '主导师' }, { email: 'precision.medicine@ed.ac.uk', note: '流程咨询' }],
      rule: '正式申请走 EUCLID。',
      read: [{ title: 'Deciphering the vasoreactivity signature in the human eye', url: 'https://usher.ed.ac.uk/precision-medicine-doctoral-training-programme/deciphering-the-vasoreactivity-signature-in-the', date: '2027/28 项目', who: 'Ian MacCormick 等', what: '原始项目页。', use: '先判断你是否喜欢每天处理数据、检查模型、解释不确定性。', limit: '没有写医学专业自动可接受。', src: s('R2GS06') }],
      contribute: [{ if: '愿意把 R、Python 和统计作为核心训练', then: '临床眼科经验可以连到神经科学、流行病学和试验设计。', evidence: '用公开或模拟数据展示分析流程；申请附件里不放任何未经授权的患者数据。' }],
      skills: ['信号处理、混合效应和纵向统计、交叉验证、MRI 终点。'],
      next: ['用模拟或匿名数据做一个可公开的纵向分析作品，不泄露患者资料。', '弄懂波形、混合效应、交叉验证和 MRI 终点的关系。', '在同一份爱丁堡申请里按兴趣排序，不当作独立资助池重复计算。'],
      gaps: ['数学和信号处理能力要验证；纯临床经验替代不了编程。', '截止的具体时刻和最终补学位证明的日期待确认。'],
      src: s('R2GS04 R2GS08 R2GS09 R2GS10 R2GS11 R2GS12 R2GS06'), url: 'https://usher.ed.ac.uk/precision-medicine-doctoral-training-programme/deciphering-the-vasoreactivity-signature-in-the'
    },
    {
      id: 'R2G03', tier: 'A', country: 'uk', place: 'edinburgh', pool: 'edinburgh',
      name: 'Free the Hippo', title: 'Free the Hippo – to release Glaucoma Pressure',
      uni: 'University of Edinburgh', unit: 'Edinburgh–Glasgow Precision Medicine DTP',
      role: 'Carsten Gram Hansen、Pierre Bagnaninchi、Andrew Tatham，以及 Karolinska 的 Craig Wheelock 共同指导',
      topic: '青光眼；小梁网细胞的压力感知；Hippo 通路；微流控、定量成像和组学',
      signal: '官方项目页，2027 cohort。原页列的 12 月 8 日问答活动已经结束。',
      summary: '围绕小梁网细胞怎样感受眼压做青光眼机制研究。做过细胞培养、分子实验或青光眼基础研究的人更匹配；只做过临床病例研究就要补湿实验训练。Karolinska 导师参与是科研合作，不是瑞典授位或联合博士。',
      deadline: { date: '2027-01-11', note: '页面没给具体时刻' }, start: '2027-09-13',
      contact: [{ email: 'Carsten.G.Hansen@ed.ac.uk', note: '主导师' }, { email: 'precision.medicine@ed.ac.uk', note: '流程咨询' }],
      rule: '正式申请走 EUCLID。',
      read: [{ title: 'Free the Hippo – to release Glaucoma Pressure', url: 'https://usher.ed.ac.uk/precision-medicine-doctoral-training-programme/free-the-hippo-to-release-glaucoma-pressure', date: '2027/28 项目', who: 'Carsten Gram Hansen 等', what: '原始项目页。', use: '比较它和 PR-BIRD：博士主体想做湿实验还是患者数据。', limit: '只做过临床病例研究的话，要坦白说明湿实验训练的缺口。', src: s('R2GS07') }],
      contribute: [{ if: '做过细胞培养、分子实验或青光眼基础研究', then: '直接对接课题的细胞机制部分。', evidence: '把实验记录变成技能清单，分清独立完成和只看过的技术。' }],
      skills: ['细胞培养或原代细胞、定量成像、组学。'],
      next: ['把实验记录变成技能清单，分清独立完成和只看过的技术。', '比较 PR-BIRD 和这个课题，决定博士主体做湿实验还是患者数据。', '按同一个 DTP 流程申请，最多三个课题。'],
      gaps: ['细胞培养、定量成像、组学技能未知。', 'Karolinska 合作不代表联合学位或瑞典临床资格。'],
      src: s('R2GS04 R2GS08 R2GS09 R2GS10 R2GS11 R2GS12 R2GS07'), url: 'https://usher.ed.ac.uk/precision-medicine-doctoral-training-programme/free-the-hippo-to-release-glaucoma-pressure'
    },
    {
      id: 'R2G07', tier: 'A', country: 'uk', place: 'edinburgh', pool: 'edinburgh',
      name: '眼与精神医学：锂治疗反应', title: 'Precision Psychiatry Through the Eye: Retinal Biomarkers for Predicting Lithium Response in Bipolar Disorder',
      uni: 'University of Edinburgh', unit: 'Edinburgh–Glasgow Precision Medicine DTP',
      role: '导师 Jasna Martinovic、Tom MacGillivray、Daniel Smith、Arno Onken',
      topic: 'OCT、瞳孔、视觉诱发电位和心理物理数据；双相障碍的锂治疗反应',
      signal: '官方项目页，2027 cohort。',
      summary: '团队打算用 OCT、瞳孔、视觉诱发电位和心理物理数据研究双相障碍的锂治疗反应。它是精神医学和视觉神经科学的交叉，不是已经能用的临床预测检测。医学背景能讨论眼部共病、药物和测量混杂；要接受统计和计算训练。',
      deadline: { date: '2027-01-11', note: '英国当地日期，页面没给具体时刻' }, start: '2027-09-13',
      contact: [{ email: 'J.Martinovic@ed.ac.uk', note: '主导师' }, { email: 'precision.medicine@ed.ac.uk', note: '流程咨询' }],
      rule: '申请经 Degree Finder；和其他爱丁堡课题共一份申请，最多三个。',
      read: [{ title: 'Precision Psychiatry Through the Eye: Retinal Biomarkers for Predicting Lithium Response in Bipolar Disorder', url: 'https://usher.ed.ac.uk/precision-medicine-doctoral-training-programme/precision-psychiatry-through-the-eye-retinal', date: '2027/28 项目', who: 'Jasna Martinovic 等', what: '原始项目页。', use: '医学背景可贡献 OCT 质量和眼病混杂、视功能和瞳孔测量解释、结局可解释性。', limit: '不是已经可用的临床预测检测。', src: s('R2ROOT15') }],
      contribute: [{ if: '愿意转向精神医学和视觉神经科学', then: 'OCT 质量与眼病混杂、视功能和瞳孔测量的解释、结局可解释性。', evidence: '读 Helios-BD 研究方案。' }],
      skills: ['统计、Python 或 R、信号分析。'],
      question: { zh: '眼部共病、药物暴露和测量条件会怎样影响视网膜指标和锂反应的关联？怎样区分关联和能前瞻使用的预测？', en: 'How might ocular comorbidity, medication exposure and measurement conditions affect the association between retinal markers and lithium response, and how can association be separated from prospectively usable prediction?' },
      next: ['愿意转方向的话，读 Helios-BD 研究方案，在最多三个选择里比较；不另算独立奖学金池。'],
      gaps: ['学位等同和英语；医学硕士个人资格还要评估。'],
      src: s('R2ROOT11 R2ROOT12 R2ROOT13 R2ROOT14 R2ROOT15 R2ROOT17'), url: 'https://usher.ed.ac.uk/precision-medicine-doctoral-training-programme/precision-psychiatry-through-the-eye-retinal'
    },
    {
      id: 'R2G08', tier: 'A', country: 'uk', place: 'edinburgh', pool: 'edinburgh',
      name: '多发性硬化多模态预测', title: 'Predicting Progression in Multiple Sclerosis Using Wearable Technologies, Retinal Imaging and Blood Biomarkers',
      uni: 'University of Edinburgh', unit: 'Edinburgh–Glasgow Precision Medicine DTP（Collaborative，合作方 Celestra Health Systems）',
      role: '导师 Don Joseph Mahad、Tom MacGillivray、Sethu Vijayakumar、Georgia Andreopoulou、Trinh Duong（UCL）',
      topic: '步态和传感器鞋垫、OCT、MRI、血液指标；多发性硬化进展',
      signal: '官方项目页，2027 cohort。合作型项目，一般要累计不少于三个月的非学术伙伴实践。',
      summary: '前三个目标主要是步态，OCT 在多模态融合那一个目标里，不是纯眼科博士。医学背景能贡献 OCT 神经轴索损伤的解释、视神经炎等混杂的识别、临床结局定义和纵向数据质量。先问实际眼科任务、指导和实践安排。',
      deadline: { date: '2027-01-11', note: '英国当地日期，页面没给具体时刻' }, start: '2027-09-13',
      contact: [{ email: 'don.mahad@ed.ac.uk', note: '主导师' }, { email: 'precision.medicine@ed.ac.uk', note: '流程咨询' }],
      rule: '申请经 Degree Finder；和其他爱丁堡课题共一份申请，最多三个。',
      read: [{ title: 'Predicting Progression in Multiple Sclerosis Using Wearable Technologies, Retinal Imaging and Blood Biomarkers', url: 'https://usher.ed.ac.uk/precision-medicine-doctoral-training-programme/collaborative-predicting-progression-in-multiple', date: '2027/28 项目', who: 'Don Joseph Mahad 等', what: '原始项目页。', use: '偏神经眼科的话可以比较。', limit: '只愿意做眼科影像、不想碰步态部分，就不合适。', src: s('R2ROOT16') }],
      contribute: [{ if: '偏神经眼科', then: 'OCT 神经轴索损伤的解释、视神经炎等混杂识别、临床结局定义、纵向数据质量。', evidence: '神经学、纵向统计、步态和可穿戴信号都要跨。' }],
      skills: ['纵向统计、步态和可穿戴信号、神经学。'],
      question: { zh: '在步态、MRI 和血液指标之上，OCT 还能提供多少增量预测价值？脱落、重复测量和视神经炎病史怎么处理？', en: 'How much incremental predictive value does OCT add beyond gait, MRI and blood markers, and how should dropout, repeated measures and a history of optic neuritis be handled?' },
      next: ['先问 OCT 工作占比、日常指导、产业合作时段和数据可用性，再和 PR-BIRD 等在三个名额里选。'],
      gaps: ['学位等同和英语。', '眼科工作的实际比例。'],
      src: s('R2ROOT11 R2ROOT12 R2ROOT13 R2ROOT14 R2ROOT16 R2ROOT17'), url: 'https://usher.ed.ac.uk/precision-medicine-doctoral-training-programme/collaborative-predicting-progression-in-multiple'
    },
    {
      id: 'R2G05', tier: 'A', country: 'uk', place: 'bradford',
      name: 'Bradford OCT 老化校正', title: 'Quantifying and Correcting the Effects of Ocular Ageing on Optical Coherence Tomography',
      uni: 'University of Bradford', unit: 'BBSRC Yorkshire Bioscience DTP（York 联合指导）',
      role: '导师 Jonathan Denniss、Niall McLoughlin、Zhihong Huang',
      topic: 'OCT 老化伪影；图像恢复；生理模型和模拟数据',
      signal: '官方 2027 项目目录直接链接的项目广告。',
      summary: '研究老化造成的 OCT 扫描质量下降、伪影修复和生理模型，偏计算、工程和光学；招募背景是计算机、工程、数学、物理或相关领域。有 OCT 算法、影像质量或 Python 经历的眼科硕士更值得考虑。初轮只填意向表（EOI），官网强烈不鼓励用 AI 代写，要你本人写。',
      deadline: { date: '2027-01-06', time: '17:00', tz: 'Europe/London', note: '英国时间 17:00，即巴黎 18:00、北京 1 月 7 日 01:00' }, start: '2027-10',
      contact: [{ email: null, note: '官方 EOI 表；导师联系方式见官方项目广告' }],
      rule: 'EOI 页面强烈不鼓励 AI 代写，要用本人邮箱。这里不提供可以直接提交的 EOI 答案。',
      read: [
        { title: 'BBSRC Yorkshire Bioscience DTP 2027 项目目录', url: 'https://www.yorkshirebiosciencedtp.ac.uk/apply/', date: '2027 入学', who: 'YBDTP', what: '官方目录。', use: '确认项目在列和流程。', limit: 'York 自己的 DTP 项目本轮不收国际生，这条不适用于 Bradford 注册、York 联合指导的这个项目。', src: s('R2GS13 R2GS14') },
        { title: 'Quantifying and Correcting the Effects of Ocular Ageing on Optical Coherence Tomography', url: 'https://www.findaphd.com/phds/project/quantifying-and-correcting-the-effects-of-ocular-ageing-on-optical-coherence-tomography/?p201763=', date: '2027 入学', who: 'Jonathan Denniss、Niall McLoughlin、Zhihong Huang', what: '目录直接链接的项目广告。', use: '看研究内容、招募背景和资助条款。', limit: '广告里的 GBP 21,805 是 2026/27 参考，2027/28 待定。', src: s('R2GS15') },
        { title: '2026-27 BBSRC Yorkshire Bioscience DTP Expression of Interest', url: 'https://app.onlinesurveys.jisc.ac.uk/s/leeds/2026-27-bbsrc-yorkshire-bioscience-dtp-expression-of-interest-f', date: '截止 2027-01-06 17:00 英国时间', who: 'YBDTP', what: '官方 EOI 表。', use: '初轮只交这个。', limit: '表单不发自动确认邮件，提交后保存页面记录。', src: s('R2GS16') }
      ],
      funding: '四年资助。基础奖只付英国本地学费；国际生还要拿到数量极少的学费差额 bursary，Bradford 在可以争取的学校名单里。DTP 官方说 2026 年每个国际名额有超过 100 人申请，这是历史竞争情况，不是你的录取率。签证、IHS、旅行保险和赴英旅费自理。拿到 offer 后 10 天内要决定。',
      contribute: [{ if: '有 OCT 算法、影像质量或 Python 经历', then: '直接对接图像恢复和质量评价。', evidence: '一个可以展示的成像或编程作品。' }],
      skills: ['计算、工程、光学；影像算法和编程。'],
      next: ['先判断有没有可以展示的成像或编程作品。', '本人填写 EOI，用本人邮箱。', '提交后截图保存。最多选两个 YBDTP 课题；面试入围后才补推荐信等材料。'],
      gaps: ['国际学费差额必须书面落实，不能只看「fully funded」标签。', '要确认 Bradford 注册和 York 训练的安排。'],
      src: s('R2GS13 R2GS14 R2GS15 R2GS16'), url: 'https://www.yorkshirebiosciencedtp.ac.uk/apply/'
    },
    {
      id: 'R2G04', tier: 'A', country: 'au', place: 'sydney',
      name: 'Macquarie 视网膜纳米治疗', title: 'Nanotherapeutics for neuronal and retinal protection',
      uni: 'Macquarie University', unit: '奖学金号 20257848；企业合作方 CasBio Therapeutics',
      role: '导师 Vivek Gupta',
      topic: '神经和视网膜保护；纳米颗粒设计、合成、表征和递送',
      signal: '官方明确接收 domestic 和 international 申请者。',
      summary: '核心是纳米颗粒合成、表征和递送，只有眼科临床知识做不了。适合有眼药或纳米材料实际操作的硕士。广告写学费抵扣和每年 AUD 39,700（按指数调整）的生活津贴，最长四年；大学总页的 2027 金额不同，以奖项确认为准。',
      deadline: { date: '2027-03-01', note: '页面没给具体时刻' }, start: null, startNote: '开学日未公布',
      contact: [{ email: 'vivek.gupta@mq.edu.au', note: '先交 EOI 给导师' }],
      rule: '项目 EOI 先交导师，取得支持后按大学研究学位流程申请；申请里写奖学金编号 20257848。',
      read: [
        { title: 'Nanotherapeutics for neuronal and retinal protection', url: 'https://www.mq.edu.au/research/phd-and-research-degrees/how-to-apply/scholarship-opportunities/scholarship-search/nanotherapeutics-for-neuronal-and-retinal-protection', date: '截止 2027-03-01', who: 'Vivek Gupta', what: '具体奖学金广告。', use: '看技能要求和资助条款。', limit: '没写开学日，不能承诺毕业后马上在 2027 年入学。', src: s('R2GS01') },
        { title: 'Doctor of Philosophy: entry requirements', url: 'https://www.mq.edu.au/research/phd-and-research-degrees/explore-research-degrees/doctor-of-philosophy', date: '大学总页', who: 'Macquarie University', what: 'PhD 入学要求；总页写 2027 生活津贴 AUD 40,900。', use: '对照研究经历要求。', limit: '总页金额不覆盖具体奖项 20257848。', src: s('R2GS02') }
      ],
      funding: '学费抵扣（offset）和 AUD 39,700/年（全职，按指数调整），最长四年；路线可以是一年 MRes、三年 PhD 或四年 MRes 加 PhD。大学总页 2027 写 AUD 40,900，不能自己替换项目金额。要确认奖项正式金额、offset 的金额和期限、OSHC、MRes 转 PhD 时是否重新评估。「up to four years」不等于所有直接读博的人都有四年生活费。',
      contribute: [{ if: '有纳米合成、表征或生物验证的实际操作', then: '可以考虑直接读博或研究硕士衔接。', evidence: '真实掌握的技术清单。没有的话，不优先投入精力。' }],
      skills: ['纳米颗粒合成和表征；化学、材料、纳米医学。'],
      next: ['列出真正掌握的纳米合成、表征和生物验证技术；没有的话不优先。', '准备 CV、成绩单和两位推荐人资料的 EOI，由你本人交给导师。', '得到支持后按大学流程准备研究计划和学历材料；医学与健康学部的正式申请要导师支持证明。', '问 2027 能否开学、硕士完成日、海外学费 offset、OSHC、按路线的资助年限。'],
      gaps: ['第一道门槛是合成和表征技能，不是眼科题目相关。', '2027 起始时间和指数化金额不明。', '不是每个人都必须读 MRes，先评估已有硕士的研究训练。'],
      src: s('R2GS01 R2GS02 R2GS03'), url: 'https://www.mq.edu.au/research/phd-and-research-degrees/how-to-apply/scholarship-opportunities/scholarship-search/nanotherapeutics-for-neuronal-and-retinal-protection'
    },
    {
      id: 'R2G06', tier: 'B', country: 'de', place: 'munich',
      name: 'TUM / MPI 日光与视觉节律', title: 'How daylight tunes sensory function: PhD in human visual and circadian neuroscience',
      uni: 'TUM / Max Planck Institute for Biological Cybernetics', unit: 'Translational Sensory & Circadian Neuroscience Unit',
      role: 'Manuel Spitschan；VELUX STIFTUNG 资助',
      topic: '视网膜光感受器；心理物理；瞳孔；昼夜节律和褪黑素',
      signal: '广告明确是四年工资岗位，E13（75%）。',
      summary: '通过心理物理、瞳孔和褪黑素研究人对光照的反应；要求相关硕士、人体实验和数据分析经验、R 或 Python，能配合晚间实验。对做过视功能、瞳孔或真人研究的医学硕士有交叉可能。授位大学、法律上的雇主、国际申请条件、语言考试和入职前最晚毕业证明日期都没写，所以留在 B。',
      deadline: { date: '2027-02-26', note: '页面没给具体时刻' }, start: '2027-06-01', startNote: '2027-06-01 起可以开始',
      contact: [{ email: 'manuel.spitschan@tum.de', note: '只发你本人写的邮件' }],
      rule: '实验室联系页原文：「AI-generated emails will not receive a response.」职位附件另外要求「A brief statement on your use of AI generally and in preparing this application.」联系邮件和动机表达要本人原创，工具使用如实说明。这里不提供这个岗位可以直接发的邮件或动机信。',
      read: [
        { title: 'Open positions', url: 'https://join.tscnlab.org/jobs.html', date: '截止 2027-02-26', who: 'Manuel Spitschan', what: '职位页。', use: '看要求。', limit: 'E13 75% 是工资等级和比例，不是税后收入，换算不出固定的实发金额。', src: s('R2GS17') },
        { title: 'PhD in Human Visual and Circadian Neuroscience（单页 PDF）', url: 'https://join.tscnlab.org/assets/jobs/20261207-tSCN-PhD-Human-Visual-and-Circadian-Neuroscience.pdf', date: '2026-12-07', who: 'tSCN', what: '原始职位 PDF。', use: '任务、要求、材料清单。', limit: '没写学位注册大学和国际资格。', src: s('R2GS18') },
        { title: 'How to apply', url: 'https://join.tscnlab.org/apply.html', date: '现行页面', who: 'tSCN', what: '申请说明和联系规则。', use: '确认材料和 AI 使用说明。', limit: '「不回复 AI 邮件」针对直接联系邮件；不能理解成所有材料一律不能用 AI。', src: s('R2GS19') }
      ],
      funding: '四年 E13（75%），VELUX 基金资助；具体合同要落实。学位注册和费用没写，不能推断国际学费全免。雇佣主体、税和社保、注册费、具体工作地点、搬迁和签证支持都没说明。',
      contribute: [{ if: '做过视功能、瞳孔或真人研究', then: '对接心理物理和光照反应实验。', evidence: '本人代码、写作样本、AI 使用说明。' }],
      skills: ['人体实验、数据分析、R 或 Python；晚间实验。'],
      next: ['先确认授位大学、合同主体、境外申请资格、硕士完成时间。', '按要求本人写邮件和动机表达，附本人代码、写作样本和 AI 使用说明。', '核实语言要求。'],
      gaps: ['授位注册校未明；国际和语言资格未明。', '眼科医学硕士算不算 related field 要判断；入职前能否拿到硕士学位。'],
      src: s('R2GS17 R2GS18 R2GS19 R2GS20'), url: 'https://join.tscnlab.org/jobs.html'
    },
    {
      id: 'R2UAB', tier: 'B', country: 'us', place: 'birmingham',
      name: 'UAB Vision Science PhD', title: 'Vision Science Graduate Program',
      uni: 'University of Alabama at Birmingham', unit: 'School of Optometry',
      role: '委员会审核；三次各十周的实验室轮转，完成两次后可以选主导师',
      topic: 'ocular biology、systems neuroscience、biomedical optics、patient-based vision science',
      signal: '官方项目页仍写「每年 1 月 15 日截止、秋季入学」；没核到登录后能选的 Fall 2027 项目，所以留在 B。医学和健康科学背景被列为适合的准备方向。',
      summary: '委员会审核加实验室轮转，申请前不需要拿到某位导师的承诺，可以先写清 2–3 个研究兴趣。国际申请人线上面试。录取的博士有学费、fees、单人医疗保险和每年 USD 35,000 生活费（进入 candidacy 后 USD 36,000）。MS 没有同样的资助。',
      deadline: { date: '2027-01-15', note: '年例日期，2027 门户状态未核实', uncertain: true }, start: '2027-fall', startNote: '2027 秋季，要在门户确认',
      contact: [{ email: 'sincich@uab.edu', note: '学位页上的联系人' }],
      rule: '走委员会申请。导师回信不等于录取；不要误选 MS、OD/MS 或别的 Graduate Biomedical Sciences 项目。',
      read: [
        { title: 'Vision Science Graduate Program', url: 'https://www.uab.edu/optometry/home/academics/vision-science-graduate-program', date: '现行页面', who: 'UAB', what: '项目页：截止、轮转、资助。', use: '核对资助和材料。', limit: '没写年份。', src: s('R2GS21') },
        { title: 'International applicants', url: 'https://www.uab.edu/gradadmissions/apply/international-applicants', date: '现行页面', who: 'UAB Graduate School', what: '学历评估、语言要求。', use: '选成绩认证方式。', limit: '内部评估报告只供 UAB 用。', src: s('R2GS22') },
        { title: 'Online application', url: 'https://www.uab.edu/gradadmissions/online-application', date: '现行页面', who: 'UAB Graduate School', what: '申请入口。', use: '登录后确认项目和年次。', limit: '公开部分只有账户创建和登录。', src: s('R2GS23') }
      ],
      steps: [
        { title: '先核学历和时间', text: '博士可以从本科或已获硕士进入；已获硕士的学分要求可能少，但在读硕士不等于已经认定完成。UAB 要求等同美国四年本科的学历证明，并要所有海外院校的逐门成绩评估。写清预计毕业、论文提交和最终学位证明的时间。', src: s('R2GS21 R2GS22') },
        { title: '选成绩认证方式', text: 'UAB 内部评估 USD 100，或 NACES 成员机构出的 course-by-course 报告（含 GPA）。内部报告只供 UAB 用，个别项目可能要求 NACES，付费前问 VSGP 有没有例外。WES 不是唯一途径；document-by-document 不是逐门认证。', src: s('R2GS22') },
        { title: '英语按新规则', text: 'TOEFL 4.0（新量尺）或 IELTS 6.5，成绩要在申请前两年内；TOEFL 送分码 1856，IELTS 可以用 TRF 核验。这里接受 MyBest 和 One Skill Retake，和爱丁堡不同。不要再抄旧网页的 TOEFL 80，也不要用另一所 University of Alabama 的要求。', src: s('R2GS22') },
        { title: '准备项目材料', text: 'CV、个人陈述、三封推荐信、学历材料；国际申请费 USD 60，不要求 GRE。个人陈述写你想在眼生物学、临床视觉或神经视觉里解决的问题，再列几个真正有兴趣的实验室。', src: s('R2GS21') },
        { title: '核实资金衔接', text: '官网写所有录取博士有学费和 fees、单人医疗保险、USD 35,000/年，candidacy 后 USD 36,000。第一年由研究生院等出钱，进实验室后由导师接着出到毕业。录取信里还要看保证条件、年度续约和科研进展要求、换导师时怎么衔接、家属保险、超期安排；网页没有写固定年限的无条件合同。', src: s('R2GS21') }
      ],
      funding: '学费、fees、单人保险；USD 35,000/年，candidacy 后 USD 36,000。MS 不适用。',
      contribute: [{ if: '医学或健康科学背景', then: '项目明确列为适合的准备方向。', evidence: '个人陈述里写清想解决的问题和 2–3 个实验室。' }],
      skills: [],
      next: ['本人登录门户核对年次和 PhD 项目。', '定逐门认证方式。', '准备 CV、陈述、三封推荐信和语言成绩。'],
      gaps: ['2027 的选项；个人学历等同；费用和资助条件。', 'CVNet 社群日历写了 2027-01-15，是二手线索，代替不了官方门户。'],
      src: s('R2GS21 R2GS22 R2GS23 R2GS24 R2GS29'), url: 'https://www.uab.edu/optometry/home/academics/vision-science-graduate-program'
    }
  ],

  cxCompare: {
    "title": "四条交叉路线怎么选",
    "text": "四条路线差在博士每天做什么，不只是学校不同。Schierding / Danesh-Meyer 偏临床表型和大队列计算；Vanholsbeeck 偏光学成像和方法开发；Ogbuehi / Mitchell 有直接的角膜测量实验和临床量化入口；Slatter / March 还要在细胞机制和临床视网膜研究之间收窄。只凭「眼科硕士」排不出这四条的难易。",
    "cols": [
      "路线",
      "现有公开证据",
      "本轮状态",
      "先确认什么"
    ],
    "rows": [
      {
        "route": "CX01",
        "evidence": "官方公开的 PhD 或次博士指导项目；2026 年的相关原始研究；UK Biobank 项目记录",
        "status": "B：方向明确，名额和资金未确认",
        "first": "这个公开条目现在收不收博士、走哪个联系渠道；能不能以临床表型为主线"
      },
      {
        "route": "CX02",
        "evidence": "2027 CSC 导师名单；当前指导机会标识；2026 年 PS-OCT 论文",
        "status": "B：申请窗口明确，个人匹配和资金审批待定",
        "first": "愿不愿意收医学硕士并围绕眼病设题；在哪个院系注册、谁做临床共同导师"
      },
      {
        "route": "CX03",
        "evidence": "Medicine 官方研究生入口列出二人；2025 年合作的原始实验",
        "status": "B：研究路径和联系人明确",
        "first": "现在能接哪个具体课题；设备、样本和日常指导是否齐备"
      },
      {
        "route": "CX04",
        "evidence": "现有科研团队；2025 年旧项目；联合会议摘要和 March 的临床论文",
        "status": "团队 C，旧广告 D",
        "first": "有没有新版项目；现在由哪个部门注册、谁是常驻主导师、钱从哪来"
      }
    ],
    "foot": "状态不代表录取概率，B 也不是可以直接申请的全奖岗位。有临床数据库或 OCT 分析经历，先看第一条和第三条的临床分支；愿意补数学、信号处理和编程、接受大量方法工作，再认真比较第二条；已经能独立做细胞或组织实验，第四条的机制分支更值得谈。",
    "src": []
  },

  edinburgh: {
    title: '爱丁堡五个课题共用的规则',
    items: [
      { text: '2027-01-11 截止，Degree Finder 写 2027-09-13 开学。截止页没写时刻，这里不补「23:59」。', src: s('R2GS08 R2GS11') },
      { text: '只交一份 EUCLID 申请，最多列三个课题和各自主导师。Recruitment Form 上传到 Research Proposal 栏，另附 CV；不要求另写研究计划。', src: s('R2GS08 R2ROOT12') },
      { text: '推荐信和英语可以在初轮截止后补，但要满足最终 offer 的条件。2027/28 IELTS Academic 总分 6.5、各项 6.0；2026-01-21 起的新 TOEFL 总分和各项 4.5，旧制 92、各项 23。不接受 IELTS One Skill Retake 和 TOEFL MyBest。', src: s('R2GS11') },
      { text: '国际生可以申请，国际人数最多占 cohort 的 30%。入选的国际生学费按本地标准支付、国际差额免除；生活费按 UKRI 标准，现行 FAQ 写至少 GBP 21,805/年，2027/28 以 offer 为准。另有每年 GBP 5,000 研究经费（给课题组）和 GBP 300 会议差旅，不是个人生活费。', src: s('R2GS09 R2GS10') },
      { text: '资助覆盖获批的 3.5 或 4 年，超期注册费不包；签证、IHS、机票没看到承诺。', src: s('R2GS10') },
      { text: '门槛是相关领域 UK 2:1 或国际等同，即将取得学位的人可以申请。本科路线 48 个月；已有相关硕士可能走 42 个月（也可选 48），由学校认定。硕士还没毕业，不能假定一定能缩到 42 个月；最迟补交学位证明的日期没写，要对照你的毕业时间和 offer。', src: s('R2GS08 R2GS12') },
      { text: '网页上有几个课题，推不出录取概率。', src: s('R2ROOT14') }
    ],
    links: [
      { label: '招生页', url: 'https://usher.ed.ac.uk/precision-medicine/app-process-eligibility-criteria' },
      { label: 'FAQ', url: 'https://usher.ed.ac.uk/precision-medicine/app-process-eligibility-criteria/faq' },
      { label: '资金页', url: 'https://usher.ed.ac.uk/precision-medicine/student-guide/funding-information' },
      { label: '2027 Degree Finder', url: 'https://study.ed.ac.uk/programmes/postgraduate-research/919-precision-medicine' }
    ]
  },

  excluded: {
    title: '没有列为当前机会的线索',
    rows: [
      { lead: 'King’s College London Glaucoma UK Studentship，2027-02 开始', status: 'D 历史', reason: '2026-09-20 已截止，而且只写了本地学费；「2027 开始」不等于现在能申请。', src: s('R2GS25') },
      { lead: 'QUB Targeting Aldehyde Damage / Stargardt，2027-01-04 截止', status: '不适合你的国际全奖', reason: '原始资金条款要求 UK、ROI、EU settled 等国籍或居住资格；通用的国际学生段落抵消不了具体奖项的限制。', src: s('R2GS26') },
      { lead: 'QUB AI-guided drug repurposing、intranasal mRNA retina', status: '暂不列入', reason: '只搜到聚合网站的新广告，没拿到足够的官方项目和资金原文，不能只凭「Students Worldwide」。', src: [] },
      { lead: 'NTU Tong Ling optoretinography / functional neuroimaging', status: '不算新增 A', reason: '有可靠的具名实验室招生线索，但 2027 的资金和截止没核完；工程门槛高。AGS 国际路径另有新加坡自主大学学历要求，不能默认华科在读符合；WRIN 有地区偏好。', src: s('R2GS27 R2GS28') },
      { lead: '旧 SINGA、Surrey、PANDORA 其他职位', status: '不作新增', reason: '有的只有旧页或二手页面、已过截止、缺本地学费以外的资助，或日期互相矛盾。没找到不代表这些地方没有机会。', src: [] },
      { lead: 'UEF、Aarhus AR、UCL 和悉尼大学奖学金', status: '不重复计', reason: '第一轮已列入；大学奖学金窗口开着，不说明具体的眼科课题在招。', src: [] }
    ],
    note: '这一轮新发现偏英国，因为英国有明确写 2027 cohort 的官方项目页。没有为了地区平衡，把亚洲常年导师目录或欧洲旧职位填成 A。亚洲可以沿第一轮的 NUS、Duke-NUS/SERI、香港、日本、韩国路径继续。'
  },

  timeline: {
    title: '截止和入学',
    axis: ['2026-12-01', '2028-06-30'],
    rows: [
      { id: 'bradford', label: 'Bradford OCT 老化校正', routes: ['R2G05'], deadline: '2027-01-06', time: '17:00 英国时间；北京 1 月 7 日 01:00', intake: [['2027-10-01', '2027-10-31']], intakeLabel: '2027 年 10 月开始' },
      { id: 'edinburgh', label: '爱丁堡 Precision Medicine 五个课题', routes: ['R2G01', 'R2G02', 'R2G03', 'R2G07', 'R2G08'], deadline: '2027-01-11', time: '页面没给时刻', intake: [['2027-09-13', '2027-09-13']], intakeLabel: '2027-09-13 开学' },
      { id: 'uab', label: 'UAB Vision Science', routes: ['R2UAB'], deadline: '2027-01-15', uncertain: true, time: '年例日期，2027 门户未核实', intake: [['2027-08-01', '2027-09-30']], intakeLabel: '2027 秋季', intakeUncertain: true },
      { id: 'uoads-feb', label: '奥克兰 UoADS 2 月轮', routes: ['NZ2-01', 'NZ2-02', 'NZ2-03', 'NZ2-04', 'NZ2-05', 'NZ2-06', 'NZ2-07', 'CX01', 'CX02'], deadline: '2027-02-01', time: '2 月 1 日前申请', intake: [['2027-06-01', '2027-11-30']], intakeLabel: '入学 2027 年 6–11 月', note: '预计 2027 年中毕业、材料成熟的话可以看这一轮；仍要导师和学院支持。奖学金结果预计 4 月 1 日前公布。' },
      { id: 'csc', label: 'CSC 与奥克兰合作渠道', routes: ['CX02'], deadline: '2027-02-01', time: '截止前提交大学申请', intake: [], intakeLabel: '', note: '要满足 CSC 身份条件；普通有条件录取里「英语以后补」的做法代替不了 CSC 的背书要求。' },
      { id: 'tum', label: 'TUM / MPI 日光与视觉节律', routes: ['R2G06'], deadline: '2027-02-26', time: '页面没给时刻', intake: [['2027-06-01', '2027-07-31']], intakeLabel: '2027-06-01 起', intakeOpen: true },
      { id: 'mq', label: 'Macquarie 视网膜纳米治疗', routes: ['R2G04'], deadline: '2027-03-01', time: '页面没给时刻', intake: [], intakeLabel: '开学日未公布' },
      { id: 'uoads-may', label: '奥克兰 UoADS 5 月轮', routes: ['NZ2-01', 'NZ2-02', 'NZ2-03', 'NZ2-04', 'NZ2-05', 'NZ2-06', 'NZ2-07', 'CX01', 'CX02'], deadline: '2027-05-01', time: '', intake: [['2027-09-01', '2027-11-30'], ['2028-02-01', '2028-02-29']], intakeLabel: '入学 2027 年 9–11 月或 2028 年 2 月', note: '英语、论文或导师匹配还要时间的话，这是真实的后续窗口。奖学金结果预计 7 月 1 日前公布。' },
      { id: 'uoads-aug', label: '奥克兰 UoADS 8 月轮', routes: ['NZ2-01', 'NZ2-02', 'NZ2-03', 'NZ2-04', 'NZ2-05', 'NZ2-06', 'NZ2-07', 'CX01', 'CX02'], deadline: '2027-08-01', time: '', intake: [['2028-02-01', '2028-05-31']], intakeLabel: '入学 2028 年 2–5 月', note: '适合有计划地准备 2028 年初入学。奖学金结果预计 10 月 1 日前公布。' }
    ],
    legendDeadline: '截止',
    legendIntake: '入学窗口',
    legendToday: '今天',
    notes: [
      { text: 'UoADS 的入学月份用官网「国际候选人、资格学历来自境外」那一列；身份属于别的类别，要看对应的列。', src: s('R2ROOT06') },
      { text: 'UoADS 可以考虑还在读、没有最终成绩的申请者，可能给有条件录取或奖学金。所以还没硕士毕业不等于不能申请，但入学前必须满足条件。', src: s('R2ROOT06') },
      { text: '九个月规则：正式递交后九个月内必须入学。选某一轮最晚的入学月（比如 5 月轮的次年 2 月、8 月轮的次年 5 月）时，和更早递交会有时间交界，先问学院怎么填。不要为了表单填假的入学日期，也不用等到截止当天才申请。', src: s('R2ROOT02 R2ROOT06') },
      { text: 'FMHS 的流程有先后：先确定能接收你的导师和题目，和导师完成研究意向，再进学术和资助评审。竞争 UoADS 时，导师要认可研究意向，并在截止前提交 Supervisor Environment Letter。你只把 CV 和成绩单传上去，奖学金材料并没有齐。', src: s('R2ROOT04') },
      { text: '通用申请页说「可以暂时没有导师」，这句话不覆盖 FMHS 更具体的要求。跨学院时，先确定实际的注册学院和主导师。', src: s('R2ROOT02 R2ROOT03 R2ROOT04') },
      { text: '奥克兰一般博士审核可能要 8 周或更久；FMHS 还有导师和学院环节。截止日不是开始准备的日子。', src: s('R2ROOT03 R2ROOT04') },
      { text: '奥塔哥的博士奖学金按季度评审，院系流程要跟上。具体轮次、完整申请要求和提名时间问院系；按季度评审不等于资金暂停。', src: s('R2ROOT05 R2ROOT08') }
    ],
    decide: {
      title: '2027 还是 2028',
      near: { title: '可以争取近的窗口', items: ['已经有能讲清楚的研究工作', '毕业时间对得上', '英语已达标，或项目允许后补且时间来得及', '推荐人能配合', '课题和资金渠道清楚'], then: '集中精力做少量强匹配的申请。' },
      later: { title: '转到后面的轮次', items: ['还不知道自己想做什么', '研究训练说不清楚', '关键实验或定量技能和岗位差距明显', '毕业或规培时间冲突', '必须全奖，但目前只有自费接收'], then: '用几个月补关键证据和匹配，比仓促把名字填进系统有用。这是规划建议，不是对你能力的判断。' }
    }
  },

  materials: {
    title: '材料',
    profile: {
      title: '先给自己写一页',
      text: '这页用来做选择，不发给学校。不需要护照号、身份证号、病历或家里的银行信息。',
      cols: ['项目', '要写什么', '影响哪个决定'],
      rows: [
        ['学位和进度', '学硕还是专硕；学位正式中英文名称；年级；预计答辩、毕业、授位月份', '研究资格评估、能否按时入学'],
        ['眼科方向', '当前亚专业；硕士论文一句话；最想继续和最不想继续的方向', '导师匹配、要不要转方向'],
        ['研究证据', '已发表、已接受、在投、准备中分开列；本人实际贡献；能拿出来的论文、代码或实验记录', '竞争力和联系内容'],
        ['方法', '每项写「独立完成、参与完成、只上过课、还没学过」', '课题能不能做'],
        ['成绩和英语', '本硕成绩，有排名就写；考试类型、日期、总分和单项', '入学和奖学金门槛、要不要重考'],
        ['时间', '最早能出国的月份；是否必须先完成规培或当前合同', '2027 还是 2028'],
        ['职业目标', '回国临床科研、海外研究、产业、长期海外临床等，按自己的偏好排序', 'PhD 类型、之后的临床注册'],
        ['地区偏好', '新西兰是不是自己的首选；能接受哪些国家；家庭和生活限制', '地区分配，不由别人替你默认'],
        ['资金', '是否必须全奖；一年能承受多少缺口和一次性启动费用', '录取后能不能真的去'],
        ['身份', '只写影响奖学金的国籍或居留类别；是否满足 CSC 项目条件', '国际奖学金、CSC、MSCA 流动规则']
      ],
      foot: '暂时没有论文，也可以先整理做过的研究工作。论文很多，也要证明自己负责了什么；题目、作者位次和影响因子代替不了具体的贡献说明。'
    },
    pack: {
      title: '研究资格证据包',
      text: '奥克兰要求既往有实质研究经历；奥塔哥的硕士路线通常要求总体和研究部分都达到等值 B+，研究部分至少 0.25 EFTS。0.25 EFTS 是全日制等值工作量，不要自己把中国学分或月数机械换算，最终由学校认定。',
      src: s('R2ROOT01 R2ROOT05'),
      cols: ['证据', '内容', '谁来证明'],
      rows: [
        ['正式培养方案', '课程、研究方法训练、毕业论文要求和研究部分占比', '学院或研究生院正式文件'],
        ['学位和成绩', '本硕成绩单、评分标准、在读和预计毕业证明；英文名称一致', '学校出具或认可的译本'],
        ['论文摘要', '问题、设计、对象、方法、主要结果或当前进度、局限', '本人写，导师核对'],
        ['研究工作量说明', '起止时间、全日制研究时间、临床和研究怎么分配、论文字数或学分', '硕士导师或项目负责人据实证明'],
        ['贡献说明', '自己负责的设计、实验或采集、分析、写作；团队部分单列', '本人加导师确认，附证据示例'],
        ['学术推荐', '研究独立性、解决困难的实例、和同阶段学生比较的依据', '了解你研究工作的导师']
      ],
      foot: '六项是建议的证明结构，不是每所学校都要六份独立附件。不要为了突出研究性改写正式学位名称，也不要把临床轮转全算成科研时间。资格不够时，先请学校说明缺哪项证据，再比较补研究经历、做研究助理、读研究型硕士的时间和成本。'
    },
    misses: {
      title: '最容易漏的三项',
      items: [
        { title: '研究工作量', text: '把临床轮转和研究时间分开，写清论文的实际研究过程和考核方式。奥塔哥用 0.25 EFTS 描述研究部分的最低工作量之一；不能只写「读了三年」。国际学历由学校个别评估。', src: s('R2ROOT05') },
        { title: '本人贡献', text: '把共同项目拆成设计、样本和数据处理、实验、统计、图表、写作，分别写自己独立完成、共同完成，还是只接受了培训。没发表的规范研究也可以讲；发表了的论文也要说明你的作用。', src: [] },
        { title: '评分标准和推荐人', text: '奥克兰要求成绩材料附评分尺度；近五年没在奥克兰读过书的博士申请者要两份能评价研究能力的学术推荐，其中一位应是研究生论文导师。推荐信按学校发出的流程提交，不要代写、代发。', src: s('R2ROOT02 R2ROOT03') }
      ]
    },
    outputs: {
      title: '先做的四份小材料',
      cols: ['材料', '长度', '解决什么问题'],
      rows: [
        ['研究训练摘要', '1 页', '学校能不能看懂你学位里的研究部分'],
        ['本人贡献表', '1 页', '导师能不能判断你会做什么'],
        ['定向学术 CV', '约 2 页，按学校要求调整', '和目标项目相关的经历是否清楚'],
        ['研究兴趣说明', '1 页或按学院规定', '联系邮件能不能围绕一个可以讨论的问题']
      ],
      foot: '长度是准备建议，以正式系统的要求为准。爱丁堡 Precision Medicine 要的是 Recruitment Form，明确不要求另写研究计划。',
      src: s('R2ROOT12')
    },
    summaryTemplate: {
      title: '英文研究训练摘要模板',
      body: 'Official programme title: [按学校正式英文名称填写]\nInstitution and expected award date: Huazhong University of Science and Technology, [Month Year]\nResearch component: [Thesis/dissertation/research project; official credits or documented workload; do not call it an MSc by Research unless it is one]\nProject title and question: [one sentence on the clinical problem and the research question]\nStudy design and methods: [design; sample source; analysis or laboratory methods]\nResearch period and workload: [Dates; documented allocation of research time; source of confirmation]\nMy individual contribution: [3–5 items you can evidence]\nProgress and outputs: [thesis status / manuscript / abstract / analysis files; if no results yet, the current stage]\nSupervision and assessment: [supervisor; assessment method; thesis grade if available]\nAvailable supporting documents: [documents you can actually provide]'
    },
    cv: {
      title: '两页学术 CV 的顺序',
      items: [
        ['姓名和联系方式', '学术邮箱、所在城市，有 ORCID 就写；不放照片、身份证号和太多私人信息。'],
        ['Research interests', '2–3 个互相关联的研究问题；不要把几乎所有眼科方向都列上。'],
        ['Education', '本硕正式学位、学校、时间、预计毕业；成绩和评分尺度一起给。'],
        ['Research experience', '每项写问题、方法、本人贡献、可核验的结果；优先放最相关的 1–3 项。'],
        ['Publications and presentations', '按已发表、已接受、在投、摘要或会议分开列；共同一作只在有依据时标注。'],
        ['Methods and technical skills', '按熟练程度分类，面试时能演示或解释。'],
        ['Clinical training', '客观列出培训和轮转；执照和注册状态写准确，不暗示已有目标国家的临床执业资格。'],
        ['Awards, languages and referees', '英语写考试日期和单项；推荐人先征得同意，再按申请系统要求提交。']
      ],
      examples: [
        ['太笼统', 'Participated in a retinal imaging project.'],
        ['可以填', '[Defined / helped define] [clinical phenotype] with [supervisor/team], [curated / helped curate] [verified number] eligible examinations, and [independently performed / assisted with] [specific analysis] using [tool].'],
        ['只做过标注', 'Annotated [type of images] under [actual grading protocol]. [Only if you did it: Assessed agreement with [reference grader/method].]'],
        ['项目没做完', 'Developed the protocol for [question]; ethics review is [actual stage], and recruitment has [actual status].']
      ],
      examplesFoot: '方括号里按事实选择。数量、分析方法和结果都要有证据，不要用假数据把模板填「完整」。'
    },
    interest: {
      title: '一页研究兴趣说明',
      text: '一个主问题加一个备选问题。奥克兰通用申请帮助页给的是一页研究意向；FMHS 另有研究计划模板和导师认可要求，按目标学院的实际要求来。',
      src: s('R2ROOT02 R2ROOT04'),
      working: '工作标题：[疾病或人群]中的[可测量的问题]',
      parts: [
        { pct: 15, name: '临床起点', text: '哪类患者或研究对象面对什么问题？现有方法哪里不够？不要只写「疾病负担很大」。' },
        { pct: 15, name: '研究问题', text: '写明人群、暴露或干预、主要结局、比较对象。预测、因果、机制问题分开界定。' },
        { pct: 30, name: '拟议方法', text: '设想的设计、需要的数据或样本、主要分析、验证方式。已有资源和待导师确认的资源分开写。' },
        { pct: 20, name: '可行性与风险', text: '数据权限、样本招募、设备、伦理、共同指导；关键资源不到位时，什么备用设计还能回答核心问题？' },
        { pct: 20, name: '本人准备与导师匹配', text: '已有的临床或研究能力、要补的具体方法、目标组能提供的互补支持。' }
      ],
      foot: '不能默认能把国内医院的患者资料带到海外，也不要在没有机构授权时写「拥有某医院数据」。前期讨论可以用变量说明、合规的公开数据或纯研究设计。'
    },
    proof: {
      title: '每个说法都要有证据',
      text: '准备一个五分钟版本：问题为什么重要；研究对象或实验单位是什么；设计为什么这样选；自己完成了哪部分；最关键的结果和不确定性；如果重做会改什么。用「我完成了」「我协助了」「由共同作者完成」分别说明。没有阳性结果也能展示可靠的训练，但不能把没做完的分析或打算做的实验说成成果。',
      cols: ['要证明的能力', '合适的证据', '要避免的失真'],
      rows: [
        ['问题与设计', '真实开题摘要、研究流程、主结局定义和关键修改记录', '只列病种和热门技术，没有能检验的问题'],
        ['临床研究', '脱敏的变量字典、纳排标准、随访时间轴、允许分享的质量核查', '把接触过患者说成独立完成队列研究'],
        ['统计和编程', '自己能解释的脚本、README、公开或合成数据上的演示', '为申请临时下载代码，却讲不清拆分、缺失和模型假设'],
        ['实验', '经许可分享的 SOP、对照设计、独立重复和批次记录、失败排查', '把看过或协助过的实验说成能独立完成'],
        ['影像', '伪影和质量判据、人工判读一致性、评价流程', '只放好看的图，不交代患者层面的独立性'],
        ['论文贡献', '已发表、接收、在审的准确状态，逐项本人贡献，推荐人能佐证的任务', '把在审写成发表，或把团队工作全写成个人成果']
      ],
      foot: '分享材料前先拿到必要的许可。不需要给潜在导师发原始患者资料、完整病历或未经授权的图像。'
    },
    tasks: {
      "title": "准备任务",
      "text": "按你实际要走的路线挑。除了学校写明的节点，不预设毕业时间。推荐和导师材料按学校系统提交；做完这些不代表已经得到导师同意或满足录取条件。",
      "items": [
        {
          "id": "M01",
          "name": "本人背景与目标",
          "text": "写清硕士类型、研究方向、预计毕业月、想入学的月份和职业目标；还不知道的先空着。",
          "src": []
        },
        {
          "id": "M02",
          "name": "研究资格证据",
          "text": "汇总培养方案、研究学分或时间、论文要求、研究方法和独立贡献；不能只凭「眼科硕士」说自己合格。",
          "src": [
            "R2ROOT01",
            "R2ROOT05"
          ]
        },
        {
          "id": "M03",
          "name": "成绩与评分尺度",
          "text": "本科和硕士成绩单、正式评分尺度、在读或毕业证明和需要的译件；以目标学校要求为准。",
          "src": [
            "R2ROOT01",
            "R2ROOT02"
          ]
        },
        {
          "id": "M04",
          "name": "研究训练摘要",
          "text": "一页写研究问题、设计、样本或数据、分析方法、本人贡献和结果；没有权限分享的数据不放。",
          "src": [
            "R2ROOT02",
            "R2ROOT05"
          ]
        },
        {
          "id": "M05",
          "name": "学术 CV 与成果",
          "text": "只写真实经历、技能和论文状态；已发表、录用、投稿、在做分开写，共同署名不等于独立完成。",
          "src": []
        },
        {
          "id": "M06",
          "name": "英语与有效期",
          "text": "逐校核考试类别、总分和单项、有效期和提交时间；CSC 的校方背书不能带着没满足的英语条件。",
          "src": [
            "R2ROOT07",
            "R2ROOT17"
          ]
        },
        {
          "id": "M07",
          "name": "论文阅读与研究问题",
          "text": "每个要联系的方向选一项近期研究，写出你对方法的理解、你能做的部分和一个具体问题。",
          "src": [
            "NZD01",
            "NZD02"
          ]
        },
        {
          "id": "M08",
          "name": "联系人与称谓",
          "text": "核对当前官方邮箱、职称和联系规则；奥克兰 Ophthalmology 不回应一般岗位询问，按具体广告的渠道办。",
          "src": [
            "R2ROOT09",
            "R2ROOT10"
          ]
        },
        {
          "id": "M09",
          "name": "本人审核联系内容",
          "text": "只在渠道允许时由你自己修改、决定发不发；Bradford EOI 强烈不鼓励 AI 写作，TSCN 不回复 AI 生成的邮件。",
          "src": [
            "R2GS13",
            "R2GS17"
          ]
        },
        {
          "id": "M10",
          "name": "推荐人",
          "text": "先征得推荐人同意。奥克兰对近五年没在该校读过书的申请者通常要两份学术推荐，其中一位是论文导师；UAB 要三份。",
          "src": [
            "R2ROOT03",
            "R2GS21"
          ]
        },
        {
          "id": "M11",
          "name": "FMHS 导师确认",
          "text": "申请 FMHS 博士要先确认导师；ABI、Physics 等按各自注册单位的流程，不能照搬 FMHS 的步骤。",
          "src": [
            "R2ROOT03",
            "R2ROOT04",
            "NZD02"
          ]
        },
        {
          "id": "M12",
          "name": "研究意向与导师意见",
          "text": "写一页研究意向和导师讨论；FMHS 按它的模板和实际申请路径改，初稿不当定稿。",
          "src": [
            "R2ROOT02",
            "R2ROOT04"
          ]
        },
        {
          "id": "M13",
          "name": "UoADS 材料",
          "text": "竞争 UoADS 的话，按奖学金截止安排导师认可的研究意向和 Supervisor Environment Letter，并在博士申请里选择考虑奖学金。",
          "src": [
            "R2ROOT04",
            "R2ROOT06"
          ]
        },
        {
          "id": "M14",
          "name": "奥克兰递交月份",
          "text": "拟入学日期要在正式递交后九个月内；2028 年入学现在可以咨询，正式递交按目标月份倒推。",
          "src": [
            "R2ROOT02"
          ]
        },
        {
          "id": "M15",
          "name": "CSC 资格与国内节点",
          "text": "自己确认国籍、CSC 类别、英语、华科校内和国内申报节点；2027-02-01 是奥克兰这个合作项目的校方节点，不能代替国内截止。",
          "src": [
            "R2ROOT07",
            "CXS10",
            "CXS11"
          ]
        },
        {
          "id": "M16",
          "name": "爱丁堡一份申请",
          "text": "最多选三题，只交一份 EUCLID 申请；用必需的 Recruitment Form 代替单独的研究计划，其他材料按项目要求补。",
          "src": [
            "R2ROOT11",
            "R2ROOT12",
            "R2ROOT14"
          ]
        },
        {
          "id": "M17",
          "name": "Bradford EOI",
          "text": "最多选两题；EOI 由你本人完成，并确认有没有覆盖国际学费差额的资助。截止 2027-01-06 英国时间 17:00。",
          "src": [
            "R2GS13",
            "R2GS14",
            "R2GS15",
            "R2GS16"
          ]
        },
        {
          "id": "M18",
          "name": "Macquarie EOI",
          "text": "先通过项目渠道联系、拿到支持，再走 HDR 正式申请；核研究资格、纳米材料技术基础和奖学金覆盖的学费范围。",
          "src": [
            "R2GS01",
            "R2GS02",
            "R2GS03"
          ]
        },
        {
          "id": "M19",
          "name": "UAB 门户与成绩认证",
          "text": "确认 Fall 2027 项目和当年截止后再交费；海外成绩要逐门认证，比较 UAB 内部评估和 NACES 机构两种做法和费用。",
          "src": [
            "R2GS21",
            "R2GS22",
            "R2GS23",
            "R2GS24",
            "R2GS29"
          ]
        },
        {
          "id": "M20",
          "name": "资助 offer 逐项核对",
          "text": "学费、生活费、保险、研究经费、最长资助年限、第四年、教学或工作义务、入学条件；导师的研究经费不是给你的奖学金。",
          "src": [
            "R2ROOT13",
            "R2GS01",
            "NZD22"
          ]
        }
      ]
    }
  },

  contact: {
    title: '联系导师',
    rules: [
      { text: '先看项目或院系接不接受主动咨询，再决定联系导师、研究生协调员还是走正式申请入口。奥克兰 Ophthalmology 系公开表示不回复一般性的潜在岗位咨询；SOVS 和具体的公开导师项目规则不一样，不能混用。', src: s('R2ROOT09') },
      { text: '第一轮围绕一个明确方向联系少数几个人。发出前核对事实，内容要你自己认可。', src: [] },
      { text: '附件按官方要求。一般咨询可以从 CV 和一页研究摘要开始；Otago 建议附完整学术记录、CV、以前的论文和拟议资助情况，按具体院系调整。', src: s('R2ROOT05') },
      { text: '每张卡里的「可以问的问题」是根据公开研究提出的候选构想，导师还没认可。联系前至少读懂相关论文的摘要、研究对象、核心方法和局限。有些来源只核实到摘要或会议材料，不能写「我认真读了您的全文」。', src: [] },
      { text: '遇到明确限制 AI 写信的实验室或表单（Bradford EOI、TUM/MPI），这些信息只用来核对，申请表达由你本人按项目要求完成。', src: s('R2GS16 R2GS19') },
      { text: '第一封信的任务是确认匹配、对方收不收人和下一步。不要把全部经历、所有论文摘要和完整研究计划塞进一封信。', src: [] }
    ],
    questions: {
      title: '一定要问清的八个问题',
      items: [
        '在我能入学的月份，您或团队有没有指导容量？谁是主导师，谁带日常？',
        '这是已有资金的课题，还是要一起去竞争奖学金？资助结果大概什么时候能定？',
        '我现在的研究训练适不适合直接申请？还要什么材料来评估资格？',
        '哪些能力入学前必须有，哪些可以读博时培训？',
        '数据、样本、平台、伦理审批各在什么状态？第一年能开始做什么？',
        '临床数据或实验模型延误时，有没有可行的备用研究任务？',
        '生活费、国际学费、保险、研究开支、第四年的费用分别由谁出？',
        '之后能不能和在读博士单独聊聊，了解反馈方式、工作节奏和学生支持？'
      ],
      foot: '回答记进跟踪表；没有具体依据之前，「待确认」就留着。研究经费总额和导师的乐观预期，不能填进「生活费已落实」那一栏。'
    },
    templates: {
      title: '邮件草稿',
      text: '方括号里的内容必须用真实经历替换；没有依据的句子删掉。只有真的附了文件，才保留附件那句。这些草稿都没有发出。',
      items: [
        { id: 'A', title: 'Jay South：临床视觉、弱视、视觉康复', route: 'NZ2-05', when: '你对她列出的至少一个方向有真实兴趣。', subject: 'Prospective PhD enquiry: [specific vision topic], [2027/2028]', body: "Dear Dr South,\n\nI am currently studying for a master's degree in ophthalmology at Huazhong University of Science and Technology, with expected completion in [month/year]. My thesis concerns [question], and my own contribution has been [specific, verifiable work].\n\nYour supervision profile lists interests in amblyopia, binocular vision and visual rehabilitation. I am particularly interested in whether [one focused question, for example how a feasible visual assessment relates to a meaningful functional outcome] could form part of a clinically grounded PhD.\n\nWould you be open to discussing supervision for [intended start date]? I would also appreciate advice on the research preparation you would expect and whether there may be project funding or a suitable university scholarship route. My current strengths are [actual skills], and I would need further training in [specific methods].\n\n[If actually attached: I have attached a concise CV and a one-page summary of my research training and interests.]\n\nThank you for considering my enquiry.\n\nKind regards,\n[Full name]" },
        { id: 'B', title: '视网膜基础或转化研究，以 Acosta 为例', route: 'NZ2-01', when: '已核对当前官方导师页和邮箱，至少读过准备讨论的摘要。问题选自你真正关心的疾病过程；不要声称会动物实验、细胞培养或组学。', subject: 'Prospective PhD enquiry: retinal [mechanism/function], [intended year]', body: "Dear Associate Professor Acosta,\n\nI am a master's student in ophthalmology at Huazhong University of Science and Technology, expecting to complete my degree in [month/year]. My current research examines [question], using [methods actually used]. I have personally undertaken [contribution].\n\nYour work on retinal function and disease mechanisms is relevant to my interest in [specific disease process]. I would like to explore how [candidate mechanism or intervention] could be linked to [clinically meaningful functional outcome], with a research design suited to the models and facilities available in your group.\n\nCould you advise whether you expect to consider PhD applicants for [start period], and what experimental preparation would be essential before entry? I would also welcome guidance on possible project funding or the timing of a university scholarship application.\n\n[If actually attached: My CV and a one-page research summary are attached.] I would be happy to provide my thesis summary and academic record for an initial discussion of fit.\n\nKind regards,\n[Full name]" },
        { id: 'C', title: 'Jacqui Ramke：眼健康服务与不平等', route: 'NZ2-06', when: '你接受公共卫生或流行病学方向；不要只因为「看起来不用编程」选它。', subject: 'PhD enquiry: [eye-care access question], [intended year]', body: "Dear Associate Professor Ramke,\n\nI am completing a master's degree in ophthalmology at Huazhong University of Science and Technology, with an expected award date of [month/year]. My [documented clinical or research work] has led me to an interest in [a specific barrier to timely or effective eye care]. My present research contribution is [verified example].\n\nI would like to investigate [a focused service or access question], and to understand which qualitative, quantitative or mixed methods would be most useful. Your work on underserved populations and effective eye-care coverage makes this a relevant direction to explore.\n\nMight there be scope for a PhD starting in [period], either within an existing project or through a university scholarship application? I would be grateful to understand the group's priorities, the training needed, and how community partnerships and data governance would shape a suitable project.\n\n[If actually attached: I attach my CV and a brief research-training summary.] I would welcome the opportunity to discuss whether my background could contribute.\n\nKind regards,\n[Full name]" },
        { id: 'D', title: '奥塔哥 Medicine 研究行政入口', route: 'CX03', when: '用于 Medicine 列出的方向，比如 Ogbuehi、Mitchell 的角膜和眼压测量。Slatter 现在在 Medical Laboratory Science，她的视网膜线索不能默认转给 Medicine，先向她所在单位核对。', channel: 'medicine.research-administrator@otago.ac.nz', subject: 'Prospective ophthalmic PhD: supervision and research-background enquiry', body: "Dear Postgraduate Research Team,\n\nI am currently studying for a master's degree in ophthalmology at Huazhong University of Science and Technology and expect to graduate in [month/year]. I am interested in [specific research direction] and saw the department's research opportunities relating to [named topic or team].\n\nMy programme's official title is [exact title]. It includes a supervised thesis on [question], with [documented research component or workload]. My role has involved [specific work], and I can provide a thesis summary, academic record and details of research-methods training.\n\nCould you advise which postgraduate coordinator or supervisor would be the appropriate first contact, whether the proposed team is considering PhD candidates for [period], and what evidence would assist an assessment of my research preparation? I would also appreciate guidance on the relevant doctoral scholarship review round.\n\nThank you for your advice.\n\nKind regards,\n[Full name]" },
        { id: 'E', title: '奥克兰招生资格咨询', route: null, when: '问清学位材料怎么评估。这是资格和流程咨询，不等于导师接收或正式入学评估。', channel: 'admission@auckland.ac.nz', src: s('R2ROOT01'), subject: 'Doctoral eligibility documentation: ophthalmology master\'s at HUST', body: "Dear Admissions Team,\n\nI am a current master's student in ophthalmology at Huazhong University of Science and Technology and am considering a PhD in [subject/faculty], starting in [month/year]. My official programme title is [exact title], and my expected award date is [date].\n\nI would like to clarify the documentation needed to assess the significant-research requirement. My programme includes [supervised thesis/research component], with [official credits or documented workload], assessed through [actual assessment process]. I can provide my transcript with the institutional grading scale, a thesis summary, a description of my individual contribution, and confirmation from my supervisor.\n\nWould these be the appropriate documents for an initial eligibility assessment, and is there any additional evidence you require for this type of qualification? Please also advise whether I should direct this enquiry to the proposed faculty or proceed through the formal doctoral application process.\n\nThank you for your guidance.\n\nKind regards,\n[Full name]" },
        { id: 'F', title: 'Schierding / Danesh-Meyer 公开项目', route: 'CX01', when: '先确认这个公开项目或学院允许这个联系渠道；不能泛问岗位，也不能绕开系里的规定。', subject: 'Enquiry about the listed vision-loss risk PhD project: [intended start year]', body: "Dear Dr Schierding,\n\nI am a master's student in Ophthalmology at Huazhong University of Science and Technology, expecting to graduate in [month/year]. My thesis concerns [specific question], and my own contribution has been [two verifiable tasks].\n\nI am writing about your publicly listed supervision project on developing a risk score for vision loss with Professor Danesh-Meyer. Your group's 2026 work comparing diagnostic-based and treatment-based glaucoma definitions raises a question I would like to explore: how can clinically meaningful phenotypes support prediction without introducing information unavailable at the prediction time?\n\nMy current experience includes [verified methods], while I would need further training in [specific gaps]. Would a PhD emphasizing clinical phenotyping, a statistical baseline and independent validation fit this project's current scope? I would also appreciate clarification of the required computational preparation and whether the relevant data and day-to-day supervision are available.\n\nIf the project is considering candidates for [year], could you advise on the designated application channel and funding covering international tuition and living costs? I have attached [CV and a one-page research summary].\n\nKind regards,\n[Full name]" },
        { id: 'G', title: 'Vanholsbeeck：OCT 与医学背景、CSC', route: 'CX02', when: '按真实技能和兴趣填空；CSC 不适用时，把 CSC 那句换成问其他资助。', subject: 'Ophthalmology master\'s applicant: eye-focused OCT research and [2027/2028] PhD funding', body: "Dear Professor Vanholsbeeck,\n\nI am studying for a master's degree in Ophthalmology at Huazhong University of Science and Technology and expect to graduate in [month/year]. My research concerns [specific topic], with personal responsibility for [two verifiable tasks].\n\nI found your entry in Auckland's 2027 CSC opportunities and the record of your recent work on optical-axis visualization in polarization-sensitive OCT. I am interested in connecting quantitative imaging with a clearly defined ophthalmic question, particularly [one genuine interest].\n\nWould your current programme support an eye-focused PhD emphasizing measurement repeatability or clinically meaningful OCT features, with an ophthalmology co-supervisor? My present skills are [verified skills]; I would need training in [specific methods]. It would help to understand whether the main work involves optical hardware, signal processing or clinical evaluation, and which doctoral subject could accept my medical research background.\n\n[If applicable after checking eligibility: I am interested in applying through the CSC–University of Auckland collaborative pathway.] Could you advise on other funding possibilities, available project resources, and the timing for supervisory support? I have attached [CV and a one-page research summary].\n\nKind regards,\n[Full name]" },
        { id: 'H', title: '简短跟进', route: null, when: '大约 10–14 个工作日没回复时跟进一次，考虑当地假期。', subject: 'Re: [original subject]', body: "Dear [Title and surname],\n\nI am following up on my enquiry below about a possible PhD in [topic] starting in [period]. I understand you may have limited availability. If there is a more appropriate contact or application route, I would be grateful for your advice. [One brief factual update, only if relevant.]\n\nKind regards,\n[Full name]" }
      ]
    },
    replies: {
      title: '收到回复以后',
      cols: ['对方说', '实际意思', '下一步'],
      rows: [
        ['Please apply', '鼓励申请，不等于承诺录取或资金', '问清导师支持的范围、申请编号怎么关联、下一轮资金流程'],
        ["Interesting, let's meet", '有初步匹配信号', '准备三分钟研究介绍和一页问题清单'],
        ['No funding, but could supervise', '学术上能收，钱还没解决', '列出能申请的奖学金和时间；问导师愿不愿意一起准备'],
        ['Need more research experience', '可能是研究训练或证据不够，也可能缺某项技术', '请对方说明具体缺什么；不要直接跳去读一个昂贵的第二硕士'],
        ['No capacity this year', '今年指导资源有限', '征得同意后问以后的年份，或同方向的其他导师'],
        ['没有回复', '信息不够，推不出被拒或没资格', '10–14 个工作日后简短跟进一次；还没回复就转向别的合适路线']
      ],
      foot: '跟进频率是建议，不是学校规定。有截止的正式项目，按指定流程提交，不要为等一封回信错过系统申请。'
    },
    pitch: {
      title: '三分钟介绍',
      parts: [
        { sec: 30, text: '我现在研究什么，为什么值得研究。' },
        { sec: 60, text: '我实际完成了什么，用了什么设计、实验或分析。' },
        { sec: 40, text: '最可靠的发现是什么，或者研究做到哪一步；最大的局限是什么。' },
        { sec: 30, text: '为什么这个组适合继续做，拟议的问题是什么。' },
        { sec: 20, text: '我要补的训练，想了解的项目资源。' }
      ],
      foot: '面试另准备一份 5 页以内的讨论材料：背景、硕士问题、做过的工作、关键结果和局限、拟议的博士问题和需要的支持。按面试通知调整。'
    },
    interview: {
      title: '面试要能回答的问题',
      items: [
        '你的论文里哪些决定是你独立做的？有什么证据？',
        '为什么选这个主要结局？换一个定义，结论会怎样？',
        '样本选择、混杂、测量误差、缺失资料、批次效应里，哪个对你的研究影响最大？',
        '主要结果不显著或模型效果下降时，你怎么判断原因？',
        '你最近读的目标组论文解决了什么问题，还有什么没解决？只讲真正读懂的部分。',
        '为什么想读 PhD？博士训练和你的临床或职业目标怎么接上？',
        '你愿意学哪一项具体的新方法？怎么证明已经开始学了？'
      ],
      routes: [
        { id: 'CX01', text: '病例定义里有治疗时，怎么判断有没有用到预测时点之后的信息？同一人的双眼和多次随访怎么处理？模型校准不好时，为什么只看 AUC 不够？没有外部评价时，结论要怎样收窄？' },
        { id: 'CX02', text: '你真正测的是结构、偏振、光轴还是派生指标？怎么区分设备或样本变化和病理变化？项目要的原始通道不存在时，备用问题是什么？不需要已经掌握所有光学技术，要表现出能识别方法的边界。' },
        { id: 'CX03', text: '你的独立实验单位是什么？重复测同一个镜片或组织会不会增加独立样本量？一个光学指标变好，为什么还推不出临床获益？怎样用已有平台把问题限定到博士能完成的范围？' },
        { id: 'CX04', text: '细胞模型能回答什么、不能回答什么？怎么区分细胞毒性、炎症指标和功能？临床横断面数据缺治疗前基线时，为什么不能说是治疗造成的差异？怎么确认跨国合作数据真的能用？' }
      ]
    },
    meeting: {
      title: '第一次面谈结束前要拿到的',
      items: ['明确的博士注册路径', '真实的主副导师和日常指导安排', '一个已经具备条件启动的研究问题', '学费、津贴、研究费用各自能走的资金渠道', '下一次交材料、推荐人或正式申请的期限'],
      foot: '只得到「欢迎申请」，导师容量和资金就还没确认。奥克兰 FMHS 要落实研究意向认可和 Supervisor Environment Letter 由谁完成；Physics 要确认本院系的手续；Slatter 和 March 要先解决注册单位和日常监督。答案最好以书面形式确认。',
      src: s('CXS03')
    }
  },

  offer: {
    title: '录取和资助一起看',
    text: '做一页核对单，逐项记下文件名、日期、联系人和还没解决的条件。',
    cols: ['项目', '要看清的问题'],
    rows: [
      ['学籍', '授位大学、正式专业或项目、全日制要求、最早和最迟入学日、学历和英语条件'],
      ['指导', '主导师、共同导师、日常指导人；导师离职或长期休假时怎么安排'],
      ['生活费', '每年金额、币种、税前还是税后、发几个月、从什么时候开始发、续期条件'],
      ['学费', '适用国际还是本地费率、是否全免、差额谁出、每年涨价是否覆盖'],
      ['其他费用', '保险、学生服务费、签证、旅行、设备和实验耗材、会议差旅'],
      ['研究资源', '数据和样本访问、伦理审批、招募人员、实验和计算平台、费用谁出'],
      ['第四年和延期', '资助结束和论文提交的关系；延期时生活费和学费怎么算'],
      ['项目义务', '助教或研究助理工时、知识产权、外部资助的回国义务等条件'],
      ['职业支持', '方法训练、发表安排、实习和合作机会、学生发展、毕业去向']
    ],
    foot: '实验室总经费不是个人奖学金，口头鼓励不是 offer，「有导师愿意指导」不等于「全奖已落实」。'
  },

  plan: {
    title: '接下来四周',
    cols: ['阶段', '要做出来的东西', '进入下一步的条件'],
    rows: [
      ['第 1 周：确认画像', '一页个人目标；研究训练摘要；CV 初稿；毕业和英语的真实状态', '知道主方向、能入学的时间和资金底线'],
      ['第 2 周：选择和联系', '3 个主要匹配渠道、2 个备选；定制问题；按官方要求完成近截止的申请', '每个渠道都有明确的研究理由和正确入口'],
      ['第 3 周：反馈和面试', '邮件反馈记录；5 页以内的研究介绍；给导师的问题和答复', '清楚对方收不收、资格缺口和资金路径'],
      ['第 4 周：提交或转轮次', '完整的申请材料或后续轮次计划；推荐人和导师的任务确认', '每份关键材料都有负责人和日期']
    ],
    foot: '这个节奏要给具体截止让路。Bradford 1 月 6 日、爱丁堡 1 月 11 日都在四周之内。',
    first: {
      title: '最先做的三件事',
      items: [
        '把自己的真实背景写成一页：学硕还是专硕、研究型论文的份量、预计毕业月份、具体亚专科、独立研究职责、英语、统计和编程水平、能接受的资金安排。没有这些，导师名单排不出可靠的顺序。',
        '选两条相邻的研究路线，各做一份小证据。比如临床近视配一个纵向研究设计，视网膜方向配一个结构与功能问题，眼动和设备方向配一个诊断验证方案，公共卫生方向配一个患者路径和偏倚分析。只用已授权、脱敏、公开或模拟的数据。',
        '把联系材料准备到能发的状态：一份简洁的 CV、一页研究意向、卡片里的一个具体问题；问目标入学月、主导师和共同导师、项目阶段，以及覆盖学费、生活费和研究费用的资金路径。导师回复后，再按学院要求和九个月窗口安排正式申请。'
      ]
    }
  },

  gaps: {
    title: '还没确认的事',
    items: [
      '新西兰大部分导师 2027/28 实际收几个人、能分配的学生资金、共同指导安排，公开页面都没写，要按允许的渠道问。',
      '学位类型、实际研究部分、成绩、英语、毕业月份、国籍还不知道，判断不了任何个人奖学金或岗位资格。',
      '部分导师论文只核验到官方成果页或摘要；会议摘要不等于完整论文。每张卡里标了读到哪一层。',
      'UAB 部分招生信息用的是年例日期，2027 门户状态要核实；新 TOEFL 量尺和旧分数不能混用。',
      '跨学科项目的主要训练有时是工程、神经科学或公共卫生，眼科经历有多大用处要看实际任务。',
      '资金、政策和截止随时会变。这里记的是 2026-12-14 的证据；正式提交和接受 offer 前，回原页面和书面条件再核一遍。'
    ]
  },

  sourcesTitle: '来源',
  sourcesText: '95 条证据记录，按编号排；同一个网址支持不同主题时会出现多次，也包括历史和排除的线索，不是 95 个招生公告。研究构想、方法准备和优先顺序是本页的建议。',

  ui: {
    nav: [['timeline', '截止'], ['weekly', '在招'], ['routes', '路线'], ['materials', '材料'], ['csc', 'CSC 和语言'], ['contact', '联系'], ['offer', '录取后'], ['plan', '备选'], ['sources', '来源']],
    chart: {'timeline': '{n} 个截止日期', 'weekly': '{n} 个在招项目', 'routes': '{n} 条路线，{c} 个国家', 'materials': 'CV、研究意向、{n} 项任务', 'csc': '华科推荐、CSC 渠道、语言分数', 'contact': '{n} 封邮件模板', 'offer': '{n} 个国家的办理顺序', 'plan': '到 2028 年入学', 'sources': '{n} 条来源', 'chartLabel': '目录', 'va': '视力'},
    home: '攻略总页',
    langName: '中文',
    skip: '跳到内容',
    findings: '这一轮新确认的',
    tiersTitle: '分类',
    routesTitle: '路线',
    filterAll: '全部',
    filterCountry: '国家',
    filterTier: '分类',
    filterInterest: '按你的方向',
    shown: '显示 {n} / {t} 条',
    clear: '清除筛选',
    empty: '没有符合的路线',
    deadline: '截止',
    start: '入学',
    noDeadline: '没有公布截止',
    contact: '联系',
    copy: '复制',
    copied: '已复制',
    copyEmail: '复制邮箱',
    copyAll: '复制全文',
    details: '看详情',
    hide: '收起',
    read: '联系前读',
    contribute: '你的背景能做什么',
    ifLabel: '如果你',
    evidence: '可以拿出的证据',
    skills: '要准备的技能',
    question: '可以问导师的问题',
    questionEn: '英文',
    asks: '要问清的',
    angle: '可以谈的切口',
    firstYear: '第一年能交出来的',
    next: '下一步',
    gaps: '还没确认',
    funding: '资金',
    rule: '联系规则',
    signal: '公开的指导信号',
    history: '容易弄错的历史',
    lead: '可以追问的项目线索',
    note: '注意',
    steps: '执行顺序',
    src: '来源',
    official: '官方页面',
    days: '还有 {n} 天',
    day1: '还有 1 天',
    today: '今天',
    passed: '已过',
    daysAfter: '{n} 天前',
    unconfirmed: '待确认',
    pool: '五个课题同一个资助池，一份申请最多选三个',
    nzShared: '新西兰七位导师的共同情况',
    commonAsk: '七位都要问的',
    tierLabel: '{k} 类',
    prev: '第一轮编号',
    subject: '主题',
    channel: '发到',
    use: '什么时候用',
    template: '模板',
    open: '打开原页面',
    mapHint: '拖动地球；点地名筛选',
    mapReset: '回到全部',
    from: '武汉',
    routesOn: '{n} 条路线',
    searchSources: '搜索来源',
    limit: '局限',
    facts: '支持什么',
    sec: '秒',
    pct: '%',
    tz: '你所在时区',
    updated: '研究日',
    version: '版本'
  }
};
