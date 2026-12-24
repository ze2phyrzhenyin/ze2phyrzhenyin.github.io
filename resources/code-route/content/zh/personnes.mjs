// 八课：人和车。fig 是右边那张可以动手的图。
export default {
  title: '驾驶人和车', desc: '八课讲酒和药、犯困和手机、儿童座椅、轮胎和仪表灯、拖车、环保、急救、证件和扣分。数字都写着法条号和查的日期。',
  intro: '标志、路口、超车、停车加起来只占 40 题里的 6 到 8 题。其余 32 题以上，考开车的人、路况、别的道路使用者、车和环保。{c2-family1-six-to-eight}',
  lessons: [
    { id: 'alcool', name: '酒、药、毒品', fig: 'alcool', steps: [
      { h: '普通司机 0.5，新手和学车的人 0.2', p: ['单位是每升血里几克酒精。刚好到这个数就算违法，不用超过。{c6-alcool-0-5 c6-alcool-0-2}', '题目里也会用呼气的数，单位是毫克，数字正好是一半：0.25 和 0.10。先看单位再答。{c6-alcool-unites}'] },
      { h: '到 0.8 是犯罪', p: ['0.5 到 0.8 罚 135 欧；到了 0.8 要上法庭，最高 3 年监禁、9 000 欧。两种都扣 6 分。{L234-1 c6-alcool-0-8-delit}'] },
      { h: '新手等于一杯都不能喝', p: ['一杯就可能到 0.2。新手第一年只有 6 分，一次扣光。{c6-alcool-0-2-zero-verre c6-permis-probatoire-6}'] },
      { h: '只能等时间过去', p: ['每小时降 0.10 到 0.15。咖啡、冷水、睡一会儿都不会更快。空腹喝，大约 15 分钟到最高；吃着饭喝，大约一小时。{c6-alcool-elimination}'] },
      { h: '毒品没有允许的量', p: ['查出来就算，扣 6 分；和酒一起，扣 9 分。{L235-1 c6-drogue-plus-alcool-9-points}'] },
      { h: '药盒上的三级', list: ['先看说明书，小心开', '开车前问医生或药师', '不要开车，恢复开车前先问医生'], p: ['治感冒、过敏、咳嗽的药也可能有 2 级。{c6-medicament-niveau-1 c6-medicament-niveau-2 c6-medicament-niveau-3}'] },
    ], fr: [['_Alcoolémie_', '血液里的酒精浓度'], ['_Gramme par litre de sang_', '每升血几克'], ['_Milligramme par litre d’air expiré_', '每升呼出的气几毫克']],
      slips: ['网上和旧书写 0.8 以上判 2 年、罚 4 500 欧。2025 年 7 月改成了 3 年、9 000 欧。{c6-alcool-0-8-delit} 考试怎么答，见[新规](/nouveautes#examen)。'] },

    { id: 'fatigue', name: '犯困、疲劳、手机', fig: 'regard', steps: [
      { h: '疲劳停下来歇', p: ['眼睛发涩、脖子僵、背疼。长途至少每两小时停一次。{c6-fatigue-pause-2h}'] },
      { h: '犯困只能睡', p: ['打哈欠、眼皮沉。开窗、听音乐、喝咖啡都顶不住，停到安全的地方睡一刻钟以上。法语里 _fatigue_ 和 _somnolence_ 是两个词，办法也不同。{c6-somnolence-sieste}'] },
      { h: '连续醒着 17 小时', p: ['反应相当于血里有 0.5 克酒精。{c6-fatigue-17h}'] },
      { h: '手机不能拿在手里', p: ['135 欧，扣 3 分，看一眼也算。用支架导航可以，出发前设好。{R412-6-1 c6-telephone-main}'] },
      { h: '耳朵里不能戴东西', p: ['耳机、蓝牙耳塞、只戴一边，都不行，助听器除外。车里的喇叭可以通话，但一样会分心。{c6-telephone-oreille}'] },
      { h: '看一条短信，眼睛离开路 5 秒', p: ['事故风险是平时的 23 倍。{c6-telephone-risque-23}'] },
    ], fr: [['_Je fais une pause toutes les deux heures._', '我每两小时歇一次。'], ['_Téléphone tenu en main_', '手拿电话'], ['_Kit mains libres_', '免提。车内喇叭可以，耳机不行。']],
      slips: ['「2026 年起手机新法当场收驾照」：没有新法。只拿手机，由省长事后决定暂扣，最长 6 个月。拿着手机又同时超速、不让行，警察当场就收。{L224-1 c6-telephone-suspension-prefet}'] },

    { id: 'passagers', name: '乘客和安全带', fig: 'siege', steps: [
      { h: '前后排都系', p: ['成年乘客没系，罚乘客自己 135 欧。不满 18 岁的没系，罚司机。司机自己没系，还扣 3 分。{R412-1 R412-2}'] },
      { h: '孩子 10 岁以前用儿童座椅', p: ['体型已经适合大人的安全带，可以不用。座椅一般做到身高 1.50 米。{c6-enfant-moins-10-siege}'] },
      { h: '10 岁以前坐后排', p: [['婴儿背向坐，前排气囊已经关掉', '车没有后排，或后排没有安全带', '后排已经坐满 10 岁以下的孩子，或后排暂时不能用'], '只有这三种情况可以坐前面。{R412-3}'] },
      { h: '背向坐，前排气囊必须关', p: ['气囊弹出来会把座椅推飞。{c6-enfant-dos-route-airbag}'] },
      { h: '至少背向坐到 15 个月', p: ['还要身高到 83 厘米，两样都满足才能转过来。这是新标准 R129；写着 R44 的旧座椅还能用，2024 年 9 月起不能再卖。{c6-enfant-r129-15-mois c6-enfant-r44-vente}'] },
      { h: '孕妇也系', p: ['腰带放在肚子下面，肩带从胸前过。{c6-ceinture-enceinte}'] },
    ], fr: [['_Siège auto dos à la route_', '背向的儿童座椅'], ['_Rehausseur_', '增高垫'], ['_Je désactive l’airbag passager._', '我关掉副驾气囊。']] },

    { id: 'voiture', name: '轮胎、仪表灯、保养', fig: 'pneu', steps: [
      { h: '花纹至少 1.6 毫米', p: ['沟里有几个小凸起，叫 _témoin d’usure_。花纹磨到和它一样平，就该换了。{c6-pneu-1-6}'] },
      { h: '冷胎量气压', p: ['每月一次，长途以前再量一次，备胎也量。开了一段以后量会偏高 0.3 左右，别放气。标准值贴在车门边或油箱盖里。{c6-pneu-pression-froid c6-pneu-sous-gonfle}', '气压低：车飘、费油、轮胎发热会爆。{c6-pneu-sous-gonfle}'] },
      { h: '仪表灯看颜色', html: 'lamps', p: ['红色：危险，尽快停车。橙黄色：有故障，能开，尽快修。绿色和蓝色：只表示开着。{c6-voyant-couleurs c6-voyant-rouge-arret}'] },
      { h: '自己能看的', p: ['机油在平地、熄火、发动机凉了以后看尺子，要在两道刻线中间。冷却液、制动液也有刻线，每三个月看一次。制动液变少，多半是刹车片磨薄了或者漏了，要去修车厂。{c6-huile c6-liquide-frein}'] },
      { h: '年检：第四年，然后每两年', p: ['新车满四年前的六个月里做第一次。严重的缺陷两个月内修好复检；危险的缺陷，只能开到当天为止。{R323-22 c6-ct-contre-visite}'] },
    ], fr: [['_Voyant d’alerte_', '仪表灯，报警的那种'], ['_Contrôle technique_', '年检'], ['_Pression des pneus à froid_', '冷胎胎压']] },

    { id: 'charge', name: '装载和拖车', fig: 'remorque', steps: [
      { h: '重的放低，绑牢', p: ['重东西贴着后排椅背、放在最低处，两边分匀。车顶放轻的。装满以后，轮胎按满载的标准值打气，灯头跟着车头抬高了，要往下调。{c6-chargement-poids-bas}'] },
      { h: '往后最多伸 3 米，往前不能伸', p: ['政府网站给旅行的建议里写着车顶货物往后不超过 1 米，那是建议，法条是 3 米。{R312-21 R312-22 c6-chargement-arriere-3m c6-roof-1m}'] },
      { h: 'PTAC 是装满以后的上限', p: ['车、人、行李全算上，不能超过行驶证上 F.2 那一栏。{c6-ptac-depassement}'] },
      { h: 'B 照能拖多重', p: ['拖车 PTAC 不超过 750 公斤，直接拖。超过 750，两车加起来不超过 3 500，还是 B。3 500 到 4 250，上一天课拿 B96。再重，考 BE。{c6-remorque-b}'] },
      { h: '重车慢开', p: ['刹车距离变长，超车更慢，侧风更晃。整列超过 3.5 吨，高速限 90。{c5-vmax-remorque-35}'] },
    ], fr: [['_Poids total autorisé en charge (PTAC)_', '允许的最大总重'], ['_Coffre de toit_', '车顶箱'], ['_La charge est bien arrimée._', '货物绑好了。']] },

    { id: 'ecologie', name: '省油、排放、辅助驾驶', fig: 'critair', steps: [
      { h: '省油的开法', p: ['早点升挡，速度稳住，看见红灯提前松油门，让发动机带着车慢下来。慢 10 公里，跑 500 公里能省 3 到 5 升。{c6-ecoconduite}', '不保养的车最多多费 25%。用完的车顶箱拆下来。{c6-entretien-25}'] },
      { h: 'Crit’Air 贴纸', p: ['按燃料和年份分级，不看现在实际排多少。空气差的日子和低排放区里，号大的不让进。没贴也罚，小车 68 欧。{c6-critair-6 c6-zfe-amende}'] },
      { h: '低排放区还在', p: ['2026 年春天议会投票取消，5 月被宪法委员会否掉。到 12 月全国有 25 个。{c6-zfe-existe c6-zfe-25}'] },
      { h: '开着辅助驾驶，责任仍在司机', p: ['定速巡航 _régulateur_ 保持一个速度，限速器 _limiteur_ 不让你超过一个速度，两个词常一起出现。自动刹车、车道保持打开时，手和眼睛都不能离开。{c6-adas-responsable}'] },
    ], fr: [['_J’adopte une conduite souple._', '我开得柔和。'], ['_Frein moteur_', '发动机制动'], ['_Aide à la conduite_', '辅助驾驶']] },

    { id: 'secours', name: '急救', fig: 'gestes', steps: [
      { h: '保护，报警，救人', p: ['先让现场不再出事：双闪、背心、三角牌、熄火、不抽烟。再打电话。最后才碰伤者。{c6-secours-ordre}'] },
      { h: '电话号码', table: { head: ['号码', '谁接'], rows: [['112', '全欧盟通用'], ['15', '医疗急救'], ['18', '消防'], ['17', '警察'], ['114', '听不见或说不出话的人，用短信、视频']] }, p: ['说清楚在哪、出了什么事、几个人伤了。对方说可以挂，再挂。{c6-secours-numeros}'] },
      { h: '不移动，不摘头盔，不给喝水', p: ['只有着火这类马上要命的危险才搬。{c6-secours-ne-pas-deplacer c6-secours-casque}'] },
      { h: '大出血，直接按住', p: ['让伤者躺下，按着不松手，再报警。胳膊和腿按不住时才用止血带。{c6-secours-hemorragie c6-secours-garrot}'] },
      { h: '叫不醒，但有呼吸', p: ['车祸受伤的，让他平躺不动，盯着呼吸。没有外伤的，摆成侧卧。{c6-secours-inconscient-trauma c6-secours-pls}', '旧教材一律写侧卧 _position latérale de sécurité_，考题可能还按旧的判，没有官方说明。'] },
      { h: '没有呼吸，按胸口', p: ['每分钟 100 到 120 下，按下去 5 厘米。大人 30 下加 2 口气，孩子 15 下加 2 口气。有除颤器马上用，它会用语音说出每一步。{c6-secours-arret-cardiaque c6-secours-enfant-15-2}'] },
      { h: '烫伤和烧伤', p: ['流动的温水冲，至少 10 分钟，最好 20 分钟。粘在皮肤上的衣服不要扯。{c6-secours-brulure}'] },
    ], fr: [['_Protéger, alerter, secourir_', '保护、报警、救人'], ['_La victime est inconsciente mais respire._', '伤者昏迷，但有呼吸。'], ['_Défibrillateur (DAE)_', '除颤器']] },

    { id: 'papiers', name: '证件、扣分、新手', fig: 'points', steps: [
      { h: '车上带什么', p: ['驾照、行驶证 _certificat d’immatriculation_、反光背心、三角牌。手机里的电子驾照在路上查车时有效。{c6-papiers-controle c6-permis-numerique}', '2024 年 4 月起，挡风玻璃上不用再贴绿色保险标。{c6-carte-verte}'] },
      { h: '新手从 6 分开始', p: ['一分没扣，每年加 2 分，三年到 12。陪驾 AAC 学出来的，每年加 3 分，两年到 12。{L223-1 c6-permis-probatoire-6}'] },
      { h: '新手期里', p: ['车尾贴 A。高速 110，本来就限得更低的高速和中间有隔离带的路 100，其他路 80。酒精 0.2。{R413-5 c6-disque-a}'] },
      { h: '一次扣 3 分以上，要上课', p: ['收到挂号信起四个月内去上两天课。上完十五个工作日内寄证明申请，罚款才退。{R223-4 R223-8 c6-probatoire-stage-obligatoire}'] },
      { h: '分怎么回来', p: ['只扣了 1 分，六个月没再犯就还。扣得多，两年或三年没再犯，全部恢复，但新手期里没有这一条。自己花钱上课，一年最多一次，最多加 4 分，不超过你当时的上限。{L223-1 L223-6 R223-8}'] },
      { h: '分扣光', p: ['驾照作废，六个月内不能考新的，还要自己花钱做体检和心理测试。拿照不满三年的，code 和路考都重来；满三年的，九个月内去申请，只重考 code。{L223-5 R224-20}'] },
      { h: '撞了车，填事故单', p: ['_Constat amiable_ 两个人填一张，画清位置，签了字就别改。五个工作日内交给保险公司。{c6-constat-5-jours}'] },
    ], fr: [['_Permis probatoire_', '新手期驾照'], ['_Perte de points_', '扣分'], ['_Constat amiable_', '事故单，双方填']],
      slips: ['「超速 50 只是罚款」：2025 年 12 月 29 日起，超出 50 公里以上第一次就是犯罪。{L413-1}'] },
  ],
  figs: {
    alcool: { name: '酒精刻度', slider: '血液里的酒精', blood: '每升血', breath: '每升呼气', all: '普通司机', young: '新手、学车的人', ok: '没有违法', fine: '违法，135 欧，扣 6 分', crime: '犯罪，最高 3 年监禁、9 000 欧，扣 6 分', gone: '降到 0 要 {a} 到 {b} 小时', zero: '没有酒精' },
    regard: { name: '低头 5 秒开过的距离', slider: '车速', out: '{m} 米', cars: '等于 {n} 辆首尾相接的小车那么长' },
    siege: { name: '按身高选座椅', slider: '身高', back: '背向坐', backMore: '到满 15 个月、而且 83 厘米为止。放前排要关掉气囊。', seat: '儿童座椅', seatMore: '10 岁以前都要用，坐后排。', belt: '大人的安全带', beltMore: '肩带从肩膀中间过，不勒脖子，就可以了。' },
    pneu: { name: '轮胎花纹', slider: '花纹深度', ok: '可以开', soon: '湿路上已经变滑，准备换', bad: '不合法，135 欧', mark: '磨损标记' },
    remorque: { name: 'B 照能拖的重量', car: '小车 PTAC', trailer: '拖车 PTAC', small: '拖车不超过 750 公斤，不看总和', sum: '两车相加 {n} 公斤', B: 'B 照就行', B96: '要 B96：上一天课，不考试', BE: '要 BE：另考一次', over: '拖车超过 3 500 公斤，BE 也不能拖' },
    critair: { name: 'Crit’Air 六种贴纸', rows: [['0', '绿', '纯电、氢'], ['1', '紫', '天然气、插电混动，2011 年起的汽油车'], ['2', '黄', '2006 到 2010 年的汽油车，2011 年起的柴油车'], ['3', '橙', '1997 到 2005 年的汽油车，2006 到 2010 年的柴油车'], ['4', '酒红', '2001 到 2005 年的柴油车'], ['5', '灰', '1997 到 2000 年的柴油车']], none: '更老的车没有贴纸。' },
    gestes: { name: '按压的节奏', beat: '跟着节奏按', stop: '停', push: '按 {n}', breath: '吹 2 口气', adult: '大人 30 比 2', child: '孩子 15 比 2' },
    points: { name: '新手期的分数', plain: '普通学法', aac: '陪驾 AAC', year: '第 {n} 年', start: '拿到驾照', pts: '{n} 分' },
  },
  lamps: { red: '红', amber: '橙黄', green: '绿', blue: '蓝', names: { oil: '机油压力', temp: '水温过高', battery: '充电', brake: '刹车', belt: '安全带', abs: 'ABS', engine: '发动机', tyre: '胎压', fogr: '后雾灯', fuel: '油量低', heat: '柴油预热', low: '近光', side: '示廓灯', fogf: '前雾灯', turn: '转向灯', high: '远光' } },
};
