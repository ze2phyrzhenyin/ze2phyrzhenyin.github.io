// All prose of the page. zh is written first, en and fr say the same thing.
export const L = ['zh', 'en', 'fr'];
export const ui = {
  zh: { home: '攻略总页', nav: { plan: '进度', board: '分镜', film: '视频', night: '情节', set: '场景和机位', why: '为什么这样拍', refs: '灵感', making: '制作记录' }, updated: '更新于', see: '看', pics: '分镜图', theme: ['切换到深色', '切换到亮色'],
    door: '同一个机位，一晚上', facts: ['3 分 40 秒', '34 镜', '16:9，25 帧', '没有人入画，没有对白'], now: '现在', min: '分', sec: '秒',
    cols: ['镜号', '画面', '片中 / 故事里', '秒', '景别和机位', '看见', '听见', '为什么有这一镜'], total: '合计', print: '打印分镜', height: '机高', locked: '固定机位', all: '全部', card: '黑场，字幕', titleCard: '片名，黑场，字幕', end: '黑场，片尾',
    moments: '时刻', plan: '平面图', shots: '用在', live: '实时', older: '更早的', none: '连不上分镜室，稍后再看。', cause: '因为', greyTitle: '灰模', greyAlt: '整套房子的灰模，去掉天花板和两面墙', play: '播放', pause: '暂停', north: '北' },
  en: { home: 'All guides', nav: { plan: 'Progress', board: 'Storyboard', film: 'Video', night: 'Plot', set: 'Set and cameras', why: 'Why this way', refs: 'Inspiration', making: 'Production log' }, updated: 'Updated', see: 'See', pics: 'Storyboard pictures', theme: ['Switch to dark', 'Switch to light'],
    door: 'One camera, one evening', facts: ['3 min 40 s', '34 shots', '16:9, 25 fps', 'Nobody on screen, no dialogue'], now: 'Now', min: 'min', sec: 's',
    cols: ['Shot', 'Picture', 'Film / story time', 'Sec.', 'Framing and camera', 'We see', 'We hear', 'Why this shot'], total: 'Total', print: 'Print the storyboard', height: 'height', locked: 'locked off', all: 'All', card: 'Black, title card', titleCard: 'Film title, black, title card', end: 'Black, credits',
    moments: 'Time', plan: 'Floor plan', shots: 'Used in', live: 'Live', older: 'Earlier', none: 'The studio cannot be reached. Try again later.', cause: 'because', greyTitle: 'Grey model', greyAlt: 'Grey model of the whole flat, without the ceiling and two of the walls', play: 'Play', pause: 'Pause', north: 'N' },
  fr: { home: 'Tous les guides', nav: { plan: 'Avancement', board: 'Storyboard', film: 'Vidéo', night: 'Récit', set: 'Décor et caméras', why: 'Pourquoi ainsi', refs: 'Inspiration', making: 'Journal' }, updated: 'Mis à jour', see: 'Voir', pics: 'Images du storyboard', theme: ['Passer au mode sombre', 'Passer au mode clair'],
    door: 'Une caméra, une soirée', facts: ['3 min 40 s', '34 plans', '16:9, 25 i/s', 'Personne à l’image, aucun dialogue'], now: 'En ce moment', min: 'min', sec: 's',
    cols: ['Plan', 'Image', 'Film / récit', 'Sec.', 'Cadre et caméra', 'On voit', 'On entend', 'Pourquoi ce plan'], total: 'Total', print: 'Imprimer le storyboard', height: 'hauteur', locked: 'caméra fixe', all: 'Tous', card: 'Noir, carton', titleCard: 'Titre du film, noir, carton', end: 'Noir, générique',
    moments: 'Heure', plan: 'Plan au sol', shots: 'Plans', live: 'En direct', older: 'Plus tôt', none: 'Le studio est injoignable. Réessayez plus tard.', cause: 'car', greyTitle: 'Maquette grise', greyAlt: 'Maquette grise de tout l’appartement, sans plafond ni deux des murs', play: 'Lecture', pause: 'Pause', north: 'N' },
};
export const desc = {
  zh: '三分四十秒的空镜头短片：一个下雨的晚上，一双拖鞋等一个人回家。故事、34 镜分镜表、机位平面图和制作过程。',
  en: 'A short film of empty shots, 3 min 40 s: on a rainy evening, a pair of slippers waits for someone to come home. Story, 34-shot storyboard, camera plan and making of.',
  fr: 'Un court métrage de plans vides, 3 min 40 s : un soir de pluie, une paire de pantoufles attend quelqu’un. Récit, storyboard de 34 plans, plan des caméras et fabrication.',
};
export const why = {
  zh: [
    ['梗概', ['下雨的晚上，屋里的人做好了两个人的饭，等另一个人回家。人始终不入画，只看得见门口的拖鞋、门缝的光和桌上的菜。脚步声两次从门前走过，第三次停了下来，拖鞋被穿走了。']],
    ['为什么拍', ['等人回家，谁都经历过，不用解释。', '盼着、担心、放下心，本来就是同一件事的三个阶段，三种情感因此能连成一个故事。', '不拍人，观众就只能从门缝的光和脚步声里判断是不是他回来了，会跟着一起等。']],
    ['想法从哪来', ['条件是只用空镜头，讲三种情感，不用对白，也不用字幕解释。所以先找一样东西，它自己的变化就能说明人回来了没有。拖鞋摆在门口，是在等人；拖鞋不见了，人就到家了。']],
    ['放弃的两版', ['第一版把同样十二个镜头剪三遍，依次是恐惧、欢喜、思念。桌上明明摆着两副碗筷，屋里的人是在等人，听见脚步不该害怕。那份害怕是把餐桌藏起来骗出来的。', '第二版把思念挪到另一个晚上。观众看不出换了一晚，也不知道那个人为什么不回来。', '两版都是先有剪辑手法，再去凑故事。这一版倒过来，先把一晚上的事从头到尾说通，再定镜头。']],
  ],
  en: [
    ['Synopsis', ['On a rainy evening someone cooks dinner for two and waits for the other to come home. Nobody is ever seen, only the slippers by the door, the light under it and the food on the table. Twice the footsteps walk past. The third time they stop, and the slippers are gone.']],
    ['Why make it', ['Everyone has waited for someone to come home. It needs no explaining.', 'Looking forward, worrying and being relieved are three stages of the same wait, so the three emotions make one story.', 'With nobody on screen, the viewer can only judge from the light and the footsteps, and ends up waiting too.']],
    ['Where it came from', ['The conditions: empty shots only, three emotions, no dialogue, no explanatory captions. So the first thing to find was an object whose own changes say whether the person is back. Slippers by the door mean someone is awaited. Slippers gone mean they are home.']],
    ['Two versions dropped', ['The first cut the same twelve shots three times, as fear, joy and longing. But the table was laid for two: whoever is inside is expecting someone and has no reason to fear footsteps. The fear came from hiding the table from the viewer.', 'The second moved the longing to another night. Nothing showed that the night had changed, or why the person did not come.', 'Both began with an editing idea and fitted a story to it. This one started from the evening itself, told from beginning to end, and chose the shots afterwards.']],
  ],
  fr: [
    ['Synopsis', ['Un soir de pluie, quelqu’un prépare un dîner pour deux et attend l’autre. On ne voit jamais personne, seulement les pantoufles devant la porte, la lumière dessous et le repas sur la table. Deux fois, les pas passent. La troisième, ils s’arrêtent, et les pantoufles ne sont plus là.']],
    ['Pourquoi ce film', ['Tout le monde a déjà attendu quelqu’un. Il n’y a rien à expliquer.', 'Espérer, s’inquiéter, être soulagé : trois moments d’une même attente, donc trois émotions dans un seul récit.', 'Sans personne à l’image, on ne peut juger qu’à la lumière et aux pas, et l’on se met à attendre aussi.']],
    ['D’où vient l’idée', ['Les conditions : uniquement des plans vides, trois émotions, ni dialogue ni carton explicatif. Il fallait donc un objet dont les changements disent si la personne est rentrée. Des pantoufles devant la porte : on attend quelqu’un. Plus de pantoufles : il est là.']],
    ['Deux versions abandonnées', ['La première montait trois fois les douze mêmes plans : peur, joie, manque. Or la table était mise pour deux : celui qui est là attend quelqu’un et n’a aucune raison d’avoir peur des pas. La peur venait de la table qu’on cachait au spectateur.', 'La deuxième plaçait le manque un autre soir. Rien ne montrait que le soir avait changé, ni pourquoi la personne ne venait pas.', 'Les deux partaient d’une idée de montage et y ajustaient un récit. Celle-ci part de la soirée, racontée du début à la fin ; les plans sont venus après.']],
  ],
};
export const plot = {
  zh: [['饭做好了，拖鞋摆正了，桌上两副碗筷。楼道灯亮起来，有人上楼。'], ['上楼的是邻居。下大雨，马路堵死，电话打不通，菜凉了。楼道灯又亮一次，脚步还是走过去了。'], ['雨快停了，路通了。脚步停在门口，钥匙转动。拖鞋不见了，原地是一双湿靴子。菜重新热过，两个人吃完，关灯。']],
  en: [['Dinner is ready, the slippers are straight, the table is laid for two. The stairwell light comes on: someone is coming up.'], ['It was the neighbour. Heavy rain, the road is blocked, the call does not go through, the food goes cold. The light comes on again, and the steps walk past again.'], ['The rain is ending and the road has cleared. The steps stop at the door, a key turns. The slippers are gone; wet boots stand in their place. The food is reheated, two people eat, the light goes off.']],
  fr: [['Le repas est prêt, les pantoufles sont droites, la table est mise pour deux. La lumière de l’escalier s’allume : quelqu’un monte.'], ['C’était le voisin. Grosse pluie, route bloquée, l’appel ne passe pas, le repas refroidit. La lumière se rallume, et les pas passent encore.'], ['La pluie s’arrête, la route est dégagée. Les pas s’arrêtent devant la porte, une clé tourne. Plus de pantoufles ; des bottes mouillées à leur place. On réchauffe le repas, deux personnes mangent, on éteint.']],
};
// the evening, one row per thing: [from column, how many columns, tone, text, cause]
export const times = ['18:30', '18:36', '21:00', '21:20', '22:40', '22:45', '23:25', '23:40'];
export const rows = [
  { name: { zh: '天', en: 'Sky', fr: 'Ciel' }, runs: [
    [0, 2, 0, { zh: '阴天，远处有雷', en: 'Overcast, distant thunder', fr: 'Couvert, tonnerre au loin' }], [2, 2, 3, { zh: '大雨', en: 'Heavy rain', fr: 'Grosse pluie' }], [4, 2, 1, { zh: '快停了', en: 'Almost over', fr: 'Presque finie' }], [6, 2, 0, { zh: '停了', en: 'Over', fr: 'Finie' }]] },
  { name: { zh: '马路', en: 'Road', fr: 'Route' }, runs: [
    [0, 2, 0, { zh: '通', en: 'Clear', fr: 'Dégagée' }], [2, 2, 3, { zh: '堵死', en: 'Blocked', fr: 'Bloquée' }, { zh: '大雨', en: 'of the rain', fr: 'il pleut' }], [4, 4, 0, { zh: '通了', en: 'Clear again', fr: 'De nouveau dégagée' }, { zh: '雨小了', en: 'the rain eased', fr: 'la pluie a faibli' }]] },
  { name: { zh: '楼道灯', en: 'Stairwell light', fr: 'Lumière du palier' }, runs: [
    [0, 1, 0, { zh: '灭', en: 'Off', fr: 'Éteinte' }], [1, 1, 2, { zh: '亮', en: 'On', fr: 'Allumée' }, { zh: '邻居上楼', en: 'a neighbour goes up', fr: 'un voisin monte' }], [2, 1, 0, { zh: '灭', en: 'Off', fr: 'Éteinte' }], [3, 1, 2, { zh: '亮', en: 'On', fr: 'Allumée' }, { zh: '又一个住户上楼', en: 'another neighbour goes up', fr: 'un autre voisin monte' }], [4, 1, 2, { zh: '亮', en: 'On', fr: 'Allumée' }, { zh: '人回来了', en: 'the person is home', fr: 'la personne rentre' }], [5, 3, 0, { zh: '灭', en: 'Off', fr: 'Éteinte' }]] },
  { name: { zh: '电话', en: 'Phone', fr: 'Téléphone' }, runs: [
    [2, 1, 3, { zh: '打不通', en: 'No connection', fr: 'Ne passe pas' }, { zh: '对方没电了', en: 'the other one is flat', fr: 'l’autre est déchargé' }], [5, 3, 1, { zh: '两部手机，一部在充电', en: 'Two phones, one charging', fr: 'Deux téléphones, l’un en charge' }]] },
  { name: { zh: '饭菜', en: 'Dinner', fr: 'Repas' }, runs: [
    [0, 2, 2, { zh: '热的，扣着盖', en: 'Hot, covered', fr: 'Chaud, couvert' }, { zh: '刚做好', en: 'it was just made', fr: 'il vient d’être fait' }], [2, 3, 3, { zh: '凉了，没人动', en: 'Cold, untouched', fr: 'Froid, intact' }, { zh: '过了两个多小时', en: 'over two hours have gone', fr: 'plus de deux heures ont passé' }], [5, 1, 2, { zh: '在灶上热', en: 'Reheating', fr: 'On réchauffe' }, { zh: '人齐了', en: 'both are here', fr: 'ils sont deux' }], [6, 2, 0, { zh: '吃完了', en: 'Eaten', fr: 'Terminé' }]] },
  { name: { zh: '拖鞋', en: 'Slippers', fr: 'Pantoufles' }, runs: [
    [0, 1, 1, { zh: '歪着，被摆正', en: 'Crooked, then set straight', fr: 'De travers, puis droites' }, { zh: '屋里的人顺手摆的', en: 'someone inside tidied them', fr: 'on les a remises droites' }], [1, 4, 1, { zh: '在门口，没动过', en: 'By the door, untouched', fr: 'Devant la porte, sans bouger' }], [5, 3, 2, { zh: '不在了', en: 'Gone', fr: 'Plus là' }, { zh: '被穿走了', en: 'they are being worn', fr: 'on les a aux pieds' }]] },
  { name: { zh: '门口', en: 'Doorway', fr: 'Entrée' }, runs: [[5, 3, 1, { zh: '湿靴子，滴水的伞', en: 'Wet boots, a dripping umbrella', fr: 'Bottes mouillées, parapluie' }, { zh: '从雨里回来', en: 'they came through the rain', fr: 'on vient de la pluie' }]] },
  { name: { zh: '挂钩', en: 'Key hooks', fr: 'Crochets' }, runs: [[0, 5, 0, { zh: '一串钥匙，空着一个', en: 'One set of keys, one hook empty', fr: 'Un trousseau, un crochet vide' }], [5, 3, 2, { zh: '两串', en: 'Two sets', fr: 'Deux trousseaux' }]] },
  { name: { zh: '屋里的灯', en: 'Room lamp', fr: 'Lampe' }, runs: [[0, 7, 2, { zh: '亮着', en: 'On', fr: 'Allumée' }], [7, 1, 0, { zh: '关了', en: 'Off', fr: 'Éteinte' }, { zh: '都到家了', en: 'everyone is home', fr: 'tout le monde est là' }]] },
];
export const cams = {
  door: { mm: 34, h: 0.17, name: { zh: '门口', en: 'Front door', fr: 'La porte' } }, handle: { mm: 75, h: 1.17, name: { zh: '门把手', en: 'Door handle', fr: 'La poignée' } }, hook: { mm: 62, h: 1.5, name: { zh: '挂钩', en: 'Key hooks', fr: 'Les crochets' } },
  stairs: { mm: 24, h: 1.95, name: { zh: '楼道', en: 'Stairwell', fr: 'L’escalier' } }, clock: { mm: 85, h: 1.5, name: { zh: '墙钟', en: 'Clock', fr: 'L’horloge' } }, window: { mm: 50, h: 1.62, name: { zh: '窗', en: 'Window', fr: 'La fenêtre' } },
  table: { mm: 38, h: 2.06, name: { zh: '餐桌', en: 'Table', fr: 'La table' } }, stove: { mm: 54, h: 1.24, name: { zh: '灶台', en: 'Hob', fr: 'La cuisine' } }, phone: { mm: 62, h: 1.47, name: { zh: '柜子上的手机', en: 'Phone on the cabinet', fr: 'Le téléphone' } },
};
export const camPos = { door: [3.16, 1.92, 3.30, 0], handle: [3.36, .62, 3.90, 0], hook: [2.36, .98, 2.83, 0], stairs: [4.35, -1.92, 2.30, -1.35], clock: [1.5, 1.02, 0, 1.17], window: [2.75, 1.95, 4.6, 1.95], table: [1.95, .74, 1.95, 1.72], stove: [2.8, 2.3, 3.53, 3.27], phone: [1.66, .86, 1.46, .315] };
export const refs = [
  { t: { zh: '《蚀》，安东尼奥尼，1962', en: 'L’Eclisse, Michelangelo Antonioni, 1962', fr: 'L’Éclipse, Michelangelo Antonioni, 1962' }, url: 'https://www.bfi.org.uk/sight-and-sound/features/wandering-souls-ending-leclisse', how: { zh: '结尾约七分钟，镜头回到恋人约好见面的街角，两个人都没有来。', en: 'For about seven minutes the ending returns to the corner where the lovers had agreed to meet. Neither comes.', fr: 'Pendant sept minutes environ, la fin revient au coin de rue où les amants devaient se retrouver. Aucun ne vient.' }, use: { zh: '门口这个机位反复回来，观众认得它，就会开始等。', en: 'The doorway keeps coming back until the viewer knows it and starts waiting.', fr: 'L’entrée revient jusqu’à ce qu’on la connaisse et qu’on se mette à attendre.' } },
  { t: { zh: '《利益区域》，格雷泽，2023', en: 'The Zone of Interest, Jonathan Glazer, 2023', fr: 'La Zone d’intérêt, Jonathan Glazer, 2023' }, url: 'https://www.motionpictures.org/2024/01/the-zone-of-interest-sound-designer-johnnie-burn-on-creating-the-soundscape-from-hell/', how: { zh: '声音设计师说它是两部电影，一部用眼睛看，一部用耳朵听。', en: 'Its sound designer speaks of two films, one you see and one you hear.', fr: 'Son concepteur sonore parle de deux films, celui qu’on voit et celui qu’on entend.' }, use: { zh: '上楼的人全在声音里，画面只给门缝和灯。', en: 'Whoever climbs the stairs exists only in the sound; the picture shows a door and a light.', fr: 'Ceux qui montent n’existent que dans le son ; l’image ne montre qu’une porte et une lumière.' } },
  { t: { zh: '《Homo Sapiens》，盖哈特，2016', en: 'Homo Sapiens, Nikolaus Geyrhalter, 2016', fr: 'Homo Sapiens, Nikolaus Geyrhalter, 2016' }, url: 'https://www.arsenal-berlin.de/assets/Legacy/user_upload/forum/pdf2016/forum_englisch/E_Homo_sapiens.pdf', how: { zh: '全片没有一个人。画面太死的地方就人工造风，声音几乎都是后做的。', en: 'Not one person in the whole film. Where a place was too still they made wind; almost all the sound was built afterwards.', fr: 'Pas une personne dans tout le film. Là où rien ne bougeait, on a fait du vent ; presque tout le son a été recréé.' }, use: { zh: '每个空镜里都有一样东西在动：汽、秒针、雨、门缝的光。', en: 'Something moves in every empty shot: steam, a second hand, rain, the light under the door.', fr: 'Quelque chose bouge dans chaque plan vide : la vapeur, la trotteuse, la pluie, la lumière sous la porte.' } },
  { t: { zh: '《战舰波将金号》敖德萨的雾，爱森斯坦，1925', en: 'The Odessa fog in Battleship Potemkin, Sergei Eisenstein, 1925', fr: 'La brume d’Odessa dans Le Cuirassé Potemkine, Sergueï Eisenstein, 1925' }, url: 'https://www.torch.ox.ac.uk/sitefiles/eisenstein-the-fourth-dimenson-in-cinema.pdf', how: { zh: '爱森斯坦用这场雾说明，镜头可以按光线和气氛来接。', en: 'Eisenstein uses this fog to show that shots can be joined by light and mood.', fr: 'Eisenstein prend cette brume pour montrer qu’on peut relier des plans par la lumière et l’atmosphère.' }, use: { zh: '焦虑那一段从亮到暗排：尾灯、灯下的桌子、手机的光，最后只剩拖鞋。', en: 'The worry section runs from light to dark: tail lights, the lamplit table, the phone, then only the slippers.', fr: 'La partie de l’inquiétude va du clair au sombre : les feux, la table, le téléphone, puis les pantoufles seules.' } },
];
export const card = {
  zh: ['一双拖鞋：空镜头短片的分镜和制作过程', '一个下雨的晚上，一双拖鞋等一个人回家。没有人入画，没有对白，三种情感连成一个故事。34 镜分镜表、机位平面图、参考影片和制作过程。', ['分镜', '3 分 40 秒', '中 / 英 / 法']],
  en: ['A Pair of Slippers: storyboard and making of', 'On a rainy evening a pair of slippers waits for someone to come home. Nobody on screen, no dialogue, three emotions in one story. A 34-shot storyboard, the camera plan, reference films and the making of.', ['Storyboard', '3 min 40 s', 'ZH / EN / FR']],
  fr: ['Une paire de pantoufles : storyboard et fabrication', 'Un soir de pluie, une paire de pantoufles attend quelqu’un. Personne à l’image, aucun dialogue, trois émotions dans un seul récit. Storyboard de 34 plans, plan des caméras, films de référence et fabrication.', ['Storyboard', '3 min 40 s', 'ZH / EN / FR']],
};
export const note = {
  zh: [
    ['道具', ['拖鞋一双，深蓝灰，全片只这一双。', '雨靴一双、长柄伞一把，只在 C07 以后出现。', '钥匙两串，挂钩两个。', '红色搪瓷锅、带盖的菜盘、两副碗筷和筷架。', '手机两部，屏幕上不出现名字和文字。']],
    ['光', ['屋里只有餐桌上方一盏暖灯，全片不换。', '楼道灯是冷一点的白光，只从门缝进来。', '窗外的光只在 C12 关灯以后照到门口。']],
    ['声音', ['先录 1 分钟没人说话的室内底噪，铺满全片。', '脚步录三套：邻居的、快的、鞋里有水的。', '雨分三种：没下、大雨、屋檐滴水。', '忙音自己做，三声一组。', '不用配乐，也不用旁白。']],
  ],
  en: [
    ['Props', ['One pair of slippers, dark blue-grey, the only pair in the film.', 'Rubber boots and a long umbrella, seen only from C07 on.', 'Two sets of keys, two hooks.', 'A red enamel pot, a covered dish, two bowls, chopsticks and rests.', 'Two phones, with no name or words on screen.']],
    ['Light', ['One warm lamp above the table, the same all through.', 'The stairwell light is a cooler white and enters only under the door.', 'Street light reaches the doorway only in C12, after the lamp goes off.']],
    ['Sound', ['Record one minute of the empty room first and lay it under the whole film.', 'Three sets of footsteps: the neighbour, the quick ones, the waterlogged ones.', 'Three kinds of rain: not yet, heavy, dripping eaves.', 'The busy tone is made from scratch, three beeps at a time.', 'No music, no narration.']],
  ],
  fr: [
    ['Accessoires', ['Une seule paire de pantoufles, bleu-gris foncé, dans tout le film.', 'Des bottes en caoutchouc et un long parapluie, visibles à partir de C07.', 'Deux trousseaux de clés, deux crochets.', 'Une cocotte rouge émaillée, un plat à couvercle, deux bols, baguettes et repose-baguettes.', 'Deux téléphones, sans nom ni texte à l’écran.']],
    ['Lumière', ['Une lampe chaude au-dessus de la table, la même tout du long.', 'La lumière du palier, d’un blanc plus froid, n’entre que sous la porte.', 'La lueur de la rue n’atteint l’entrée qu’en C12, une fois la lampe éteinte.']],
    ['Son', ['Enregistrer d’abord une minute de la pièce vide et l’étendre sous tout le film.', 'Trois jeux de pas : le voisin, les pas rapides, les pas gorgés d’eau.', 'Trois états de pluie : pas encore, forte, gouttières.', 'La tonalité d’occupation est fabriquée, trois bips à la fois.', 'Ni musique ni narration.']],
  ],
};
export const short = {
  zh: '等人回家，谁都经历过。不拍人，观众就只能和屋里的人一起听脚步、看门缝的光，跟着盼，跟着担心，最后松一口气。',
  en: 'Everyone has waited for someone to come home. With nobody on screen, the viewer listens for steps and watches the light under the door like the person inside: hoping, worrying, then breathing out.',
  fr: 'Tout le monde a déjà attendu quelqu’un. Sans personne à l’image, on guette les pas et la lumière sous la porte avec celui qui attend : on espère, on s’inquiète, puis on souffle.',
};
