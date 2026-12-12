export default {
  nav: 'Home',
  title: 'Home',
  h1: '3D and AI <br>video guide',
  doors: {'3d': '3D animation', ai: 'AI generation'},
  play: 'Play the sample film',
  filmLabel: 'Sample film “Three oranges”, 8 seconds, with sound',
  close: 'Close',
  viewsLabel: 'Switch version',
  views: {final: 'Final film', grey: 'Greybox'},
  heroAlt: 'A celadon bowl and three oranges in front of a dark wall, with light from a window falling across the wall at an angle',
  updated: 'Updated 13 December 2026, third edition',
  routesTitle: 'Two methods',
  routesCompare: 'shot',
  routesAlt: 'The same shot made with both methods',
  routesLabels: ['Blender render', 'Depth video', 'Wan 2.2'],
  routesCaption: 'Same camera position, same movement. On the left, Blender computed every frame. On the right, Wan 2.2 generated the shot from the first frame and a depth video, and [made up the peel of the last orange itself](#ai/control).',
  routes: {head: ['', '3D animation', 'AI generation'], rows: [
    ['Where the picture comes from', 'An agent writes scripts that build the scene, and Blender renders it frame by frame', 'You write a prompt and supply reference pictures, and the video model returns one clip at a time'],
    ['Suits', 'Products, buildings, still lifes and landscapes whose dimensions and text must be exact', 'Acting, hair and fur, fire and water, crowds'],
    ['Changing one thing', 'Change a number and render the affected frames again', 'Select an area and edit it, or generate the whole clip again'],
    ['Running it again', 'The picture is the same', 'Different every time, so do several takes and choose'],
    ['Time and cost', 'Render time. One frame of the sample film takes 22 to 34 seconds on an M1 Pro', 'Billed by the second. At 720p, Seedance 2.5, Kling 4.0 and Wan 3.0 cost $0.10 to $0.30 per second'],
    ['Hard to do', 'Faces, cloth, hair and fur', 'Consistency from shot to shot, small text and logos, hands that touch'],
    ['Start here', '[3D animation](#3d)', '[AI generation](#ai)']
  ]},
  both: 'You can use both in one shot: a Blender greybox sets the camera and the blocking, and the video model takes care of skin, cloth and fire. The method is under [Greybox control](#ai/control).',
  stageTitle: 'One frame, from wireframe to final film',
  stages: {
    wire: ['Shot list', 'Camera positions, focal lengths, objects, start frames and end frames are all written as numbers.', 'workflow/shots'],
    clay: ['Greybox', 'Pacing and blocking are settled here. If you generate with AI, this greybox is also the motion reference for the video model.', 'workflow/grey'],
    light: ['Light', 'All the objects are white at this stage, so you can judge light and shadow first.', '3d/light'],
    final: ['Final film', 'Materials, depth of field and grading are added. The camera is where it was in the greybox.', 'workflow/look']
  },
  stagesMore: 'Go to this step',
  stylesTitle: 'Styles',
  stylesMore: 'See all styles',
  contentsTitle: 'Contents',
  tryTitle: 'Run the sample film first',
  trySteps: [
    ['Install three things', '[Blender](blender) 5.2 or later, ffmpeg, and Python with `numpy` and `pillow`. In a terminal, `blender --version` should print a version number.'],
    ['Download the project and render four frames', 'Run the commands below in your download folder. On an M1 Pro they take less than a minute.'],
    ['Have the agent change one thing', 'Open Claude Code or Codex in the same folder and send this.']
  ],
  download: 'Download the sample project',
  tryPrompt: 'Read AGENTS.md. In shot 2, replace the orange that rolls in with a lime: a little smaller, with the right colour and peel, and the angle of the roll computed from the new radius. Run the tests first, then render frames 88, 109 and 132, show them to me side by side and tell me which places you changed.'
};
