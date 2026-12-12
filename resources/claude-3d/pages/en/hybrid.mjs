export default {
  nav: 'Hybrid',
  title: 'Greybox plus video model',
  sections: [
    {id: 'when', title: 'When to use it', blocks: [
      'Blender controls camera positions, blocking and timing. The video model takes care of skin, cloth, fire, water and crowds. The cost is accuracy: ClayBench compared 200 cases, and 29% to 45% of the checks that were right in the greybox were lost after generation ([paper](claybench)).',
      {table: {head: ['Shot', 'What to use'], rows: [
        ['Product shape, logos, text, dimensions', 'Blender, straight to the finished film'],
        ['Shots that will be revised again and again', 'Blender, straight to the finished film'],
        ['Human acting, hair and fur, crowds', 'Greybox plus video model'],
        ['Fire, smoke and waves that appear for only a few seconds', 'Try both and compare the time'],
        ['One location that appears many times', 'Set built in Blender, people generated, then composited']
      ]}},
      'One character walking past behind a column, or two people crossing paths, goes wrong most often: 61% to 86% of the occlusions that were right in the greybox are lost. Keep key actions out of occlusions, or split them into two shots.'
    ]},
    {id: 'export', title: 'What to export from Blender', blocks: [
      {list: [
        'The greybox video, exactly as long as the shot. Many services charge by the second of reference video.',
        'Depth maps and semantic segmentation maps, which give sky, buildings and people one colour each. In ClayBench, using these two in place of a detailed greybox scored 0.6 points higher overall. On the checks that follow the action event by event, Seedance lost 2 points. Both are out of 100. Try both on one shot before you decide.',
        'A finished picture of the first frame: have an image model colour the first frame of the greybox, and use it once a person has looked at it.',
        'Stop when the large shapes and the contact points are accurate. PrevisWorld compared them: pictures generated from the simplest greybox scored 3.95 for realism, those from the detailed one only 2.96, out of 5 ([paper](previsworld)). Material and light go into the prompt.',
        'Export line drawings for products and buildings, depth for landscapes, and skeletons for people at medium and long distance.'
      ]}
    ]},
    {id: 'models', title: 'Models that accept a greybox', blocks: [
      {table: {head: ['Model', 'How to feed it', 'Length per clip', '1080p, per second'], rows: [
        ['[Seedance 2.5](seedance)', 'Greybox video as the reference, pictures for the look. Name in the prompt which file controls what', 'Up to 30 seconds', '$0.68, through Runway, plus $0.34 per second of greybox'],
        ['[Kling 4.0](klingApi)', 'The greybox goes into `feature_video`. If you put it into `base_video`, the grey video itself gets edited', '3 to 30 seconds', '$0.141 with a greybox, counting the seconds of the result and of the greybox; $0.235 without'],
        ['[LTX-2.5](ltxLayout)', 'An adapter made specifically for Blender greyboxes, with open weights', 'Short clips', 'Your own graphics card'],
        ['[Luma Ray3.2](luma)', 'Up to 16 keyframes', 'Up to 20 seconds for editing video', 'Depends on the plan']
      ]}},
      'Checked on 12 December 2026. A 60-second film made entirely with Kling at 1080p, with the greybox as reference, costs about $16.92 per pass, before any repeats. Test at the lowest resolution first, and output 1080p once it is settled.',
      {list: [
        'LTX-2.5 recommends 24 fps. Width and height must be divisible by 64, such as 1920 × 1088, and the frame count is a multiple of 8 plus 1, such as 97 or 121. Do not write “clay” or “3D” in the prompt.',
        'Faces of people in the reference may be rejected. Use the face of a 3D character.',
        'Feet are the part most likely to slide. Frame walking shots from the knees up.',
        "Through [Runway's API](runwayApi) one account can call several providers, which is useful for comparing them on the same greybox clip."
      ]}
    ]},
    {id: 'rights', title: 'Regions and licences', blocks: [
      {table: {head: ['Name', 'What to know'], rows: [
        ['Sora', 'The API closed on 24 September 2026. None of the steps in older tutorials work any more ([announcement](sora))'],
        ['Veo 3.1', 'Left the Gemini API on 22 October and was replaced by Gemini Omni Flash. In the European Economic Area you cannot upload your own video to have it edited ([documentation](omni))'],
        ['MiniMax H3 weights', 'The licence excludes the EU, the UK, South Korea and the United States ([licence](minimax))'],
        ['HunyuanVideo 1.5, Hunyuan3D 2.1', 'The licence excludes the EU, the UK and South Korea, and generated works may not be used there either ([licence](hunyuan))'],
        ['LTX-2.5 weights', 'Free below $10 million in annual revenue, affiliated companies included ([licence](ltxLicence))'],
        ['Kling', 'The terms of the app and the terms of the API say different things about commercial use. For client projects use the paid API and keep a copy of the terms as they stand that day ([API terms](klingPaid))']
      ]}},
      'When a web page says “open weights”, the model may still be off limits in some places. For every model, read the part of the licence about regions first.'
    ]},
    {id: 'check', title: 'Checking what comes back', blocks: [
      {list: [
        'Lay the generated clip over the greybox at 50% opacity and see whether camera position and timing have drifted.',
        'Count people, fingers and windows. Compare clothes and colours between the first frame and the last.',
        'Go through the greybox checklist line by line. Redo the shots that fail, or make them in Blender.',
        'Have the service output ProRes or a PNG sequence, then cut it together with the 3D shots. 8-bit H.264 shows banding as soon as you grade it.',
        'Pictures generated by a model have to be labelled when published, see [Delivery](#delivery/labels).'
      ]},
      'Applying a style frame by frame causes flicker, most visibly at occlusions and where new areas come into view ([VISTA](vista)). Do as much of the style as you can in materials and compositing.'
    ]},
    {id: 'assets', title: 'Generating 3D assets', blocks: [
      {table: {head: ['Tool', 'Suits', 'Licence'], rows: [
        ['[Meshy](meshyChangelog)', 'T3 outputs quads and suits props that still need changes. 7.5 has a high polygon count and suits things whose shape is final', 'Yours on a paid plan, unless you publish it to their community. The free version requires attribution'],
        ['[Tripo](tripo)', 'P2 and H3.1 can output quads, H3.5 cannot', 'Depends on the plan'],
        ['[TRELLIS.2](trellis)', 'Open source, about 17 seconds per model at 1024³', 'MIT. Needs Linux and an NVIDIA card with 24 GB of VRAM'],
        ['[Mixamo](mixamo)', 'Humanoid motion', 'Finished films may be used commercially. The original motion files may not be passed on'],
        ['Gaussian splatting', 'Real rooms and streets as a background', 'See the licence at the source. Blender 5.3 imports it directly. It can hardly be relit']
      ]}},
      'Measure a generated model first, count its parts and look at the back. Gekkode tried to make a four-legged creature with a generator and got six legs ([article](gekkode)). For a subject close to the camera, use a model that was bought or made for the purpose.'
    ]}
  ]
};
