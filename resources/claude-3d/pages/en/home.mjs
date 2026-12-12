export default {
  nav: 'Overview',
  title: 'Overview',
  h1: 'Making 3D video <br>with Claude and Codex',
  intro: 'An agent writes the scene script, Blender renders it frame by frame and ffmpeg assembles the frames. This 8-second film was made that way, without downloading any models or textures. You can take the project and change it.',
  download: 'Download the sample project',
  start: 'Start with the workflow',
  filmName: 'Three oranges',
  filmLabel: 'Sample film “Three oranges”, 8 seconds, with sound',
  viewsLabel: 'Switch version',
  views: {final: 'Final film', grey: 'Greybox'},
  routesTitle: 'Choose a route',
  routesLabel: 'Routes',
  routeFacts: {fit: 'Suits', get: 'You get', cost: 'Drawbacks', start: 'Start here'},
  routes: {
    blender: ['Blender script', 'Products, buildings, still lifes and landscapes where dimensions and logos must be exact and changes will follow.', 'A project in which every frame can be recomputed. Change one number and render again.', 'Rendering takes a long time. Faces, cloth and hair are hard to make.', 'Read the [workflow](#workflow/brief), then change the [sample project](#handbook/kit).'],
    hybrid: ['Greybox plus video model', 'Shots with acting, fire and water, or crowds.', 'Generated clips whose camera positions and blocking come from Blender.', '29 to 45% of what was right in the greybox gets lost. Every clip has to be checked, and billing is by the second.', '[Greybox plus video model](#hybrid/when).'],
    painted: ['Paintings placed in 3D space', 'Ink painting, illustration, paper cut-outs, picture books.', 'Pictures with parallax between near and far, at a few seconds per frame.', 'The camera cannot go round to the back. Glass and metal cannot be done.', 'The [OpenShanshui](openshanshui) project.'],
    web: ['3D on the web', 'Scenes that viewers should be able to turn, or that have to be both a website and a film.', 'The web page and the video share the same code.', 'Soft shadows and glass fall short of Cycles.', '[Three.js](three), exported frame by frame with Remotion.'],
    motion: ['Motion graphics in code', 'Films whose subject is text, charts or an interface, needed in many languages and sizes.', 'A template that gives a new version when you change its parameters.', 'Complex light and materials have to be made separately.', '[Remotion](remotion) or [HyperFrames](hyper).'],
    engine: ['Game engine', 'Large worlds, long films, MetaHuman, or something that also has to be playable.', 'A real-time scene. One set yields many films.', 'Projects are large, and the connectors for agents are still experimental.', '[Unreal Engine](unreal) and its [MCP](unrealMcp).'],
    plate: ['Live action plus 3D', 'A product placed in a real room, or something added to live-action footage.', 'The look of real footage. Only the added part is made in 3D.', 'You have to solve the camera and match the light. Shots with strong handheld shake are hard.', 'The last row of [this table](#picture/matter) on the Picture page.']
  },
  stagesTitle: 'Steps and approvals',
  stagesHead: ['Step', 'What is handed over', 'Who approves'],
  stages: [
    ['[Brief](#workflow/brief)', 'One page, `BRIEF.md`', ''],
    ['[Shot list](#workflow/shots)', '`shots.json`, with camera positions and times as numbers', 'A person'],
    ['[Test the riskiest second](#workflow/risk)', 'A few frames at final quality, seconds per frame', ''],
    ['[Greybox](#workflow/grey)', 'The whole film in grey, results of the checks', 'A person'],
    ['[Look frames](#workflow/look)', '2 to 4 frames of every shot', 'A person'],
    ['[Review](#workflow/review)', 'Notes written by another session, before-and-after pictures', ''],
    ['[Full render](#workflow/final)', 'Image sequence, checked frame by frame', ''],
    ['[Sound](#delivery/sound)', 'Soundtrack aligned by frame number', ''],
    ['[Edit and encode](#workflow/edit)', 'Master and a version for each platform', 'A person'],
    ['[Wrap-up](#workflow/after)', 'Lessons written back into the template', '']
  ],
  tryTitle: 'Run the sample film first',
  trySteps: [
    ['Install three things', '[Blender](blender) 5.2 or later, ffmpeg, and Python with `numpy` and `pillow`. In a terminal, `blender --version` should print a version number.'],
    ['Download the project and render four frames', 'The commands below unpack the project and run in its folder. On an M1 Pro they take less than a minute.'],
    ['Have the agent change one thing', 'Open Claude Code or Codex in the same folder and send this.']
  ],
  tryPrompt: 'Read AGENTS.md. In shot 2, replace the orange that rolls in with a lime: a little smaller, with the right colour and peel, and the angle of the roll computed from the new radius. Run the tests first, then render frames 88, 109 and 132, show them to me side by side and tell me which places you changed.',
  rolesTitle: 'Who does what',
  roles: [
    ['Claude Code', 'Writes the shot list, scene scripts and tools, looks at still frames and stays consistent over a long project. It cannot watch video or hear sound.'],
    ['Codex', 'Can also write a whole scene. In the desktop app, GPT-6.3 Astra can watch video and listen to sound, which suits checks of pacing and of sync between sound and picture.'],
    ['A person', 'Decides what to film, in which style and which version to keep. Watches the film from beginning to end with sound.']
  ],
  rolesMore: 'The commands, the review sheet and the notes from a real round of review are on the [Agents](#agents/crossreview) page.',
  updated: 'Updated 12 December 2026, second edition'
};
