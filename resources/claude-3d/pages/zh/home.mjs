export default {
  nav: '总览',
  title: '总览',
  h1: '用 Claude 和 Codex <br>做 3D 视频',
  intro: 'agent 写场景脚本，Blender 逐帧渲染，ffmpeg 合成。这条 8 秒的片子就是这样做的，没有下载任何模型和贴图，工程可以拿去改。',
  download: '下载样片工程',
  start: '从流程开始',
  filmName: '三个橙子',
  filmLabel: '样片「三个橙子」，8 秒，有声',
  viewsLabel: '切换版本',
  views: {final: '成片', grey: '灰模'},
  routesTitle: '选一条路线',
  routesLabel: '路线',
  routeFacts: {fit: '适合', get: '得到', cost: '代价', start: '从这里开始'},
  routes: {
    blender: ['Blender 脚本', '产品、建筑、静物、风景，尺寸和商标要准，之后还会改。', '每一帧都能重算的工程，改一个数字就能重渲。', '渲染时间长，人脸、布料、毛发难做。', '[流程](#workflow/brief)，再拿[样片工程](#handbook/kit)改。'],
    hybrid: ['灰模加视频模型', '有人表演、有火有水、有人群的镜头。', '生成的片段，机位和走位来自 Blender。', '灰模里对的地方会丢 29% 到 45%，要一段一段核对，按秒付费。', '[灰模加视频模型](#hybrid/when)。'],
    painted: ['画片放进三维空间', '水墨、插画、剪纸、绘本。', '有远近视差的画面，每帧几秒。', '相机不能绕到背后，玻璃和金属做不了。', '[墨落成山](openshanshui)的工程。'],
    web: ['网页三维', '观众要能转动，或者同一个场景又是网站又是片子。', '网页和视频用同一份代码。', '软阴影和玻璃不如 Cycles。', '[Three.js](three)，用 Remotion 逐帧导出。'],
    motion: ['代码动态图形', '画面主体是字、图表、界面，要出很多语言和尺寸。', '换参数就能出新版本的模板。', '复杂的光和材质要另外做。', '[Remotion](remotion) 或 [HyperFrames](hyper)。'],
    engine: ['游戏引擎', '大世界、长片、MetaHuman，或者还要能玩。', '实时场景，一个布景出很多条片子。', '工程大，agent 的连接器还在实验阶段。', '[Unreal Engine](unreal) 和它的 [MCP](unrealMcp)。'],
    plate: ['实拍加三维', '产品放进真的房间，或者给实拍镜头加东西。', '实拍的质感，三维只做加进去的部分。', '要反求相机、对光，手持晃动大的镜头难做。', '[画面](#picture/matter)一页的最后一行。']
  },
  stagesTitle: '步骤和确认点',
  stagesHead: ['步骤', '交出什么', '谁点头'],
  stages: [
    ['[写需求](#workflow/brief)', '一页 `BRIEF.md`', ''],
    ['[写镜头表](#workflow/shots)', '`shots.json`，机位和时间都是数字', '人'],
    ['[试最没把握的一秒](#workflow/risk)', '成品画质的几帧，每帧秒数', ''],
    ['[灰模](#workflow/grey)', '整条灰色的片子，检查结果', '人'],
    ['[样帧](#workflow/look)', '每个镜头 2 到 4 帧', '人'],
    ['[审片](#workflow/review)', '另一个会话写的意见，改完的对比图', ''],
    ['[全片渲染](#workflow/final)', '图像序列，逐帧检查', ''],
    ['[声音](#delivery/sound)', '按帧号对位的音轨', ''],
    ['[剪辑和编码](#workflow/edit)', '母带和各平台版本', '人'],
    ['[收尾](#workflow/after)', '写回模板的教训', '']
  ],
  tryTitle: '先把样片跑起来',
  trySteps: [
    ['装好三样东西', '[Blender](blender) 5.2 以上、ffmpeg、Python（再装 `numpy` 和 `pillow`）。终端里 `blender --version` 能打出版本号。'],
    ['下载工程，渲四帧', '在下载目录里运行下面的命令，M1 Pro 上不到一分钟。'],
    ['让 agent 改一处', '在同一目录打开 Claude Code 或 Codex，发这句话。']
  ],
  tryPrompt: '读 AGENTS.md。把第 2 镜滚进来的橙子换成一个青柠：小一圈，颜色和果皮都要对，滚动的转角按新的半径算。先跑测试，再渲第 88、109、132 帧并排给我看，说明你改了哪几处。',
  rolesTitle: '谁做什么',
  roles: [
    ['Claude Code', '写镜头表、场景脚本、工具；看静帧，长工程里保持前后一致。看不了视频，听不了声音。'],
    ['Codex', '同样能写整个场景；GPT-6.3 Astra 在桌面版里能看视频、听声音，适合查快慢和音画对位。'],
    ['人', '决定拍什么、什么风格、哪一版；从头到尾带声音看一遍。']
  ],
  rolesMore: '命令、审片表和一轮真实的审片记录在[分工](#agents/crossreview)一页。',
  updated: '2026 年 12 月 12 日更新，第二版'
};
