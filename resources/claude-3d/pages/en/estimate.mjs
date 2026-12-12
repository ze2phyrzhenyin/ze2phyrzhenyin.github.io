export default {
  nav: 'Costs',
  title: 'Costs',
  heroAlt: 'One frame in four strips: 1, 8 and 64 samples per pixel, and the denoised result',
  sections: [
    {id: 'render', calculator: 'render', title: '3D render time', blocks: [
      "Leave out the first frame, which includes the time for compiling shaders. Take the average of three frames from the second one on, one of them the heaviest in the film. Multiply the estimate by 2 to allow for renders that have to be repeated: manfye's 20-second film took 2 hours 12 minutes of pure rendering, and 4 hours 40 minutes with rework ([record](manfye))."
    ]},
    {id: 'generate', calculator: 'generate', title: 'Cost of AI generation', blocks: [
      'Counting only the seconds of the finished film gives a figure that is far too low, because the takes you do not use are paid for too. In published records, the animated feature 疍家风云 needed about 43 takes per shot on average ([report](danjia)), and the Don Quixote short about 10 ([interview](quixote)). Put the number of takes into the budget.',
      {table: {head: ['Model', '480p', '720p', '1080p', '4K'], rows: [
        ['Seedance 2.5', '$0.20', '$0.30', '$0.68', '$1.10'],
        ['Seedance 2.5 Flash', '$0.13', '$0.20', '', ''],
        ['Kling 4.0', '', '$0.157', '$0.235', '$0.549'],
        ['Wan 3.0, HappyWan', '$0.05', '$0.10', '$0.20', ''],
        ['MiniMax H3', '', '$0.10, 768p', '', ''],
        ['Gemini Omni 1.2 Flash', '', '$0.07', '$0.10', '$0.21'],
        ['Aleph 2.0, editing live action', '', '$0.28', '', '']
      ]}},
      "US dollars per second of video, on 12 December 2026. The figures come from Runway's [price page](runwayPricing), and those for Kling 4.0 from its own [price list](klingPrice). Most services charge extra for the seconds of reference video. The apps deduct membership credits, which do not match these figures."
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
    ]}
  ]
};
