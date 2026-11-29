// 复习路线。来源：《中法对照复习手册》第 1 页。
export default {
  id: 'plan', nav: '复习路线', title: '复习路线', fr: 'Plan de révision',
  sections: [
    {id: 'plan-routes', title: '你还有多久', blocks: [
      {p: `**先用九十分钟，练到能独立写出一份短答。** 2025 年 2 月 25 日的往年卷中，A 部分有 15 个原始分，B 部分有 12 个原始分。A.6 加 B 部分，风险相关题合计 **14/27**。本学年 CM01 第 15 页另点名方法、风险、排期、预算，并要求无数字工具、手写、把知识用于案例。今年的题型和分值尚未确认。`},
      {t: {c: 'ktt', h: ['你还有多久', '怎么用这段时间', '合上资料后，纸上应该留下什么'], r: [
        ['30 分钟', `0–8 分钟默写 A.1–A.6 关键词，8–23 分钟做 B.1–B.3，至少用两项风险走完三问，23–30 分钟遮住答案重写最弱一题。`, `六组法语关键词，一个概率×严重度矩阵，两条有负责人、有动作的应对措施。`],
        ['90 分钟', `0–15 分钟六道概念题，15–45 分钟做 BÉCAR 全案，45–60 分钟演算 PERT，60–70 分钟算成本和毛利，70–82 分钟写方法选择，82–90 分钟闭卷纠错。`, `九项风险各有去处，能手算关键路径、判断谁承担超时成本，并从两方面说明方法选择。`],
        ['3 小时', `先执行 90 分钟路线。再用 25 分钟查 CM01/02 的薄弱处，20 分钟查 CM03/04，30 分钟做后面的限时卷，15 分钟对答案并重写。`, `一份纠正过的法文手写答卷，以及自己的三个易错点。`],
      ]}},
    ]},
    {id: 'plan-method', title: '最快能学会的一种答题方式', blocks: [
      {p: `**中文顺序** 圈出题干事实 → 指明需要作出的决策 → 用课程概念说明理由 → 交代怎么验证。若事实齐全可以直接作答。缺少会改变决策的信息，再写一条可检查的假设。定义题通常一两句即可。`},
      {p: `**法语顺序** {« L'énoncé précise que … Je retiens donc … car … Je vérifierai … lors de … »} 缺信息时加 {« Je fais l'hypothèse que … Si cette hypothèse est infirmée, je … »}`},
      {p: `**写给阅卷老师看** 同样是做风险预防，{Je vais communiquer davantage} 很难判断你准备做什么。换成 {Avant le développement, la MOA fait tester une prise de commande à deux commerciaux. Elle valide le scénario avec eux.} 老师能看到谁负责、何时做、验证什么。“两名销售”是示范方案中的选择。`},
    ]},
    {id: 'plan-now', title: '现在就做这一题', fr: 'Deux minutes', blocks: [
      {p: `**题目** 柏林展会还有三个月。销售从未试用新订购界面。请用三句法语写出风险、评分理由、今天该做什么。写完再看 [B 部分 R7](#an-b3)。`},
      {p: `**卡住时用这三个开头** {Les commerciaux risquent de…} {Je retiens une gravité de… car…} {Dès le cadrage, la MOA…}`},
    ]},
  ],
};
