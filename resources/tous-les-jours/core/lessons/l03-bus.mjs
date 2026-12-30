// L03 坐公交去见朋友。线路、站名和时间均为故事内的模拟数据。

import { defineLesson } from '../format.mjs';

const PLACES = [
  { value: 'parc', fr: 'le parc', zh: '公园' },
  { value: 'musee', fr: 'le musée', zh: '博物馆' },
  { value: 'marche', fr: 'le marché', zh: '市场' },
];

/** @param {string[]} times */
const times = (...times) => times.map((value) => ({ value, fr: value.replace(/^(\d\d):00$/, '$1 h').replace(':', ' h ') }));

const STOPS = [
  { value: 'parc', fr: 'Parc', zh: '公园' },
  { value: 'musee', fr: 'Musée', zh: '博物馆' },
  { value: 'marche', fr: 'Marché', zh: '市场' },
  { value: 'universite', fr: 'Université', zh: '大学' },
];

const ASKING = ['again', 'just-pardon', 'check', 'check-q', 'ask-when', 'ask-where'];

/**
 * 向对方核对约定时，对方按事实回答。留在原步骤，记为一次成功的沟通。
 * @param {{ yesPlace: string, noPlace: string, yesTime: string, noTime: string, simple: string, asks?: string[] }} lines
 */
const clarifying = ({ yesPlace, noPlace, yesTime, noTime, simple, asks = [] }) => [
  { id: 'ask-wrong-place', intent: ['check', 'check-q'], when: { all: [{ has: 'said.slots.place' }, { ne: ['said.slots.place', { ref: 'story.meetPlace' }] }] }, say: [noPlace], credit: ['ask-clarify'], samples: asks.slice(0, 1) },
  { id: 'ask-place', intent: ['check', 'check-q'], when: { has: 'said.slots.place' }, say: [yesPlace], credit: ['ask-clarify'], samples: asks.slice(1, 2) },
  { id: 'ask-wrong-time', intent: ['check', 'check-q'], when: { all: [{ has: 'said.slots.time' }, { ne: ['said.slots.time', { ref: 'story.meetTime' }] }] }, say: [noTime], credit: ['ask-clarify'], samples: asks.slice(2, 3) },
  { id: 'ask-time', intent: ['check', 'check-q'], when: { has: 'said.slots.time' }, say: [yesTime], credit: ['ask-clarify'], samples: asks.slice(3, 4) },
  { id: 'ask-when', intent: 'ask-when', say: [yesTime], credit: ['ask-clarify'], samples: ['À quelle heure ?'] },
  { id: 'ask-where', intent: 'ask-where', say: [yesPlace], credit: ['ask-clarify'], samples: ['On se retrouve où ?'] },
  { id: 'ask-again', intent: ['again', 'just-pardon', 'check', 'check-q'], say: [simple], credit: ['ask-clarify'], samples: ['Tu peux répéter, s’il te plaît ?'] },
];

/**
 * 给朋友的确认。时间对上即可，地点可以借用聊天里的上下文。
 * @param {{ noPlace: string, noTime: string, whatTime: string, ok: string, next: any, set?: Record<string, any>, credit?: string[], elsewhere: string, early: string[], nice: string[] }} plan
 */
const confirming = ({ noPlace, noTime, whatTime, ok, next, set, credit = ['confirm-plan'], elsewhere, early, nice }) => [
  { id: 'wrong-place', intent: 'details', when: { all: [{ has: 'said.slots.place' }, { ne: ['said.slots.place', { ref: 'story.meetPlace' }] }] }, say: [noPlace], miss: credit, status: 'retry', samples: [elsewhere] },
  { id: 'arrive-early', intent: 'details', when: { all: [{ has: 'said.slots.time' }, { lt: ['said.slots.time', { ref: 'story.meetTime' }] }, { gte: ['said.slots.time', { ref: 'story.now' }] }, { has: 'said.cues.willbe' }] }, set, say: [ok], credit, next, samples: early },
  { id: 'wrong-time', intent: 'details', when: { all: [{ has: 'said.slots.time' }, { ne: ['said.slots.time', { ref: 'story.meetTime' }] }] }, say: [noTime], miss: credit, status: 'retry', samples: ['D’accord, à 17 h.'] },
  { id: 'confirmed', intent: 'details', when: { has: 'said.slots.time' }, set, say: [ok], credit, next, samples: nice },
  { id: 'no-time-yet', intent: ['details', 'yes', 'thanks'], say: [whatTime], status: 'missing', feedback: 'fb-no-time', samples: ['D’accord !'] },
  { id: 'refuse', intent: 'no', feedback: 'fb-refuse', samples: ['Non, je ne peux pas.'] },
];

export default defineLesson({
  id: 'l03-bus',
  version: 1,
  domain: 'daily',
  level: 'A2',
  fr: 'On se retrouve où ?',
  zh: '坐公交去见朋友',
  outcome: '听懂朋友临时改了什么，改好下车站，再回一条消息。',
  minutes: 15,
  simulated: true,
  acts: [
    { zh: '原来的约定' },
    { zh: '看站牌，选方向' },
    { zh: '收到新语音' },
    { zh: '回复并到站' },
    { zh: '再变一次' },
  ],
  clock: { date: '2027-01-16', now: '14:40' },
  dates: [],
  assets: ['line-6', 'meeting-card', 'street', 'bus'],
  cast: [
    { id: 'lea', name: 'Léa', zh: '朋友', register: 'tu' },
    { id: 'driver', name: 'Le conducteur', zh: '司机', register: 'vous' },
    { id: 'bus', name: 'Ligne 6', zh: '车内报站', register: null },
  ],
  models: ['line'],
  line: {
    number: 6,
    directions: [{ id: 'universite', fr: 'Direction Université' }, { id: 'mairie', fr: 'Direction Mairie' }],
    stops: [
      { id: 'gare', fr: 'Gare', time: '14:40' },
      { id: 'parc', fr: 'Parc', time: '14:45' },
      { id: 'musee', fr: 'Musée', time: '14:50' },
      { id: 'marche', fr: 'Marché', time: '14:55' },
      { id: 'universite', fr: 'Université', time: '15:00' },
    ],
    walks: [{ between: ['musee', 'marche'], minutes: 8 }],
  },
  words: {
    stop: { gare: 'Gare', parc: 'Parc', musee: 'Musée', marche: 'Marché', universite: 'Université' },
  },

  state: {
    now: { type: 'time' },
    at: { type: 'enum', values: ['gare', 'parc', 'musee', 'marche', 'universite'] },
    onBus: { type: 'bool' },
    direction: { type: 'enum', values: ['universite', 'mairie'], nullable: true },
    meetPlace: { type: 'enum', values: ['parc', 'musee', 'marche', 'cinema', 'cafe', 'gare'], hidden: true },
    meetTime: { type: 'time', hidden: true },
    cardPlace: { type: 'enum', values: ['parc', 'musee', 'marche', 'cinema', 'cafe', 'gare'], nullable: true },
    cardTime: { type: 'time', nullable: true },
    stop: { type: 'enum', values: ['parc', 'musee', 'marche', 'universite'], nullable: true },
    replied: { type: 'bool' },
    waited: { type: 'bool' },
    delay: { type: 'int', min: 1, max: 120, nullable: true },
    reason: { type: 'enum', values: ['bus', 'cours', 'none'], nullable: true },
  },
  initial: {
    now: '14:40', at: 'gare', onBus: false, direction: null, meetPlace: 'musee', meetTime: '15:00',
    cardPlace: null, cardTime: null, stop: null, replied: false, waited: false, delay: null, reason: null,
  },

  entries: [
    { id: 'main', step: 'r1-invite', zh: '完整一课' },
    { id: 'round-2', step: 'r2-change', zh: '只改时间' },
    { id: 'round-3', step: 'r3-decide', zh: '自己会晚到' },
    { id: 'x-cinema', step: 'xc-change', zh: '电影院门口见', transfer: { afterDays: 1 }, initial: { now: '19:20', meetPlace: 'cinema', meetTime: '20:15', cardPlace: 'cinema', cardTime: '20:00' } },
    { id: 'x-cafe', step: 'xk-change', zh: '改到咖啡馆', transfer: { afterDays: 3 }, initial: { now: '17:30', meetPlace: 'cafe', meetTime: '18:00', cardPlace: 'gare', cardTime: '18:00' } },
  ],

  goals: [
    { id: 'hear-meeting', zh: '看懂约定的时间和地点', mode: 'understand', item: 'on-se-retrouve', next: '先找时间，再找 devant 后面的地点。' },
    { id: 'hear-change', zh: '听出改了什么', mode: 'understand', item: 'finalement', next: '听到 finalement，注意后面的新安排。' },
    { id: 'hear-kept', zh: '听出保留了什么', mode: 'understand', item: 'toujours', next: 'toujours 后面是没有改变的信息。' },
    { id: 'hear-late', zh: '听懂对方晚到多久', mode: 'understand', item: 'avoir-du-retard', next: '听 retard 前面的分钟数，再听新的时间。' },
    { id: 'confirm-plan', zh: '回复朋友并核对时间', mode: 'express', item: 'd-accord-a', next: '回复时带上时间，对方就能核对。' },
    { id: 'say-where', zh: '说明自己到了哪里', mode: 'express', item: 'venir-de', next: '刚到可以说 Je viens d’arriver.' },
    { id: 'ask-clarify', zh: '主动确认没有听清的内容', mode: 'express', item: 'tu-veux-dire', next: '不确定时说 Tu veux dire…, c’est ça ?' },
    { id: 'ask-bus', zh: '上车前问清方向', mode: 'express', item: 'ce-bus-va', next: '上车前可以问 Ce bus va au musée ?' },
    { id: 'tell-late', zh: '告诉朋友自己会晚到多久', mode: 'express', item: 'avoir-du-retard', next: '说清晚多久，或直接给出新的时间。' },
    { id: 'say-sorry', zh: '为晚到道歉', mode: 'express', item: 'excuse-moi', next: '开头加一句 Excuse-moi.' },
    { id: 'pick-direction', zh: '选对乘车方向', mode: 'operation' },
    { id: 'pick-stop', zh: '在合适的车站下车', mode: 'operation' },
  ],
  items: [
    { id: 'on-se-retrouve', fr: 'On se retrouve à 15 h devant le musée ?', zh: '我们 15 点在博物馆门口见？' },
    { id: 'finalement', fr: 'Finalement, on se retrouve devant le marché.', zh: '改了，我们在市场门口见。' },
    { id: 'toujours', fr: 'Toujours à trois heures.', zh: '还是三点。' },
    { id: 'avoir-du-retard', fr: 'Je vais avoir dix minutes de retard.', zh: '我会晚到十分钟。' },
    { id: 'd-accord-a', fr: 'D’accord, à 15 h devant le marché !', zh: '好，15 点市场门口见！' },
    { id: 'venir-de', fr: 'Je viens d’arriver.', zh: '我刚到。' },
    { id: 'tu-veux-dire', fr: 'Tu veux dire le marché, c’est ça ?', zh: '你是说市场，对吗？' },
    { id: 'ce-bus-va', fr: 'Ce bus va au musée ?', zh: '这辆车去博物馆吗？' },
    { id: 'excuse-moi', fr: 'Excuse-moi, je suis en retard.', zh: '不好意思，我迟到了。' },
  ],
  keep: [
    { when: { has: 'story.delay' }, fr: 'Je vais avoir {story.delay|nombre} minutes de retard.', zh: '我会晚到 {story.delay} 分钟。' },
    { fr: 'Finalement, on se retrouve devant le marché.', zh: '改了，我们在市场门口见。' },
  ],

  lexicon: {
    'place:parc': ['parc'],
    'place:musee': ['musée'],
    'place:marche': ['marché'],
    'place:gare': ['gare'],
    'place:universite': ['université', 'fac'],
    'place:mairie': ['mairie'],
    'place:cinema': ['cinéma', 'ciné'],
    'place:cafe': ['café'],
    willbe: ['j’y serai', 'je serai là', 'je serai', 'j’arrive à', 'j’arriverai', 'je serai là-bas'],
    walk: ['je marche', 'je vais marcher', 'à pied', 'en marchant'],
    'in-bus': ['dans le bus', 'je suis en route', 'en chemin', 'j’arrive', 'j’arrive bientôt', 'j’arrive dans', 'bientôt là', 'presque arrivé', 'presque arrivée', 'pas encore arrivé', 'pas encore arrivée', 'pas encore là'],
    arrived: ['je viens d’arriver', 'je suis arrivé', 'je suis arrivée', 'je suis là', 'j’y suis', 'je suis déjà là', 'je suis sur place', 'je suis devant', 'je t’attends', 'je suis bien arrivé', 'je suis bien arrivée'],
    late: ['retard', 'en retard', 'du retard', 'plus tard'],
    sorry: ['je m’excuse pour le retard', 'désolé pour le retard', 'désolée pour le retard'],
    goes: ['ce bus va', 'il va', 'c’est (le|bien le) bus pour', 'vous allez', 'le bus pour', 'vous passez', 'ça va au'],
    when: ['à quelle heure', 'quelle heure', 'c’est quand', 'quand'],
    where: ['où ça', 'c’est où', 'à quel endroit', 'on se retrouve où', 'on se voit où', 'où'],
    meant: ['c’est (toujours|bien) (devant|au|à)', 'toujours (devant|au)'],
  },
  intents: {
    check: { any: ['meant'], none: ['yes'], open: true },
    'check-q': { all: ['q'], any: ['place', 'time'], none: ['yes'], open: true },
    'ask-when': { all: ['when'], none: ['time'], open: true },
    'ask-where': { all: ['where'], none: ['place'], open: true },
    'ask-bus': { all: ['place'], none: ['no'] },
    'ask-mairie': { all: ['goes'], none: ['no'] },
    details: { any: ['time', 'place'], none: ['no'] },
    'here-bus': { any: ['in-bus'], none: ['arrived'] },
    'here-now': { any: ['arrived'], none: ['in-bus', 'neg'] },
    'late-time': { all: ['time'], none: ['no'], open: true },
    'late-minutes': { all: ['minutes'], none: ['no'], open: true },
    'late-only': { any: ['late', 'sorry'], open: true },
  },

  lines: [
    { id: 'lea-invite', speaker: 'lea', form: 'message', segments: [{ id: 'invite', fr: 'On se retrouve à 15 h devant le musée ?', zh: '我们 15 点在博物馆门口见？' }] },
    { id: 'lea-invite-yes', speaker: 'lea', form: 'message', segments: [{ id: 'invite-yes', fr: 'Oui, à 15 h, devant le musée.', zh: '对，15 点，在博物馆门口。' }] },
    { id: 'lea-invite-no', speaker: 'lea', form: 'message', segments: [{ id: 'invite-no', fr: 'Non, à 15 h, devant le musée !', zh: '不，是 15 点，在博物馆门口！' }] },
    { id: 'lea-soon', speaker: 'lea', form: 'message', segments: [{ id: 'soon', fr: 'Super, à tout à l’heure !', zh: '好的，待会儿见！' }] },

    { id: 'driver-no', speaker: 'driver', form: 'voice', segments: [
      { id: 'driver-no-1', fr: 'Non, il va à la mairie.', zh: '不去，这辆车开往市政厅。' },
      { id: 'driver-no-2', fr: 'Pour le musée, c’est l’arrêt d’en face.', zh: '去博物馆请到对面的站台。' },
    ] },
    { id: 'driver-mairie', speaker: 'driver', form: 'voice', segments: [
      { id: 'driver-mairie-1', fr: 'Oui, c’est le terminus.', zh: '去的，那是终点站。' },
      { id: 'driver-mairie-2', fr: 'Pour le musée, c’est l’arrêt d’en face.', zh: '去博物馆请到对面的站台。' },
    ] },
    { id: 'stop-parc', speaker: 'bus', form: 'announce', segments: [{ id: 'announce-parc', fr: 'Prochain arrêt, Parc.', zh: '下一站，公园。' }] },
    { id: 'stop-musee', speaker: 'bus', form: 'announce', segments: [{ id: 'announce-musee', fr: 'Prochain arrêt, Musée.', zh: '下一站，博物馆。' }] },
    { id: 'stop-marche', speaker: 'bus', form: 'announce', segments: [{ id: 'announce-marche', fr: 'Prochain arrêt, Marché.', zh: '下一站，市场。' }] },
    { id: 'stop-universite', speaker: 'bus', form: 'announce', segments: [{ id: 'announce-universite', fr: 'Prochain arrêt, Université. Terminus.', zh: '下一站，大学，终点站。' }] },

    { id: 'lea-change', speaker: 'lea', form: 'voice', segments: [
      { id: 'place-new', fr: 'Finalement, on se retrouve devant le marché,', zh: '改了，我们在市场门口见，' },
      { id: 'place-old', fr: 'pas devant le musée.', zh: '不在博物馆门口。' },
      { id: 'same-time', fr: 'Toujours à trois heures !', zh: '还是三点！' },
    ] },
    { id: 'lea-change-simple', speaker: 'lea', form: 'voice', segments: [
      { id: 'simple-place', fr: 'On se voit devant le marché.', zh: '我们在市场门口见。' },
      { id: 'simple-time', fr: 'À trois heures.', zh: '三点。' },
    ] },
    { id: 'lea-yes-marche', speaker: 'lea', form: 'voice', segments: [{ id: 'yes-marche', fr: 'Oui, devant l’entrée du marché.', zh: '对，在市场入口前面。' }] },
    { id: 'lea-no-marche', speaker: 'lea', form: 'voice', segments: [{ id: 'no-marche', fr: 'Non, devant le marché !', zh: '不，是市场门口！' }] },
    { id: 'lea-yes-three', speaker: 'lea', form: 'voice', segments: [{ id: 'yes-three', fr: 'Oui, toujours à trois heures.', zh: '对，还是三点。' }] },
    { id: 'lea-no-three', speaker: 'lea', form: 'voice', segments: [{ id: 'no-three', fr: 'Non, toujours à trois heures !', zh: '不，还是三点！' }] },
    { id: 'lea-what-time', speaker: 'lea', form: 'voice', segments: [{ id: 'what-time', fr: 'Donc on se voit à quelle heure ?', zh: '那我们几点见？' }] },
    { id: 'lea-good', speaker: 'lea', form: 'voice', segments: [{ id: 'good', fr: 'Super !', zh: '好的！' }] },
    { id: 'lea-ok-for-you', speaker: 'lea', form: 'voice', segments: [{ id: 'ok-for-you', fr: 'C’est bon pour toi, le marché ?', zh: '改到市场，你可以吗？' }] },
    { id: 'lea-where', speaker: 'lea', form: 'voice', segments: [{ id: 'where', fr: 'Tu es où ?', zh: '你在哪儿？' }] },
    { id: 'lea-see-you', speaker: 'lea', form: 'voice', segments: [{ id: 'see-you', fr: 'D’accord, à tout de suite !', zh: '好，马上见！' }] },
    { id: 'lea-i-see-you', speaker: 'lea', form: 'voice', segments: [{ id: 'i-see-you', fr: 'Ah oui, je te vois !', zh: '啊，我看见你了！' }] },
    { id: 'lea-not-here', speaker: 'lea', form: 'voice', segments: [{ id: 'not-here', fr: 'Ah bon ? Je ne te vois pas.', zh: '是吗？我没看见你。' }] },
    { id: 'lea-still-bus', speaker: 'lea', form: 'voice', segments: [{ id: 'still-bus', fr: 'Ah bon ? Le bus vient de repartir.', zh: '是吗？公交车刚开走。' }] },

    { id: 'lea-late', speaker: 'lea', form: 'voice', segments: [
      { id: 'late-ten', fr: 'Je vais avoir dix minutes de retard.', zh: '我会晚到十分钟。' },
      { id: 'late-new-time', fr: 'On se voit à trois heures dix ?', zh: '我们三点十分见？' },
    ] },
    { id: 'lea-late-simple', speaker: 'lea', form: 'voice', segments: [
      { id: 'late-simple-1', fr: 'Je suis en retard.', zh: '我晚了。' },
      { id: 'late-simple-2', fr: 'On se voit devant le musée, à trois heures dix.', zh: '我们在博物馆门口见，三点十分。' },
    ] },
    { id: 'lea-yes-musee', speaker: 'lea', form: 'voice', segments: [{ id: 'yes-musee', fr: 'Oui, toujours devant le musée.', zh: '对，还是博物馆门口。' }] },
    { id: 'lea-no-musee', speaker: 'lea', form: 'voice', segments: [{ id: 'no-musee', fr: 'Non, toujours devant le musée !', zh: '不，还是博物馆门口！' }] },
    { id: 'lea-yes-ten', speaker: 'lea', form: 'voice', segments: [{ id: 'yes-ten', fr: 'Oui, à trois heures dix.', zh: '对，三点十分。' }] },
    { id: 'lea-no-ten', speaker: 'lea', form: 'voice', segments: [{ id: 'no-ten', fr: 'Non, à trois heures dix !', zh: '不，是三点十分！' }] },
    { id: 'lea-thanks', speaker: 'lea', form: 'voice', segments: [{ id: 'thanks', fr: 'Merci, à tout à l’heure !', zh: '谢谢，待会儿见！' }] },

    { id: 'lea-you-arrive', speaker: 'lea', form: 'voice', segments: [{ id: 'you-arrive', fr: 'D’accord. Tu arrives à quelle heure ?', zh: '好。你几点到？' }] },
    { id: 'lea-so-minutes', speaker: 'lea', form: 'voice', vary: { by: 'said.slots.minutes', values: [5, 10, 15, 20, 30] }, segments: [{ id: 'so-minutes', fr: 'Tu auras {said.slots.minutes|nombre} minutes de retard, c’est ça ?', zh: '你会晚 {said.slots.minutes} 分钟，对吗？' }] },
    { id: 'lea-so-time', speaker: 'lea', form: 'voice', vary: { by: 'said.slots.time', values: ['15:05', '15:10', '15:15', '15:20', '15:30'] }, segments: [{ id: 'so-time', fr: 'Tu seras là à {said.slots.time|heureDite}, c’est ça ?', zh: '你 {said.slots.time} 到，对吗？' }] },
    { id: 'lea-no-worries', speaker: 'lea', form: 'voice', vary: { by: 'story.meetTime', values: ['15:05', '15:10', '15:15', '15:20', '15:30'] }, segments: [
      { id: 'no-worries', fr: 'Pas de souci !', zh: '没关系！' },
      { id: 'new-meeting', fr: 'On se voit à {story.meetTime|heureDite} devant le musée, alors ?', zh: '那我们 {story.meetTime} 在博物馆门口见？' },
    ] },
    { id: 'lea-again-time', speaker: 'lea', form: 'voice', vary: { by: 'story.meetTime', values: ['15:05', '15:10', '15:15', '15:20', '15:30'] }, segments: [{ id: 'again-time', fr: 'À {story.meetTime|heureDite}, devant le musée.', zh: '{story.meetTime}，在博物馆门口。' }] },
    { id: 'lea-bye', speaker: 'lea', form: 'voice', segments: [{ id: 'bye', fr: 'De rien, à tout à l’heure !', zh: '不客气，待会儿见！' }] },

    { id: 'cinema-invite', speaker: 'lea', form: 'message', segments: [{ id: 'cinema-first', fr: 'On se retrouve à 20 h devant le cinéma ?', zh: '我们 20 点在电影院门口见？' }] },
    { id: 'cinema-change', speaker: 'lea', form: 'voice', segments: [
      { id: 'cinema-film', fr: 'En fait, le film commence à vingt heures trente.', zh: '其实电影二十点三十分开始。' },
      { id: 'cinema-time', fr: 'On se voit plutôt à huit heures et quart,', zh: '我们改到八点一刻见，' },
      { id: 'cinema-place', fr: 'toujours devant le cinéma !', zh: '还是在电影院门口！' },
    ] },
    { id: 'cinema-simple', speaker: 'lea', form: 'voice', segments: [
      { id: 'cinema-simple-1', fr: 'On se voit devant le cinéma.', zh: '我们在电影院门口见。' },
      { id: 'cinema-simple-2', fr: 'À huit heures et quart.', zh: '八点一刻。' },
    ] },
    { id: 'cinema-yes-place', speaker: 'lea', form: 'voice', segments: [{ id: 'cinema-yes-1', fr: 'Oui, devant le cinéma.', zh: '对，电影院门口。' }] },
    { id: 'cinema-no-place', speaker: 'lea', form: 'voice', segments: [{ id: 'cinema-no-1', fr: 'Non, devant le cinéma !', zh: '不，是电影院门口！' }] },
    { id: 'cinema-yes-time', speaker: 'lea', form: 'voice', segments: [{ id: 'cinema-yes-2', fr: 'Oui, à huit heures et quart.', zh: '对，八点一刻。' }] },
    { id: 'cinema-no-time', speaker: 'lea', form: 'voice', segments: [{ id: 'cinema-no-2', fr: 'Non, à huit heures et quart !', zh: '不，是八点一刻！' }] },

    { id: 'cafe-invite', speaker: 'lea', form: 'message', segments: [{ id: 'cafe-first', fr: 'Rendez-vous à 18 h devant la gare ?', zh: '18 点在火车站门口见？' }] },
    { id: 'cafe-change', speaker: 'lea', form: 'voice', segments: [
      { id: 'cafe-rain', fr: 'Il pleut, alors pas devant la gare.', zh: '下雨了，那就不在火车站门口。' },
      { id: 'cafe-place', fr: 'On se retrouve plutôt au café, juste à côté.', zh: '改在旁边的咖啡馆见。' },
      { id: 'cafe-time', fr: 'Même heure !', zh: '时间不变！' },
    ] },
    { id: 'cafe-simple', speaker: 'lea', form: 'voice', segments: [
      { id: 'cafe-simple-1', fr: 'On se voit au café.', zh: '我们在咖啡馆见。' },
      { id: 'cafe-simple-2', fr: 'À six heures.', zh: '六点。' },
    ] },
    { id: 'cafe-yes-place', speaker: 'lea', form: 'voice', segments: [{ id: 'cafe-yes-1', fr: 'Oui, au café, à côté de la gare.', zh: '对，在火车站旁边的咖啡馆。' }] },
    { id: 'cafe-no-place', speaker: 'lea', form: 'voice', segments: [{ id: 'cafe-no-1', fr: 'Non, au café !', zh: '不，是咖啡馆！' }] },
    { id: 'cafe-yes-time', speaker: 'lea', form: 'voice', segments: [{ id: 'cafe-yes-2', fr: 'Oui, toujours à six heures.', zh: '对，还是六点。' }] },
    { id: 'cafe-no-time', speaker: 'lea', form: 'voice', segments: [{ id: 'cafe-no-2', fr: 'Non, toujours à six heures !', zh: '不，还是六点！' }] },
  ],

  feedback: [
    { id: 'fb-need-time', kind: 'missing', zh: '地点已选，还缺时间。', fr: 'À quelle heure ?' },
    { id: 'fb-invite-place', kind: 'retry', zh: '地点不对，请看 devant 后面的词。', replay: ['lea-invite'] },
    { id: 'fb-invite-time', kind: 'retry', zh: '时间不对，请看 à 后面的数字。15 h 是下午 3 点。', replay: ['lea-invite'] },
    { id: 'fb-wrong-way', kind: 'retry', zh: '上车前先问一句，确认这辆车去不去博物馆。' },
    { id: 'fb-place', kind: 'retry', zh: '地点有变化，请重听否定的那半句。', replay: ['lea-change#place-new', 'lea-change#place-old'] },
    { id: 'fb-two-clocks', kind: 'retry', zh: '公交到站和约定见面是两个时间，请重听最后一句。', replay: ['lea-change#same-time'], compare: 'two-clocks' },
    { id: 'fb-stop', kind: 'retry', zh: '从这一站不能按时走到见面地点，请重新选择下车站。' },
    { id: 'fb-change-ok', kind: 'ok', zh: '地点改到市场，时间没有变。', marks: [
      { line: 'lea-change', words: 'Finalement', zh: '安排有变化' },
      { line: 'lea-change', words: 'pas devant le musée', zh: '否定旧地点' },
      { line: 'lea-change', words: 'Toujours à trois heures', zh: '时间不变' },
    ] },
    { id: 'fb-walk', kind: 'info', zh: '在 Musée 下车也可以：14 h 50 出发，步行 8 分钟，14 h 58 到市场。' },
    { id: 'fb-off-early', kind: 'info', zh: '你在 Musée 下了车，见面地点在市场。' },
    { id: 'fb-missed-stop', kind: 'retry', zh: '坐过了站。消息理解正确，这一次只记为乘车操作失误。' },
    { id: 'fb-early', kind: 'ok', zh: '你比约定时间到得早。' },
    { id: 'fb-no-time', kind: 'missing', zh: '朋友还不知道你有没有记对时间，请补上几点。' },
    { id: 'fb-refuse', kind: 'info', zh: '本次练习中可以赴约。可以答应，也可以再向朋友确认时间和地点。' },
    { id: 'fb-still-riding', kind: 'retry', zh: '你还在公交车上，请按图上的位置回答。' },
    { id: 'fb-already-there', kind: 'retry', zh: '你已经到了，请按图上的位置回答。' },
    { id: 'fb-late-place', kind: 'retry', zh: '朋友没有改地点。', replay: ['lea-late'] },
    { id: 'fb-late-time', kind: 'retry', zh: '时间改了，请重听第二句。', replay: ['lea-late#late-new-time'] },
    { id: 'fb-late-ok', kind: 'ok', zh: '时间改到 15 h 10，地点没有变。', marks: [
      { line: 'lea-late', words: 'dix minutes de retard', zh: '晚到多久' },
      { line: 'lea-late', words: 'à trois heures dix', zh: '新的时间' },
    ] },
    { id: 'fb-how-late', kind: 'missing', zh: '朋友还需要知道你晚多久，或者几点到。' },
    { id: 'fb-not-late', kind: 'retry', zh: '你说的时间不晚于 15 h。请说明推迟后的时间。' },
    { id: 'fb-cinema-place', kind: 'retry', zh: '朋友没有改地点，请重听最后半句。', replay: ['cinema-change#cinema-place'] },
    { id: 'fb-cinema-time', kind: 'retry', zh: '电影开始和见面是两个时间，请重听第二句。', replay: ['cinema-change#cinema-time'], compare: 'two-clocks' },
    { id: 'fb-cafe-place', kind: 'retry', zh: '地点有变化，请重听前两句。', replay: ['cafe-change#cafe-rain', 'cafe-change#cafe-place'] },
    { id: 'fb-cafe-time', kind: 'retry', zh: '时间有没有变，请重听最后一句。', replay: ['cafe-change#cafe-time'] },
  ],

  steps: [
    {
      id: 'r1-invite', act: 1, round: 1, zh: '朋友的邀约', task: '填好约会卡：几点，在哪里。',
      lines: ['lea-invite'],
      fields: [
        { id: 'place', zh: '见面地点', options: PLACES },
        { id: 'time', zh: '见面时间', options: times('14:50', '15:00', '17:00'), missing: 'fb-need-time' },
      ],
      checks: [
        { id: 'place', when: { eq: ['draft.place', 'musee'] }, goal: 'hear-meeting', line: 'lea-invite', onMiss: 'fb-invite-place' },
        { id: 'time', when: { eq: ['draft.time', '15:00'] }, onMiss: 'fb-invite-time' },
      ],
      rules: [
        { id: 'ok', form: true, when: { ok: ['place', 'time'] }, set: { cardPlace: { ref: 'draft.place' }, cardTime: { ref: 'draft.time' } }, next: 'r1-accept' },
      ],
      hints: [
        { id: 'r1-invite-1', level: 1, zh: '消息里有一个时间和一个地点。', replay: ['lea-invite'] },
        { id: 'r1-invite-2', level: 2, zh: 'à 后面是时间，devant 后面是地点。' },
        { id: 'r1-invite-3', level: 3, zh: '15 h 是下午 3 点，le musée 是博物馆。', full: true },
      ],
    },
    {
      id: 'r1-accept', act: 1, round: 1, zh: '答应邀约', task: '回复 Léa，答应见面。',
      talk: {
        to: 'lea', register: 'tu', listen: [...ASKING, 'details', 'yes', 'no'],
        choices: [
          { id: 'see-you', fr: 'Oui, à tout à l’heure !', zh: '好，待会儿见！' },
          { id: 'repeat-plan', fr: 'D’accord, à 15 h devant le musée !', zh: '好，15 点博物馆门口见！' },
          { id: 'check', fr: 'Devant le musée, c’est ça ?', zh: '在博物馆门口，对吗？' },
        ],
      },
      rules: [
        ...clarifying({ yesPlace: 'lea-invite-yes', noPlace: 'lea-invite-no', yesTime: 'lea-invite-yes', noTime: 'lea-invite-no', simple: 'lea-invite-yes', asks: ['Devant le parc ?', 'Devant le musée, tu veux dire ?', 'À 14 h ?', 'À trois heures, c’est ça ?'] }),
        { id: 'wrong-place', intent: 'details', when: { all: [{ has: 'said.slots.place' }, { ne: ['said.slots.place', 'musee'] }] }, say: ['lea-invite-no'], miss: ['confirm-plan'], status: 'retry', samples: ['D’accord, à 15 h devant le parc.'] },
        { id: 'wrong-time', intent: 'details', when: { all: [{ has: 'said.slots.time' }, { ne: ['said.slots.time', '15:00'] }] }, say: ['lea-invite-no'], miss: ['confirm-plan'], status: 'retry', samples: ['Oui, à 16 h.'] },
        { id: 'accept', intent: ['details', 'yes'], say: ['lea-soon'], credit: ['confirm-plan'], next: 'r1-direction', samples: ['ouais ça marche, à toute'] },
        { id: 'refuse', intent: 'no', feedback: 'fb-refuse', samples: ['Non, désolé, je peux pas.'] },
      ],
      hints: [
        { id: 'r1-accept-1', level: 1, zh: '先用一个词答应，再说待会儿见。' },
        { id: 'r1-accept-2', level: 2, zh: '开头可以用 Oui 或 D’accord。', fr: 'D’accord…' },
        { id: 'r1-accept-3', level: 3, zh: '好，待会儿见！', fr: 'Oui, à tout à l’heure !', full: true },
      ],
    },
    {
      id: 'r1-direction', act: 2, round: 1, zh: '选择方向', task: '现在是 14 h 40，你在 Gare。看站牌，选择 6 路车的方向。',
      fields: [
        { id: 'direction', zh: '乘车方向', on: 'map', options: [{ value: 'mairie', fr: 'Direction Mairie', zh: '开往市政厅' }, { value: 'universite', fr: 'Direction Université', zh: '开往大学' }] },
      ],
      checks: [{ id: 'direction', when: { eq: ['draft.direction', 'universite'] }, goal: 'pick-direction' }],
      rules: [
        { id: 'ok', form: true, when: { ok: ['direction'] }, set: { direction: 'universite' }, next: 'r1-ride-parc' },
        { id: 'wrong-way', form: true, status: 'retry', set: { direction: 'mairie' }, feedback: 'fb-wrong-way', next: 'r1-wrong-way' },
      ],
      hints: [
        { id: 'r1-direction-1', level: 1, zh: '在站牌上找到 Musée，看它在哪个方向上。' },
        { id: 'r1-direction-2', level: 2, zh: 'Gare、Parc、Musée、Marché、Université 在同一个方向上。', full: true },
      ],
    },
    {
      id: 'r1-wrong-way', act: 2, round: 1, zh: '确认方向', task: '问司机这辆车去不去博物馆。',
      talk: {
        to: 'driver', register: 'vous', listen: ['again', 'ask-bus', 'ask-mairie'],
        choices: [
          { id: 'ask-musee', fr: 'Ce bus va au musée ?', zh: '这辆车去博物馆吗？' },
          { id: 'ask-line', fr: 'C’est bien le bus pour le musée ?', zh: '这是去博物馆的车吗？' },
        ],
      },
      options: [{ id: 'step-off', zh: '不问，回到站牌', set: { direction: null }, next: 'r1-direction' }],
      rules: [
        { id: 'asked-mairie', intent: 'ask-bus', when: { eq: ['said.slots.place', 'mairie'] }, say: ['driver-mairie'], credit: ['ask-bus'], set: { direction: null }, next: 'r1-direction', samples: ['Vous allez à la mairie ?'] },
        { id: 'asked', intent: ['ask-bus', 'ask-mairie', 'again'], say: ['driver-no'], credit: ['ask-bus'], set: { direction: null }, next: 'r1-direction', samples: ['bonjour, vous allez au musee ?', 'Le musée, s’il vous plaît ?'] },
      ],
      hints: [
        { id: 'r1-wrong-way-1', level: 1, zh: '用 aller 问目的地。', fr: 'Ce bus va… ?' },
        { id: 'r1-wrong-way-2', level: 2, zh: '这辆车去博物馆吗？', fr: 'Ce bus va au musée ?', full: true },
      ],
    },
    {
      id: 'r1-ride-parc', act: 2, round: 1, zh: '上车', task: '听报站。准备好后开到下一站。',
      enter: { set: { onBus: true } },
      lines: ['stop-parc'],
      options: [{ id: 'advance', zh: '开到 Parc', set: { at: 'parc', now: '14:45' }, next: 'r1-change' }],
    },
    {
      id: 'r1-change', act: 3, round: 1, zh: '新的语音', task: '公交停在 Parc。听新语音，更新约会卡，选好下车站。',
      enter: { set: { meetPlace: 'marche' } },
      lines: ['lea-change'],
      fields: [
        { id: 'place', zh: '见面地点', options: PLACES },
        { id: 'time', zh: '见面时间', options: times('14:55', '15:00', '15:10') },
        { id: 'stop', zh: '下车站', on: 'map', options: STOPS },
      ],
      checks: [
        { id: 'place', when: { eq: ['draft.place', 'marche'] }, goal: 'hear-change', line: 'lea-change', onMiss: 'fb-place' },
        { id: 'time', when: { eq: ['draft.time', '15:00'] }, goal: 'hear-kept', line: 'lea-change', onMiss: 'fb-two-clocks' },
        { id: 'stop', when: { in: ['derived.line.plan', ['direct', 'walk']] }, goal: 'pick-stop', onMiss: 'fb-stop' },
      ],
      rules: [
        { id: 'ok', form: true, when: { all: [{ ok: ['place', 'time'] }, { eq: ['derived.line.plan', 'direct'] }] }, set: { cardPlace: 'marche', cardTime: '15:00', stop: { ref: 'draft.stop' } }, feedback: 'fb-change-ok', next: 'r1-moment' },
        { id: 'ok-walk', form: true, when: { all: [{ ok: ['place', 'time'] }, { eq: ['derived.line.plan', 'walk'] }] }, set: { cardPlace: 'marche', cardTime: '15:00', stop: { ref: 'draft.stop' } }, feedback: ['fb-change-ok', 'fb-walk'], next: 'r1-walk-plan' },
        ...clarifying({ yesPlace: 'lea-yes-marche', noPlace: 'lea-no-marche', yesTime: 'lea-yes-three', noTime: 'lea-no-three', simple: 'lea-change-simple' }),
      ],
      talk: {
        to: 'lea', register: 'tu', listen: ASKING,
        choices: [
          { id: 'ask-place', fr: 'Tu veux dire le marché, c’est ça ?', zh: '你是说市场，对吗？' },
          { id: 'ask-time', fr: 'C’est toujours à 15 h ?', zh: '还是 15 点吗？' },
          { id: 'ask-old', fr: 'Au musée, c’est ça ?', zh: '在博物馆，对吗？' },
          { id: 'ask-other-time', fr: 'À 15 h 10, c’est ça ?', zh: '15 点 10 分，对吗？' },
          { id: 'ask-again', fr: 'Tu peux répéter plus lentement ?', zh: '你能慢一点再说一遍吗？' },
        ],
      },
      hints: [
        { id: 'r1-change-1', level: 1, for: ['place'], zh: '只听前半句，先找新的地点。', replay: ['lea-change#place-new', 'lea-change#place-old'] },
        { id: 'r1-change-2', level: 2, for: ['place'], zh: 'le marché 是市场，le musée 是博物馆。pas 后面是被否定的地点。' },
        { id: 'r1-change-3', level: 3, for: ['time'], zh: 'toujours 表示没有改变。原来约的是 15 h。', replay: ['lea-change#same-time'] },
        { id: 'r1-change-4', level: 4, zh: '改了，我们在市场门口见，不在博物馆门口。还是三点。', fr: 'Finalement, on se retrouve devant le marché, pas devant le musée. Toujours à trois heures !', full: true },
      ],
    },
    {
      id: 'r1-walk-plan', act: 3, round: 1, zh: '下车后步行', task: '可以在 Musée 下车走过去，也可以多坐一站。',
      options: [
        { id: 'walk', zh: '在 Musée 下车，步行 8 分钟', next: 'r1-moment' },
        { id: 'ride-on', zh: '多坐一站，到 Marché', set: { stop: 'marche' }, next: 'r1-moment' },
      ],
    },
    {
      id: 'r1-moment', act: 4, round: 1, zh: '什么时候回复', task: '现在回消息，或者到站以后再回。',
      options: [
        { id: 'reply-now', zh: '现在回消息', next: 'r1-reply' },
        { id: 'ride-first', zh: '先坐车', next: 'r1-ride-musee' },
      ],
    },
    {
      id: 'r1-reply', act: 4, round: 1, zh: '回复 Léa', task: '用自己的话回复，让朋友知道你记下了新的约定。',
      lines: [{ line: 'lea-ok-for-you', when: { eq: ['story.waited', true] } }],
      talk: {
        to: 'lea', register: 'tu', listen: [...ASKING, 'details', 'yes', 'thanks', 'no'],
        choices: [
          { id: 'full', fr: 'D’accord, à 15 h devant le marché !', zh: '好，15 点市场门口见！' },
          { id: 'short', fr: 'OK, j’y serai à trois heures.', zh: '好，我三点到。' },
          { id: 'ask', fr: 'Tu veux dire le marché, c’est ça ?', zh: '你是说市场，对吗？' },
        ],
      },
      rules: [
        ...clarifying({ yesPlace: 'lea-yes-marche', noPlace: 'lea-no-marche', yesTime: 'lea-yes-three', noTime: 'lea-no-three', simple: 'lea-change-simple', asks: ['Tu parles du musée ?', 'Devant le marché, tu veux dire ?', 'À quatre heures, c’est ça ?', 'Toujours à trois heures ?'] }),
        ...confirming({
          noPlace: 'lea-no-marche', noTime: 'lea-no-three', whatTime: 'lea-what-time', ok: 'lea-good', next: 'r1-where', set: { replied: true },
          elsewhere: 'D’accord, à 15 h devant le musée.', early: ['J’y serai un peu avant, à 14 h 55.'], nice: ['d accord a 15h devant le marche', 'Ça marche, on se voit à trois heures !', 'Pas de problème, 15 heures au marché.'],
        }),
      ],
      hints: [
        { id: 'r1-reply-1', level: 1, zh: '先答应，再说时间，也可以加上地点。', fr: 'D’accord…' },
        { id: 'r1-reply-2', level: 2, zh: '不确定时间时可以反问。', fr: 'À quelle heure… ?' },
        { id: 'r1-reply-3', level: 3, zh: '好，15 点市场门口见！', fr: 'D’accord, à 15 h devant le marché !', full: true },
      ],
    },
    {
      id: 'r1-where', act: 4, round: 1, zh: '你在哪儿', task: '按图上的位置回答 Léa。',
      lines: ['lea-where'],
      talk: {
        to: 'lea', register: 'tu', listen: ['again', 'just-pardon', 'here-now', 'here-bus'],
        choices: [
          { id: 'bus', fr: 'Je suis encore dans le bus.', zh: '我还在公交车上。' },
          { id: 'here', fr: 'Je viens d’arriver.', zh: '我刚到。' },
        ],
      },
      rules: [
        { id: 'riding', intent: 'here-bus', when: { eq: ['story.onBus', true] }, say: ['lea-see-you'], credit: ['say-where'], next: 'r1-ride-musee', samples: ['j’suis dans le bus', 'J’arrive bientôt, je suis en route.'] },
        { id: 'arrived', intent: 'here-now', when: { eq: ['story.onBus', false] }, say: ['lea-i-see-you'], credit: ['say-where'], next: 'r1-done', samples: ['Je suis devant l’entrée.', 'je suis là !'] },
        { id: 'not-yet', intent: 'here-now', say: ['lea-not-here'], feedback: 'fb-still-riding', status: 'retry', miss: ['say-where'] },
        { id: 'already', intent: 'here-bus', say: ['lea-still-bus'], feedback: 'fb-already-there', status: 'retry', miss: ['say-where'] },
        { id: 'again', intent: ['again', 'just-pardon'], say: ['lea-where'], credit: ['ask-clarify'], samples: ['Pardon ?'] },
      ],
      hints: [
        { id: 'r1-where-1', level: 1, zh: '看图：你在车上，还是已经下车？' },
        { id: 'r1-where-2', level: 2, zh: '在车上用 dans le bus，刚到用 venir d’arriver。', fr: 'Je suis… / Je viens…' },
        { id: 'r1-where-3', level: 3, when: { eq: ['story.onBus', true] }, zh: '我还在公交车上。', fr: 'Je suis encore dans le bus.', full: true },
        { id: 'r1-where-4', level: 3, when: { eq: ['story.onBus', false] }, zh: '我刚到。', fr: 'Je viens d’arriver.', full: true },
      ],
    },
    {
      id: 'r1-ride-musee', act: 4, round: 1, zh: '继续坐车', task: '听报站。准备好后开到下一站。',
      lines: ['stop-musee'],
      options: [{ id: 'advance', zh: '开到 Musée', set: { at: 'musee', now: '14:50' }, next: 'r1-at-musee' }],
    },
    {
      id: 'r1-at-musee', act: 4, round: 1, zh: '到达 Musée', task: '14 h 50，车停在 Musée。下车，还是继续坐？',
      options: [
        { id: 'get-off', zh: '下车', set: { onBus: false }, next: [{ when: { eq: ['story.stop', 'musee'] }, to: 'r1-walking' }, { to: 'r1-off-early' }] },
        { id: 'stay', zh: '继续坐车', next: 'r1-ride-marche' },
      ],
    },
    {
      id: 'r1-off-early', act: 4, round: 1, zh: '提前下车', task: '见面地点在市场。可以回到车上，也可以步行 8 分钟过去。',
      options: [
        { id: 'back-on', zh: '回到下车前', set: { onBus: true }, next: 'r1-at-musee' },
        { id: 'walk', zh: '步行到 Marché', next: 'r1-walking' },
      ],
    },
    {
      id: 'r1-walking', act: 4, round: 1, zh: '步行', task: '从 Musée 走到 Marché，需要 8 分钟。',
      options: [{ id: 'arrive', zh: '走到市场门口', set: { at: 'marche', now: '14:58' }, feedback: 'fb-early', next: 'r1-arrived' }],
    },
    {
      id: 'r1-ride-marche', act: 4, round: 1, zh: '继续坐车', task: '听报站。准备好后开到下一站。',
      lines: ['stop-marche'],
      options: [{ id: 'advance', zh: '开到 Marché', set: { at: 'marche', now: '14:55' }, next: 'r1-at-marche' }],
    },
    {
      id: 'r1-at-marche', act: 4, round: 1, zh: '到达 Marché', task: '14 h 55，车停在 Marché。下车，还是继续坐？',
      options: [
        { id: 'get-off', zh: '下车', set: { onBus: false }, credit: ['pick-stop'], feedback: 'fb-early', next: 'r1-arrived' },
        { id: 'stay', zh: '继续坐车', set: { at: 'universite', now: '15:00' }, status: 'retry', feedback: 'fb-missed-stop', next: 'r1-missed' },
      ],
    },
    {
      id: 'r1-missed', act: 4, round: 1, zh: '坐过了站', task: '车到了 Université，已经 15 h。',
      lines: ['stop-universite'],
      options: [{ id: 'ride-again', zh: '从 Parc 重新坐一次', set: { at: 'parc', now: '14:45', onBus: true }, next: 'r1-ride-musee' }],
    },
    {
      id: 'r1-arrived', act: 4, round: 1, zh: '到了市场门口', task: '离 15 h 还有几分钟。',
      options: [
        { id: 'wait', zh: '等 Léa', when: { eq: ['story.replied', false] }, set: { waited: true }, next: 'r1-reply' },
        { id: 'message', zh: '给 Léa 发消息', when: { eq: ['story.replied', false] }, next: 'r1-reply' },
        { id: 'meet', zh: '和 Léa 见面', when: { eq: ['story.replied', true] }, next: 'r1-done' },
      ],
    },
    {
      id: 'r1-done', act: 5, round: 1, zh: '第一轮完成', task: '接着练习只改时间的情况，或者到此结束。',
      options: [
        { id: 'next-round', zh: '下一轮：只改时间', next: 'r2-change' },
        { id: 'finish', zh: '结束', next: 'end:one-round' },
      ],
    },

    {
      id: 'r2-change', act: 5, round: 2, zh: '只改时间', task: '回到原来的约定。听新语音，更新约会卡，选好下车站。',
      enter: { set: { now: '14:45', at: 'parc', onBus: true, direction: 'universite', meetPlace: 'musee', meetTime: '15:10', cardPlace: 'musee', cardTime: '15:00', stop: null, replied: false, waited: false } },
      lines: ['lea-invite', 'lea-late'],
      fields: [
        { id: 'place', zh: '见面地点', options: PLACES },
        { id: 'time', zh: '见面时间', options: times('14:50', '15:00', '15:10') },
        { id: 'stop', zh: '下车站', on: 'map', options: STOPS },
      ],
      checks: [
        { id: 'place', when: { eq: ['draft.place', 'musee'] }, goal: 'hear-kept', line: 'lea-late', onMiss: 'fb-late-place' },
        { id: 'time', when: { eq: ['draft.time', '15:10'] }, goal: 'hear-late', line: 'lea-late', onMiss: 'fb-late-time' },
        { id: 'stop', when: { in: ['derived.line.plan', ['direct', 'walk']] }, goal: 'pick-stop', onMiss: 'fb-stop' },
      ],
      rules: [
        { id: 'ok', form: true, when: { ok: ['place', 'time', 'stop'] }, set: { cardPlace: 'musee', cardTime: '15:10', stop: { ref: 'draft.stop' } }, feedback: 'fb-late-ok', next: 'r2-reply' },
        ...clarifying({ yesPlace: 'lea-yes-musee', noPlace: 'lea-no-musee', yesTime: 'lea-yes-ten', noTime: 'lea-no-ten', simple: 'lea-late-simple' }),
      ],
      talk: {
        to: 'lea', register: 'tu', listen: ASKING,
        choices: [
          { id: 'ask-place', fr: 'Toujours devant le musée ?', zh: '还是博物馆门口吗？' },
          { id: 'ask-time', fr: 'À 15 h 10, c’est ça ?', zh: '15 点 10 分，对吗？' },
          { id: 'ask-marche', fr: 'Devant le marché, c’est ça ?', zh: '在市场门口，对吗？' },
          { id: 'ask-old-time', fr: 'Toujours à 15 h ?', zh: '还是 15 点吗？' },
          { id: 'ask-again', fr: 'Tu peux répéter, s’il te plaît ?', zh: '你能再说一遍吗？' },
        ],
      },
      hints: [
        { id: 'r2-change-1', level: 1, zh: '听两个数字：晚多久，几点见。', replay: ['lea-late'] },
        { id: 'r2-change-2', level: 2, zh: 'dix minutes de retard 是晚到十分钟。没有提到新的地点。' },
        { id: 'r2-change-3', level: 3, zh: '我会晚到十分钟。我们三点十分见？', fr: 'Je vais avoir dix minutes de retard. On se voit à trois heures dix ?', full: true },
      ],
    },
    {
      id: 'r2-reply', act: 5, round: 2, zh: '回复 Léa', task: '回复朋友，让对方知道你记下了新的时间。',
      talk: {
        to: 'lea', register: 'tu', listen: [...ASKING, 'details', 'yes', 'thanks', 'no'],
        choices: [
          { id: 'full', fr: 'Pas de souci, à 15 h 10 devant le musée.', zh: '没关系，15 点 10 分博物馆门口见。' },
          { id: 'short', fr: 'D’accord, à trois heures dix !', zh: '好，三点十分见！' },
        ],
      },
      rules: [
        ...clarifying({ yesPlace: 'lea-yes-musee', noPlace: 'lea-no-musee', yesTime: 'lea-yes-ten', noTime: 'lea-no-ten', simple: 'lea-late-simple', asks: ['Au marché, c’est ça ?', 'C’est toujours devant le musée ?', 'À 15 h, c’est ça ?', 'Tu as dit trois heures dix ?'] }),
        ...confirming({ noPlace: 'lea-no-musee', noTime: 'lea-no-ten', whatTime: 'lea-what-time', ok: 'lea-thanks', next: 'r2-done', set: { replied: true }, elsewhere: 'D’accord, à 15 h 10 devant le marché.', early: ['J’y serai à 15 h.'], nice: ['pas grave, à 15h10 !', 'Pas de problème, on se voit à 15 h 10.'] }),
      ],
      hints: [
        { id: 'r2-reply-1', level: 1, zh: '先说没关系，再重复新的时间。', fr: 'Pas de souci…' },
        { id: 'r2-reply-2', level: 2, zh: '没关系，15 点 10 分博物馆门口见。', fr: 'Pas de souci, à 15 h 10 devant le musée.', full: true },
      ],
    },
    {
      id: 'r2-done', act: 5, round: 2, zh: '第二轮完成', task: '接着练习自己晚到的情况，或者到此结束。',
      options: [
        { id: 'next-round', zh: '下一轮：自己会晚到', next: 'r3-decide' },
        { id: 'finish', zh: '结束', next: 'end:two-rounds' },
      ],
    },

    {
      id: 'r3-decide', act: 5, round: 3, zh: '你会晚到', task: '约定是 15 h，博物馆门口。你赶不上了，先决定推迟多久、是否说明原因。',
      enter: { set: { now: '14:45', at: 'parc', onBus: true, direction: 'universite', meetPlace: 'musee', meetTime: '15:00', cardPlace: 'musee', cardTime: '15:00', stop: 'musee', replied: false, waited: false, delay: null, reason: null } },
      lines: ['lea-invite'],
      fields: [
        { id: 'delay', zh: '推迟多久', options: [{ value: 5, zh: '5 分钟' }, { value: 10, zh: '10 分钟' }, { value: 15, zh: '15 分钟' }, { value: 20, zh: '20 分钟' }] },
        { id: 'reason', zh: '原因', options: [{ value: 'bus', fr: 'Mon bus a du retard.', zh: '公交车晚点。' }, { value: 'cours', fr: 'Mon cours n’est pas encore fini.', zh: '课还没有结束。' }, { value: 'none', zh: '不说明' }] },
      ],
      rules: [{ id: 'decided', form: true, set: { delay: { ref: 'draft.delay' }, reason: { ref: 'draft.reason' } }, next: 'r3-tell' }],
    },
    {
      id: 'r3-tell', act: 5, round: 3, zh: '告诉 Léa', task: '告诉 Léa 你会晚到 {story.delay} 分钟。可以先道歉，再说新的时间。',
      talk: {
        to: 'lea', register: 'tu', listen: ['late-minutes', 'late-time', 'late-only'],
        choices: [
          { id: 'minutes', fr: 'Excuse-moi, je vais avoir {story.delay|nombre} minutes de retard.', zh: '不好意思，我会晚到 {story.delay} 分钟。' },
          { id: 'bus', when: { eq: ['story.reason', 'bus'] }, fr: 'Pardon, mon bus a du retard. On se voit à {derived.line.delayed|heureDite} ?', zh: '抱歉，公交车晚点。我们 {derived.line.delayed} 见？' },
          { id: 'only', fr: 'Pardon, je suis en retard.', zh: '抱歉，我迟到了。' },
        ],
      },
      rules: [
        { id: 'minutes', intent: 'late-minutes', confirm: 'lea-so-minutes', confirmWhen: { ne: ['said.slots.minutes', { ref: 'story.delay' }] }, set: { delay: { ref: 'said.slots.minutes' }, meetTime: { later: ['15:00', { ref: 'said.slots.minutes' }] }, cardTime: { later: ['15:00', { ref: 'said.slots.minutes' }] } }, credit: ['tell-late', { goal: 'say-sorry', when: { has: 'said.cues.sorry' } }], next: 'r3-confirm', samples: ['desole je vais avoir 10 minutes de retard', 'J’aurai un quart d’heure de retard.'] },
        { id: 'not-late', intent: 'late-time', when: { lte: ['said.slots.time', '15:00'] }, feedback: 'fb-not-late', status: 'retry', miss: ['tell-late'], samples: ['J’arrive à 15 h.'] },
        { id: 'time', intent: 'late-time', confirm: 'lea-so-time', confirmWhen: { ne: ['said.slots.time', { later: ['15:00', { ref: 'story.delay' }] }] }, set: { meetTime: { ref: 'said.slots.time' }, cardTime: { ref: 'said.slots.time' } }, credit: ['tell-late', { goal: 'say-sorry', when: { has: 'said.cues.sorry' } }], next: 'r3-confirm', samples: ['Désolée, le bus est en retard. On se voit à 15 h 10 ?', 'On peut se voir à trois heures et quart ?'] },
        { id: 'only', intent: 'late-only', say: ['lea-you-arrive'], status: 'missing', feedback: 'fb-how-late', credit: [{ goal: 'say-sorry', when: { has: 'said.cues.sorry' } }], samples: ['Je vais être en retard.'] },
      ],
      hints: [
        { id: 'r3-tell-1', level: 1, zh: '三件事：道歉，晚多久，新的时间。说清后两件中的一件即可。' },
        { id: 'r3-tell-2', level: 2, zh: '开头和句型。', fr: 'Excuse-moi, je vais avoir… minutes de retard.' },
        { id: 'r3-tell-3', level: 3, zh: '不好意思，我会晚到 {story.delay} 分钟。', fr: 'Excuse-moi, je vais avoir {story.delay|nombre} minutes de retard.', full: true },
      ],
    },
    {
      id: 'r3-confirm', act: 5, round: 3, zh: '确认新的时间', task: '听 Léa 说的时间对不对，然后确认。',
      lines: ['lea-no-worries'],
      talk: {
        to: 'lea', register: 'tu', listen: ['again', 'just-pardon', 'details', 'yes', 'thanks', 'no'],
        choices: [
          { id: 'yes', fr: 'Oui, parfait. Merci !', zh: '对，正好。谢谢！' },
          { id: 'again', fr: 'Pardon, tu peux répéter ?', zh: '抱歉，你能再说一遍吗？' },
        ],
      },
      rules: [
        { id: 'again', intent: ['again', 'just-pardon'], say: ['lea-again-time'], credit: ['ask-clarify'] },
        { id: 'wrong-time', intent: 'details', when: { all: [{ has: 'said.slots.time' }, { ne: ['said.slots.time', { ref: 'story.meetTime' }] }] }, say: ['lea-again-time'], miss: ['confirm-plan'], status: 'retry', samples: ['D’accord, à 16 h.'] },
        { id: 'ok', intent: ['details', 'yes', 'thanks'], say: ['lea-bye'], set: { replied: true }, credit: ['confirm-plan'], next: 'end:done', samples: ['C’est noté, merci !'] },
        { id: 'refuse', intent: 'no', say: ['lea-you-arrive'], set: { meetTime: '15:00', cardTime: '15:00' }, next: 'r3-tell', samples: ['Non, pas à cette heure-là.'] },
      ],
      hints: [
        { id: 'r3-confirm-1', level: 1, zh: '时间对就肯定，再道谢。', fr: 'Oui…' },
        { id: 'r3-confirm-2', level: 2, zh: '对，正好。谢谢！', fr: 'Oui, parfait. Merci !', full: true },
      ],
    },

    {
      id: 'xc-change', act: 3, round: 4, zh: '电影院门口见', task: '听新语音，更新约会卡。',
      lines: ['cinema-invite', 'cinema-change'],
      fields: [
        { id: 'place', zh: '见面地点', options: [{ value: 'cafe', fr: 'le café', zh: '咖啡馆' }, { value: 'cinema', fr: 'le cinéma', zh: '电影院' }, { value: 'gare', fr: 'la gare', zh: '火车站' }] },
        { id: 'time', zh: '见面时间', options: times('20:00', '20:15', '20:30') },
      ],
      checks: [
        { id: 'place', when: { eq: ['draft.place', 'cinema'] }, goal: 'hear-kept', line: 'cinema-change', onMiss: 'fb-cinema-place' },
        { id: 'time', when: { eq: ['draft.time', '20:15'] }, goal: 'hear-change', line: 'cinema-change', onMiss: 'fb-cinema-time' },
      ],
      rules: [
        { id: 'ok', form: true, when: { ok: ['place', 'time'] }, set: { cardPlace: 'cinema', cardTime: '20:15' }, next: 'xc-reply' },
        ...clarifying({ yesPlace: 'cinema-yes-place', noPlace: 'cinema-no-place', yesTime: 'cinema-yes-time', noTime: 'cinema-no-time', simple: 'cinema-simple' }),
      ],
      talk: {
        to: 'lea', register: 'tu', listen: ASKING,
        choices: [
          { id: 'ask-time', fr: 'À 20 h 15, c’est ça ?', zh: '20 点 15 分，对吗？' },
          { id: 'ask-film', fr: 'À 20 h 30, c’est ça ?', zh: '20 点 30 分，对吗？' },
          { id: 'ask-place', fr: 'Toujours devant le cinéma ?', zh: '还是电影院门口吗？' },
          { id: 'ask-cafe', fr: 'Au café, c’est ça ?', zh: '在咖啡馆，对吗？' },
        ],
      },
      hints: [
        { id: 'xc-change-1', level: 1, zh: '语音里有两个时间，一个是电影开始，一个是见面。', replay: ['cinema-change#cinema-time'] },
        { id: 'xc-change-2', level: 2, zh: 'huit heures et quart 是 20 h 15。' },
        { id: 'xc-change-3', level: 3, zh: '我们改到八点一刻见，还是在电影院门口。', fr: 'On se voit plutôt à huit heures et quart, toujours devant le cinéma !', full: true },
      ],
    },
    {
      id: 'xc-reply', act: 4, round: 4, zh: '回复 Léa', task: '用自己的话确认新的安排。',
      talk: { to: 'lea', register: 'tu', listen: [...ASKING, 'details', 'yes', 'thanks', 'no'], choices: [{ id: 'ok', fr: 'D’accord, à 20 h 15 devant le cinéma !', zh: '好，20 点 15 分电影院门口见！' }] },
      rules: [
        ...clarifying({ yesPlace: 'cinema-yes-place', noPlace: 'cinema-no-place', yesTime: 'cinema-yes-time', noTime: 'cinema-no-time', simple: 'cinema-simple', asks: ['Au café, c’est ça ?', 'Toujours devant le cinéma ?', 'À huit heures et demie, c’est ça ?', 'À huit heures et quart, c’est ça ?'] }),
        ...confirming({ noPlace: 'cinema-no-place', noTime: 'cinema-no-time', whatTime: 'lea-what-time', ok: 'lea-good', next: 'end:done', set: { replied: true }, elsewhere: 'D’accord, au café à 20 h 15.', early: ['J’y serai à huit heures.'], nice: ['ok, huit heures et quart !'] }),
      ],
      hints: [
        { id: 'xc-reply-1', level: 1, zh: '答应，再重复时间。', fr: 'D’accord, à…' },
        { id: 'xc-reply-2', level: 2, zh: '好，20 点 15 分电影院门口见！', fr: 'D’accord, à 20 h 15 devant le cinéma !', full: true },
      ],
    },
    {
      id: 'xk-change', act: 3, round: 5, zh: '改到咖啡馆', task: '听新语音，更新约会卡。',
      lines: ['cafe-invite', 'cafe-change'],
      fields: [
        { id: 'place', zh: '见面地点', options: [{ value: 'cafe', fr: 'le café', zh: '咖啡馆' }, { value: 'cinema', fr: 'le cinéma', zh: '电影院' }, { value: 'gare', fr: 'la gare', zh: '火车站' }] },
        { id: 'time', zh: '见面时间', options: times('17:45', '18:00', '18:15') },
      ],
      checks: [
        { id: 'place', when: { eq: ['draft.place', 'cafe'] }, goal: 'hear-change', line: 'cafe-change', onMiss: 'fb-cafe-place' },
        { id: 'time', when: { eq: ['draft.time', '18:00'] }, goal: 'hear-kept', line: 'cafe-change', onMiss: 'fb-cafe-time' },
      ],
      rules: [
        { id: 'ok', form: true, when: { ok: ['place', 'time'] }, set: { cardPlace: 'cafe', cardTime: '18:00' }, next: 'xk-reply' },
        ...clarifying({ yesPlace: 'cafe-yes-place', noPlace: 'cafe-no-place', yesTime: 'cafe-yes-time', noTime: 'cafe-no-time', simple: 'cafe-simple' }),
      ],
      talk: {
        to: 'lea', register: 'tu', listen: ASKING,
        choices: [
          { id: 'ask-place', fr: 'Au café, c’est ça ?', zh: '在咖啡馆，对吗？' },
          { id: 'ask-gare', fr: 'Devant la gare, c’est ça ?', zh: '在火车站门口，对吗？' },
          { id: 'ask-time', fr: 'Toujours à 18 h ?', zh: '还是 18 点吗？' },
          { id: 'ask-late', fr: 'À 18 h 15, c’est ça ?', zh: '18 点 15 分，对吗？' },
        ],
      },
      hints: [
        { id: 'xk-change-1', level: 1, zh: '先听哪个地点被否定，再听新的地点。', replay: ['cafe-change#cafe-rain', 'cafe-change#cafe-place'] },
        { id: 'xk-change-2', level: 2, zh: 'même heure 是时间不变。', replay: ['cafe-change#cafe-time'] },
        { id: 'xk-change-3', level: 3, zh: '不在火车站门口，改在旁边的咖啡馆见，时间不变。', fr: 'On se retrouve plutôt au café, juste à côté. Même heure !', full: true },
      ],
    },
    {
      id: 'xk-reply', act: 4, round: 5, zh: '回复 Léa', task: '用自己的话确认新的安排。',
      talk: { to: 'lea', register: 'tu', listen: [...ASKING, 'details', 'yes', 'thanks', 'no'], choices: [{ id: 'ok', fr: 'D’accord, on se retrouve au café à 18 h !', zh: '好，18 点咖啡馆见！' }] },
      rules: [
        ...clarifying({ yesPlace: 'cafe-yes-place', noPlace: 'cafe-no-place', yesTime: 'cafe-yes-time', noTime: 'cafe-no-time', simple: 'cafe-simple', asks: ['Devant la gare, c’est ça ?', 'Au café, tu veux dire ?', 'À sept heures, c’est ça ?', 'Toujours à six heures ?'] }),
        ...confirming({ noPlace: 'cafe-no-place', noTime: 'cafe-no-time', whatTime: 'lea-what-time', ok: 'lea-good', next: 'end:done', set: { replied: true }, elsewhere: 'D’accord, devant la gare à 18 h.', early: ['J’y serai à 17 h 45.'], nice: ['ok, six heures au café'] }),
      ],
      hints: [
        { id: 'xk-reply-1', level: 1, zh: '答应，再重复时间和地点。', fr: 'D’accord, on se retrouve…' },
        { id: 'xk-reply-2', level: 2, zh: '好，18 点咖啡馆见！', fr: 'D’accord, on se retrouve au café à 18 h !', full: true },
      ],
    },
  ],

  endings: [
    { id: 'one-round', kind: 'success', zh: '你听懂了朋友改的地点，按时到了市场门口。' },
    { id: 'two-rounds', kind: 'success', zh: '改地点和改时间，你都听懂并回复了。' },
    { id: 'done', kind: 'success', zh: '你确认了新的约定。' },
  ],

  activities: [
    { skill: 'vocab', zh: '车站和地点的名称', steps: ['r1-direction'] },
    { skill: 'listen', zh: '听朋友改约的语音', steps: ['r1-change', 'r2-change'] },
    { skill: 'grammar', zh: 'finalement、pas devant、toujours', steps: ['r1-change'] },
    { skill: 'read', zh: '读邀约消息和站牌', steps: ['r1-invite', 'r1-direction'] },
    { skill: 'speak', zh: '回答 Tu es où ?', steps: ['r1-where', 'r3-tell'], voice: true },
    { skill: 'write', zh: '给朋友回一条确认消息', steps: ['r1-reply', 'r2-reply'] },
  ],

  solutions: [
    { id: 'direct', zh: '在 Marché 下车，到站后回复', entry: 'main', moves: [
      { edit: { place: 'musee', time: '15:00' } }, { submit: true }, { say: 'Oui, à tout à l’heure !' }, { edit: { direction: 'universite' } }, { submit: true }, { option: 'advance' },
      { edit: { place: 'marche', time: '15:00', stop: 'marche' } }, { submit: true }, { option: 'ride-first' }, { option: 'advance' }, { option: 'stay' }, { option: 'advance' }, { option: 'get-off' },
      { option: 'message' }, { say: 'D’accord, à 15 h devant le marché !' }, { say: 'Je viens d’arriver.' }, { option: 'finish' },
    ], ending: 'one-round' },
    { id: 'walk', zh: '在 Musée 下车步行，车上先回复', entry: 'main', moves: [
      { edit: { place: 'musee', time: '15:00' } }, { submit: true }, { say: 'D’accord !' }, { edit: { direction: 'universite' } }, { submit: true }, { option: 'advance' },
      { edit: { time: '15:00', place: 'marche', stop: 'musee' } }, { submit: true }, { option: 'walk' }, { option: 'reply-now' }, { say: 'OK, j’y serai à trois heures.' }, { say: 'Je suis encore dans le bus.' },
      { option: 'advance' }, { option: 'get-off' }, { option: 'arrive' }, { option: 'meet' }, { option: 'next-round' },
      { edit: { place: 'musee', time: '15:10', stop: 'musee' } }, { submit: true }, { say: 'Pas de souci, à 15 h 10 devant le musée.' }, { option: 'next-round' },
      { edit: { delay: 15, reason: 'bus' } }, { submit: true }, { say: 'Excuse-moi, j’aurai un quart d’heure de retard.' }, { say: 'Oui, parfait. Merci !' },
    ], ending: 'done' },
    { id: 'time-only', zh: '只改时间', entry: 'round-2', moves: [{ edit: { place: 'musee', time: '15:10', stop: 'musee' } }, { submit: true }, { say: 'D’accord, à trois heures dix !' }, { option: 'finish' }], ending: 'two-rounds' },
    { id: 'late', zh: '自己晚到', entry: 'round-3', moves: [{ edit: { delay: 10, reason: 'none' } }, { submit: true }, { say: 'Désolé, on se voit à 15 h 10 ?' }, { say: 'Oui, merci.' }], ending: 'done' },
    { id: 'cinema', zh: '电影院', entry: 'x-cinema', moves: [{ edit: { place: 'cinema', time: '20:15' } }, { submit: true }, { say: 'D’accord, à huit heures et quart.' }], ending: 'done' },
    { id: 'cafe', zh: '咖啡馆', entry: 'x-cafe', moves: [{ edit: { place: 'cafe', time: '18:00' } }, { submit: true }, { say: 'Ça marche, à 18 h au café.' }], ending: 'done' },
  ],
});
