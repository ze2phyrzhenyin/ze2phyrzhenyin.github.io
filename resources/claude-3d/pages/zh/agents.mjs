export default {
  nav: '分工',
  title: '分工',
  heroAlt: '同一帧的物体遮罩，每样东西一种颜色',
  sections: [
    {id: 'senses', title: '两边各能看到什么', blocks: [
      {table: {head: ['', 'Claude Code', 'Codex'], rows: [
        ['图片', '能看，长边最多 2576 px，旧型号 1568 px', '能看，默认缩到 2048 px'],
        ['视频', '不能。给带时间的抽帧', 'GPT-6.3 Astra 能看，在桌面版附上 MP4 或 WebM，最大 512 MB。命令行只收图片'],
        ['声音', '不能', 'GPT-6.3 Astra 能听'],
        ['后台运行 Blender', '可以', 'Mac 的沙盒里启动就崩，要加一条规则'],
        ['从脚本里调用', '`claude -p`', '`codex exec`'],
        ['项目说明', '`CLAUDE.md`，里面可以引入 `AGENTS.md`', '`AGENTS.md`，默认只读前 32 KiB'],
        ['技能目录', '`.claude/skills`', '`.agents/skills`']
      ]}},
      '来源：[Claude 的图片说明](claudeVision)、[Codex 的视频说明](codexVideo)、[AGENTS.md](agentsMd)、[CLAUDE.md](claudeMemory)。2026 年 12 月 12 日核对。',
      'Astra 看视频也是抽帧。OpenAI 写明它可能漏掉很短的事件、快动作和小字。问「10 到 12 秒，左脚有没有滑」，别问「这片子怎么样」。',
      '一张静帧判断不了动作。CodingVBench 把正常的片段和动作停住的片段配成对，只给中间一帧，GPT-6.1 Sol 两段都判对的有 20%，给八帧有 90%（[论文](codingvbench)）。给 Claude 看动作，至少八帧，接触前后再多给几帧。',
      '闪烁靠脚本查：算每帧亮度，比相邻两帧。两边的模型在这件事上都靠不住。'
    ]},
    {id: 'roles', title: '谁做什么', blocks: [
      'FrontierVideo 的 100 个任务里，Claude Opus 5.5 总分 60.9，GPT-6.1 Sol 51.4；三维运镜一项是 GPT-6.1 Sol 高，62.5 对 60.7（[论文](frontiervideo)）。GPT-6.3 Astra 没有参加。分工按谁看得见、谁的额度够来定。',
      {table: {head: ['工作', '谁做', '谁查'], rows: [
        ['需求、镜头表', '任一边起草', '人'],
        ['一个镜头的场景和动画', '一个 agent 从头做到尾', '另一边只提意见，不改文件'],
        ['静帧审查', '没写这一镜的那边，新会话', '人抽查'],
        ['快慢、滑步、声音对位', 'Codex 桌面版看视频', '人'],
        ['批量改参数、整理文件、读日志', '便宜的模型', '脚本'],
        ['全片渲染', '脚本和队列', 'agent 读日志，人看成片'],
        ['哪一版更好', '人', '']
      ]}},
      '审片不一定要换一家。3DCodeEdit 里，单独开一个会话看图、写出差在哪，最多来回八轮，GPT-6.1 Sol 的成功率从 64.7% 升到 85.6%，Claude Opus 5.5 从 67.6% 升到 83.0%；用同一个模型另开会话来审，也有 83% 左右（[论文](codeedit)）。换一家的实际好处是 Astra 能看视频、能听声音。'
    ]},
    {id: 'setup', title: '项目文件夹', blocks: [
      {code: 'tree'},
      '共同规则写进 `AGENTS.md`，`CLAUDE.md` 只放一行 `@AGENTS.md`。两个文件各写一套，过几天就会对不上。开工时让两边各复述一遍帧率和单位，看有没有读到。',
      '规则要短，镜头表、参考、日志放在别的文件里，由规则指过去。Blender 的版本和新写法一定要写：VibePrevisBench 里失败的 Blender 调用有 36% 用了 5.2 已经没有的接口，光是 `action.fcurves` 就占 23%（[论文](vibeprevis)）。',
      '这套文件夹就是[手册](#handbook/kit)里的样片工程，可以直接改成自己的项目。'
    ]},
    {id: 'sandbox', title: '让 Codex 用上 GPU', blocks: [
      '在 Mac 上，Codex 的沙盒看不到显卡，Blender 一启动就退出，退出码 139，用 CPU 渲染也一样（codex-cli 0.177.3，M1 Pro，自己测的）。别让它花一小时去查「Blender 为什么崩」。放一条规则，只让以这几个参数开头的 Blender 命令出沙盒：',
      {code: 'rules'},
      '规则放在 `.codex/rules/blender.rules`，项目要先设为受信任。`prompt` 是每次询问。改成 `allow` 以后，任何脚本都能借 Blender 在沙盒外运行，只在自己写的工程里这样用。下面的命令检查规则写得对不对，写好后重开 Codex 才会读到：',
      {code: 'rulesTest'},
      '说明见 [Codex 沙盒](codexSandbox)和[规则](codexRules)。Windows 上也有类似的报告（[问题单](codexWin)）。'
    ]},
    {id: 'crossreview', title: '互相审片', blocks: [
      '从 Claude Code 或终端叫 Codex 看图，只读：',
      {code: 'codexReview'},
      '从 Codex 或终端叫 Claude 看图，只给读文件这一个工具：',
      {code: 'claudeReview'},
      '想在 Claude Code 里直接叫 Codex，可以装 OpenAI 的 [codex-plugin-cc](codexPlugin)，有 `/codex:review` 和 `/codex:rescue`。它有一个每轮自动审查的开关，OpenAI 提醒会很快用掉额度，做片子时关着。旧教程里的 `codex mcp-server` 和 `--full-auto` 已经没有了。',
      {prompt: '你来审片。画面不是你做的，也没人告诉你怎么做的。\n1. 先看总览图，用一句话写出发生了什么。\n2. 再读 shots.json 里这一镜的 purpose 和 accept，逐条回答：是、否、看不出来，写明第几帧、在画面哪里。\n3. 至少截三处原尺寸：和地面接触的地方、对焦的边缘、最暗的地方。\n4. 把上一镜最后一帧和下一镜第一帧放在旁边，比亮度、颜色、物体位置。\n5. 最多列五处要改的，最严重的排第一。每处写：帧号、位置、应该怎样、看到怎样、对观众有什么影响。\n6. 写明什么没法判断。静帧看不出运动和闪烁。\n不看代码，不夸奖，不改文件。'},
      {list: [
        '审片人提意见，做的人决定改不改。审片人直接改文件，常常改坏别的地方。',
        '意见要带差多少。「主光加 0.7 档，相机左移 12 厘米」有用，「再接近参考一点」没用。GoldiBench 只告诉模型该用哪些工具，不给数值；再把目标图和现状的数值差告诉它，GPT-6.1 的通过率从 17% 升到 47%（[论文](goldibench)）。',
        '审片的提示词全片用同一份，前后才能比。',
        '改完再比一次物体清单，看有没有动到没让动的。'
      ]}
    ]},
    {id: 'example', title: '样片的一轮审片', blocks: [
      '4 张样帧和一张灰模总览，同时交给 Codex（GPT-6.3 Astra）和一个新开的 Claude Sonnet 会话。两边都没看代码。Codex 用了 1 分钟、约 3.4 万 token，Claude 用了 1 分 16 秒、约 7.3 万 token。',
      {table: {head: ['谁发现的', '问题', '怎么处理'], rows: [
        ['Codex', '叶子和果柄之间露出一条背景', '叶柄接进果柄里'],
        ['Codex', '两个橙子几乎是正圆，大小也一样', '压扁两极，加不规则的起伏'],
        ['Codex', '果皮的坑一样大，高光发白，像塑料', '坑的深浅和蜡光分区变化'],
        ['Codex', '第 109 帧碰上，第 110 帧就有 6 像素的缝', '按真实网格算接触点，第二轮又改了一次'],
        ['Claude', '果蒂一直在圆心，看不出在滚', '果蒂挪到转轴旁边'],
        ['Claude', '第 150 帧两个橙子之间有缝，和上一镜对不上', '同一处修正，逐帧复查'],
        ['Claude', '桌面倒影离接触点有一段距离，橙子像浮着', '没改。接触点附近映出的是橙子背光的底部，本来就暗，量过最低点在桌面上']
      ]}},
      '七条里没有一条是两边都提到的。最后一条看上去有道理，量过接触点没有问题，所以没动。审片意见要先核实。',
      '改完又审了一轮。两边都指着第 110 帧，说两个橙子之间还透着一条亮线。放大看是 3 个像素：我们量的是两个橙子各自最靠外的点，那两个点高低不同。改成从一个果皮向另一个打射线量距离，碰上以后每一帧都贴着，这一条才算过。'
    ]},
    {id: 'jobs', title: '长时间渲染', blocks: [
      {list: [
        '在单独的终端、tmux 或渲染队列里跑，写帧、写日志。Claude Code 退出时，它的后台命令会一起结束（[说明](claudeInteractive)）。',
        '关掉自动睡眠。`caffeinate -i` 加在命令前面，Mac 在命令跑完之前不会因为没人用而睡；合上盖子照样会睡。castle-cinematic 的作者因为笔记本夜里睡着，丢了约 6 小时（[记录](castle)）。',
        '同一块显卡一次只渲一个任务，用锁文件管住，别靠提示词。escapement 的作者同时开几个渲染，笔记本蓝屏了（[记录](escapement)）。',
        '让 agent 读日志时只给错误行和每 50 帧一行。Claude Code 的 Monitor 一次最多看 30 分钟，用 `claude -p` 时 10 分钟，到时要重开。',
        '`/goal` 的条件写成日志里看得见的话，比如「检查脚本打印 240 / 240 帧，穿插 0 处」。它不会自己打开文件。'
      ]}
    ]},
    {id: 'parallel', title: '同时开工', blocks: [
      {list: [
        '一个文件同一时间只有一个 agent 在写。`.blend` 是二进制，两个版本合不起来，所以以脚本为准。',
        '适合并行的是读和看：十个镜头十份审片。写同一个场景时留一个 agent。',
        '按镜头分目录，公共的材质和灯光由一边统一改。',
        '`claude --worktree` 和 Codex 的 worktree 不会带上被 git 忽略的文件，贴图和缓存常在里面，场景打开会是粉色。用 `.worktreeinclude` 列出来，或者素材放到共用目录、写绝对路径。',
        '云端任务看不到本地的 Blender、贴图和渲好的帧，只适合改脚本和写文档。'
      ]}
    ]},
    {id: 'models', title: '模型和额度', blocks: [
      {table: {head: ['用在哪里', 'Claude', 'OpenAI'], rows: [
        ['最难的场景、跨文件的大改', 'Opus 5.5 或 Fable 5.2', 'GPT-6.3 Astra'],
        ['日常改参数、写工具脚本', 'Sonnet 5.5', 'GPT-6.2 Sol 或 GPT-6.1 Terra'],
        ['描述画面差别、读日志', 'Haiku 5.5', 'GPT-6 Luna'],
        ['看视频、听声音', '没有', 'GPT-6.3 Astra']
      ]}},
      '先用一个镜头试，记下用掉的额度，再乘镜头数，[费用](#estimate/quota)一页有算式。Claude 的订阅额度由网页和 Claude Code 共用，没有公布条数。Codex Plus 每 5 小时的条数因模型不同差很多：官方估计 Astra 18 到 150 条，Luna 350 到 3000 条（[价格页](codexPricing)，2026 年 12 月 12 日）。',
      '图片也花额度。一张 1920 × 1080 的图在 Claude 约 2691 token，四张并成一张总览图可以省下大半，但看细节要单独截图。',
      '公开的花费记录：agent-demos 一条 34 秒的片子，API 费用 44.40 美元，制作 670 分钟（[记录](agentDemosCrash)）；Gekkode 一只怪物，按 API 价 22.35 美元（[文章](gekkode)）。'
    ]},
    {id: 'safety', title: '安全', blocks: [
      {list: [
        'Blender 脚本和 `.blend` 文件都能执行代码。别人的工程先读脚本，用 `--factory-startup` 打开，不勾选自动运行。',
        'Blender MCP 等于把整个账户交给 agent。官方插件的源码里写明，它的代码过滤只起提示作用（[源码](blenderMcpRepo)）。',
        '原始素材和通过的画面放在 agent 写不到的目录。长任务前先提交一次。OpenAI 提醒，6.3 Astra 在部分评测里更容易越过警告继续做（[发布说明](astraLaunch)）。',
        '客户没公开的产品，不上传到公共渲染农场，也不交给没签协议的生成服务。'
      ]}
    ]}
  ]
};
