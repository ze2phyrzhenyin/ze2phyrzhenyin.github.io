export default {
  nav: 'Agents',
  title: 'Agents',
  heroAlt: 'Object mask of the same frame, with one colour for each object',
  sections: [
    {id: 'senses', title: 'What each can see', blocks: [
      {table: {head: ['', 'Claude Code', 'Codex'], rows: [
        ['Pictures', 'Yes, long edge up to 2576 px, 1568 px on older models', 'Yes, scaled down to 2048 px by default'],
        ['Video', 'No. Give it extracted frames with timestamps', 'GPT-6.3 Astra can. Attach an MP4 or WebM of up to 512 MB in the desktop app. The command line takes pictures only'],
        ['Sound', 'No', 'GPT-6.3 Astra can listen'],
        ['Running Blender in the background', 'Yes', 'Crashes at launch in the Mac sandbox and needs one extra rule'],
        ['Called from a script', '`claude -p`', '`codex exec`'],
        ['Project instructions', '`CLAUDE.md`, which can import `AGENTS.md`', '`AGENTS.md`. By default only the first 32 KiB are read'],
        ['Skills folder', '`.claude/skills`', '`.agents/skills`']
      ]}},
      'Sources: [Claude on images](claudeVision), [Codex on video](codexVideo), [AGENTS.md](agentsMd), [CLAUDE.md](claudeMemory). Checked on 12 December 2026.',
      'Astra also watches video as extracted frames. OpenAI states that it may miss very short events, fast movement and small text. Ask “does the left foot slide between 10 and 12 seconds”. Do not ask “what do you think of this film”.',
      'A single still cannot be used to judge movement. CodingVBench pairs a normal clip with one where the movement stops. Given only the middle frame, GPT-6.1 Sol judged both clips correctly in 20% of the pairs, and in 90% when given eight frames ([paper](codingvbench)). To show Claude a movement, give it at least eight frames, with a few more around the contact.',
      "Use a script to find flicker: compute the brightness of every frame and compare neighbouring frames. Neither company's models are reliable at this."
    ]},
    {id: 'roles', title: 'Who does what', blocks: [
      "Over the 100 tasks of FrontierVideo, Claude Opus 5.5 scored 60.9 overall and GPT-6.1 Sol 51.4. For 3D camera moves the order is reversed: GPT-6.1 Sol scored 62.5 and Opus 60.7 ([paper](frontiervideo)). GPT-6.3 Astra was not tested. Divide the work by who can see it and who has enough quota.",
      {table: {head: ['Work', 'Who does it', 'Who checks'], rows: [
        ['Brief, shot list', 'Either one drafts', 'A person'],
        ['Scene and animation of one shot', 'One agent from start to finish', 'The other only comments and changes no files'],
        ['Review of stills', 'The one that did not write the shot, in a new session', 'A person, by spot checks'],
        ['Pacing, foot sliding, sound sync', 'Codex desktop app, watching the video', 'A person'],
        ['Bulk parameter changes, tidying files, reading logs', 'A cheap model', 'Script'],
        ['Full render', 'Script and queue', 'An agent reads the log, a person watches the film'],
        ['Which version is better', 'A person', '']
      ]}},
      'The reviewer does not have to come from the other company. In 3DCodeEdit, a separate session that looked at the pictures and wrote down what was wrong, over up to eight rounds, raised the success rate of GPT-6.1 Sol from 64.7% to 85.6%, and that of Claude Opus 5.5 from 67.6% to 83.0%. With the same model reviewing in a separate session the rate was also around 83% ([paper](codeedit)). The practical gain from using the other company is that Astra can watch video and listen to sound.'
    ]},
    {id: 'setup', title: 'Project folder', blocks: [
      {code: 'tree'},
      'Shared rules go into `AGENTS.md`, and `CLAUDE.md` holds the single line `@AGENTS.md`. If each file has its own set of rules, they no longer match after a few days. At the start of work, have both agents repeat the frame rate and the units, to see whether they have read the rules.',
      'Keep the rules short. The shot list, references and logs go into other files that the rules point to. The Blender version and its new syntax must be in the rules: in VibePrevisBench, 36% of the failed Blender calls used an interface that 5.2 no longer has, and `action.fcurves` alone accounted for 23% ([paper](vibeprevis)).',
      'This folder is the sample project from the [Handbook](#handbook/kit). You can turn it into your own project directly.'
    ]},
    {id: 'sandbox', title: 'Giving Codex access to the GPU', blocks: [
      'On a Mac, the Codex sandbox cannot see the graphics card. Blender exits at launch with exit code 139, even when it renders on the CPU (codex-cli 0.177.3, M1 Pro, our own test). Do not let Codex spend an hour finding out why Blender crashes. Add a rule that lets out of the sandbox only Blender commands that start with these arguments:',
      {code: 'rules'},
      'The rule goes into `.codex/rules/blender.rules`, and the project first has to be marked as trusted. `prompt` asks every time. With `allow`, any script can run outside the sandbox by way of Blender, so use that only in projects you wrote yourself. This command checks that the rule is written correctly. Codex reads it only after a restart:',
      {code: 'rulesTest'},
      'For details see [Codex sandbox](codexSandbox) and [rules](codexRules). There are similar reports for Windows ([issue](codexWin)).'
    ]},
    {id: 'crossreview', title: 'Reviewing each other', blocks: [
      'Call Codex from Claude Code or from a terminal to look at pictures, read-only:',
      {code: 'codexReview'},
      'Call Claude from Codex or from a terminal to look at pictures, with one tool only, reading files:',
      {code: 'claudeReview'},
      "To call Codex from inside Claude Code, you can install OpenAI's [codex-plugin-cc](codexPlugin), which has `/codex:review` and `/codex:rescue`. It has a switch for an automatic review on every turn. OpenAI warns that this uses up the quota quickly, so leave it off while making a film. `codex mcp-server` and `--full-auto` from older tutorials no longer exist.",
      {prompt: 'You are the reviewer. You did not make these pictures and nobody has told you how they were made.\n1. Look at the contact sheet first and write one sentence saying what happened.\n2. Then read the purpose and accept entries of this shot in shots.json and answer each line with yes, no or cannot tell, naming the frame and the place in the picture.\n3. Crop at least three places at full size: a contact with the ground, the edge of the focus, the darkest area.\n4. Put the last frame of the previous shot and the first frame of the next shot beside it and compare brightness, colour and object positions.\n5. List at most five things to change, the most serious first. For each one write: frame number, position, what it should be, what you see, how it affects the viewer.\n6. State what could not be judged. Stills do not show motion or flicker.\nDo not read code, do not praise, do not change files.'},
      {list: [
        'The reviewer gives notes, and the maker decides whether to act on them. When a reviewer edits the files directly, something else often breaks.',
        'Notes must say by how much. “Key light up 0.7 stops, camera 12 centimetres to the left” is useful. “A bit closer to the reference” is not. In GoldiBench the model is told which tools to use but not the values. Adding the measured difference between the target and the current picture raised the pass rate of GPT-6.1 from 17% to 47% ([paper](goldibench)).',
        'Use the same review prompt for the whole film, so that rounds can be compared.',
        'After a change, compare the object list again to see whether anything was touched that should have been left alone.'
      ]}
    ]},
    {id: 'example', title: 'One round of review on the sample film', blocks: [
      'Codex (GPT-6.3 Astra) and a newly opened Claude Sonnet session were given the same 4 look frames and one greybox contact sheet at the same time. Neither saw the code. Codex took 1 minute and about 34,000 tokens, Claude 1 minute 16 seconds and about 73,000 tokens.',
      {table: {head: ['Found by', 'Problem', 'What was done'], rows: [
        ['Codex', 'A strip of background shows between the leaf and the stem', 'The leaf stalk now runs into the stem'],
        ['Codex', 'Two oranges are almost perfectly round and the same size', 'Poles flattened, irregular bumps added'],
        ['Codex', 'The pits in the peel are all the same size and the highlights are whitish, like plastic', 'Pit depth and waxy sheen vary from area to area'],
        ['Codex', 'Contact at frame 109, and a 6-pixel gap already at frame 110', 'Contact point computed from the real mesh, then changed again in the second round'],
        ['Claude', 'The stem end is always in the centre, so the roll cannot be seen', 'Stem end moved to one side of the axis'],
        ['Claude', 'At frame 150 there is a gap between the two oranges, which does not match the previous shot', 'Same correction, checked again frame by frame'],
        ['Claude', 'The reflection on the table starts some distance from the contact point, and the orange seems to float', 'Not changed. Near the contact point the table reflects the shaded underside of the orange, which is dark anyway. The lowest point was measured and is on the table']
      ]}},
      'None of the seven was raised by both. The last one sounded reasonable, but the contact point measured correctly, so nothing was changed. Verify review notes before acting on them.',
      'After the changes we had a second round. Both reviewers pointed at frame 110 and said that a bright line still showed between the two oranges. Enlarged, it was 3 pixels wide: we had measured the outermost point of each orange, and those two points are at different heights. Now rays from one peel to the other measure the distance, the peels touch in every frame after contact, and this point passed.'
    ]},
    {id: 'jobs', title: 'Long renders', blocks: [
      {list: [
        'Run the render in a separate terminal, in tmux or in a render queue, and have it write frames and a log. When Claude Code exits, its background commands end with it ([documentation](claudeInteractive)).',
        'Turn off automatic sleep. With `caffeinate -i` in front of the command, the Mac does not go to sleep from inactivity until the command has finished. Closing the lid still puts it to sleep. The author of castle-cinematic lost about 6 hours because the laptop went to sleep during the night ([record](castle)).',
        'Run one render at a time on a graphics card, and enforce this with a lock file. A line in the prompt is not enough. The author of escapement started several renders at once and the laptop blue-screened ([record](escapement)).',
        'When an agent reads the log, give it only the error lines and one line in every 50 frames. Monitor in Claude Code watches for at most 30 minutes, or 10 minutes with `claude -p`, then has to be started again.',
        'Write the condition for `/goal` as something visible in the log, for example “the check script prints 240 / 240 frames, 0 intersections”. It does not open files by itself.'
      ]}
    ]},
    {id: 'parallel', title: 'Working in parallel', blocks: [
      {list: [
        'Only one agent writes to a file at any time. A `.blend` file is binary and two versions cannot be merged, so the scripts are the source.',
        'Reading and looking are suited to parallel work: ten shots, ten reviews. For writing one scene, keep to one agent.',
        'Use one folder per shot, and let one agent make all changes to shared materials and lights.',
        '`claude --worktree` and the Codex worktree do not bring along files that git ignores. Textures and caches are often among them, and the scene then opens pink. List them in `.worktreeinclude`, or keep the assets in a shared folder and use absolute paths.',
        'Cloud tasks cannot see your local Blender, textures or rendered frames. They are suited only to changing scripts and writing documentation.'
      ]}
    ]},
    {id: 'models', title: 'Models and quota', blocks: [
      {table: {head: ['Used for', 'Claude', 'OpenAI'], rows: [
        ['The hardest scenes, large changes across files', 'Opus 5.5 or Fable 5.2', 'GPT-6.3 Astra'],
        ['Everyday parameter changes, tool scripts', 'Sonnet 5.5', 'GPT-6.2 Sol or GPT-6.1 Terra'],
        ['Describing differences between pictures, reading logs', 'Haiku 5.5', 'GPT-6 Luna'],
        ['Watching video, listening to sound', 'None', 'GPT-6.3 Astra']
      ]}},
      'Try one shot first, note the quota it used and multiply by the number of shots. The [Costs](#estimate/quota) page has a calculator. The quota of a Claude subscription is shared between the web app and Claude Code, and no message count is published. On Codex Plus the number of messages per 5 hours varies widely between models. The official estimate is 18 to 150 for Astra, 350 to 3000 for Luna ([pricing page](codexPricing), 12 December 2026).',
      'Pictures use quota too. A 1920 × 1080 picture is about 2691 tokens for Claude. Combining four into one contact sheet saves most of the tokens, but details need separate crops.',
      'Published costs: one 34-second film in agent-demos cost $44.40 in API fees and took 670 minutes to make ([record](agentDemosCrash)). One creature by Gekkode came to $22.35 at API prices ([article](gekkode)).'
    ]},
    {id: 'safety', title: 'Safety', blocks: [
      {list: [
        "Blender scripts and `.blend` files can both execute code. With someone else's project, read the scripts first, open it with `--factory-startup` and leave auto-run unticked.",
        'Blender MCP puts your whole user account in the hands of the agent. The source code of the official add-on states that its code filter is only advisory ([source](blenderMcpRepo)).',
        'Keep original assets and approved pictures in a folder the agent cannot write to. Commit once before a long task. OpenAI warns that in some evaluations 6.3 Astra was more likely to go past a warning and carry on ([announcement](astraLaunch)).',
        "Do not upload a client's unreleased product to a public render farm, or give it to a generation service with which you have no signed agreement."
      ]}
    ]}
  ]
};
