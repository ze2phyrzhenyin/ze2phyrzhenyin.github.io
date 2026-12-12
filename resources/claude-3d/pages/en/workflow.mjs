export default {
  nav: 'Workflow',
  title: 'From brief to finished film',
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
      {gate: ['`BRIEF.md`', 'Someone who was not involved reads it and can say what the film is about.', 'Writing “cinematic” or “grand”. The agent fills these in with default lighting and focal lengths. State where the light comes from, the focal length in millimetres and the number of colours.']}
    ]},
    {id: 'references', title: 'References', blocks: [
      'Four to six pictures are enough. Take one thing from each: colour, direction of light, material, size of the space or type of motion. Write next to the picture which one it is.',
      "For things whose shape is hard to describe, such as characters and plants, make a final reference picture with an image model first, then model from it. OpenAI's [guide to SVG and 3D](openaiSvg3d) works in the same order.",
      'If you want a certain kind of motion, supply a short piece of video that has it. For Claude, extract still frames with timestamps.',
      {gate: ['Reference pictures, what to take from each, source and author', 'For every shot you can point to one picture and say “light like this one”.', 'One picture is the reference for everything, and in the end its composition gets copied as well.']}
    ]},
    {id: 'shots', title: 'Shot list', blocks: [
      'The shot list is written in JSON, which people can read and the scripts read directly. Camera position, target point, focal length, start frame and end frame are numbers. The objects in the picture are a list.',
      'VibePrevisBench tested 11 agents. Of the low-angle shots in the references, filmed looking up, 66% came out at eye level, and only 4% of the orbit shots were still orbits. Objects mentioned only in a sentence were missing in 35% of cases, objects given as a list in 11% ([paper](vibeprevis)).',
      {code: 'shot'},
      "In `purpose`, write the change the viewer sees in this shot. In `accept`, write acceptance lines that can be answered yes or no. State which way the subject faces at the end as well: someone had Astra make the same shot three times, all 18 checks passed, and the picture direction still differed by 180 degrees ([Kingy's record](kingy)).",
      {gate: ['`shots.json`', 'One action and one camera move per shot, frame counts that add up to the running time, and acceptance lines that can all be answered yes or no.', 'Putting a prop into a sentence about atmosphere. It will be missing from the result.']}
    ]},
    {id: 'risk', title: 'Test the riskiest second', blocks: [
      'Water, cloth, hands, things breaking, thousands of objects, a style you have never made: pick the hardest 1 to 3 seconds of the film and make them first. If they cannot be done, change the method or the shot list here. Later work has not started yet, so none of it is wasted.',
      {table: {head: ['Difficulty', 'Try first', 'If that fails'], rows: [
        ['Human acting', 'Give the greybox to a video model', 'A silhouette, a close-up of hands, a view from behind'],
        ['Cloth and soft things', 'Name the solver, bake to a file', 'Shape keys, or keep the cloth still and move the light'],
        ['Water close to the camera', 'Render 5 frames, look at noise and seconds per frame', 'Water in the distance, shown by reflections and ripples'],
        ['Large clouds and fog', 'A photograph of a real sky plus a Mist pass', 'Volumes only in shots where light shafts must be visible'],
        ['Things breaking', 'Cut the pieces beforehand, bake the rigid bodies', 'Cut on the frame of impact'],
        ['A face people know', 'A scan or a licensed model', 'A stylised figure']
      ]}},
      "A physics simulation that has not been baked does not move when `blender -b` renders in the background. Blender's developers confirm that it has to be baked first ([issue](bakeIssue)). We tried it in 5.2.3: a rising cube and a falling rigid body both stayed at the starting point for all 30 frames. The preview in the interface looks normal, so this is easy to miss.",
      {gate: ['A short test at final quality, with the seconds and memory one frame takes', 'The person who decides has seen it and agrees to this method.', 'Recording only the time of the first frame. It includes shader compilation, so count from the second frame.']}
    ]},
    {id: 'grey', title: 'Greybox', blocks: [
      'Run the whole film first in a single grey material, at half resolution. The greybox of the sample film takes 1.1 seconds per frame (M1 Pro). Camera positions, pacing, cut points and which object hides which are all settled in the greybox. Add a temporary soundtrack and play it from the start.',
      'One author waited 15 to 30 minutes for an export after every change, and later found the reason: camera problems and material problems were being judged together ([Qiita](qiita)). Leave materials out of the greybox stage.',
      {list: [
        'How far the lowest point of every object on the ground is from the ground. Compute it from the real mesh after rotation, not from the radius.',
        'Whether objects that touch have a gap between them or pass through each other. Check the props too: tank_ai had to take down one film and upload it again because a potted plant went through a shelf ([record](tankai)).',
        'Where the subject is in the picture. `world_to_camera_view` gives a position you can print.',
        'How far the camera travels in each frame, and whether it suddenly speeds up.',
        'The two frames on either side of each cut, next to each other. If the camera crosses the line between two subjects, left and right swap and viewers lose their bearings.'
      ]},
      {gate: ['The whole greybox video, one set of check results', 'Someone who has not seen the shot list watches it once and can say what happened.', 'Starting on materials before the greybox has passed. Each change of camera position then means redoing light and materials.']}
    ]},
    {id: 'look', title: 'Look frames', blocks: [
      'Pick 2 to 4 frames of every shot: the brightest, the darkest, the one with the subject closest and the one with the most movement. Adjust at half resolution and look at the last round at full size. In one public test everything seemed fine in the low-resolution preview, and then 190 of the 500 frames in the final render had unacceptable colour ([production notes](agentDemosGrand)).',
      'Change one category per round, in this order: light, materials, lens and depth of field, grading. Keep the numbered pictures of every round and choose among all of them at the end. An Anthropic engineer working on interface design also often chose a version from the middle ([article](anthropicHarness)).',
      'If two rounds on the same spot bring no progress, change the asset, change the camera position or take something out. One project scored 5.7, 5.8 and 6.2 over three rounds and never reached its target of 8 ([record](sunwood)).',
      {gate: ['Approved look frames, locked render settings', 'A reviewer in a new session answers “yes” to every acceptance line, and the person who decides agrees.', 'Looking only at the whole picture scaled down. Crop contact points, focus edges and the darkest corners at full size.']}
    ]},
    {id: 'motion', title: 'Motion', blocks: [
      'Write every movement as a function of the frame number. Frame 110 rendered alone must equal frame 110 reached by rendering from the start. This is what lets you resume after an interruption, split the work between machines and render only the broken frames again. Do not read the system clock, and give every random number a seed.',
      {table: {head: ['What to look at', 'How'], rows: [
        ['Starting and stopping', 'Ease at both ends. Constant speed is for machines and conveyor belts.'],
        ['Weight', 'Heavy things start slowly and stop slowly. How much they bounce depends on the material: a stone hardly does, a rubber ball does.'],
        ['Rolling', 'The distance travelled equals the length of arc turned.'],
        ['Contact', 'Write the frame of contact into the shot list, and use the same number for the sound.'],
        ['Things carried along', 'Parent whatever is in a hand or on a vehicle, and measure the distance in every frame.'],
        ['Cuts', 'Object positions and light must match between the last frame of one shot and the first frame of the next.'],
        ['Ending', 'Leave 12 or more almost motionless frames. The edit will need them.']
      ]}},
      'In the first version of the sample film you could not see the orange turning: the stem end lay exactly on the axis of rotation and stayed in the centre all the way. After the review pointed this out, the stem end was moved to one side of the axis and the rotation became visible.',
      {gate: ['Animation that has passed the greybox checks', 'The lowest points, overlaps and speeds printed by the script are all within range.', 'Leaving a physics simulation unbaked, or faking a collision with two keyframes and telling nobody.']}
    ]},
    {id: 'review', title: 'Review', blocks: [
      'The session that wrote a shot does not review its own pictures. Open a new session and give it only the pictures, the shot list and the review sheet, without the code or the story of how it was made. One author recorded that Claude gave its own picture 6.5, and a reviewer without the context gave the same picture 4.2 ([make-short](makeShort)).',
      {table: {head: ['Check', 'What to look for', 'Who looks'], rows: [
        ['Numbers', 'Missing frames, black frames, brightness jumps, floating, intersections', 'Script'],
        ['Stills', 'Composition, light, materials, edges', 'An agent in another session'],
        ['Motion', 'Pacing, foot sliding, whether the sound is in sync', 'Codex desktop app watches the video; ask about specific seconds'],
        ['Whole film', 'Whether it can be understood, whether it makes you want to watch to the end', 'Someone who was not involved, from the start, with sound']
      ]}},
      "The last item cannot be handed to a model. The author of Code Cinema asked six AI viewers, who all said they had understood. The author then watched it with sound and still lost the thread ([the author's summary](codeCinema)).",
      'The commands and the sheet that the two agents use to review each other are on the [Agents](#agents/crossreview) page.',
      {gate: ['One review record per shot, stating what was looked at and what was not', 'Nothing is left under “must change”, and a person has watched it in motion.', 'The reviewer writes “good overall”. Ask for the frame, the place in the picture, what was expected and what was seen.']}
    ]},
    {id: 'final', title: 'Full render', blocks: [
      'Before you start, copy the code and configuration into a new folder and let the render read only that copy. If the scene changes halfway through, the two parts will not match. Output an image sequence and assemble the video at the end. The Blender manual also advises against rendering an animation straight to a video file ([manual](frames)).',
      'The [Rendering](#estimate/settings) page explains how to work out samples, noise, time and GPU rental.',
      {gate: ['The complete image sequence, a record of the time each frame took', 'Frame numbers are consecutive, with no black or broken frames and no jumps in brightness.', 'Frames from the previous version are still in the folder. The resume script skips files that exist, and old and new pictures end up mixed.']}
    ]},
    {id: 'edit', title: 'Edit', blocks: [
      'Assemble by the frame numbers in the shot list, and align sound events by frame number too. Titles and logos go on top after the 3D picture has been graded, so that their colours stay exact.',
      'Make a rough cut first and watch it from the start, then watch one second before and after every cut. The frame on either side of a cut often has smeared motion blur, because the shutter spans two camera positions. Giving every shot its own camera, and computing its movement one or two frames beyond the cut, avoids this.',
      'Sound, encoding, platform specifications and labels are on the [Delivery](#delivery/sound) page.',
      {gate: ['Film, cover picture, a project that can be rendered again', 'The person who decides has watched it on the target device. For a phone video that is a phone.', 'Leaving sound to the last day. It changes the length of the shots.']}
    ]},
    {id: 'after', title: 'Wrap-up', blocks: [
      "Write the mistakes corrected this time back into the template: which rule or which check would prevent them next time. tank_ai's first film took about 6 hours and the second about 3.5 hours, partly because it reused the city scene and the lessons file of the first ([record](tankai2)).",
      {list: [
        'Keep: scripts, configuration, shot list, review records, asset list, the final image sequence or the master.',
        'Can be deleted: greybox, test frames, caches that can be generated again.',
        'Write down: seconds per frame, how many rounds of rework there were, which step took the most time.'
      ]}
    ]}
  ]
};
