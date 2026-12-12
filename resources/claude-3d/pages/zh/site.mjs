// Chinese is the source text. English and French must have the same entries.
export default {
  htmlLang: 'zh-CN',
  title: '3D 和 AI 视频制作指南',
  description: '用 Claude Code、Codex、Blender 和视频模型做短片：3D 和 AI 生成怎么选、怎么合用，同一套流程，每种风格用什么工具，提示词、费用、声音和发布标识，附可以运行的样片工程。',
  titleJoin: ' | ',
  descriptionJoin: '。',
  chrome: {
    skip: '跳到正文', hub: '攻略总览', brand: '3D 和 AI 视频制作指南', nav: '指南栏目', menu: '目录', closeMenu: '关闭目录', languages: '语言',
    references: '资料来源', next: '下一页', index: '本页内容', pair: '两种做法'
  },
  common: {
    copy: '复制', codeLabel: '代码', kilobytes: 'KB', wipe: '拖动分界线，比较两张图', compareLabel: '左边显示哪一张',
    gate: ['交出', '过关', '常见错误'], split: ['3D 制作', 'AI 生成'],
    routes: {'3d': '3D', ai: 'AI 生成', code: '代码', mix: '混合'}
  },
  calculators: {
    pricePlaceholder: '填写单价',
    render: {
      fields: {seconds: '时长（秒）', fps: '帧率（fps）', per: '每帧耗时（秒）'},
      note: '总帧数向上取整，再乘以每帧耗时。结果按一台设备连续渲染计算。', source: 'Blender 动画输出'
    },
    generate: {
      fields: {length: '成片秒数', rate: '每秒单价（美元）', takes: '平均做几次'},
      note: '秒数 × 单价 × 次数。灰模等参考视频另外计费，图像模型的花费不在里面。', source: 'Runway 价格表'
    },
    quota: {
      intro: '从同一额度窗口记录一次试做前后的用量差。',
      fields: {percent: '试做用量（%）', tested: '试做镜头数', shots: '计划镜头数'},
      note: '试做用量 × 计划镜头数 ÷ 试做镜头数。仅适用于模型、上下文和复杂度相近的任务。', source: 'Claude 使用限制'
    },
    api: {
      intro: '从所用模型的价格表填写单价，金额单位为美元。',
      fields: {input: '输入 token 数', output: '输出 token 数', inprice: '输入单价（美元 / 百万 token）', outprice: '输出单价（美元 / 百万 token）'},
      note: '输入和输出分别乘以单价，再除以一百万。缓存、批处理折扣和外部视频积分另计。', source: 'Anthropic 价格表'
    }
  },
  // Strings guide.js needs after the page has loaded.
  runtime: {
    common: {theme: {toLight: '切换为浅色', toDark: '切换为深色'}, copied: '已复制', copyFailed: '已选中，请用系统复制命令'},
    tools: {found: {other: '{n} 项'}},
    cases: {found: {other: '{n} 项'}},
    styles: {found: {other: '{n} 种'}},
    estimate: {
      frames: {other: '{n} 帧'},
      minutes: {other: '约 {n} 分钟'},
      renderJoin: '，',
      generated: '生成 {n} 秒，约 {cost} 美元',
      quota: '约占该额度窗口的 {n}%',
      cost: '{n} 美元',
      invalid: '请填写有效的{label}。',
      range: '数值超出计算范围。'
    },
    handbook: {
      briefJoin: '：',
      copied: '已复制提示词。',
      selectedAll: '已选中全文，请使用系统复制命令。',
      fileName: 'claude-3d-项目提示词.txt'
    }
  }
};
