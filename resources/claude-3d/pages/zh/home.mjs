export default {
  nav: '首页',
  title: '首页',
  h1: '3D 和 AI<br>视频制作指南',
  doors: {'3d': '3D 制作', ai: 'AI 生成'},
  play: '播放样片',
  filmLabel: '样片「三个橙子」，8 秒，有声',
  close: '关闭',
  viewsLabel: '切换版本',
  views: {final: '成片', grey: '灰模'},
  heroAlt: '暗墙前的一只青瓷碗和三个橙子，窗光斜着落在墙上',
  updated: '2026 年 12 月 13 日更新，第三版',
  routesTitle: '两种做法',
  routesCompare: 'shot',
  routesAlt: '同一个镜头，两种做法的画面',
  routesLabels: ['Blender 渲染', '深度视频', 'Wan 2.2 生成'],
  routesCaption: '同一个机位，同一段动作。左边由 Blender 逐帧算出来。右边把第一帧和深度视频交给 Wan 2.2 生成，[最右边那个橙子的皮是它自己定的](#ai/control)。',
  routes: {head: ['', '3D 制作', 'AI 生成'], rows: [
    ['画面从哪来', 'agent 写脚本搭场景，Blender 逐帧渲染', '写提示词、给参考图，视频模型一次出一段'],
    ['适合', '产品、建筑、静物、风景，尺寸和文字要准', '人的表演、毛发、火和水、人群'],
    ['改一处', '改一个数字，重渲受影响的帧', '框选局部编辑，或者整段重做'],
    ['再做一遍', '画面一样', '每次都不一样，多做几次再挑'],
    ['时间和花费', '渲染时间。样片一帧 22 到 34 秒，用一台 M1 Pro', '按秒付费。Seedance 2.5、Kling 4.0、Wan 3.0 的 720p 每秒 0.10 到 0.30 美元'],
    ['难做的', '人脸、布、毛发', '前后一致、小字和商标、碰到一起的手'],
    ['从这里开始', '[3D 制作](#3d)', '[AI 生成](#ai)']
  ]},
  both: '两样可以用在同一个镜头里：Blender 的灰模管机位和走位，视频模型管皮肤、布和火。做法在[用灰模控制](#ai/control)。',
  stageTitle: '同一帧，从线框到成片',
  stages: {
    wire: ['镜头表', '机位、焦距、物体、起止帧都写成数字。', 'workflow/shots'],
    clay: ['灰模', '快慢和走位在这里定。走 AI 路线时，这段灰模就是交给视频模型的动作参考。', 'workflow/grey'],
    light: ['光', '物体全换成白色，先看明暗和影子。', '3d/light'],
    final: ['成片', '加上材质、景深和调色。机位和灰模里的一样。', 'workflow/look']
  },
  stagesMore: '看这一步',
  stylesTitle: '风格',
  stylesMore: '看全部风格',
  contentsTitle: '全部内容',
  tryTitle: '先把样片跑起来',
  trySteps: [
    ['装好三样东西', '[Blender](blender) 5.2 以上、ffmpeg、Python（再装 `numpy` 和 `pillow`）。终端里 `blender --version` 能打出版本号。'],
    ['下载工程，渲四帧', '在下载目录里运行下面的命令，M1 Pro 上不到一分钟。'],
    ['让 agent 改一处', '在同一目录打开 Claude Code 或 Codex，发这句话。']
  ],
  download: '下载样片工程',
  tryPrompt: '读 AGENTS.md。把第 2 镜滚进来的橙子换成一个青柠：小一圈，颜色和果皮都要对，滚动的转角按新的半径算。先跑测试，再渲第 88、109、132 帧并排给我看，说明你改了哪几处。'
};
