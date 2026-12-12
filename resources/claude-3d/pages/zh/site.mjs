// Chinese is the source text. English and French must have the same entries.
export default {
  htmlLang: 'zh-CN',
  title: 'Claude 与 Codex 3D 视频制作指南',
  description: '用 Claude Code、Codex 和 Blender 做三维短片：镜头表、灰模、光和材质、审片、渲染费用、视频模型、声音、发布标识，附可以运行的样片工程。',
  titleJoin: ' | ',
  descriptionJoin: '。',
  chrome: {
    skip: '跳到正文', hub: '攻略总览', brand: '3D 视频制作指南', nav: '指南栏目', languages: '语言',
    theme: '切换配色', themeLabel: '配色', references: '资料来源', next: '下一页', index: '本页内容'
  },
  common: {
    copy: '复制', copied: '已复制', copyFailed: '选中了，请用系统复制', codeLabel: '代码', compareLabel: '切换对比图', kilobytes: 'KB',
    gate: ['交出', '过关', '常见错误']
  },
  calculators: {
    pricePlaceholder: '填写单价',
    render: {
      fields: {seconds: '时长（秒）', fps: '帧率（fps）', per: '每帧耗时（秒）'},
      note: '总帧数向上取整，再乘以每帧耗时。结果按一台设备连续渲染计算。', source: 'Blender 动画输出'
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
    common: {
      theme: {light: '浅色', dark: '深色', toLight: '切换为浅色模式', toDark: '切换为深色模式'},
      copied: '已复制', copyFailed: '已选中，请用系统复制命令'
    },
    home: {}, workflow: {}, agents: {}, picture: {}, hybrid: {}, delivery: {}, cases: {},
    tools: {
      found: {other: '显示 {n} 项工具'},
      picked: '（{n}）',
      chosen: {other: '已选 {n} 项，共可选三项。'},
      shortcut: '对比已选工具（{n}）',
      tableLabel: '所选工具的用途、限制和接法',
      tool: '工具',
      remove: '移除',
      removeAria: '移除 {name}',
      rows: ['用途', '限制', '怎么接']
    },
    estimate: {
      frames: {other: '{n} 帧'},
      minutes: {other: '约 {n} 分钟'},
      renderJoin: '，',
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
