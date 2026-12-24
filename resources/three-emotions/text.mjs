// All prose of the page. zh is written first, en and fr say the same thing.
export const L = ['zh', 'en', 'fr'];
export const ui = {
  zh: { home: '攻略总页', nav: { plan: '进度', board: '分镜', film: '视频', night: '情节', set: '场景和机位', why: '为什么这样拍', refs: '灵感', making: '制作记录' }, updated: '更新于', see: '看', pics: '分镜图', theme: ['切换到深色', '切换到亮色'],
    door: '同一个机位，一晚上', facts: ['3 分 40 秒', '34 镜', '16:9，25 帧', '没有人入画，没有对白'], now: '现在', min: '分', sec: '秒',
    cols: ['镜号', '画面', '片中 / 故事里', '秒', '景别和机位', '看见', '听见', '为什么有这一镜'], total: '合计', print: '打印分镜', height: '机高', locked: '固定机位', all: '全部', card: '黑场，字幕', titleCard: '片名，黑场，字幕', end: '黑场，片尾',
    moments: '时刻', plan: '平面图', shots: '用在', live: '实时', older: '更早的', none: '连不上分镜室，稍后再看。', cause: '因为', greyTitle: '灰模', greyAlt: '整套房子的灰模，去掉天花板和两面墙', play: '播放', pause: '暂停', north: '北', real: '实景资料', models: '模型和贴图出处', get: '下载' },
  en: { home: 'All guides', nav: { plan: 'Progress', board: 'Storyboard', film: 'Video', night: 'Plot', set: 'Set and cameras', why: 'Why this way', refs: 'Inspiration', making: 'Production log' }, updated: 'Updated', see: 'See', pics: 'Storyboard pictures', theme: ['Switch to dark', 'Switch to light'],
    door: 'One camera, one evening', facts: ['3 min 40 s', '34 shots', '16:9, 25 fps', 'Nobody on screen, no dialogue'], now: 'Now', min: 'min', sec: 's',
    cols: ['Shot', 'Picture', 'Film / story time', 'Sec.', 'Framing and camera', 'We see', 'We hear', 'Why this shot'], total: 'Total', print: 'Print the storyboard', height: 'height', locked: 'locked off', all: 'All', card: 'Black, title card', titleCard: 'Film title, black, title card', end: 'Black, credits',
    moments: 'Time', plan: 'Floor plan', shots: 'Used in', live: 'Live', older: 'Earlier', none: 'The studio cannot be reached. Try again later.', cause: 'because', greyTitle: 'Grey model', greyAlt: 'Grey model of the whole flat, without the ceiling and two of the walls', play: 'Play', pause: 'Pause', north: 'N', real: 'Real places looked at', models: 'Models and textures', get: 'Download' },
  fr: { home: 'Tous les guides', nav: { plan: 'Avancement', board: 'Storyboard', film: 'Vidéo', night: 'Récit', set: 'Décor et caméras', why: 'Pourquoi ainsi', refs: 'Inspiration', making: 'Journal' }, updated: 'Mis à jour', see: 'Voir', pics: 'Images du storyboard', theme: ['Passer au mode sombre', 'Passer au mode clair'],
    door: 'Une caméra, une soirée', facts: ['3 min 40 s', '34 plans', '16:9, 25 i/s', 'Personne à l’image, aucun dialogue'], now: 'En ce moment', min: 'min', sec: 's',
    cols: ['Plan', 'Image', 'Film / récit', 'Sec.', 'Cadre et caméra', 'On voit', 'On entend', 'Pourquoi ce plan'], total: 'Total', print: 'Imprimer le storyboard', height: 'hauteur', locked: 'caméra fixe', all: 'Tous', card: 'Noir, carton', titleCard: 'Titre du film, noir, carton', end: 'Noir, générique',
    moments: 'Heure', plan: 'Plan au sol', shots: 'Plans', live: 'En direct', older: 'Plus tôt', none: 'Le studio est injoignable. Réessayez plus tard.', cause: 'car', greyTitle: 'Maquette grise', greyAlt: 'Maquette grise de tout l’appartement, sans plafond ni deux des murs', play: 'Lecture', pause: 'Pause', north: 'N', real: 'Lieux réels consultés', models: 'Modèles et textures', get: 'Télécharger' },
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
  zh: [['饭做好了，拖鞋摆正了，桌上两副碗筷。楼道灯亮起来，有人上楼。'], ['上楼的是邻居。下大雨，马路堵死，电话打不通，菜凉了。楼道灯又亮一次，脚步还是走过去了。'], ['雨快停了，路通了。脚步停在门口，钥匙转动。拖鞋不见了，原地是一双湿透的鞋。菜重新热过，两个人吃完，关灯。']],
  en: [['Dinner is ready, the slippers are straight, the table is laid for two. The stairwell light comes on: someone is coming up.'], ['It was the neighbour. Heavy rain, the road is blocked, the call does not go through, the food goes cold. The light comes on again, and the steps walk past again.'], ['The rain is ending and the road has cleared. The steps stop at the door, a key turns. The slippers are gone; soaked shoes stand in their place. The food is reheated, two people eat, the light goes off.']],
  fr: [['Le repas est prêt, les pantoufles sont droites, la table est mise pour deux. La lumière de l’escalier s’allume : quelqu’un monte.'], ['C’était le voisin. Grosse pluie, route bloquée, l’appel ne passe pas, le repas refroidit. La lumière se rallume, et les pas passent encore.'], ['La pluie s’arrête, la route est dégagée. Les pas s’arrêtent devant la porte, une clé tourne. Plus de pantoufles ; des chaussures trempées à leur place. On réchauffe le repas, deux personnes mangent, on éteint.']],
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
    [2, 1, 3, { zh: '打不通', en: 'No connection', fr: 'Ne passe pas' }, { zh: '对方没电关机了', en: 'the other one is flat', fr: 'l’autre est déchargé' }], [5, 3, 1, { zh: '两部手机，一部在充电', en: 'Two phones, one charging', fr: 'Deux téléphones, l’un en charge' }]] },
  { name: { zh: '饭菜', en: 'Dinner', fr: 'Repas' }, runs: [
    [0, 2, 2, { zh: '热的，罩着纱罩', en: 'Hot, covered', fr: 'Chaud, couvert' }, { zh: '刚做好', en: 'it was just made', fr: 'il vient d’être fait' }], [2, 3, 3, { zh: '凉了，没人动', en: 'Cold, untouched', fr: 'Froid, intact' }, { zh: '过了两个多小时', en: 'over two hours have gone', fr: 'plus de deux heures ont passé' }], [5, 1, 2, { zh: '在灶上热', en: 'Reheating', fr: 'On réchauffe' }, { zh: '人齐了', en: 'both are here', fr: 'ils sont deux' }], [6, 2, 0, { zh: '吃完了', en: 'Eaten', fr: 'Terminé' }]] },
  { name: { zh: '拖鞋', en: 'Slippers', fr: 'Pantoufles' }, runs: [
    [0, 1, 1, { zh: '歪着，被摆正', en: 'Crooked, then set straight', fr: 'De travers, puis droites' }, { zh: '屋里的人顺手摆的', en: 'someone inside tidied them', fr: 'on les a remises droites' }], [1, 4, 1, { zh: '在门口，没动过', en: 'By the door, untouched', fr: 'Devant la porte, sans bouger' }], [5, 3, 2, { zh: '不在了', en: 'Gone', fr: 'Plus là' }, { zh: '被穿走了', en: 'they are being worn', fr: 'on les a aux pieds' }]] },
  { name: { zh: '门口', en: 'Doorway', fr: 'Entrée' }, runs: [[5, 3, 1, { zh: '湿鞋、滴水的伞、双肩包', en: 'Wet shoes, a dripping umbrella, a rucksack', fr: 'Chaussures mouillées, parapluie, sac' }, { zh: '从雨里回来', en: 'they came through the rain', fr: 'on vient de la pluie' }]] },
  { name: { zh: '挂钩', en: 'Hooks', fr: 'Crochets' }, runs: [[0, 5, 0, { zh: '外套、布包、一串钥匙，空着一个', en: 'A jacket, a bag, one set of keys, one hook empty', fr: 'Une veste, un sac, un trousseau, un crochet vide' }], [5, 3, 2, { zh: '两串钥匙', en: 'Two sets of keys', fr: 'Deux trousseaux' }]] },
  { name: { zh: '屋里的灯', en: 'Room light', fr: 'Lampe' }, runs: [[0, 7, 2, { zh: '亮着', en: 'On', fr: 'Allumée' }], [7, 1, 0, { zh: '关了', en: 'Off', fr: 'Éteinte' }, { zh: '都到家了', en: 'everyone is home', fr: 'tout le monde est là' }]] },
];
export const cams = {
  door: { mm: 31, h: 0.44, name: { zh: '门口', en: 'Front door', fr: 'La porte' } }, handle: { mm: 68, h: 1.17, name: { zh: '门把手', en: 'Door handle', fr: 'La poignée' } }, hook: { mm: 45, h: 1.55, name: { zh: '挂钩', en: 'Hooks', fr: 'Les crochets' } },
  stairs: { mm: 21, h: 1.80, name: { zh: '楼道', en: 'Stairwell', fr: 'L’escalier' } }, clock: { mm: 70, h: 1.62, name: { zh: '墙钟', en: 'Clock', fr: 'L’horloge' } }, window: { mm: 46, h: 1.66, name: { zh: '窗', en: 'Window', fr: 'La fenêtre' } },
  table: { mm: 36, h: 1.98, name: { zh: '餐桌', en: 'Table', fr: 'La table' } }, stove: { mm: 36, h: 1.42, name: { zh: '灶台', en: 'Hob', fr: 'La cuisine' } }, phone: { mm: 52, h: 1.46, name: { zh: '鞋柜上的手机', en: 'Phone on the shoe cabinet', fr: 'Le téléphone' } },
};
export const camPos = { door: [3.36, 2.12, 3.42, 0], handle: [3.42, .64, 3.93, 0], hook: [3.26, .84, 4.6, .56], stairs: [1.42, -2.28, 3.5, -.74], clock: [2.42, 1.35, 2.12, 3.4], window: [2.45, 2.02, 4.6, 1.95], table: [2.72, 1.86, 2.78, 2.98], stove: [.98, 4.02, 2.02, 4.8], phone: [2.55, .69, 2.478, .165] };
export const real = [
  { t: { zh: '门口', en: 'Front door', fr: 'Entrée' }, how: { zh: '从屋里看，防盗门是深红褐色，旁边有对讲听筒、开关和齐腰的鞋柜。柜底留一条空，塞常穿的鞋。', en: 'Seen from inside, the security door is dark red-brown, with an entry phone, a switch and a waist-high shoe cabinet beside it. Everyday shoes go in the gap at the bottom.', fr: 'Vue de l’intérieur, la porte blindée est brun-rouge foncé ; à côté, un interphone, un interrupteur et un meuble à chaussures à hauteur de taille, les paires de tous les jours dessous.' }, src: [['知乎，上海闵行', 'https://zhuanlan.zhihu.com/p/387504196'], ['什么值得买，上海', 'https://post.smzdm.com/p/awm0l4r4/'], ['NGA', 'https://ngabbs.com/read.php?tid=43134180']] },
  { t: { zh: '楼道', en: 'Stairwell', fr: 'Escalier' }, how: { zh: '水泥台阶、绿漆铁栏杆、旧木扶手、一户一格的电表箱、吸顶的声控灯，门上贴着福字。', en: 'Cement steps, green-painted iron railings, an old wooden handrail, meter boxes, a ceiling light that answers to sound, a red paper charm on the door.', fr: 'Marches en ciment, rampe en fer peinte en vert, vieille main courante en bois, coffrets de compteurs, plafonnier à détecteur de bruit, papier rouge porte-bonheur sur la porte.' }, src: [['文明上海，双峰北路', 'https://www.shwm.gov.cn/TrueCMS/shwmw/wmcjzx/content/49a289e3-80d7-4b7f-b959-c0adf0953e3c.html?page=wmcj'], ['新民网', 'https://news.xinmin.cn/2022/09/11/32229938.html']] },
  { t: { zh: '厨房', en: 'Kitchen', fr: 'Cuisine' }, how: { zh: '厨房单独一间：双眼灶、斜面油烟机、白瓷砖，墙上挂锅铲，角落一只暖水瓶。', en: 'A room of its own: two burners, a slanted hood, white tiles, ladles on the wall and a vacuum flask in the corner.', fr: 'Une pièce à part : deux feux, une hotte inclinée, du carrelage blanc, des ustensiles au mur, un thermos dans le coin.' }, src: [['上海静安', 'https://www.jingan.gov.cn/rmtzx/003008/003008002/20210101/083f67c7-1dfe-4257-aeb4-e9c41b5391ce.html'], ['知乎，上海', 'https://zhuanlan.zhihu.com/p/46773856']] },
  { t: { zh: '餐桌', en: 'Table', fr: 'Table' }, how: { zh: '长方桌靠墙，碗盘不成套，菜是红烧豆腐和炒青菜，桌上还有纸巾、水杯和遥控器。', en: 'A rectangular table against the wall, odd plates and bowls, braised tofu and greens, with tissues, a glass and a remote control left on it.', fr: 'Une table rectangulaire contre le mur, de la vaisselle dépareillée, tofu braisé et légumes verts, des mouchoirs, un verre, une télécommande.' }, src: [['澎湃，上海金山', 'https://m.thepaper.cn/newsDetail_forward_11333507'], ['每日头条', 'https://kknews.cc/zh-my/news/rrpzkqn.html']] },
  { t: { zh: '窗外', en: 'Outside the window', fr: 'Dehors' }, how: { zh: '六层老楼、封过的阳台、空调外机、香樟树。雨夜尾灯在湿路面上拉出长影。', en: 'Six-storey blocks, glazed-in balconies, air conditioners, camphor trees. On a wet night the tail lights stretch along the road.', fr: 'Des immeubles de six étages, balcons fermés, climatiseurs, camphriers. Les nuits de pluie, les feux s’étirent sur la chaussée.' }, src: [['新民网，上海杨浦', 'https://news.xinmin.cn/2023/12/06/32538319.html'], ['文汇，上海', 'https://wenhui.whb.cn/third/zaker/202006/29/357574.html'], ['Pexels', 'https://www.pexels.com/zh-cn/video/36573570/']] },
  { t: { zh: '手机', en: 'Phones', fr: 'Téléphones' }, how: { zh: '拨号时屏幕上是名字、归属地和灰按钮。没电的手机刚插上线，先出一个红圈和闪电。', en: 'While dialling, the screen shows the name, the number’s region and greyed buttons. A flat phone just plugged in shows a red ring and a bolt first.', fr: 'Pendant l’appel : le nom, la région du numéro, des boutons grisés. Un téléphone vide qu’on vient de brancher affiche d’abord un cercle rouge et un éclair.' }, src: [['荣耀俱乐部，拨号', 'https://club.honor.com/cn/thread-29486185-1-1.html'], ['荣耀俱乐部，没电', 'https://club.honor.com/cn/thread-28904017-1-1.html']] },
];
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
    ['道具', ['蓝灰色毛绒拖鞋一双，摆在地垫上，等的就是它。', '鞋柜底下和旁边六双鞋，两个人平时穿的。', '湿透的运动鞋、折叠伞、双肩包，只在 C07 以后出现。', '四个挂钩，两串钥匙。', '旧铝锅、炒锅、纱罩、红烧豆腐、炒青菜、番茄蛋汤、两副碗筷。', '手机两部，一部存着「阿宁」，一部没电。']],
    ['光', ['屋里只有餐桌那头一盏吸顶灯，全片不换。', '楼道灯是冷一点的白光，只从门底进来。', '窗外的光只在 C12 关灯以后照到门口。']],
    ['声音', ['室内底噪铺满全片。', '脚步分三套：邻居的、快的、鞋里有水的。', '雨分三种：没下、大雨、屋檐滴水。', '「您拨打的电话已关机」是话筒里的机器提示音，用电脑合成。', '没有配乐，没有旁白。']],
  ],
  en: [
    ['Props', ['One pair of blue-grey felt slippers on the mat. They are what waits.', 'Six pairs of shoes under and beside the cabinet, the ones the two of them wear.', 'Soaked trainers, a folding umbrella and a rucksack, seen only from C07 on.', 'Four hooks, two sets of keys.', 'An old aluminium pot, a wok, a gauze cover, braised tofu, fried greens, tomato and egg soup, two bowls and chopsticks.', 'Two phones: one has “A Ning” saved, the other is flat.']],
    ['Light', ['One ceiling light at the table end of the room, the same all through.', 'The stairwell light is a cooler white and enters only under the door.', 'Street light reaches the doorway only in C12, after the light goes off.']],
    ['Sound', ['Room tone runs under the whole film.', 'Three sets of footsteps: the neighbour, the quick ones, the waterlogged ones.', 'Three kinds of rain: not yet, heavy, dripping eaves.', 'The “switched off” line is the automatic message in the earpiece, made with a computer voice.', 'No music, no narration.']],
  ],
  fr: [
    ['Accessoires', ['Une paire de pantoufles en feutre bleu-gris sur le tapis. C’est elle qui attend.', 'Six paires de chaussures sous le meuble et à côté, celles qu’ils portent tous les deux.', 'Des baskets trempées, un parapluie pliant et un sac à dos, visibles à partir de C07.', 'Quatre crochets, deux trousseaux de clés.', 'Une vieille marmite en aluminium, un wok, une cloche en gaze, du tofu braisé, des légumes verts sautés, une soupe tomate et œuf, deux bols et des baguettes.', 'Deux téléphones : l’un a « A Ning » en mémoire, l’autre est déchargé.']],
    ['Lumière', ['Un seul plafonnier, côté table, le même tout du long.', 'La lumière du palier, d’un blanc plus froid, n’entre que sous la porte.', 'La lueur de la rue n’atteint l’entrée qu’en C12, une fois la lampe éteinte.']],
    ['Son', ['Le fond sonore de la pièce court sous tout le film.', 'Trois jeux de pas : le voisin, les pas rapides, les pas gorgés d’eau.', 'Trois états de pluie : pas encore, forte, gouttières.', 'La phrase « éteint » est le message automatique dans l’écouteur, fait avec une voix de synthèse.', 'Ni musique ni narration.']],
  ],
};
export const short = {
  zh: '等人回家，谁都经历过。不拍人，观众就只能和屋里的人一起听脚步、看门缝的光，跟着盼，跟着担心，最后松一口气。',
  en: 'Everyone has waited for someone to come home. With nobody on screen, the viewer listens for steps and watches the light under the door like the person inside: hoping, worrying, then breathing out.',
  fr: 'Tout le monde a déjà attendu quelqu’un. Sans personne à l’image, on guette les pas et la lumière sous la porte avec celui qui attend : on espère, on s’inquiète, puis on souffle.',
};
export const credits = [
  ['Google Scanned Objects', 'Google Research, CC BY 4.0', 'https://app.gazebosim.org/GoogleResearch/fuel/collections/Scanned%20Objects%20by%20Google%20Research'],
  ['men_jacket', 'galina.malyutina, CC BY', 'https://sketchfab.com/3d-models/096b9bfcede94b5f9c3b9eb02132f8ec'],
  ['jacket-simulated', 'modelsle, CC BY', 'https://sketchfab.com/3d-models/450d5fd93d95435dbad7f98905284f42'],
  ['Art 2 (slipper)', 'genti.musaj, CC BY', 'https://sketchfab.com/3d-models/0bf4013527064475b4c7c41203e3b759'],
  ['Slipers2', 'neutralize, CC BY', 'https://sketchfab.com/3d-models/921bfd09e37941888da7dd62d982df41'],
  ['Generic Sedan', 'alfaruh, CC BY', 'https://sketchfab.com/3d-models/93339fc811174b788daf6cd736d5c777'],
  ['Poly Haven', 'CC0', 'https://polyhaven.com'],
  ['Freesound', 'CC0', 'https://freesound.org'],
];
