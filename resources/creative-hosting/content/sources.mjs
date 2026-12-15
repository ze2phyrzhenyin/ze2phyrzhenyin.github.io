// Sources for the worked topic (S), teaching and rules (P), and exam rules (R). Opened and checked on 2026-12-15.
export const topicSources = [
  { id: 'S01', name: 'APEC｜2026 年领导人宣言', date: '2026-11-21', url: 'https://www.apec.org/meeting-papers/leaders-declarations/2026/2026-apec-leaders-declaration', note: '第 1 段：领导人 11 月 18 至 19 日在深圳开会。第 6 段：跨境电商。第 23 段感谢深圳的接待。' },
  { id: 'S02', name: '极目新闻｜“小白鞋”迎 APEC 倡议获踊跃响应', date: '2026-11-17', url: 'https://www.ctdsb.net/c1476_202611/2907088.html', note: '搜“小犀”“维持”。在深近十年的新深圳人小犀参与发起倡议，发帖呼吁会议周外出尽量换上运动鞋；17 日化了妆、穿新买的运动鞋；也有网友打算维持拖鞋穿搭。记者当天的观察在工商领导人峰会会场（前海）周边。' },
  { id: 'S03', name: '中国青年网｜深圳人换下人字拖（评论）', date: '2026-11-18', url: 'https://news.youth.cn/jsxw/202611/t20261118_16973271.htm', note: '搜“四年”。评论文章，转述中国新闻网等媒体的报道：“有人翻出尘封四年的皮鞋”。当事人没有具名。' },
  { id: 'S04', name: '澎湃新闻｜深圳人全妆出街迎 APEC', date: '2026-11-19', url: 'https://www.thepaper.cn/newsDetail_forward_34511200', note: '搜“王女士”。三句话的视频新闻。王女士说这几天地铁里人字拖、洞洞鞋好像少了，又说“此举并无硬性要求”。个人感受，不能换算成比例。' },
  { id: 'S05', name: '深圳市委市政府｜致广大市民朋友的感谢信', date: '2026-11-24', url: 'https://www.sz.gov.cn/cn/xxgk/zfxxgj/zwdt/content/post_13079105.html', note: '信的标题是《你们是城市的荣光》。搜“全妆出街”“提供指引”“协助翻译”。会后致谢，不能倒推出会前有统一要求。' },
  { id: 'S06', name: '人民日报｜用数据和 AI 把家乡拖鞋卖到海外', date: '2026-05-06', url: 'https://paper.people.com.cn/rmrb/pc/content/202605/06/content_30154965.html', note: '第 13 版。搜“滞销”“库存”。“我们会找海外平台上类似的款式，看它的销量、价格、评论量”是团队选品负责人陈宥融说的；厂家清掉库存，赚了十几万元。产品是塑料凉拖鞋、洞洞鞋，不是人字拖。会议之前的案例。' },
  { id: 'S07', name: '南方日报｜未来感与人情味同在', date: '2026-11-20', url: 'https://epaper.nfnews.com/nfdaily/html/202611/20/content_10186841.html', note: '图说：新闻中心“记者之家”，外媒记者品尝广东三道茶（英德红茶、凤凰单丛、紫金蝉茶）。' },
  { id: 'S08', name: '香港01｜岭南名茶飘香新闻中心', date: '2026-11-19', url: 'https://global.hk01.com/%E5%8D%B3%E6%97%B6%E4%B8%AD%E5%9B%BD/60412543/apec%E7%9B%B4%E5%87%BB-%E5%B2%AD%E5%8D%97%E5%90%8D%E8%8C%B6%E9%A3%98%E9%A6%99%E6%96%B0%E9%97%BB%E4%B8%AD%E5%BF%83-%E4%B8%AD%E5%9B%BD%E8%8C%B6%E6%88%90%E8%B7%A8%E8%B6%8A%E5%9B%BD%E7%95%8C%E6%96%87%E5%8C%96%E4%BA%A4%E6%B5%81%E7%BA%BD%E5%B8%A6', note: '搜“盖碗”。一位匈牙利电视主播看完茶艺表演，请教能不能十分钟入门，在茶艺师指导下用盖碗泡出茶。' },
  { id: 'S09', name: '新快报｜食之以礼是粤菜文化的基因', date: '2026-09-06', url: 'https://ep.ycwb.com/epaper/xkb/h5/html5/2026-09/06/content_1508_764973.htm', note: '搜“轻叩”。“别人斟茶，屈指轻叩桌面”。餐饮从业者的评论专栏，只取茶桌上的谢意，不推断统一指法。' },
  { id: 'S10', name: '羊城晚报｜得闲饮茶', date: '2020-05-19', url: 'https://ep.ycwb.com/epaper/ycwb/html/2020-05/19/content_11_266778.htm', note: '搜“期许”。日常寒暄，也有对下次见面的期许；文中也承认它“可能也只是一句空话”。' },
  { id: 'S11', name: '南方网｜“菠萝蜜，please”', date: '2026-10-28', url: 'https://news.southcn.com/node_17a07e5926/fa8fdc1db2.shtml', note: '原发南都N视频。搜“向其国”“跟读”。宝安区新安街道的义工英语课。念错的学员没有具名。' },
  { id: 'S12', name: '中国教育电视台｜深大千余名志愿者助力 APEC', date: '2026-11-23', url: 'https://www.centv.cn/p/611025.html', note: '搜“张雪淳”“迪拜”。她告诉两位旅客国际航班的值机时间和就近休息区域；“我站在那里，就是深圳给别人的‘第一句话’”。' },
  { id: 'S13', name: '深圳市交通运输局｜地铁运营保障通告', date: '2026-11-13', url: 'https://jtys.sz.gov.cn/zwgk/jtzx/tzgg/content/post_13065240.html', note: '第 1 条。11 月 16 日首班车起至 20 日 24 时，计程类票种半价；日票、次票、骑行票除外。示范稿没有用这一条。' },
  { id: 'S14', name: '粵典｜人字拖', date: '', url: 'https://words.hk/zidin/%E4%BA%BA%E5%AD%97%E6%8B%96', note: '读音 jan4 zi6 to1。' },
  { id: 'S15', name: '深圳政府在线（英文）｜Volunteers warmly assist APEC delegates', date: '2026-11-23', url: 'https://www.sz.gov.cn/en_szgov/news/infocus/APEC2026/News/content/post_13076124.html', note: '来源 China Daily。搜“host”“first sentence”。与 S12 是同一位志愿者，不算第二个证人。' },
  { id: 'S16', name: '吴川市覃巴镇政府｜吴川塑料鞋出海', date: '2026-04-13', url: 'https://www.gdwc.gov.cn/zjwctb/gkmlpt/content/2/2167/post_2167122.html', note: '搜“容海瑞”“深圳大学”。“25 亿双”是年产能，不是产量；营收这里写 350 万，人民日报写超 300 万，以人民日报为准。与 S06 是同一个团队。' },
  { id: 'S17', name: 'Collins｜host', date: '', url: 'https://www.collinsdictionary.com/us/dictionary/english/host', note: '名词：宴会主人（第 1 义），广播电视节目主持人（第 6 义），承办活动的城市（第 3 义）。原页拒绝自动访问，按 2026-03-08 的网页存档核对。' },
];

export const methodSources = [
  { id: 'P01', name: '浙江传媒学院｜2026 年艺术类本科校考专业招生简章', date: '2025-12-29', url: 'https://zsw.cuz.edu.cn/userfiles/02b1eed2a2a442949679f125d70494cc/files/files/2025/12/2026%E5%B9%B4%E8%89%BA%E6%9C%AF%E7%B1%BB%E6%9C%AC%E7%A7%91%E6%A0%A1%E8%80%83%E4%B8%93%E4%B8%9A%E6%8B%9B%E7%94%9F%E7%AE%80%E7%AB%A0.pdf#page=5', note: 'PDF 第 5 页，播音与主持艺术初试第④项“创意主持”。' },
  { id: 'P02', name: '浙传招生办｜2027 年艺术类本科校考专业招生录取方式公告', date: '2026-09-30', url: 'https://zsb.cuz.edu.cn/info/1007/4702.htm', note: '只有录取方式，没有列考试科目。' },
  { id: 'P03', name: '中国传媒大学｜播音主持创作基础（中国大学 MOOC）', date: '', url: 'https://www.icourse163.org/course/CUC-1462067162?tid=1465209444', note: '课程概述与教学目标：从准备、感受到表达和对象接受。' },
  { id: 'P04', name: '河南工业大学｜节目主持艺术（中国大学 MOOC）', date: '', url: 'https://www.icourse163.org/course/HAUT-1462108167?tid=1476723517', note: '课程概述与目标：评论、现场报道、访问和不同类型的节目。' },
  { id: 'P05', name: 'BBC Academy｜Desert Island Discs: Working with the Stars（文字稿）', date: '2017-03-02', url: 'https://downloads.bbc.co.uk/academy/academyfiles/Desert_Island_Discs_Working_With_The_Stars%20_BBC_Academy_Podcast_%5B02032017%5D.pdf#page=4', note: '第 4 页 00.09.28 附近，系列制片人 Cathy Drysdale：“we structure the interview around the choice of music”。' },
  { id: 'P06', name: 'Visual Thinking Strategies｜Resources for Families', date: '2020-03', url: 'https://vtshome.org/wp-content/uploads/2020/03/VTS-Resources-for-Families.pdf', note: '第 2 页：三个问题，以及不夸奖、不纠正的中性复述。' },
  { id: 'P07', name: 'Nieman Storyboard｜CBC Dispatches, part 2: composing with sound', date: '2009-12-02', url: 'https://niemanstoryboard.org/2009/12/02/cbc-dispatches-part-2-composing-with-sound/', note: '作者 Alan Guettel。搜“sound-rich scenes”。' },
  { id: 'P08', name: '新华社｜用手语把整场晚会同步演一遍', date: '2025-01-31', url: 'https://www.news.cn/politics/20250131/7cbfe06843bd4d18a4716ec1881bb40a/c.html', note: '搜“谐音梗”（王雨晨）和“神态”（李金铭）。' },
  { id: 'P09', name: '浙传招生办｜通知公告', date: '', url: 'https://zsb.cuz.edu.cn/index/tzgg.htm', note: '动态页。截至 2026-12-15，还没有发布 2027 年招生简章。' },
  { id: 'P10', name: 'Nieman Storyboard｜Wheel of pain: lessons in audio storytelling from Julia Barton', date: '2025-05-01', url: 'https://niemanstoryboard.org/2025/05/01/wheel-of-pain-lessons-audio-storytelling-julia-barton/', note: '作者 Ava Berger。按顺序数第 6 条“Grab onto moments of change”和第 10 条。' },
];

// What schools ask for. Official documents only.
export const examRules = [
  { school: '浙江传媒学院', year: '2026', round: '播音与主持艺术初试（线上录制）', task: '创意主持', wording: '内容与形式自选，结合个人兴趣、爱好、特长、才艺等进行创意主持。建议脱稿。', time: '3 分钟以内，超时自动停止录制', sec: 180, ref: 'P01' },
  { school: '浙江传媒学院', year: '2026', round: '双语播音方向初试', task: '英语模拟主持', wording: '建议脱稿，用英语主持一档民生新闻或社教服务节目，节目内容自选。', time: '3 分钟以内', sec: 180, ref: 'P01' },
  { school: '中国传媒大学', year: '2026', round: '播音与主持艺术复试（非实时线上）', task: '新闻播音主持', wording: '新闻消息播报、新闻话题评述、新闻脱口秀等，任选其一。肩部以上景别，普通话。', time: '2 分钟', sec: 120, ref: 'R01' },
  { school: '中国传媒大学', year: '2026', round: '中英双语方向三试', task: '中英双语模拟主持', wording: '自行设计合理的模拟场景。备考 10 分钟，不得使用查询工具。', time: '1 分钟', sec: 60, ref: 'R01' },
  { school: '中国传媒大学', year: '2026', round: '中英双语方向复试', task: '才艺展示', wording: '朗诵以外的语言类才艺，如模拟主持、解说、脱口秀、配音、相声、评书、小说播讲，中英文均可，可配乐。', time: '2 分钟', sec: 120, ref: 'R01' },
  { school: '上海戏剧学院', year: '2026', round: '播音与主持艺术复试（录制视频）', task: '即兴话题评述', wording: '系统随机派题，30 秒准备，竖屏中景。', time: '1 分钟以内，建议不少于 50 秒', sec: 60, ref: 'R02' },
];

export const ruleSources = [
  { id: 'R01', name: '中国传媒大学｜2026 年艺术类本科招生简章', date: '2026-01-17', url: 'https://zhaosheng.cuc.edu.cn/_upload/article/files/f6/31/97e216a64a9a932024f9e18bcb08/d4085223-54d2-40be-8356-8f0a8d49cc24.pdf', note: '播音与主持艺术、中英双语播音主持方向的考试内容。2027 年录取方式公告（2026-08-03）没有列考试内容。' },
  { id: 'R02', name: '上海戏剧学院｜2026 年播音与主持艺术考试规程', date: '2025-12-31', url: 'https://zs.sta.edu.cn/_upload/article/files/b4/9e/7def4e7e407bb9231fd7760ff0a2/ccc09fcb-6ac0-4860-8be8-4d6e32d68e8d.pdf', note: 'PDF 第 14 页。终试只写“主持综合能力测试”，没有细则。' },
];
