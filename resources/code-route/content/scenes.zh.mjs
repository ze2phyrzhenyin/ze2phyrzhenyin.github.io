export const ui = { and: '和 ', play: '播放', pause: '暂停', timeline: '时间', view: '视角', views: { oblique: '斜看', plan: '俯视', driver: '驾驶座' } };
export const scenes = {
  prio: {
    title: '路口的先后',
    controls: {
      sign: { label: '蓝车前面的牌子', options: { none: '没有牌子', AB1: '右侧优先路口', AB4: 'STOP', AB3a: '让行', AB2: '这个路口你优先', AB6: '优先路' } },
      turn: { label: '蓝车方向', options: { s: '直行', l: '左转', r: '右转' } },
      extra: { label: '其他来车', options: { none: '没有', facing: '对面来车要左转', four: '四面都来车', urgent: '救护车' } },
    },
    labels: { wave: '你示意 C 车先走',  me: '你', A: 'A 车', B: 'B 车', C: 'C 车', U: '救护车' },
    read: { free: '{x}：不用让', wait_right: '{x}：让右边来的{y}', wait_stop: '{x}：停稳，再让{y}', wait_yield: '{x}：让{y}', wait_left: '{x}：左转让对面的{y}', wait_urgent: '{x}：给{y}让路', wait_tram: '{x}：让有轨电车', blocked: '谁也没有优先。你示意左边的 C 车先走', wait_park: '{x}：从停车场出来，让{y}' },
  },
  gauche: {
    title: '对面也左转',
    controls: { style: { label: '地面', options: { fr: '没有引导线', ind: '画了弯的短虚线' } }, extra: { label: '对面还有', options: { none: '没有别的车', straight: '一辆直行的车' } } },
    labels: { me: '你', B: 'B 车', A: 'A 车' },
    read: { fr: '绕到对方车尾后面再转', ind: '在对方车头前面转', straight: '{x}直行，左转的都等它过去' },
  },
  rond: {
    title: '环岛',
    controls: { exit: { label: '你的方向', options: { right: '第一个出口', ahead: '正前方', left: '左边', back: '掉头' } }, kind: { label: '入口的牌子', options: { gira: '环岛牌和让行牌', place: '没有牌子' } } },
    labels: { me: '你', A: 'A 车' },
    read: { gira: '{x}在环上，你等它过去', place: '没有环岛牌子：你从右边来，{x}让你', lane_right: '走外侧', lane_ahead: '走外侧', lane_left: '可以走内侧，出去前换到外侧', lane_back: '可以走内侧，出去前换到外侧', lamp_l: '打左灯', lamp_r: '打右灯', lamp_none: '不打灯' },
  },
  doubler: {
    title: '超车',
    controls: { target: { label: '前面是', options: { velo: '自行车', auto: '汽车', tract: '拖拉机' } }, line: { label: '中间的线', options: { dash: '虚线', solid: '实线', mixed: '你这边虚', mixedno: '你这边实' } }, place: { label: '地点', options: { out: '城外', town: '城里' } } },
    labels: { me: '你', velo: '自行车', auto: 'B 车', tract: '拖拉机', C: '对面来车', gap: '{m} 米' },
    read: { yes_dash: '等对面没车，可以超', yes_mixed: '可以超，虚线结束前回来', yes_straddle: '超自行车可以压实线，不能整辆车越过去', no_solid: '实线：跟在后面', no_mixedno: '你这边是实线：跟在后面', room: '侧面至少留 {m} 米' },
  },
  agent: {
    title: '交警手势',
    controls: { pose: { label: '交警', options: { side: '侧身对着你', front: '正面对着你', back: '背对着你', up: '举起一只手' } } },
    labels: { me: '你', A: 'A 车', cop: '交警' },
    read: { side: '你可以走，红灯不算数', front: '你停', back: '你停', up: '所有人都停。来不及安全停下的，和黄灯一样过' },
  },
  zone: {
    title: '限速的起点和终点', controls: {}, labels: { me: '你' },
    read: { now: '现在的限速', why_start: '城外的普通路', why_town: '红边地名牌：进城，不写数字也是 50', why_z30: '区牌：一直管到出区', why_z30end: '出了 30 区，还在城里', why_out: '地名划掉：出城', why_b70: '单独一块限速牌：管到下一个路口', cut: '过了路口，70 自动失效' },
  },
  pieton: {
    title: '行人、公交、自行车',
    controls: { who: { label: '你遇到', options: { walker: '行人', child: '孩子', bus: '公交', velo: '自行车' } } },
    labels: { me: '你', walker: '行人', child: '孩子', bus: '公交车', velo: '自行车', ball: '球', hidden: '孩子，你看不见' },
    read: {
      walker: '行人明显要过，你就停下', child: '停着的车挡住孩子。球滚出来，后面多半有人', bus: '城里，公交打灯出站：它先走', velo: '自行车直行，你右转：它先走',
      slow: '减速，{v} km/h', stop: '停在斑马线前面', wait: '等行人走完', go: '行人过去了，再走',
      c_look: '你还看不见孩子，{v} km/h', c_ball: '看到球就刹车，{v} km/h', c_wait: '停住，等孩子离开马路', c_go: '孩子过去了，慢慢起步', late: '等看到孩子才刹：只剩 {a} 米，停下来要 {b} 米',
      b_slow: '减速，{v} km/h', b_stop: '停一下，让它出来', b_go: '跟在它后面走',
      v_look: '先看右后视镜，再扭头看右边', v_wait: '停在自行车道前面，等它过去', v_go: '它过去了，再转',
      fine_p: '不让：罚 {f} 欧，扣 {p} 分', fine: '不让：罚 {f} 欧，不扣分',
    },
  },
  garer: {
    title: '不能停车的地方', controls: {}, labels: { me: '按住拖动', drag: '沿路边拖动蓝车' },
    read: { free: '可以停', bay: '车位，可以停', gate: '车库门口：不许停放', yellow: '黄虚线：不许停放，可以临时上下人', before: '斑马线前 5 米：临时停也不行', cross: '斑马线上：临时停也不行', hydrant: '消防栓前：临时停也不行', bus: '公交站的黄锯齿线：临时停也不行', corner: '贴着路口，挡住视线：危险停车', no: '红叉牌：临时停也不行', fine: '罚 {f} 欧，不扣分', fine_p: '罚 {f} 欧，扣 {p} 分' },
  },
  inser: {
    title: '并入高速', controls: { how: { label: '在加速车道上', options: { fast: '加到车流的速度', slow: '一直开 60' } } },
    labels: { me: '你', mev: '你 {v}', other: '110' },
    read: { fast: '速度一样，从后面的空当并进去', slow: '后车快 50：没有空当，只能在末端停下等', speed: '你的速度 {v} km/h' },
  },
  ecart: {
    title: '两秒车距', controls: { speed: { label: '车速' }, gap: { label: '你和前车之间看得到', options: { 0: '不到一段白线', 1: '一段白线', 2: '两段白线' } } },
    labels: { me: '你', A: '前车', g: '{m} 米，{t} 秒' },
    read: { ok: '{t} 秒，够了。至少要 {need} 米', short: '{t} 秒，不够。至少要 {need} 米' },
  },
  arreter: {
    title: '停车距离', controls: { speed: { label: '车速' }, road: { label: '路面', options: { dry: '干', wet: '湿' } }, react: { label: '反应', options: { 1: '1 秒', 2: '2 秒' } } },
    labels: { x: '撞上时还差 {m} 米', me: '你', D: '{m} 米', drag: '左右拖动故障车', r: '反应 {m} 米', k: '刹车 {m} 米' },
    read: { sum: '反应 {r} 米 + 刹车 {k} 米 = {all} 米', ok: '停住，离它还有 {left} 米', hit: '撞上，车速还有 {hit} km/h' },
  },
  angle: {
    title: '盲区', controls: { who: { label: '驾驶', options: { car: '小汽车', lorry: '大货车' } } },
    labels: { me: '你', lorry: '货车', moto: '摩托车', velo: '自行车', drag: '拖动两轮车' },
    read: { c_blind: '盲区：后视镜里没有它，要转头看', c_mirror: '后视镜里看得到', c_window: '直接看得到', c_edge: '后视镜的边上，马上进盲区', l_blind: '司机看不见它', l_mirror: '在镜子里，画面很小', l_window: '司机直接看得到', l_edge: '镜子的边上，随时会消失' },
  },
  feux: {
    title: '夜里的灯', controls: { lamp: { label: '你的灯', options: { pos: '示廓灯', cro: '近光', rou: '远光' } }, who: { label: '路边的行人', options: { dark: '深色衣服', vest: '反光背心' } }, meet: { label: '对面', options: { none: '没有车', car: '有车来' } } },
    labels: { me: '你', p: '{m} 米', n: '{m} 米', drag: '左右拖动行人' },
    read: { lamp_pos: '示廓灯照不亮路，只表示你在这里', lamp_cro: '近光：至少照 30 米', lamp_rou: '远光：至少照 100 米', glare: '会晃到对面的人，要换近光', p_none: '看不见行人', p_lit: '灯照得到行人', p_dark: '行人还在灯光外面', p_vest: '反光条远远就亮' },
  },
  panne: {
    title: '车坏在路上', controls: { place: { label: '车坏在', options: { autoroute: '高速', route: '城外普通路' } } },
    labels: { me: '你', pass: '乘客', phone: '求助电话', arrow: '箭头指最近的电话', tri: '三角牌', back: '{m} 米' },
    read: {
      a_pull: '靠到应急车道的最右边', a_hazard: '停下，双闪开着', a_vest: '先在车里穿好反光背心', a_out: '都从右边下车，左边是车流', a_over: '翻过护栏，站到外面', a_walk: '沿着护栏外面走到橙色电话，两公里一个', a_call: '电话直接接到救援，位置他们知道', a_no: '停在应急车道，不用去放三角牌',
      r_pull: '尽量靠右停，少占车道', r_hazard: '停下，双闪开着', r_vest: '先在车里穿好反光背心', r_out: '都从右边下车', r_carry: '拿三角牌往后走，已走 {m} 米', r_place: '放在车后至少 {b} 米，让后面的车早看见', r_away: '人离开车道，在路边外面等', r_why: '车停在车道上，要放三角牌。放它有危险就不放',
    },
  },
};
