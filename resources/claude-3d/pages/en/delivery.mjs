export default {
  nav: 'Delivery',
  title: 'Delivery',
  heroAlt: 'The same frame with the outlines of a landscape, a square and a portrait format drawn on it',
  sections: [
    {id: 'sound', title: 'Sound', blocks: [
      'Add a sound column to the shot list: what is heard, from which side, at which frame. Put a rough soundtrack on the greybox, then fix the length of the shots. Someone who recorded the narration at the very end had 11.7 seconds of narration and only 9.5 seconds of picture ([lessons file](shorts)).',
      {table: {head: ['Layer', 'Method'], rows: [
        ['Background', 'Room, wind, a street far away. Every scene needs it. Without it the file seems to be broken.'],
        ['Action', 'Impacts, footsteps and cloth, aligned with the contact frames in the shot list. For sounds the ear knows well, use recordings.'],
        ['Synthesis', 'Low frequencies, whooshes and clicks can be computed in Python by frame number and raise no copyright issues. All the sound in the sample film is computed.'],
        ['Music', 'Settle the pacing before you edit, and let the accents fall on the cuts.'],
        ['Silence', 'Use it once in the film. Fade down slowly and leave a little background.']
      ]}},
      'Sound may come a little late but should not come early. In ITU tests, viewers on average began to notice when it was 45 milliseconds early or 125 milliseconds late ([ITU-R BT.1359](ituSync)). For a film at 24 frames per second that means at most 1 frame early and no more than 2 frames late.',
      'Loudness: for the web, integrated loudness of −16 to −14 LUFS and a true peak no higher than −1 dBTP. For television make a separate version at −23 LUFS ([EBU R 128](ebuLoudness)). We set the first pair of values from the figures published by Apple Podcasts and Spotify. YouTube has never published a target loudness, and we could not find an official source for the −14 that circulates online.',
      'Claude cannot hear. Ask it whether the music feels warm and it will answer all the same. Have it report the loudness, the peak and the time of every sound, then open the spectrogram and look. Astra in Codex can listen. In the end a person still has to listen once on headphones and once through the speaker of a phone.'
    ]},
    {id: 'encode', title: 'Encoding', blocks: [
      {code: 'encode'},
      'Compressing PNG directly to H.264 shifts the colours: ffmpeg uses the BT.601 matrix by default, and pure red turns into 255, 25, 0 in the player. The `scale` and `setparams` parts above correct this. Measured with ffmpeg 8.1.2. They do not convert the brightness curve. That is enough for the web; for a broadcaster, make another version to their specification.',
      {list: [
        'Make the master in ProRes 422 HQ or 4444 and convert every other version from it. Keep the frame rate as it is, and do not interpolate 24 frames up to 30.',
        'For pictures with many gradients, add a little fine noise before compressing. Sky and fog are then less likely to show banding. Use 10 bits for H.265 and AV1.',
        '`+faststart` puts the index at the start of the file, so a web page does not have to wait for the whole download.',
        'After encoding, use `ffprobe` to look at frame count, frame rate and colour tags, then extract one frame and compare it with the original.'
      ]}
    ]},
    {id: 'inspect', title: 'Checks on the finished film', blocks: [
      {code: 'inspect'},
      {table: {head: ['Check', 'Passes when'], rows: [
        ['Black frames, freezes', 'They occur only where the shot list says so. 0.04 seconds is one frame at 24 fps; use 0.016 at 60 fps'],
        ['Cuts', 'The times reported by `scdet` match the shot list. Look at each extra one'],
        ['Loudness and peak', 'They agree with the values under [Sound](#delivery/sound)'],
        ['Flashes', 'More than three within one second, over more than a quarter of the picture, is a fail. Lightning, sparks and fast cuts between black and white can all count ([ITU-R BT.1702](ituFlash)). Run the open-source [IRIS](iris) over the film. Passing it is not a certificate'],
        ['Text', 'No more than 9 characters per second in Chinese, 20 letters in English and 17 in French, the values Netflix gives for adult programmes ([Chinese](netflixTiming), [English](netflixEn), [French](netflixFr)). Each subtitle stays for at least 5/6 of a second ([general requirements](netflixGeneral))'],
        ['One viewing on a phone', 'Through the speaker, at half brightness, held upright']
      ]}}
    ]},
    {id: 'platforms', title: 'Platform specifications', blocks: [
      {table: {head: ['Platform', 'File', 'Length', 'What to know'], rows: [
        ['[YouTube](ytUpload)', 'MP4, H.264, 48 kHz. At 24 to 30 fps, 1080p at 8 Mbps and 4K at 35 to 45 Mbps', 'Up to 15 minutes by default, longer on verified accounts', 'Do not add black bars yourself'],
        ['[YouTube Shorts](ytShorts)', 'Portrait or square', 'Up to 3 minutes', 'Over 1 minute and with a copyright claim, the video is blocked worldwide'],
        ['[Instagram Reels](igReels)', '9:16. The publishing API accepts 23 to 60 fps, the help page says at least 30', 'Videos over 3 minutes are not recommended to new viewers', "Videos with another service's watermark, without sound or with borders are recommended less"],
        ['[TikTok](ttSpecs)', 'Sides from 360 to 4096 px, 23 to 60 fps, up to 4 GB', 'Through the API, 3 minutes for all accounts, 5 or 10 minutes for some. In the app, see the upload page', 'For commercial use, either songs from the commercial music library or your own licence ([documentation](ttMusic))'],
        ['Douyin, Bilibili, WeChat Channels, Xiaohongshu', 'Whatever the upload page says that day', 'Same', 'We found no official specifications that can be read without logging in. Do not trust reposted tables']
      ]}},
      'Checked on 12 December 2026. Render landscape and portrait versions separately and reframe the camera. Do not squeeze the landscape version into a portrait frame.',
      {figure: 'safezone', alt: 'A 1080 × 1920 portrait picture with the safe area in the middle', caption: "Meta's figures for Reels ads: 14% at the top, 35% at the bottom, 6% on each side. In 1080 × 1920 the safe area runs from 65 to 1015 horizontally and from 269 to 1248 vertically. There are no official figures for ordinary posts, and leaving the same margins there is safer ([documentation](metaSafe))."}
    ]},
    {id: 'hook', title: 'Opening and recommendation', blocks: [
      {list: [
        "The subject and some movement have to be there in the first three seconds. One item in Meta's public description of Reels ranking is a prediction of whether the viewer will swipe away within three seconds ([description](igRanking)). Move the opening logo to the end.",
        'Douyin states that the completion rate is no longer the only target, and that saving a video to watch again and following also count ([description](douyin)). The tables of weights in circulation have no official source.',
        'YouTube says there is no single best length ([documentation](ytLength)). Look at the retention curve of your last film, find the shot where it drops fastest, and do not film it that way next time.',
        'Before publishing, show the film to someone who has not seen it. Explain nothing, and ask what they saw.'
      ]}
    ]},
    {id: 'labels', title: 'Labels', blocks: [
      'Pictures that come from agent-written code and a Blender render are under different rules from pictures generated by a video model. Add a column “made by a generative model” to the asset list, and when you publish you only have to look it up.',
      {table: {head: ['Where', 'Rule', 'What to do'], rows: [
        ['European Union', 'Article 50 of the AI Act has applied since 2 August 2026. The official guidelines exclude source code and ordinary rendered pictures from the marking obligation. Whoever publishes generated pictures or sound that people would take for a real person, place or event has to say so ([guidelines](euGuidelines))', 'Only code and rendering: no label needed. With generated pictures or voices that could pass as real: label at the start of the film. Works that are evidently artistic or fictional may be labelled in a way that does not disturb viewing. Advertising is judged case by case; if in doubt, label at the start'],
        ['China', 'A short video has to be published with one of six tags ([Xinhua](cnTags)). If it contains generated content, the uploader has to declare it and use the label function of the platform ([measures](cnLabel))', 'If you add your own text to the picture, follow the national standard GB 45438: at an edge or corner, with “AI” or the Chinese for “artificial intelligence”, plus the Chinese for “generated” or “synthesised”. The characters are at least 5% of the short side high, and the text stays for at least 2 seconds at the start. For 1080 px that is 54 px, at 24 fps 48 frames'],
        ['YouTube', 'The box has to be ticked for AI content that looks real, and for AI music. Clearly unrealistic content is exempt ([documentation](ytDisclose))', 'YouTube says that ticking the box does not in itself affect recommendation. If in doubt, tick it'],
        ['Instagram', 'AI pictures that look like photographs and voices that sound like real people have to be labelled, or they are not recommended ([documentation](igLabel))', 'Turn on the AI label when publishing'],
        ['TikTok', 'Realistic AI pictures and sound have to be labelled ([documentation](ttLabel))', 'Do not label work made without AI. That breaks the rules too']
      ]}},
      'The six Chinese tags include fictional performance, AI-generated content and no label needed. We found no official statement on which one applies to a 3D film rendered purely from code. If the film contains pictures, voices or music made by a model, choose the AI tag. This section is a compilation and not legal advice.'
    ]},
    {id: 'rights', title: 'Rights', blocks: [
      {list: [
        "You have to be able to produce a licence for the music. Brand accounts may not use the hits in a platform's library. With Suno, only songs downloaded during a paid period may be used commercially, and remixes made with other people may not. The music terms of ElevenLabs exclude film and television.",
        'For paintings and poems, look at the year the author died. Protection lasts until 70 years after death in the EU and 50 years in China, in both cases to the end of that year. In China the right of attribution does not expire; elsewhere it depends, so always name the author. Modern translations and calligraphy by contemporary writers carry rights of their own.',
        "Get the consent of a real person before you use their face, name or voice, preferably in writing. If you use the likeness of someone who has died without permission, close relatives can sue. An opinion of China's Supreme People's Court from September 2026 covers both cases ([opinion](cnCourt)).",
        "From someone else's film take only one thing (light, rhythm or colour) and write down which. Making the same shot again carries a risk of infringement.",
        'If you want to claim copyright yourself, keep evidence of the choices a person made: storyboards, rejected versions, change records. The US Copyright Office holds that writing prompts alone does not make you an author ([report](usCopyright)). A French report from 2026 says the difficulty lies in proving it ([report](cspla)). When a film is made in code, the git history is ready-made evidence.',
        'Use fonts under the OFL licence. They may be used commercially in a film without a credit ([FAQ](ofl)).'
      ]}
    ]},
    {id: 'archive', title: 'Archive', blocks: [
      {list: [
        'Master, image sequence, separate sound layers, `shots.json`, scripts, asset list and the exact Blender version number.',
        'Open the project again in another folder, render one frame and compare it with the film. If it differs a lot, a texture is missing or the version is wrong.',
        'Each line of the asset list states: name, source address, author, licence, download date, the shot it is used in and whether it was generated.',
        'Before handing a project to a client, take out motion files that may not be passed on, Royalty Free models and fonts.'
      ]}
    ]}
  ]
};
