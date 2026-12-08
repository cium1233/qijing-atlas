// 轻量语言状态：中文 / 英文两档，默认中文，本地记住选择。
// 字典负责界面静态文案；物种名/简介/分布来自 speciesEn。
import { reactive } from 'vue'
import { speciesEn } from '../data/speciesEn.js'

const saved = (() => {
  try { return localStorage.getItem('qijing-lang') } catch (e) { return null }
})()

export const lang = reactive({ value: saved === 'en' ? 'en' : 'zh' })

export function setLang(v) {
  lang.value = v === 'en' ? 'en' : 'zh'
  try { localStorage.setItem('qijing-lang', lang.value) } catch (e) { /* ignore */ }
}

export function toggleLang() {
  setLang(lang.value === 'zh' ? 'en' : 'zh')
}

const dict = {
  zh: {
    // 启动页
    overline: '珍稀濒危动物资源互通平台',
    headlineA: '步入',
    headlineB: '生生之境',
    lede: '数智赋能 · 资源互通，汇集中国境内保护动物的图鉴、声音与习性，让每一种野生生命被看见、被守护。',
    enterCta: '进入栖境',
    foot: '收录中国境内珍稀濒危保护动物 · 图鉴 / 声音 / 习性一览',
    langLabel: '中文',
    guide: '操作指南',
    collector: '寻迹收集器',
    statsSpecies: '收录物种',
    statsGroups: '动物类群',
    speciesCountUnit: '种',
    groupCountUnit: '大类',
    lifeForce: '灵韵',
    prev: '上一个',
    next: '下一个',
    closeGuide: '关闭指南',
    zoomOut: '缩小',
    zoomIn: '放大',
    zoomReset: '复位',
    mapAria: '中国物种分布可缩放地图',
    loading3d: '3D 场景加载中…',
    aboutLabel: 'Our Ethos · 保护理念',
    aboutTitle: '让野生生命 被看见',
    aboutBtn: '查看保护理念',
    noteLabel: 'Field Note 01 · 丹顶鹤',
    noteTitle: '湿地飞羽',
    noteBtn: '查看野外手记',
    featured: '精选物种',
    browseGroup: '按类群浏览',
    all: '全部',
    collectorHint: '十方生机已聚，可唤醒灵物',

    // 通用
    back: '‹ 返回',
    backLibrary: '‹ 返回图鉴',
    speciesCountUnit: '种',
    collectCollected: '已收录',
    collectToAtlas: '收录至图鉴',
    listen: '🔈 聆听声音',

    // 概览大厅
    ovTitle: '栖境概览',
    ovSub: '中国珍稀濒危保护动物 · 图鉴 / 分布 / 现状一览',
    legend: '类群图例',
    navAtlas: '小游戏',
    navFav: '我的收藏',
    navTheme: '个性化',
    navMore: '预留入口',
    navPlaceholderToast: '预留入口，后续扩展',
    themeTitle: '个性化 · 外观主题',
    themeDesc: '选择深色或浅色模式，全站界面随之切换',
    themeDark: '深色模式',
    themeLight: '浅色模式',
    fontSection: '字体大小',
    fontSm: '小',
    fontMd: '标准',
    fontLg: '大',
    ambSection: '氛围背景',
    ambNone: '无',
    ambRain: '下雨',
    ambSnow: '下雪',
    ambPlum: '落梅',
    ambBirds: '飞鸟',
    ambSakura: '落樱花',
    expTitle: '寻觅之境',
    expSub: 'The Expedition · 暗夜追踪生灵踪迹',
    expHintSearch: '移动光晕，在暗夜丛林中寻觅踪迹',
    expHintTrack: '微光一闪即是线索，点击它靠近',
    expHintFocus: '保持安静，将中心对准痕迹，不要晃动鼠标',
    expStartle: '生灵受惊逃走了，重新寻找',
    expDecoy: '只是落叶与风声',
    expReady: '光圈已锁定，按下快门定格',
    expCaptured: '定格成功',
    expCollect: '收录至图鉴',
    expCollected: '已收录',
    expAgain: '再次考察',
    expFound: '已收录',
    expRarity1: '国家一级',
    expRarity2: '国家二级',
    statusTitle: '生存现状',
    statusEntry: '查看现状 ›',
    statusLead: '受栖息地缩减、人类活动与气候变化影响，我国多个珍稀物种种群持续下降，部分物种已处于极度濒危状态，保护形势依然严峻。',
    statCollected: '本图鉴收录',
    lv1: '国家一级',
    lv2: '国家二级',
    atlasTitle: '动物图鉴',
    atlasDesc: '浏览全部收录物种，按类群、级别与栖息地筛选，点击卡面查看物种详情。',
    atlasEntry: '进入图鉴 ›',
    mapTitle: '物种分布地图',
    mapDesc: '查看 70 种保护动物在中国的分布点位，支持缩放浏览，点击点位直达物种详情。',
    mapEntry: '进入地图 ›',

    // 图鉴列表
    libTitle: '物种图鉴',
    libSub: '左侧按类群筛选，点击卡面查看动物详情',
    searchPh: '搜索中文名 / 学名…',
    allSpecies: '全部种类',
    allLevel: '全部级别',
    sortName: '按名称',
    sortLevel: '按保护级别',
    sortGroup: '按类群',
    emptyTitle: '没有匹配的物种',
    emptyHint: '试试调整分类或搜索关键词',

    // 详情页
    detailFallback: '物种详情',
    favorited: '已收藏',
    favorite: '收藏',
    playing: '播放中',
    viewImage: '📷 图片',
    view3d: '🧊 3D 视图',
    hintDrag: '拖拽旋转 · 滚轮缩放',
    missingModel: '该物种暂未提供 3D 模型',
    missingSub: '可切换到「图片」标签查看实拍照片',
    intro: '物种简介',
    range: '分布范围',
    groupLabel: '类群',
    habitatLabel: '栖息地',
    levelLabel: '保护级别',
    threatLabel: '濒危现状',
    habitLabel: '生活习性',
    populationLabel: '种群数量',
    threatPending: '数据待补充',
    habitPending: '习性资料待补充，可后续在数据中完善。',
    popPending: '野外种群数量待补充。',
    detailNote: '* 可发声物种为类别化模拟音效，仅供交互演示；数据为图鉴示例，以官方公开资料为准。',
    toastAddedFav: '已加入收藏',
    toastRemovedFav: '已取消收藏',
    toastSoundFail: '音效播放失败',

    // 现状页
    spTitle: '珍稀动物生存现状',
    spSub: '受胁因素、种群形势与保护呼吁一览',
    overview: '总体形势',
    spLead: '受栖息地缩减、人类活动与气候变化叠加影响，我国多个珍稀物种种群持续下降，部分物种已处于极度濒危状态；建立自然保护区、打击非法贸易与恢复生态栖息地，是扭转种群下滑趋势的关键。',
    whatIs: '什么是濒危动物',
    whatIsP1: '从广义上讲，濒危动物泛指珍贵、濒危或稀有的野生动物；从野生动物管理学角度，是指《濒危野生动植物种国际贸易公约》附录所列物种，以及国家和地方重点保护的野生动物。',
    whatIsP2: '濒危具有绝对性与相对性：绝对性指在相当长时期内野生种群数量较少、存在灭绝危险；相对性指部分物种绝对数量并不太少，但在同类物种中已属稀少，或局部种群较多、整个分布区内却很少。当物种得到有效保护、种群明显回升、不再有灭绝危险时，也可以退出濒危行列。',
    threatsTitle: '主要受胁因素',
    groupStatus: '各类群收录情况',
    rangeStatus: '存留地与分布现状',
    rangePara: '我国国土辽阔，但人口众多、活动范围广，许多珍贵野生动物被迫退缩残存在边远的山区、森林、草原、沼泽、荒漠等地，分布区已极其狭窄；种群被分割成互不连接的独立群体，长期近亲繁殖，品种日益退化。',
    trend: '野外种群数量趋势',
    trendPara: '濒危动物种群数量稀少且总体仍呈下降趋势：大型动物个体数少、濒危程度高、数量减少较快；小型动物个体数较多、濒危程度尚低。活动区域或分布区越狭窄，数量下降通常越快，恢复所需时间也越长。',
    causesTitle: '物种走向濒危的主要原因',
    casesTitle: '保护举措与恢复成效',
    casePara: '我国通过建立以自然保护区为主的就地保护网络、开展人工繁育与野化放归、严格执行《野生动物保护法》、打击偷猎与非法贸易，逐步恢复濒危物种及其栖息环境。部分旗舰物种已取得可见的恢复成效：',
    spQuote: '“ 保护野生动物，就是保护我们共同的生态家园。 ”',
    spNote: '* 本页现状描述为图鉴演示用概述，具体种群数据以国家林草主管部门与 IUCN 红色名录公开资料为准。',

    // 地图页
    mpSub: '种保护动物在中国的分布点位 · 滚轮或按钮缩放，点击点位查看详情',
    tipClick: '点击查看详情 ›',

    // 收藏页
    favTitle: '我的收藏',
    favSub: '你收藏的保护动物会集中展示在这里',
    favEmptyTitle: '还没有收藏任何物种',
    favEmptyHint: '进入物种图鉴，在详情页点击 ♥ 收藏感兴趣的动物',

    // 理念页
    epTitle: '保护理念',
    epSub: 'Our Ethos · 让野生生命被看见',
    epOverline: '栖境 · 珍稀濒危动物资源互通平台',
    epStatement: '让每一种野生生命<br />被看见、被记录、被守护。',
    epLead: '我们以实拍影像与物种档案呈现动物的真实野外状态，把分散的图鉴、声音、分布与现状信息汇聚到一处，用数字方式搭建一条连接公众与濒危物种的通道。',
    epQuote: '“ 守护栖息地，就是守护物种延续下去的可能。 ”',

    // 手记页
    npTitle: '野外手记',
    npSub: 'Field Notes · 走进物种的真实栖息环境',
    noteEntry: '查看物种详情 ›',
    notesEmpty: '暂无手记条目。',

    // 仪式 / 抽卡
    ritualEyebrow: 'The Ritual · 开启仪式',
    hintLow: '灵韵不足，回主界面收集萤火虫',
    hintPress: '长按琥珀石，触碰生命的温度',
    single: '寻迹一次 · 1 灵韵',
    ten: '十方生机 · 10 灵韵',
    ritualClose: '✕ 退出仪式',
    rarityGold: '传说 · 流金',
    rarityIce: '珍品 · 冰蓝',
    redraw: '再寻一次',
    backHome: '返回主界面',
    toastLowLingyun: '灵韵不足，先回主界面收集萤火虫',
    toastTenNeed: '需攒满 10 点灵韵才可唤醒「十方生机」',
    toastTenSoon: '十方生机（十连）即将开放，敬请期待',
    toastOwnedConvert: '已拥有，转化为 50 生态碎片',
    toastCollected: '已收录至图鉴',
    rollTitle: '灵韵筛拣中',
    rollSub: '百灵掠过，择优十枚',
    tenTitle: '十方生机 · 十枚灵物',
    tenDesc: '十道流光盘旋飘落，悬停查看灵物详情',
    collectAll: '尽收囊中',
    ownedBadge: '已拥有',
    collectedBadge: '已收录',
    repeatNote: '重复物种已转化为 50 生态碎片',
    finaleTitle: '传说灵物 · 压轴显现',
    finaleHint: '流金显现，珍稀至极',
    tapContinue: '继续',
    redrawTen: '再寻十枚',
    allCollected: '已全部收录',
    toastCollectAll: '已全部收录至图鉴'
  },

  en: {
    // Splash
    overline: 'Rare & Endangered Wildlife Atlas',
    headlineA: 'Step into',
    headlineB: 'the Living World',
    lede: 'A digital atlas of China’s protected species — their records, calls and habits, so every wild life is seen and guarded.',
    enterCta: 'Enter Qijing',
    foot: 'Chinese rare & protected species · atlas / calls / habits',
    langLabel: 'EN',
    guide: 'Guide',
    collector: 'Relic Cache',
    statsSpecies: 'Species',
    statsGroups: 'Animal Groups',
    speciesCountUnit: '',
    groupCountUnit: 'groups',
    lifeForce: 'Life force',
    prev: 'Prev',
    next: 'Next',
    closeGuide: 'Close guide',
    zoomOut: 'Zoom out',
    zoomIn: 'Zoom in',
    zoomReset: 'Reset',
    mapAria: 'Zoomable species distribution map of China',
    loading3d: 'Loading 3D scene…',
    aboutLabel: 'Our Ethos',
    aboutTitle: 'Let wildlife be seen',
    aboutBtn: 'View our ethos',
    noteLabel: 'Field Note 01 · Red-crowned Crane',
    noteTitle: 'Wings over the Wetland',
    noteBtn: 'View field notes',
    featured: 'Featured Species',
    browseGroup: 'Browse by Group',
    all: 'All',
    collectorHint: 'Life force gathered — ready to awaken the spirits',

    // Common
    back: '‹ Back',
    backLibrary: '‹ Back to Atlas',
    speciesCountUnit: '',
    collectCollected: 'Collected',
    collectToAtlas: 'Add to Atlas',
    listen: '🔈 Listen',

    // Overview
    ovTitle: 'Qijing Overview',
    ovSub: 'China’s rare & protected wildlife · Atlas / Distribution / Status',
    legend: 'Group Legend',
    navAtlas: 'Mini-Game',
    navFav: 'My Favorites',
    navTheme: 'Personalize',
    navMore: 'Reserved',
    navPlaceholderToast: 'Reserved entry, coming later',
    themeTitle: 'Appearance · Theme',
    themeDesc: 'Choose dark or light mode; the whole UI follows',
    themeDark: 'Dark Mode',
    themeLight: 'Light Mode',
    fontSection: 'Font Size',
    fontSm: 'Small',
    fontMd: 'Standard',
    fontLg: 'Large',
    ambSection: 'Ambience',
    ambNone: 'None',
    ambRain: 'Rain',
    ambSnow: 'Snow',
    ambPlum: 'Plum Blossom',
    ambBirds: 'Flying Birds',
    ambSakura: 'Cherry Blossom',
    expTitle: 'The Expedition',
    expSub: 'Track wildlife through the dark jungle',
    expHintSearch: 'Move the light to search the dark jungle',
    expHintTrack: 'A glint is a clue — tap to approach',
    expHintFocus: 'Stay still and keep the reticle on the trace',
    expStartle: 'It got startled and fled — search again',
    expDecoy: 'Just leaves and wind',
    expReady: 'Focus locked — press the shutter',
    expCaptured: 'Captured',
    expCollect: 'Add to Atlas',
    expCollected: 'Saved',
    expAgain: 'Explore Again',
    expFound: 'Saved',
    expRarity1: 'Class I',
    expRarity2: 'Class II',
    statusTitle: 'Conservation Status',
    statusEntry: 'View status ›',
    statusLead: 'Amid habitat loss, human activity and climate change, many rare species in China keep declining; some are critically endangered, and conservation remains urgent.',
    statCollected: 'In This Atlas',
    lv1: 'Class I',
    lv2: 'Class II',
    atlasTitle: 'Species Atlas',
    atlasDesc: 'Browse every recorded species, filtered by group, level and habitat. Open a card to view the detail page.',
    atlasEntry: 'Enter Atlas ›',
    mapTitle: 'Distribution Map',
    mapDesc: 'Explore the distribution of 70 protected species across China. Zoom in and click a point to open its detail page.',
    mapEntry: 'Enter Map ›',

    // Library
    libTitle: 'Species Atlas',
    libSub: 'Filter by group on the left; click a card to view the animal’s detail',
    searchPh: 'Search name / Latin name…',
    allSpecies: 'All Species',
    allLevel: 'All Levels',
    sortName: 'By Name',
    sortLevel: 'By Protection Level',
    sortGroup: 'By Group',
    emptyTitle: 'No matching species',
    emptyHint: 'Try adjusting the filter or search keyword',

    // Detail
    detailFallback: 'Species Detail',
    favorited: 'Saved',
    favorite: 'Save',
    playing: 'Playing',
    viewImage: '📷 Photo',
    view3d: '🧊 3D View',
    hintDrag: 'Drag to rotate · Scroll to zoom',
    missingModel: 'No 3D model available for this species yet',
    missingSub: 'Switch to the Photo tab to see the real photograph',
    intro: 'Introduction',
    range: 'Distribution',
    groupLabel: 'Group',
    habitatLabel: 'Habitat',
    levelLabel: 'Protection Level',
    threatLabel: 'Conservation Status',
    habitLabel: 'Habits',
    populationLabel: 'Population',
    threatPending: 'Data pending',
    habitPending: 'Habit details to be completed in the dataset.',
    popPending: 'Wild population data pending.',
    detailNote: '* Calls are category-based simulated sound effects for demo only; figures are atlas examples, subject to official public sources.',
    toastAddedFav: 'Added to favorites',
    toastRemovedFav: 'Removed from favorites',
    toastSoundFail: 'Failed to play sound',

    // Status
    spTitle: 'Conservation Status of Rare Animals',
    spSub: 'Threats, population trends and the call for conservation',
    overview: 'Overall Situation',
    spLead: 'Combined habitat loss, human activity and climate change are driving declines across many rare Chinese species, some critically endangered. Nature reserves, crackdowns on illegal trade and habitat restoration are key to reversing the trend.',
    whatIs: 'What Are Endangered Animals',
    whatIsP1: 'Broadly, endangered animals are precious, threatened or rare wild animals. In wildlife management terms, they are species listed in the appendices of CITES and wild animals under national or local key protection.',
    whatIsP2: 'Endangerment has an absolute and a relative side: absolute means a small wild population at real extinction risk over a long period; relative means a species that, though not numerically tiny overall, is rare among its kind, or numerous locally but scarce across its whole range. Once protected and clearly recovering, it can leave the endangered list.',
    threatsTitle: 'Main Threats',
    groupStatus: 'Records by Group',
    rangeStatus: 'Remaining Range & Distribution',
    rangePara: 'China is vast but densely populated and widely used by people. Many precious wild animals have retreated to remote mountains, forests, grasslands, marshes and deserts, with very narrow ranges. Populations are split into isolated groups that suffer inbreeding and gradual decline.',
    trend: 'Wild Population Trends',
    trendPara: 'Endangered populations are small and generally still declining: large animals have fewer individuals, higher risk and faster losses; small animals have more individuals and lower risk so far. Narrower ranges usually mean faster declines and longer recovery times.',
    causesTitle: 'Why Species Become Endangered',
    casesTitle: 'Conservation Measures & Recovery',
    casePara: 'Through an in-situ protection network centered on nature reserves, captive breeding and rewilding, strict enforcement of the Wildlife Protection Law, and crackdowns on poaching and illegal trade, endangered species and their habitats are gradually recovering. Some flagship species show visible results:',
    spQuote: '“ Protecting wildlife is protecting our shared ecological home. ”',
    spNote: '* This page is an overview for atlas demo; specific population figures follow official forestry authorities and the IUCN Red List.',

    // Map
    mpSub: 'protected species distributed across China · scroll or use buttons to zoom, click a point for details',
    tipClick: 'Click for details ›',

    // Favorites
    favTitle: 'My Favorites',
    favSub: 'The protected animals you save are collected here',
    favEmptyTitle: 'No species saved yet',
    favEmptyHint: 'Open the atlas and tap ♥ on a detail page to save animals you like',

    // Ethos
    epTitle: 'Our Ethos',
    epSub: 'Our Ethos · Let wildlife be seen',
    epOverline: 'Qijing · Rare & Endangered Wildlife Atlas',
    epStatement: 'May every wild life <br />be seen, recorded and guarded.',
    epLead: 'We present animals in their true wild state through real photographs and species records, bringing scattered atlas, call, distribution and status information together in one place — a digital channel connecting the public with endangered species.',
    epQuote: '“ Protecting habitat is protecting the chance for species to survive. ”',

    // Notes
    npTitle: 'Field Notes',
    npSub: 'Field Notes · Into the real habitats of species',
    noteEntry: 'View species detail ›',
    notesEmpty: 'No field notes yet.',

    // Ritual
    ritualEyebrow: 'The Ritual',
    hintLow: 'Life force low — return to the main scene to collect fireflies',
    hintPress: 'Long press the amber stone to touch the warmth of life',
    single: 'One Trace · 1 life force',
    ten: 'Tenfold Life · 10 life force',
    ritualClose: '✕ Leave the Ritual',
    rarityGold: 'Legend · Gilded',
    rarityIce: 'Treasure · Ice Blue',
    redraw: 'Trace Again',
    backHome: 'Back to Home',
    toastLowLingyun: 'Not enough life force — collect fireflies on the main scene first',
    toastTenNeed: 'Gather 10 life force to awaken "Tenfold Life"',
    toastTenSoon: 'Tenfold Life (ten-pull) is coming soon',
    toastOwnedConvert: 'Already owned — converted to 50 eco fragments',
    toastCollected: 'Added to the atlas',
    rollTitle: 'Sifting the spirits',
    rollSub: 'A hundred spirits pass; ten remain',
    tenTitle: 'Tenfold Life · Ten Spirits',
    tenDesc: 'Ten streams of light spiral down — hover to inspect each spirit',
    collectAll: 'Collect All',
    ownedBadge: 'Owned',
    collectedBadge: 'Saved',
    repeatNote: 'Duplicates converted to 50 eco fragments',
    finaleTitle: 'Legendary Spirit · Finale',
    finaleHint: 'Gilded light reveals a rare treasure',
    tapContinue: 'Continue',
    redrawTen: 'Draw Ten Again',
    allCollected: 'All collected',
    toastCollectAll: 'All saved to the atlas'
  }
}

export function t(key) {
  return dict[lang.value]?.[key] ?? dict.zh[key] ?? key
}

// ── 物种 / 标签本地化辅助 ──────────────────────────────────
const GROUPS_ZH = { bird: '鸟类', mammal: '哺乳类', aquatic: '水生动物', herp: '两栖爬行' }
const GROUPS_EN = { bird: 'Birds', mammal: 'Mammals', aquatic: 'Aquatic', herp: 'Amphibians & Reptiles' }
const LEVEL_ZH = { 1: '国家一级', 2: '国家二级' }
const LEVEL_EN = { 1: 'Class I', 2: 'Class II' }
const HABITAT_ZH = { forest: '森林', wetland: '湿地', grassland: '草原荒漠', mountain: '高山岩地', freshwater: '淡水水域', ocean: '海洋', shrub: '灌丛草坡' }
const HABITAT_EN = { forest: 'Forest', wetland: 'Wetland', grassland: 'Grassland & Desert', mountain: 'Alpine Rocks', freshwater: 'Freshwater', ocean: 'Ocean', shrub: 'Shrub Slope' }

export function gLabel(key) { return lang.value === 'en' ? GROUPS_EN[key] || key : GROUPS_ZH[key] || key }
export function lvLabel(level) { return lang.value === 'en' ? LEVEL_EN[level] || '' : LEVEL_ZH[level] || '' }
export function hLabel(key) { return lang.value === 'en' ? HABITAT_EN[key] || key : HABITAT_ZH[key] || key }

export function spName(s) {
  const e = speciesEn[s.id]
  return lang.value === 'en' && e?.name ? e.name : s.name
}
export function spDesc(s) {
  const e = speciesEn[s.id]
  return lang.value === 'en' && e?.description ? e.description : s.description
}
export function spRegion(s) {
  const e = speciesEn[s.id]
  return lang.value === 'en' && e?.region ? e.region : s.region
}
