// Everything that is the same in every language: addresses, tool and case order, categories, code.
// Text links point here by key: [label](key). {L} is the language of the page. Checked on 2026-12-12.
const arxiv = id => 'https://arxiv.org/abs/' + id;
const gh = path => 'https://github.com/' + path;
const manual = path => 'https://docs.blender.org/manual/en/latest/' + path;
const demos = path => gh('RezAIT00/agent-demos/') + path;

export const urls = {
  // agents
  astraLaunch: 'https://openai.com/index/introducing-gpt-6-3-astra/',
  codexVideo: 'https://help.openai.com/en/articles/20001708-analyze-uploaded-videos-with-video-understanding',
  codexSandbox: 'https://learn.chatgpt.com/docs/sandboxing',
  codexRules: 'https://learn.chatgpt.com/docs/agent-configuration/rules',
  codexWin: gh('openai/codex/issues/60629'),
  codexExec: 'https://learn.chatgpt.com/docs/non-interactive-mode',
  codexPlugin: gh('openai/codex-plugin-cc'),
  codexPricing: 'https://learn.chatgpt.com/docs/pricing',
  agentsMd: 'https://learn.chatgpt.com/docs/agent-configuration/agents-md',
  openaiSvg3d: 'https://learn.chatgpt.com/guides/svg-3d-design',
  openaiArch: 'https://developers.openai.com/blog/architectural-visualization-with-astra',
  claudeVision: 'https://platform.claude.com/docs/en/build-with-claude/vision',
  claudeMemory: 'https://code.claude.com/docs/en/memory',
  claudeHeadless: 'https://code.claude.com/docs/en/headless',
  claudeInteractive: 'https://code.claude.com/docs/en/interactive-mode',
  claudeModels: 'https://platform.claude.com/docs/en/models/overview',
  pricing: 'https://platform.claude.com/docs/en/about-claude/pricing',
  limits: 'https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work',
  anthropicHarness: 'https://www.anthropic.com/research/harness-design-long-running-apps',
  // papers
  vibeprevis: arxiv('2611.15789'), codeedit: arxiv('2610.38231'), goldibench: arxiv('2611.31590'), codingvbench: arxiv('2611.36927'),
  previsworld: arxiv('2612.02018'), frontiervideo: arxiv('2611.39988'), claybench: arxiv('2611.40848'), vista: arxiv('2605.17312'),
  // Blender and other 3D software
  blender: manual(''), frames: manual('render/output/animation.html'), noise: manual('render/cycles/optimizations/reducing_noise.html'),
  eevee: manual('render/eevee/limitations/limitations.html'), motionBlur: manual('render/cycles/render_settings/motion_blur.html'),
  commandLine: manual('advanced/command_line/arguments.html'), colourManagement: manual('render/color_management/displays_views.html'),
  blenderReleases: 'https://developer.blender.org/docs/release_notes/',
  bakeIssue: 'https://projects.blender.org/blender/blender/issues/154889',
  blenderMcpRepo: 'https://projects.blender.org/lab/blender_mcp',
  oidn: gh('RenderKit/oidn'), openData: 'https://opendata.blender.org/benchmarks/query/',
  community: gh('ahujasid/mcp-for-blender'),
  unrealMcp: 'https://dev.epicgames.com/documentation/en-us/unreal-engine/unreal-mcp-in-unreal-editor',
  unreal: 'https://forums.unrealengine.com/t/unreal-engine-5-9-released/2880274',
  c4d: 'https://www.maxon.net/en/cinema-4d/features/mcp-server', houdini: 'https://www.sidefx.com/products/compare/',
  godot: 'https://docs.godotengine.org/en/stable/tutorials/animation/creating_movies.html',
  touchdesigner: 'https://derivative.ca/community-post/derivative-tdmcp-mcp-server-touchdesigner-beta/75406',
  // code animation
  remotion: 'https://www.remotion.dev/docs/agents/claude-code-plugin', threeCanvas: 'https://www.remotion.dev/docs/three-canvas',
  r3f: 'https://www.remotion.dev/templates/three', three: 'https://threejs.org/', hyper: gh('heygen-com/hyperframes'),
  hyperExamples: 'https://hyperframes.heygen.com/examples', threeSkills: gh('CloudAI-X/threejs-skills'),
  cppStyles: gh('petergpt/cpp-3d-styles'), lemo: gh('lemomo-ai/lemo-opuscar'),
  // skills
  skills: gh('EL4CTEO/blender-skills'), film: gh('mromidev/claude-blender-skills'), cook: gh('Leonxlnx/cook'), makeShort: gh('nocodehack/make-short'),
  varg: gh('vargHQ/skills'), shorts: gh('mguzelsoy36/blender-shorts-toolkit'),
  // video models
  seedance: 'https://seed.bytedance.com/en/blog/one-take-creation-flexible-referencing-introducing-seedance-2-5',
  kling: 'https://kling.ai/quickstart/kling-4-model-user-guide', claudeRegions: 'https://www.anthropic.com/legal/supported-regions', openaiRegions: 'https://developers.openai.com/api/docs/supported-countries',
  klingBlog: 'https://kling.ai/blog/kling-4-vs-3', klingPrice: 'https://kling.ai/document-api/pricing/base/video.md', klingApi: 'https://kling.ai/document-api/api/video/4-0/video-omni/create-omni-video.md',
  klingPaid: 'https://kling.ai/document-api/guides/protocols/paid-service.md',
  ltxLayout: 'https://docs.ltx.io/open-source-model/vfx-post-production/layout-to-render.md',
  wanVace: 'https://huggingface.co/alibaba-pai/Wan2.2-VACE-Fun-A14B',
  ltxLicence: 'https://raw.githubusercontent.com/Lightricks/LTX-2/HEAD/LICENSE-2_x',
  luma: 'https://lumalabs.ai/llm-info', runway: 'https://runway.com/mcp/claude', runwayApi: 'https://docs.dev.runwayml.com/guides/models/',
  runwayPricing: 'https://docs.dev.runwayml.com/guides/pricing/', flow: 'https://flow.google.com/', fluxVideo: 'https://bfl.ai/blog/flux-3-1-video',
  aaI2v: 'https://artificialanalysis.ai/video/leaderboard/image-to-video', kapwingDrone: 'https://www.kapwing.com/resources/how-to-turn-an-image-into-a-cinematic-drone-shot-with-ai/',
  flickStyles: 'https://flick.art/blog/animation-styles-for-ai', wuxia: 'https://post.smzdm.com/p/ae6reom4/',
  sora: 'https://help.openai.com/en/articles/20001152-what-to-know-about-the-sora-app-discontinuation',
  omni: 'https://ai.google.dev/gemini-api/docs/omni.md.txt',
  minimax: 'https://huggingface.co/MiniMaxAI/MiniMax-H3/raw/main/LICENSE',
  hunyuan: 'https://raw.githubusercontent.com/Tencent-Hunyuan/Hunyuan3D-2.1/HEAD/LICENSE',
  // image models, faces, repair
  gptImage: 'https://developers.openai.com/api/docs/models/gpt-image-2.6-sunburst', nanoBanana: 'https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/',
  seedream: 'https://seed.bytedance.com/en/seedream5_5', midjourney: 'https://www.midjourney.com/', comfy: 'https://docs.comfy.org/', heygen: 'https://www.heygen.com/avatars/avatar-v',
  sync: 'https://sync.so/', beeble: 'https://beeble.ai/', topaz: 'https://www.topazlabs.com/topaz-video',
  // assets
  poly: 'https://polyhaven.com/license', ambient: 'https://docs.ambientcg.com/license/', blendkit: 'https://www.blenderkit.com/docs/licenses/',
  fab: 'https://www.fab.com/eula', meshy: gh('meshy-dev/meshy-3d-agent'), meshyChangelog: 'https://docs.meshy.ai/en/api/changelog',
  tripo: 'https://developers.tripo3d.ai/en/pricing', trellis: gh('microsoft/TRELLIS.2'),
  mixamo: 'https://community.adobe.com/questions-696/mixamo-faq-licensing-royalties-ownership-eula-and-tos-589400',
  rokoko: 'https://www.rokoko.com/pricing', paris: 'https://parismusees.paris.fr/en/news/open-content-150000-works-from-the-museum-collections-of-the-city-of-paris-freely-available',
  chicago: 'https://www.artic.edu/image-licensing', ofl: 'https://openfontlicense.org/ofl-faq/', lxgw: gh('lxgw/LxgwWenKai'),
  // sound
  freesound: 'https://freesound.org/help/faq/', sonniss: 'https://gdc.sonniss.com/', stableAudio: 'https://stability.ai/license',
  eleven: 'https://elevenlabs.io/music-terms', suno: 'https://suno.com/blog/suno-updates-tos',
  // rendering and output
  runpod: 'https://www.runpod.io/pricing', runpodStorage: 'https://docs.runpod.io/pods/pricing', vast: 'https://docs.vast.ai/guides/instances/pricing',
  rebus: 'https://rebusfarm.net/buy/products', sheepit: 'https://www.sheepit-renderfarm.com',
  ffmpeg: 'https://ffmpeg.org/ffmpeg-formats.html#image2', ffmpegFilters: 'https://ffmpeg.org/ffmpeg-filters.html',
  // sound, delivery, labels, rights
  ituSync: 'https://www.itu.int/dms_pubrec/itu-r/rec/bt/R-REC-BT.1359-1-199811-I!!PDF-E.pdf', ituFlash: 'https://www.itu.int/dms_pubrec/itu-r/rec/bt/R-REC-BT.1702-3-202311-I!!PDF-E.pdf',
  ebuLoudness: 'https://tech.ebu.ch/docs/r/r128.pdf', netflixTiming: 'https://partnerhelp.netflixstudios.com/hc/en-us/articles/215986007',
  netflixEn: 'https://partnerhelp.netflixstudios.com/hc/en-us/articles/217350977', netflixFr: 'https://partnerhelp.netflixstudios.com/hc/en-us/articles/217351577',
  netflixGeneral: 'https://partnerhelp.netflixstudios.com/hc/en-us/articles/215758617', iris: 'https://github.com/electronicarts/IRIS',
  ttMusic: 'https://ads.tiktok.com/help/article/commercial-music-library',
  ytUpload: 'https://support.google.com/youtube/answer/1722171?hl=en', ytShorts: 'https://support.google.com/youtube/answer/15424877?hl=en',
  ytLength: 'https://support.google.com/youtube/answer/16559651?hl=en', ytDisclose: 'https://support.google.com/youtube/answer/14328491?hl=en',
  igReels: 'https://help.instagram.com/225190788256708', igLabel: 'https://help.instagram.com/761121959519495', igRanking: 'https://transparency.meta.com/features/explaining-ranking/ig-reels-chaining/',
  metaSafe: 'https://www.facebook.com/business/help/980593475366490', ttSpecs: 'https://developers.tiktok.com/docs/en/content-posting-api-media-transfer-guide',
  ttLabel: 'https://support.tiktok.com/en/using-tiktok/creating-videos/ai-generated-content', douyin: 'https://95152.douyin.com/article/15381',
  euGuidelines: 'https://eur-lex.europa.eu/eli/C/2026/6005/oj/eng', cnTags: 'https://www.news.cn/politics/20260512/47dcf4bcb62145758e861226529c77d5/c.html',
  cnLabel: 'https://www.cac.gov.cn/2025-03/14/c_1743654684782215.htm', cnCourt: 'https://www.court.gov.cn/zixun/xiangqing/511101.html',
  usCopyright: 'https://www.copyright.gov/ai/Copyright-and-Artificial-Intelligence-Part-2-Copyrightability-Report.pdf',
  cspla: 'https://www.culture.gouv.fr/nous-connaitre/organisation-du-ministere/conseil-superieur-de-la-propriete-litteraire-et-artistique-cspla/travaux-et-publications-du-cspla/rapports-de-mission/mission-sur-le-statut-des-productions-de-l-intelligence-artificielle',
  // film craft
  redPan: 'https://www.red.com/red-101/camera-panning-speed', colourScript: 'https://studio.blender.org/blog/color-scripting/',
  shotLength: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3485803/', matchCut: 'https://ualresearchonline.arts.ac.uk/id/eprint/21152/2/4592cb6f-bad6-4ef9-a488-be3cb33fee43.pdf',
  miniature: 'https://cinematography.net/edited-pages/MiniatureFormula.htm', miniatureBlur: 'https://escholarship.org/content/qt3ts0x35k/qt3ts0x35k.pdf',
  godzilla: 'https://beforesandafters.com/2024/05/01/for-godzillas-walk-we-put-a-speedometer-on-his-feet-just-to-see-how-fast-they-go/',
  shinyMotion: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3246380/', lasseter: 'https://courses.cs.washington.edu/courses/cse557/08wi/projects/animator/linkedItems/lasseter.pdf',
  // cases
  ifanr: 'https://ifanr.com/1680580', danjia: 'https://finance.ifeng.com/c/8yf8ksg2bGt', zhanxian: 'https://www.lanjinger.com/d/1770778050868351191',
  quixote: 'https://www.creativebloq.com/ai/two-animators-reveal-the-roles-risks-and-limits-of-making-don-quixote-with-ai',
  gossip: 'https://pjace.beehiiv.com/p/gossip-goblin-s-crazy-workflow-for-building-original-worlds-200m-views',
  neighbors: 'https://blog.google/innovation-and-ai/models-and-research/google-deepmind/dear-upstairs-neighbors/', danse: 'https://digitalproduction.com/2026/11/09/danse-macabre-stijn-calis-fusion-pipeline/',
  falClay: 'https://fal.ai/blog/from-clay-3d-render-to-a-real-action-short-a-3d-to-ai-pipeline-with-total-control',
  deathWalks: 'https://www.youtube.com/watch?v=4wFBA9-KyzY', deathBreakdown: 'https://www.youtube.com/watch?v=b5F81eip5BM',
  gaudette: 'https://www.hollywoodreporter.com/movies/movie-features/ai-films-face-mother-love-robert-gaudette-runway-1236624039/',
  kingy: 'https://kingy.ai/blog/gpt-6-3-astra-blender-portrait-shot-test/', qiita: 'https://qiita.com/tomoki-miso/items/e20d6992ca6c783a6019',
  tankai: 'https://note.com/tank_ai/n/n20d065a3d1dd', tankai2: 'https://note.com/tank_ai/n/n5e208c49c4d4',
  agentDemosGrand: demos('blob/main/prompts/grand/generations/sonnet-5.5-claude-code/NOTES.md'),
  agentDemosCrash: demos('tree/main/prompts/crash-test'), agentDemosUnreal: demos('tree/main/prompts/new-york-unreal'),
  sunwood: gh('Sunwood-ai-labs/blender-pv-production/blob/main/docs/case.md'), codeCinema: 'https://www.ellquartz.com/projects/code-cinema',
  castle: gh('Leonxlnx/castle-cinematic/blob/main/docs/STATUS.md'), escapement: gh('Leonxlnx/escapement'),
  openshanshui: gh('flowith-ai/OpenShanshui'), gekkode: 'https://www.gekkode.com/en/intelligence-artificielle/claude-blender-3d-creature-test/',
  manfye: gh('manfye/blender-film-making'), minahk: 'https://nicolasminahk.com/articulos/corto-animado-con-claude/',
  leartist: 'https://www.le-artist.cz/en/blog/blender-ai-claude-mcp', afterglow: gh('Leonxlnx/afterglow'),
  watershed: gh('Leonxlnx/watershed/blob/main/docs/production.md'), riley: 'https://agentnative.inc/resources/blender-video-process',
  launchFilm: 'https://x.com/dkundel/status/2131522632688291959', tdHarness: gh('chickensintrees/touchdesigner-harness'),
  cityFlight: 'https://www.youtube.com/watch?v=ZN-Ugd-4HDM', forestCar: 'https://www.youtube.com/watch?v=Udahf4a0UwQ', snowCar: 'https://www.youtube.com/watch?v=BagZ55ac4xs',
  films: 'https://films.rex31.com/{L}/', film1200: 'https://films.rex31.com/{L}/1200/', filmEau: 'https://films.rex31.com/{L}/eau/', filmBabel: 'https://films.rex31.com/{L}/babel/'
};

export const categories = ['native', 'image', 'video', 'people', 'agent', 'code', 'asset', 'sound', 'render'];
// name, category, address. The use, limit and set-up of each tool are in pages/<language>/tools.mjs.
export const tools = [
  ['Blender', 'native', 'blender'], ['Unreal Engine', 'native', 'unreal'], ['Cinema 4D', 'native', 'c4d'], ['Houdini', 'native', 'houdini'],
  ['Godot', 'native', 'godot'], ['TouchDesigner', 'native', 'touchdesigner'],
  ['GPT Image 2.6', 'image', 'gptImage'], ['Nano Banana 3', 'image', 'nanoBanana'], ['Seedream 5.5', 'image', 'seedream'], ['Midjourney', 'image', 'midjourney'],
  ['Seedance 2.5', 'video', 'seedance'], ['Kling 4.0', 'video', 'kling'], ['Wan 3.0', 'video', 'runwayApi'], ['Gemini Omni 1.2 Flash', 'video', 'omni'],
  ['MiniMax H3', 'video', 'runwayApi'], ['LTX-2.5', 'video', 'ltxLayout'], ['Luma Ray3.2', 'video', 'luma'], ['Runway', 'video', 'runway'], ['Google Flow', 'video', 'flow'], ['ComfyUI', 'video', 'comfy'],
  ['HeyGen', 'people', 'heygen'], ['Runway Act-Two', 'people', 'runwayApi'], ['Sync Labs', 'people', 'sync'], ['Beeble SwitchX', 'people', 'beeble'], ['Topaz Video', 'people', 'topaz'],
  ['Blender MCP', 'agent', 'blenderMcpRepo'], ['mcp-for-blender', 'agent', 'community'], ['Unreal MCP', 'agent', 'unrealMcp'],
  ['codex-plugin-cc', 'agent', 'codexPlugin'], ['EL4CTEO / blender-skills', 'agent', 'skills'], ['claude-blender-skills', 'agent', 'film'],
  ['cook', 'agent', 'cook'], ['make-short', 'agent', 'makeShort'],
  ['Remotion', 'code', 'remotion'], ['HyperFrames', 'code', 'hyper'], ['Three.js', 'code', 'three'], ['React Three Fiber', 'code', 'r3f'],
  ['threejs-skills', 'code', 'threeSkills'], ['cpp-3d-styles', 'code', 'cppStyles'], ['Lemo-Opuscar', 'code', 'lemo'],
  ['Poly Haven', 'asset', 'poly'], ['ambientCG', 'asset', 'ambient'], ['Blendkit', 'asset', 'blendkit'], ['Fab', 'asset', 'fab'],
  ['Meshy', 'asset', 'meshy'], ['Tripo', 'asset', 'tripo'], ['TRELLIS.2', 'asset', 'trellis'], ['Mixamo', 'asset', 'mixamo'], ['Rokoko', 'asset', 'rokoko'],
  ['Paris Musées', 'asset', 'paris'], ['LXGW WenKai', 'asset', 'lxgw'],
  ['Freesound', 'sound', 'freesound'], ['Sonniss GDC', 'sound', 'sonniss'], ['Stable Audio 3', 'sound', 'stableAudio'], ['ElevenLabs', 'sound', 'eleven'], ['Suno', 'sound', 'suno'],
  ['RunPod', 'render', 'runpod'], ['Vast.ai', 'render', 'vast'], ['RebusFarm', 'render', 'rebus'], ['SheepIt', 'render', 'sheepit'], ['FFmpeg', 'render', 'ffmpeg']
];

// How a picture is made. The styles page and the cases page use the same four words.
export const routes = ['3d', 'ai', 'code', 'mix'];
// group, route, author, address. The name and what to look at are in pages/<language>/cases.mjs, in this order.
export const cases = [
  ['own', '3d', 'REX', 'film1200'], ['own', '3d', 'REX', 'filmBabel'], ['own', '3d', 'REX', 'filmEau'],
  ['work', 'ai', 'Theoretically Media', 'deathWalks'], ['work', 'mix', 'Li Wei, Kling AI', 'danjia'], ['work', 'ai', 'Robert Gaudette', 'gaudette'], ['work', 'ai', 'Gossip Goblin', 'gossip'],
  ['work', 'ai', 'ifanr', 'ifanr'], ['work', 'ai', 'Miranda, de la Chica', 'quixote'], ['work', 'ai', 'Kemeng AI', 'zhanxian'],
  ['work', 'mix', 'Google DeepMind', 'neighbors'], ['work', 'mix', 'Hisko Hulsing', 'danse'], ['work', 'mix', 'fal', 'falClay'],
  ['work', '3d', 'flowith-ai', 'openshanshui'], ['work', '3d', 'Leonxlnx', 'escapement'], ['work', 'code', 'Leonxlnx', 'afterglow'], ['work', 'code', 'Leonxlnx', 'watershed'],
  ['work', '3d', 'mromidev', 'cityFlight'], ['work', '3d', 'mromidev', 'forestCar'], ['work', '3d', 'mromidev', 'snowCar'],
  ['work', '3d', 'tank_ai', 'tankai'], ['work', '3d', 'Riley Brown', 'riley'], ['work', '3d', 'OpenAI', 'openaiArch'], ['work', 'code', 'OpenAI', 'launchFilm'],
  ['work', '3d', 'Nicolás Minahk', 'minahk'], ['work', '3d', 'manfye', 'manfye'], ['work', '3d', 'mguzelsoy36', 'shorts'], ['work', 'code', 'Ellquartz', 'codeCinema'],
  ['work', 'code', 'vargHQ', 'varg'], ['work', 'code', 'chickensintrees', 'tdHarness'],
  ['test', '3d', 'RezAIT00', 'agentDemosCrash'], ['test', '3d', 'RezAIT00', 'agentDemosUnreal'], ['test', '3d', 'Gekkode', 'gekkode'], ['test', '3d', 'Kingy AI', 'kingy'],
  ['test', '3d', 'Le Artist', 'leartist'], ['test', '3d', 'Sunwood', 'sunwood']
];

// The list at the end of the handbook. Names stay in the language of the source.
export const sources = {
  agents: [['OpenAI, GPT-6.3 Astra', 'astraLaunch'], ['OpenAI, video understanding', 'codexVideo'], ['Codex sandboxing', 'codexSandbox'], ['Codex rules', 'codexRules'], ['Codex non-interactive mode', 'codexExec'], ['Codex pricing', 'codexPricing'],
    ['AGENTS.md', 'agentsMd'], ['Claude vision', 'claudeVision'], ['Claude Code memory', 'claudeMemory'], ['Claude Code headless', 'claudeHeadless'], ['Claude models', 'claudeModels'], ['Claude API pricing', 'pricing'], ['Anthropic, harness design for long-running apps', 'anthropicHarness'], ['OpenAI, architectural visualization with Astra', 'openaiArch']],
  papers: [['VibePrevisBench', 'vibeprevis'], ['3DCodeEdit', 'codeedit'], ['GoldiBench', 'goldibench'], ['CodingVBench', 'codingvbench'], ['PrevisWorld', 'previsworld'], ['FrontierVideo', 'frontiervideo'], ['ClayBench', 'claybench'], ['VISTA', 'vista'],
    ['Lasseter 1987, Principles of Traditional Animation Applied to 3D', 'lasseter']],
  blender: [['Blender release notes', 'blenderReleases'], ['Blender manual, animation output', 'frames'], ['Blender manual, command line', 'commandLine'], ['Blender manual, reducing noise', 'noise'], ['Blender manual, colour management', 'colourManagement'], ['Blender issue 154889', 'bakeIssue'], ['Blender Open Data', 'openData'], ['OpenImageDenoise', 'oidn'], ['Remotion, ThreeCanvas', 'threeCanvas']],
  video: [['Seedance 2.5', 'seedance'], ['Kling 4.0', 'klingBlog'], ['Kling 4.0 API', 'klingApi'], ['Kling API pricing', 'klingPrice'], ['Artificial Analysis, image to video', 'aaI2v'], ['FLUX 3.1 Video', 'fluxVideo'], ['LTX-2.5 Layout to Render', 'ltxLayout'], ['Runway API models', 'runwayApi'], ['Runway API pricing', 'runwayPricing']],
  delivery: [['FFmpeg image sequences', 'ffmpeg'], ['FFmpeg filters', 'ffmpegFilters'], ['YouTube upload settings', 'ytUpload'], ['EBU R 128', 'ebuLoudness'], ['EU guidelines on Article 50', 'euGuidelines'], ['CAC labelling measures', 'cnLabel'], ['Poly Haven licence', 'poly']]
};

// The styles of styles.json in the order of the page, by group. The names of the groups are in pages/<language>/styles.mjs.
export const styleGroups = {
  cinema: 'drama noir scifi horror zhiguai western war disaster wasteland period fantasy wuxia carchase hongkong neoncity nostalgia surreal shrunkhero onetake'.split(' '),
  stock: 'film16 film8 vhs studio50s japan2000s cctv bodycam phoneclip fpv tiltshift bullettime slowmotion underwater oldphoto'.split(' '),
  documentary: 'nature landscape docudrama mockumentary livetv buildlapse'.split(' '),
  advertising: 'productmacro food beauty fashion car archviz sport absurdad unboxroom fakeooh ledscreen projection keynote glassproduct exploded'.split(' '),
  people: 'ugc presenter dubbing animalvlog timevlog firstperson shortdrama musicvideo performance motiontransfer transition asmr miniworkers onetap sticker live2d'.split(' '),
  animation: 'tvanime cel90s sakuga roughanime motioncomic webtoon graphicnovel western2d rubberhose cutout flatvector storybook watercolour oilpaint engraving pencil stainedglass mosaic sandart whiteboard ukiyoe paintingalive paintingphoto'.split(' '),
  china: 'inkwash gongbi dunhuang papercut shadowpuppet newyearprint porcelain embroidery opera shanghai2d guoman'.split(' '),
  craft: 'family3d toon3d lowpoly voxel pixelart isometric clay puppet felt popup origami collage bricks'.split(' '),
  design: 'swiss kinetictype type3d logosting explainer stickerexplainer blueprint hud presshighlight captions3d charts ranking3d historymap routemap flyover instruments maths techviz saas screencast scrollfilm doctovideo riso'.split(' '),
  abstract: 'chrome particles fractal physics morph infinitezoom dither glitch audioreactive codedmv touchdesigner video360'.split(' '),
  live: 'rotoscope relight setextension vfxlive clay2video livestyle worldmodel splats enginefilm'.split(' ')
};
// The styles shown on the first page.
export const wall = 'noir cel90s inkwash fpv clay neoncity blueprint oilpaint wuxia lowpoly papercut underwater felt hud ukiyoe particles shadowpuppet sport pixelart rubberhose stainedglass swiss chrome origami'.split(' ');
