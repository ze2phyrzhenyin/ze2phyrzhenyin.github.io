export default {
  nav: 'Workflow',
  title: 'Workflow',
  heroAlt: 'All 192 frames of the sample film, arranged as a wall',
  sections: [
    {id: 'brief', title: 'Brief', blocks: [
      'Start with one page, `BRIEF.md`, which both agents read. Where something is not settled, write “undecided” and leave it to a person.',
      {table: {head: ['Item', 'What to write', 'In the sample film'], rows: [
        ['Length and format', 'Seconds, size, frame rate', '8 s, 1920 × 1080, 24 fps'],
        ['Where it runs', 'Platform, landscape or portrait, whether it can be followed without sound', 'Web page, works with or without sound'],
        ['One sentence', 'What viewers can repeat after watching', 'In morning light an orange rolls in, and the sun goes behind a cloud'],
        ['Must be exact', 'Product dimensions, logos, colours, text', 'The oranges touch the table and roll without slipping'],
        ['Must not appear', "People, other companies' logos, a certain colour", 'Text, people, logos'],
        ['Files to deliver', 'Film, project, asset list', 'All three'],
        ['Who decides', 'At which points to stop and wait for a person', 'Shot list, greybox, look frames, final film']
      ]}},
      {split: [
        ['If the “Must be exact” row is full, use 3D.', 'If nothing has to be exact to the millimetre and there are people, animals, water or fire, try generating first.']
      ]},
      {gate: ['`BRIEF.md`', 'Someone who was not involved reads it and can say what the film is about.', 'Writing “cinematic” or “grand”. The agent fills these in with default lighting and focal lengths. State where the light comes from, the focal length in millimetres and the number of colours.']}
    ]},
    {id: 'references', title: 'References', blocks: [
      'Four to six pictures are enough. Take one thing from each: colour, direction of light, material, size of the space or type of motion. Write next to the picture which one it is. If you do not know yet what the film should look like, browse the [Styles](#styles) page first.',
      {styles: 'film16 neoncity ukiyoe felt'},
      {split: [
        ["For things whose shape is hard to describe, such as characters and plants, first make an approved still with an image model, then model from it. OpenAI's [guide to SVG and 3D](openaiSvg3d) works in the same order.", "Reference pictures go straight into the model. Film stills make the result look very similar, but they also trigger copyright checks. ifanr's fan film was stopped at this point. The makers then kept only the colours and the sense of space, and redid all the characters and costumes ([record](ifanr))."]
      ]},
      'If you want a certain kind of motion, supply a short piece of video that has it. For Claude, extract still frames with timestamps.',
      {gate: ['Reference pictures, what to take from each, source and author', 'For every shot you can point to one picture and say “light like this one”.', 'One picture is the reference for everything, and in the end its composition gets copied as well.']}
    ]},
    {id: 'shots', title: 'Shot list', blocks: [
      'The shot list is written in JSON, which people can read and the scripts read directly. Camera position, target point, focal length, start frame and end frame are numbers. The objects in the picture are a list.',
      'VibePrevisBench tested 11 agents. Of the low-angle shots in the references, filmed looking up, 66% came out at eye level, and only 4% of the orbit shots were still orbits. Objects mentioned only in a sentence were missing in 35% of cases, objects given as a list in 11% ([paper](vibeprevis)).',
      {code: 'shot'},
      "In `purpose`, write the change the viewer sees in this shot. In `accept`, write acceptance lines that can be answered yes or no. State which way the subject faces at the end as well: someone had Astra make the same shot three times, all 18 checks passed, and the picture direction still differed by 180 degrees ([Kingy's record](kingy)).",
      {split: [
        ['Write camera positions as coordinates in metres. The script places the camera from the numbers.', 'Write the camera as “24 mm, 1 metre above the ground, tracking from left to right”. Keep each clip within the limit of the model, with at most three or four complete actions in 15 seconds.']
      ]},
      {gate: ['`shots.json`', 'One action and one camera move per shot, frame counts that add up to the running time, and acceptance lines that can all be answered yes or no.', 'Putting a prop into a sentence about atmosphere. It will be missing from the result.']}
    ]},
    {id: 'risk', title: 'Test the riskiest second', blocks: [
      'Water, cloth, hands, things breaking, thousands of objects, a style you have never made: pick the hardest 1 to 3 seconds of the film and make them first. If they cannot be done, change the method or the shot list here. Later work has not started yet, so none of it is wasted.',
      {table: {head: ['Difficulty', 'Try first', 'If that fails'], rows: [
        ['Human acting', 'A video model, with one approved still and the action written second by second', 'A silhouette, a close-up of hands, a view from behind'],
        ['Cloth and soft things', 'In Blender, name the solver and bake to a file', 'Give it to a video model, or keep the cloth still and move the light'],
        ['Water close to the camera', 'Render 5 frames and look at noise and seconds per frame. Have a video model make a clip at the same time', 'Water in the distance, shown by reflections and ripples'],
        ['Large clouds and fog', 'A photograph of a real sky plus a Mist pass', 'Volumes only in shots where light shafts must be visible'],
        ['Things breaking', 'Cut the pieces beforehand, bake the rigid bodies', 'Cut on the frame of impact'],
        ['Text on screens, logos', 'Make them in Blender, or add them in post', 'Do not let the video model write text'],
        ['A face people know', 'Get written consent, then use a scan or reference pictures', 'A stylised figure']
      ]}},
      {gate: ['A short test at final quality, with the seconds one frame takes or the price of one second', 'The person who decides has seen it and agrees to this method.', 'Recording only the time of the first frame. It includes shader compilation, so count from the second frame.']}
    ]},
    {id: 'grey', title: 'Greybox and animatic', blocks: [
      'First lay out the whole film roughly, add a temporary soundtrack and play it from beginning to end. Camera positions, pacing and cut points are settled here. Leave colour and materials for later.',
      {compare: 'grey', alt: 'The same frame of shot 2 of the sample film', labels: ['Greybox', 'Final film'], caption: 'Frame 132 of the sample film. Camera and positions were settled in the greybox and did not change in the final film.'},
      {split: [
        ['Use one grey material for the whole film, at half resolution. The greybox of the sample film takes 1.1 seconds per frame (M1 Pro). Let a script measure whether things touch or pass through each other, as described under [Greybox checks](#3d/grey).', 'Make one still per shot and string them together at the right lengths as an animatic. If a shot has complicated blocking or several people, or has to match the music, build a greybox for it too and use it later as a [motion reference](#ai/control).']
      ]},
      'One author waited 15 to 30 minutes for an export after every change, and later found the reason: camera problems and material problems were being judged together ([Qiita](qiita)).',
      {gate: ['The whole animatic, with temporary sound', 'Someone who has not seen the shot list watches it once and can say what happened.', 'Starting on materials or paying for generation before the animatic has passed. Each change of camera position then means redoing everything that follows.']}
    ]},
    {id: 'look', title: 'Look frames', blocks: [
      'Settle one still for each shot, and animate it only once it has passed. Change one category per round. Keep the numbered pictures of every round and choose among all of them at the end. An Anthropic engineer working on interface design also often chose a version from the middle ([article](anthropicHarness)).',
      {split: [
        ['Pick 2 to 4 frames: the brightest, the darkest, the one with the subject closest and the one with the most movement. Work in this order: light, materials, lens and depth of field, grading. Look at the last round at full size. In one public test everything seemed fine in the low-resolution preview, and then 190 of the 500 frames in the final render had unacceptable colour ([production notes](agentDemosGrand)).', 'Make the first frame of every shot with an image model, with characters and places taken from the reference sheets. Get light and colour 90% of the way in this picture, and leave only the movement to the video model. The method is under [Approved stills](#ai/still).']
      ]},
      'If two rounds on the same spot bring no progress, change the asset, change the camera position or take something out. One project scored 5.7, 5.8 and 6.2 over three rounds and never reached its target of 8 ([record](sunwood)).',
      {gate: ['Approved look frames, locked settings and prompts', 'A reviewer in a new session answers “yes” to every acceptance line, and the person who decides agrees.', 'Looking only at the whole picture scaled down. Crop contact points, focus edges and the darkest corners at full size.']}
    ]},
    {id: 'final', title: 'Final frames and clips', blocks: [
      {split: [
        ['Before you start, copy the code and configuration into a new folder and let the render read only that copy. If the scene changes halfway through, the two parts will not match. Output an image sequence and assemble the video at the end. The Blender manual also advises against rendering an animation straight to a video file ([manual](frames)). Settings, render time and GPU rental are covered under [Rendering](#3d/settings) and [Costs](#estimate).', 'Generate shot by shot. Test at the lowest resolution first, and output 1080p once the movement is right. For every take, keep the prompt, the reference pictures, the model version, the seed and the cost. How many takes a shot needs is covered under [Takes](#ai/takes).']
      ]},
      {gate: ['The image sequence, or the chosen take of every shot, with the records', 'Frame numbers are consecutive, with no black or broken frames, and characters and colours match between neighbouring shots.', 'Files from the previous version are still in the folder, and old and new pictures end up mixed.']}
    ]},
    {id: 'review', title: 'Review', blocks: [
      'The session that wrote a shot does not review its own pictures. Open a new session and give it only the pictures, the shot list and the review sheet, without the code or the story of how it was made. One author recorded that Claude gave its own picture 6.5, and a reviewer without the context gave the same picture 4.2 ([make-short](makeShort)).',
      {table: {head: ['Check', 'What to look for', 'Who looks'], rows: [
        ['Numbers', 'Missing frames, black frames, brightness jumps, floating, intersections', 'Script'],
        ['Stills', 'Composition, light, materials, edges. In generated clips, also count fingers and people', 'An agent in another session'],
        ['Motion', 'Pacing, foot sliding, whether the sound is in sync', 'Codex desktop app watches the video; ask about specific seconds'],
        ['Whole film', 'Whether it can be understood, whether it makes you want to watch to the end', 'Someone who was not involved, from the start, with sound']
      ]}},
      "The last item cannot be handed to a model. The author of Code Cinema asked six AI viewers, who all said they had understood. The author then watched it with sound and still lost the thread ([the author's summary](codeCinema)).",
      'The commands and the sheet that the two agents use to review each other are on the [Agents](#agents/crossreview) page.',
      {gate: ['One review record per shot, stating what was looked at and what was not', 'Nothing is left under “must change”, and a person has watched it in motion.', 'The reviewer writes “good overall”. Ask for the frame, the place in the picture, what was expected and what was seen.']}
    ]},
    {id: 'edit', title: 'Edit and sound', blocks: [
      'Assemble by the frame numbers in the shot list, and align sound events by frame number too. Titles and logos go on top at the end, so that their colours stay exact and the letters keep their shape.',
      'Make a rough cut first and watch it from the start, then watch one second before and after every cut. Sound, encoding, platform specifications and labels are on the [Delivery](#delivery/sound) page.',
      {split: [
        ['The frame on either side of a cut often has smeared motion blur, because the shutter spans two camera positions. Giving every shot its own camera, and computing its movement one or two frames beyond the cut, avoids this.', 'Often only a few seconds out of 30 can be used, so cut out just those. Apply colour and grain to the whole film at the end, which brings the shots from different models together. Treat the sound that came with the clips as a guide track, and lay separate music and ambience for the whole film.']
      ]},
      {gate: ['Film, cover picture, a project that can be made again', 'The person who decides has watched it on the target device. For a phone video that is a phone.', 'Leaving sound to the last day. It changes the length of the shots.']}
    ]},
    {id: 'after', title: 'Wrap-up', blocks: [
      "Write the mistakes corrected this time back into the template: which rule or which check would prevent them next time. tank_ai's first film took about 6 hours and the second about 3.5 hours, partly because it reused the city scene and the lessons file of the first ([record](tankai2)).",
      {list: [
        'Keep: scripts, configuration, shot list, prompts, reference pictures, review records, asset list, the final image sequence or the master.',
        'Can be deleted: greybox, test frames, caches that can be generated again. Keep the generated takes you did not choose, because a new run will not give the same ones.',
        'Write down: seconds per frame or takes per shot, how many rounds of rework there were, which step took the most time.'
      ]}
    ]}
  ]
};
