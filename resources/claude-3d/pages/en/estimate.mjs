export default {
  nav: 'Rendering',
  title: 'Rendering, time and cost',
  sections: [
    {id: 'settings', title: 'Three presets', blocks: [
      {table: {head: ['', 'Greybox', 'Look frames', 'Final'], rows: [
        ['Picture size', 'Half', 'Half, full size for the last round', 'Full size'],
        ['Maximum samples', '16', '96', 'From 128, increased to suit the darkest shot'],
        ['Noise threshold', '0.1', '0.05', '0.03 to 0.01'],
        ['Motion blur', 'Off', 'On', 'On'],
        ['File', '8-bit PNG', '8-bit PNG', 'Half-float EXR, then 16-bit PNG after compositing'],
        ['Sample film, per frame (M1 Pro)', '1.1 seconds', '3.5 to 6.5 seconds', '22 to 34 seconds']
      ]}},
      "Blender's factory settings are not meant for short films. In 5.2.3 the default engine is EEVEE, Cycles takes 4096 samples, motion blur is off, the noise pattern is the same in every frame and volumes scatter light only once. Write all of the following into the script:",
      {code: 'setup'},
      'EEVEE or Cycles: use EEVEE for stylised work, text and social clips, and Cycles for glass, water and interiors. EEVEE computes reflections mainly from pixels already in the picture, so they can break off near the edges. Place a reflection probe, or render 5% to 10% larger and crop. It also cannot use several graphics cards at once ([manual](eevee)).'
    ]},
    {id: 'passes', title: 'Render passes', blocks: [
      'Save the final frames as multilayer EXR, and the changes in this table need no new render. Passes have to be switched on before the full render. They cannot be added afterwards.',
      {table: {head: ['Pass', 'What can still change after rendering', 'What to know'], rows: [
        ['Light Groups', 'Brightness and colour of each light', 'Assign the lights and the World to groups first'],
        ['Cryptomatte', 'Select by object or material and grade it alone', 'Do not scale down before selecting, or the edges go wrong'],
        ['Mist', 'Density and colour of the fog', 'Set start and depth in the World settings'],
        ['Denoising Data', 'Denoise again with another method', 'Includes the noisy picture, so files get much larger'],
        ['Vector', 'Add motion blur in compositing', 'Empty when motion blur is on during rendering']
      ]}},
      'We tried it in 5.2.3 on a small scene: with everything above and three light groups, the file was about 8 times the size of a single layer. Render one frame, look at its size and multiply by the number of frames. If the camera, an object or something seen in a reflection changes, you still have to render again.',
      'Render 8 to 12 extra frames at the start and end of every shot, so that the cut can still be moved in the edit.'
    ]},
    {id: 'noise', title: 'Noise and flicker', blocks: [
      {compare: 'samples', alt: 'The same part of the picture at three sample limits', labels: ['4', '32', '128'], caption: 'Maximum samples per pixel, all with denoising on. As single pictures there is almost no difference.'},
      'The difference shows in motion. Render the same frame again with another random seed and subtract one picture from the other. The larger the difference, the more the film seems to boil when it plays. Measured on frame 110 of the sample film, 1280 × 720, at most 1024 samples, M1 Pro:',
      {table: {head: ['Noise threshold', 'Per frame', 'Difference between the two renders, mean on a scale of 0 to 255'], rows: [
        ['0.1', '12 seconds', '0.60'], ['0.05', '16 seconds', '0.59'], ['0.02', '46 seconds', '0.49'], ['0.01', '86 seconds', '0.36']
      ]}},
      {list: [
        'Set the noise threshold first, then the maximum samples. At a threshold of 0.05, raising the maximum from 32 to 128 did not reduce the difference between the two renders: the pixels had already reached the threshold and stopped.',
        'The denoiser smooths away detail that did not get enough samples, and makes walls and fog look different in every frame. The OpenImageDenoise documentation states that it is not stable over time ([documentation](oidn)). Render 24 consecutive frames with the final settings and play them to a person.',
        'Turn on `use_animated_seed`. With it off, the noise looks like dirt on the lens as soon as the camera moves.',
        'Control white specks with the clamp for indirect light, set to 3 to 10. Do not clamp direct light, or the lights get darker.',
        'On NVIDIA cards there is another method that has no button: `bpy.ops.cycles.denoise_animation()` denoises the rendered multilayer EXR files over time. It needs the denoising data and the Vector pass, and Cycles does not write Vector when motion blur is on. We have not tried it.'
      ]}
    ]},
    {id: 'render', calculator: 'render', title: 'Render time', blocks: [
      "Leave out the first frame, which includes the time for compiling shaders. Take the average of three frames from the second one on, one of them the heaviest in the film. Multiply the estimate by 2 to allow for renders that have to be repeated: manfye's 20-second film took 2 hours 12 minutes of pure rendering, and 4 hours 40 minutes with rework ([record](manfye))."
    ]},
    {id: 'quota', calculator: 'quota', title: 'Subscription quota', blocks: []},
    {id: 'api', calculator: 'api', title: 'API cost', blocks: []},
    {id: 'gpu', title: 'Renting graphics cards', blocks: [
      {table: {head: ['Card', 'Blender score', 'RunPod per hour', 'Vast.ai per hour, median'], rows: [
        ['RTX 4090 24 GB', '11,553', '$0.89', '$0.48'],
        ['RTX 5090 32 GB', '16,123', '$1.39', '$0.67'],
        ['L40S 48 GB', '8605', '$1.09', '$0.74'],
        ['RTX PRO 6000 96 GB', 'Not found', '$2.69', '$1.57'],
        ['M1 Pro, for comparison', '534', '', '']
      ]}},
      'The scores are the 5.2.0 medians from [Blender Open Data](openData), and RunPod is the [list price](runpod) of 11 December 2026. [Vast.ai](vast) is a market: the column shows the medians we took from its public offers on 12 December, with 60 machines for the 4090 and 24 for the PRO 6000. If the scene fits into 24 GB, rent a 4090, which renders the most per dollar. Data-centre cards have impressive names, but an A100 scores lower than an RTX 3090.',
      {list: [
        'Two cards are at most twice as fast, and their memory is not added together. A scene that does not fit into 24 GB does not fit on two 4090s either, and borrowing system memory makes the render much slower.',
        'After starting the machine, render one frame and check the driver, the VRAM and the time before you run the whole film. Some 4090 machines have drivers too old to run OptiX.',
        'Copy frames back while the render is running. A machine can disappear without notice, and when the account balance runs out, data that is not on a network volume is deleted ([documentation](runpodStorage)).',
        'A stopped machine still costs storage, and when you start it again someone else may have rented the card. Delete it when the render is done, and have the script confirm that it is gone.',
        'Run scheduling and monitoring on a machine that does not sleep. When you close the laptop, the remote card runs idle.',
        'Split the job into parts of 50 to 100 frames, so that when one machine fails only one part has to be rendered again.',
        'The hosts on Vast.ai are private. Keep unreleased client products off them.'
      ]},
      'In one of our own audits, the rented cards had spent 37% of the time not rendering: waiting for files, waiting for the next job, or left running by mistake. Get queueing and shutdown right before renting faster cards.'
    ]},
    {id: 'farm', title: 'Render farms', blocks: [
      'When the files are finished and the film is due tomorrow, a farm is worth the money, with a hundred or more machines at a time. RebusFarm charges by the OctaneBench hour at 0.45 euro cents per unit ([prices](rebus)). At that rate a card that scores 1639 costs about 7.4 euros an hour, more than renting one directly. Before uploading, bake the simulations and pack the textures into the file. SheepIt is free, but by default every member can render your project, so do not use it for client work ([website](sheepit)).'
    ]},
    {id: 'traps', title: 'Pitfalls of background rendering', blocks: [
      {table: {head: ['Symptom', 'Cause', 'Fix'], rows: [
        ['Objects stay at the starting point', 'The simulation was not baked', 'Bake to a file and check the cache before rendering'],
        ['The script fails but the job reports success', '`--python-exit-code` is missing, or it comes after `-P`', 'Put it before `-P`, with a number from 1 to 255'],
        ['Output settings have no effect', 'Command-line arguments are executed in order', 'Put `-o`, `-s` and `-e` before `-a`'],
        ['Old pictures inside the finished film', 'Resuming skips files that already exist', 'Use one folder per version. The script of the sample film records the version and stops when the code has changed. We were caught by this once ourselves, while making the comparison pictures'],
        ['Empty placeholder files were not filled in', 'A crash left files of 0 bytes behind', 'Delete the 0-byte frames before restarting'],
        ['`action.fcurves` raises an error', 'Blender 5 changed the interface', 'Use `channelbag`. The syntax is in the `AGENTS.md` of the sample film'],
        ['Everything is black', 'A volume in the World blocks the sun and the sky', 'Put the fog in a large box and not in the World'],
        ['Objects close to the camera disappear', 'The default `clip_start` of the camera is 0.1 metres', 'Set it to 0.01 for macro shots'],
        ['EEVEE does not start in a container', 'NVIDIA containers have no graphics capability by default', 'Set `NVIDIA_DRIVER_CAPABILITIES=all` before starting'],
        ['Crash at launch inside Codex', 'The sandbox cannot see the graphics card', 'See [Agents](#agents/sandbox)']
      ]}}
    ]},
    {id: 'checks', title: 'Checks after rendering', blocks: [
      {code: 'checks'},
      '`check_frames.py` looks for missing frames, wrong sizes, black frames, repeated frames and jumps in brightness. The cuts in the shot list are skipped. Lightning or a lamp being switched on is reported too, so a person has to look. Delete both the EXR and the PNG of the broken frames, then run the render and `film/grade.py` again. They fill in only those frames.',
      'On the same machine, with the same version and the same seed, the new frames match the old ones, but the files are not necessarily identical byte for byte. Compare pictures with a tolerance, not file hashes.'
    ]}
  ]
};
