export default {
  nav: 'Picture',
  title: 'Picture',
  sections: [
    {id: 'default', title: 'One scene, two versions', blocks: [
      {compare: 'default', alt: 'A bowl and three oranges from the same camera position', labels: ['Lit from all sides', 'Sample film'], caption: 'Frame 110. Objects, camera position and frame number are the same.'},
      "An agent's first version often looks like “Lit from all sides”: lights all around, one roughness value per material, edges without bevels, colours output directly. The sections below take the differences apart and change one at a time. All the pictures are rendered from the [sample project](#handbook/kit), and you can make them again with `--variant`."
    ]},
    {id: 'light', title: 'Light', blocks: [
      {compare: 'light', alt: 'The same still life under two kinds of light', labels: ['Even, from all sides', 'One window'], caption: 'Only the lights were changed.'},
      {list: [
        'Use one key light, and know where it comes from. Place it to the side, or to the side and behind, so that objects have a lit side, a dark side and a shadow.',
        'The larger and closer the source, the softer the shadow. Sun on a clear day gives hard shadows. An overcast sky or a large window gives soft ones.',
        'Sunlight is a little warm and skylight a little blue, which keeps the dark side from going dead black.',
        "Switch off all the fill lights, then add them one by one. In OpenAI's architecture film, Astra removed the hidden fill lights that flattened the room, and every light matched a visible fixture ([production record](openaiArch)).",
        'Glaze, metal and glass are seen by what they reflect. Give them a window or a light panel. With nothing to reflect they turn grey.',
        'Set the exposure on three frames first, the brightest, the darkest and the most ordinary, then do the other shots.'
      ]}
    ]},
    {id: 'material', title: 'Materials', blocks: [
      {compare: 'material', alt: 'The same still life with two levels of material detail', labels: ['One roughness value', 'With detail'], caption: 'Lights and camera position did not change.'},
      {list: [
        'Model at real size, in metres. Translucency, depth of field and physics are all computed from dimensions. If the size is wrong, no material setting will look right.',
        'Bevel hard edges. On a table edge, 2 to 3 millimetres are enough to catch a highlight.',
        'Roughness needs variation: shiny where the surface has been rubbed, dull where hands touch it. Adding noise to the colour alone is not enough.',
        'Relief has three layers: the visible shape, ripples of a few millimetres, and fine pits seen only up close. If no shot goes that close, leave out the finest layer.',
        'Keep the base colour at 0.8 or below, as the Blender manual advises. A surface that is too bright bounces light back and forth and adds noise ([manual](noise)).',
        'Jade, wax, fruit flesh and skin let light through. Use Random Walk on a closed mesh, and light it from behind or from the side.',
        'Make at least three variants of any repeated object. Repeated textures and identical stains are noticed at once.',
        'People tell gloss from matt by the way reflections move ([study](shinyMotion)). In a shot that sells a material, let the light or the camera move slowly for 2 to 3 seconds, and review it in motion too.'
      ]}
    ]},
    {id: 'lens', title: 'Focal length and distance', blocks: [
      {compare: 'lens', alt: 'The same still life at two focal lengths', labels: ['24 mm, close', '62 mm, further back'], caption: 'The subject is about the same size in the picture.'},
      'Set the distance first, then choose the focal length. Filmed from close up at 24 mm, the near orange is stretched and the sizes of front and back differ a lot. Filmed from further back at 62 mm, the shapes are right and the background stays contained.',
      {table: {head: ['Subject', 'Full-frame focal length', 'Camera height'], rows: [
        ['Products, still life', '50 to 100 mm', 'About level with the middle of the object, or slightly higher'],
        ['Interiors, buildings', '24 to 35 mm', 'Standing eye height, about 1.6 m, with verticals kept vertical'],
        ['People', '35 to 85 mm', 'Eye height. From below they look strong, from above they look weak'],
        ['Large scenes', '24 mm for space, 100 mm or more to bring distant mountains closer', 'Include something whose size is recognisable'],
        ['Tiny things', '85 to 100 mm', 'Down at table level']
      ]}}
    ]},
    {id: 'focus', title: 'Depth of field', blocks: [
      {compare: 'focus', alt: 'The same still life with three depths of field', labels: ['Everything sharp', 'f/5.6', 'f/1'], caption: '62 mm, about 53 centimetres from the subject.'},
      {list: [
        'Focus follows the subject. Pull focus only once, and write down from which frame to which frame. Shot 1 of the sample film at first pulled focus over its whole length and no frame was sharp. The pull was later confined to frames 26 to 46.',
        'With too much blur, the buildings and mountains of a large scene look like models on a table. An experiment has shown this ([paper](miniatureBlur)). Use f/8 or above for distant views, or switch depth of field off.',
        'Write aperture values that real lenses have. For a softer background, move closer to the subject or use a slightly longer lens. Do not write f/0.2.',
        'Text and logos have to be sharp in the finished film. Place them in the plane of focus.'
      ]}
    ]},
    {id: 'contact', title: 'Contact', blocks: [
      {compare: 'contact', alt: 'An orange floating above the table and an orange touching it', labels: ['Raised 4 mm', 'Touching'], caption: 'Look at the shadow under the orange.'},
      'The shadow of an object on the ground is darkest and narrowest at the contact point. Raised by 4 millimetres, the shadow spreads out. Compute the lowest vertex of the mesh, put it at table height, then sink it a few tenths of a millimetre. Soft things flatten where they touch, and heavy things press into a soft pad.',
      'Contact areas also have dust, a seam and a ring of darker reflection. Add them for close-ups and leave them out in wide shots.'
    ]},
    {id: 'blur', title: 'Motion blur', blocks: [
      {compare: 'blur', alt: 'A rolling orange with and without motion blur', labels: ['Off', 'Shutter half a frame'], caption: 'Frame 96. The orange on the right is rolling.'},
      "Blender leaves it off by default. A shutter of 0.5 exposes for half a frame, the same as cinema's 180-degree shutter. Without blur, fast movement stutters. The movement of lights is not included in the blur. If headlight trails have to be visible, use emissive meshes in place of the lights ([manual](motionBlur))."
    ]},
    {id: 'colour', title: 'View transform', blocks: [
      {compare: 'colour', alt: 'The same frame with two view transforms', labels: ['Standard', 'AgX'], caption: 'Look at the brightest part of the oranges.'},
      'The brightness a render computes goes far beyond the range of a screen, and you have to choose how to fit it in. Choose before lighting. If you switch later, every shot has to be adjusted again.',
      {table: {head: ['Transform', 'Red 230, 0, 38 becomes', 'Suits'], rows: [
        ['Standard', '230, 0, 38', 'Flat graphics, illustration styles'],
        ['Khronos PBR Neutral', '228, 9, 38', 'Shots whose colours have to match a product catalogue'],
        ['AgX', '207, 46, 42', 'Daylight, night scenes, high contrast'],
        ['ACES 2.0', '175, 19, 31', 'Work handed to a team that uses ACES'],
        ['Filmic', '197, 0, 40', 'Old projects. Officially replaced by AgX']
      ]}},
      'The order is: render linear EXR, composite fog and layers while still linear, apply AgX, grade, put the logo and title on top, save 16-bit PNG, and tag the encoded film as BT.709. Apply the transform once only. Applied twice, it makes the picture grey.',
      'The values were measured in Blender 5.2.3 with an emissive colour patch. Logos and titles must not go through AgX. Put them on top after the 3D picture has been transformed. Grade with one fixed table and do not compute the grade from the brightness of each frame, or the picture will pulse.'
    ]},
    {id: 'camera', title: 'Camera moves and cuts', blocks: [
      {table: {head: ['Move', 'Starting values', 'Used to'], rows: [
        ['Pan', 'At least 7 seconds for the picture to travel its own width. At 1920 wide and 24 fps that is about 11 pixels per frame', 'Reveal the space. If it is faster, add blur or make it a whip pan'],
        ['Push in', 'The subject grows by about 10% to 30% within one shot', 'Draw attention to one thing'],
        ['Orbit', '5 to 15 degrees per second for products. Write down centre, radius, start angle and end angle', 'Show shape and reflections'],
        ['Track', 'The foreground passes in front of the lens', 'Show what is near and what is far'],
        ['Crane', 'The move ends on the thing to be seen', 'Go from a detail to the whole'],
        ['Static', 'One thing in the picture is moving', 'Keep for the most important moment']
      ]}},
      "The 7 seconds for a pan come from [RED's recommendation](redPan). The other figures are starting points from experience and not a standard. Use one camera move per shot, eased at both ends, on one curve from start to finish, without adding keyframes in between.",
      {list: [
        'For every shot write one sentence saying what the viewer is looking at. Then check that it is the only thing moving in the picture, or the only thing not moving. Agents like to make everything move, so you often have to take movement away.',
        'Render the key moments as black-and-white silhouettes and look at them. If the action cannot be read, change the camera position or the pose first and leave the materials for later.',
        "Shrink every shot to a thumbnail, line them up in one row and keep only the main colours and the direction of light. Check first whether this row flows. Blender's own studio takes this step even for very short animations ([article](colourScript)).",
        'In Hollywood films from 1935 to 2010 the shots became shorter and shorter, to an average of under 4 seconds after 2000 ([study](shotLength)). At that length, 60 seconds hold about 15 shots. If there are only 3, each of them needs change inside it.',
        'To make a cut less noticeable, let the first few frames of the next shot continue the movement and run the sound across. In an experiment, viewers detected the cut more easily when the movement after it was removed. Removing the movement before it made no clear difference ([study](matchCut)).',
        'Make a one-take film in sections. Camera position, speed, focal length and light must be the same on both sides of every join. Test the joins at low resolution first.'
      ]}
    ]},
    {id: 'scale', title: 'Sense of scale', blocks: [
      'Viewers judge size by time. Something dropped from their own height and a tower falling down take very different times:',
      {table: {head: ['Height', 'Time to the ground'], rows: [['2 m', '0.64 seconds'], ['20 m', '2.0 seconds'], ['200 m', '6.4 seconds']]}},
      'A landslide, a giant wave or a collapsing building that moves too fast looks like a tabletop model. To make something look 25 times larger, falls have to be 5 times slower, which is the square root of the scale factor ([formula for filming miniatures](miniature)). Water also needs smaller drops and finer foam; slowing it down is not enough.',
      {list: [
        'Put something of recognisable size in the picture: a person, a door, a boat, a bird, a window.',
        'Lay air over distant things. The further away they are, the paler they get and the closer to the colour of the sky.',
        'Large things have many small details: window frames on a building, trees on a mountain, rigging on a ship.',
        'The camera has weight too. A drone flies a few metres per second and does not circle a city in one second.',
        'Giants are not slow all the time. The animation supervisor of Godzilla x Kong: The New Empire says that movement needs fast and slow parts, with a long wind-up, and that the dust and water thrown up come down slowly ([interview](godzilla)).'
      ]}
    ]},
    {id: 'matter', title: 'Weather and materials', blocks: [
      {table: {head: ['Subject', 'Method', 'Watch for'], rows: [
        ['Settled snow', 'Cast rays upwards from the surface. Snow settles only where the sky is visible and gets thinner with slope. Then turn it into a mesh', 'There is no snow under eaves. The Real Snow add-on is no longer maintained'],
        ['Falling snow and rain', 'Instances of long thin drops plus motion blur, one layer of large ones nearby and one of fine ones far away', 'They are visible only when lit from behind'],
        ['Fog', 'Render a Mist pass and mix in the fog colour by distance when compositing', 'The density can be changed in compositing and there is no noise. Use a volume only when light shafts must be visible'],
        ['Clouds', 'A photograph of a real sky in the distance, plus fog', 'We tried procedural volume clouds: one frame took 340 seconds to 15 minutes, and they looked like popcorn. With a photograph it took 10 to 60 seconds'],
        ['Sea surface', 'Ocean modifier with Time running at constant speed, displacement and foam baked to images first', 'For water in ponds and glasses, use a plane with ripples'],
        ['Looking up from under water', 'One water surface with an index of refraction of 1.33, lens pointing up', 'Overhead is a bright circle of about 97 degrees. Outside it the surface is a mirror'],
        ['Glass, cups', 'Thickness as in the real object, refractive caustics on, something bright behind', 'For prism fringes, Blender 5.3 has a Dispersion parameter'],
        ['Jade, marble, ice', 'Subsurface scattering plus a thin layer of gloss. Ice has an index of refraction of 1.31, and its cracks and bubbles are real geometry', 'Light from behind or from the side'],
        ['Ink painting, oil painting', 'Split the tones into a few steps, add a Kuwahara filter and Line Art outlines, and lay paper grain on top at the end', 'Test on a moving shot. Brush strokes tend to crawl in detailed areas'],
        ['Walking into a painting', "Build rough models from the large shapes in the painting, then project the painting onto them with UV Project from the painter's viewpoint", 'The camera can move only a few degrees, and the parts hidden behind have to be painted in'],
        ['City at night', 'Buildings are instances. Every window uses its own number to decide whether it is lit and in which colour', 'For windows close by use interior mapping, which shows the walls of the room inside'],
        ['Forests, crowds', 'Make 5 to 10 variants, instance thousands of them and randomise size, direction and starting point of the motion', 'Draw the random numbers from stable IDs, so that a change of density does not make everyone change places'],
        ['Flocks of birds, shoals of fish', 'Three rules, separation, alignment and cohesion, computed and then written as keyframes', 'Fix the random seed'],
        ['3D objects in live action', 'Note the focal length and sensor and solve the camera. A Shadow Catcher receives the shadows. Photograph the light on location as a panorama', 'The camera has to change position. A pure pan gives no depth to solve']
      ]}},
      'Clouds and water come from our own films. The rest is compiled from the Blender manual and from papers, and we have not rendered each item. Before you start, test one second as described under [Workflow](#workflow/risk).'
    ]},
    {id: 'style', title: 'Style', blocks: [
      'Besides realism there are much cheaper routes. OpenShanshui puts 570 painted mountains into 3D space and computes no lighting. A frame 2560 pixels wide takes 3 to 4 seconds ([project](openshanshui)). The method works for landscape painting, paper cut-outs and illustration. It does not work for glass and metal.',
      {list: [
        '[cpp-3d-styles](cppStyles): 630 drawing styles, each with a 6-second sample and the C++ code that generates it. Good for choosing a direction.',
        '[Lemo-Opuscar](lemo): 99 styles drawn in code, for stylised films of 30 to 60 seconds, without Blender.',
        'Once you have chosen a style, write it down as rules: how many colours, outlines or none, how many steps of shadow, how many drawings per second. At 12 drawings per second it feels hand-drawn.'
      ]}
    ]}
  ]
};
