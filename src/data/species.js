// 栖境 · 珍稀濒危动物 Mock 数据
// 字段说明：
// id            唯一编号
// name          中文名
// latin         拉丁学名
// group         类群：bird 鸟类 / mammal 哺乳 / aquatic 水生 / herp 两栖爬行
// groupLabel    类群中文名
// level         保护级别：1 一级 / 2 二级
// levelLabel    级别中文名
// habitat       栖息地类型：forest 森林 / wetland 湿地 / grassland 草原荒漠 / mountain 高山岩地 / freshwater 淡水水域 / ocean 海洋 / farmland 灌丛
// habitatLabel  栖息地中文名
// region        主要分布区
// soundType     声音原型：raptor 猛禽啸唳 / waterfowl 鸭雁嘎嘎 / galliform 雉鸡咯咯 / crane 鹤唳 / wader 涉禽低噪 / owl 鸮咕咕 / cuckoo 杜鹃鸣 / shorebird 水禽尖啸 / woodpecker 敲击 / mammal-roar 兽类咆哮 / mammal-bleat 兽类咩鸣 / mammal-howl 兽类嗥叫 / cetacean 鲸豚哨音 / croak 蛙鸣 / hiss 爬行嘶声 / none 无声
// vocal         是否可发声
// color         图鉴主色（卡片渐变/图标用）
// description   简介

export const GROUPS = [
  { key: 'bird', label: '鸟类' },
  { key: 'mammal', label: '哺乳类' },
  { key: 'aquatic', label: '水生动物' },
  { key: 'herp', label: '两栖爬行' }
]

export const HABITATS = [
  { key: 'forest', label: '森林' },
  { key: 'wetland', label: '湿地' },
  { key: 'grassland', label: '草原荒漠' },
  { key: 'mountain', label: '高山岩地' },
  { key: 'freshwater', label: '淡水水域' },
  { key: 'ocean', label: '海洋' },
  { key: 'shrub', label: '灌丛草坡' }
]

export const speciesList = [
  // ============ 鸟类 16 ============
  {
    id: 'B01', name: '金雕', latin: 'Aquila chrysaetos', group: 'bird', groupLabel: '鸟类',
    level: 1, levelLabel: '国家一级', habitat: 'mountain', habitatLabel: '高山岩地',
    region: '东北、华北、西北及青藏高原山地', soundType: 'raptor', vocal: true, color: '#c8a24a',
    description: '大型猛禽，成鸟头颈羽呈金褐色，翼展宽大，翱翔于高山草原与岩峰上空，以野兔、啮齿类和雉类为食，是生态系统顶级捕食者。',
  },
  {
    id: 'B02', name: '中华秋沙鸭', latin: 'Mergus squamatus', group: 'bird', groupLabel: '鸟类',
    level: 1, levelLabel: '国家一级', habitat: 'freshwater', habitatLabel: '淡水水域',
    region: '东北繁殖，长江以南越冬', soundType: 'waterfowl', vocal: true, color: '#5aa6a0',
    description: '孑遗物种，嘴侧扁呈红色，雄鸟头具绿色羽冠，栖息于清澈河流与湖泊，潜入水中捕食鱼类，是水环境质量的指示物种。',
  },
  {
    id: 'B03', name: '黄腹角雉', latin: 'Tragopan caboti', group: 'bird', groupLabel: '鸟类',
    level: 1, levelLabel: '国家一级', habitat: 'forest', habitatLabel: '森林',
    region: '中国南方亚热带山地森林', soundType: 'galliform', vocal: true, color: '#d98a3d',
    description: '中国特有雉类，雄鸟头顶具蓝色肉角，腹部橙黄，体羽密布眼状斑，隐匿于常绿阔叶林林下，性情机警胆小。',
  },
  {
    id: 'B04', name: '绿尾虹雉', latin: 'Lophophorus lhuysii', group: 'bird', groupLabel: '鸟类',
    level: 1, levelLabel: '国家一级', habitat: 'mountain', habitatLabel: '高山岩地',
    region: '四川、甘肃、青海、云南高山', soundType: 'galliform', vocal: true, color: '#3f9e88',
    description: '大型高山雉类，雄鸟体色具金属绿、紫与铜色光泽，尾羽翠绿，栖息于海拔 3000–4500 米的高山草甸与灌丛，俗称"贝母鸡"。',
  },
  {
    id: 'B05', name: '褐马鸡', latin: 'Crossoptilon mantchuricum', group: 'bird', groupLabel: '鸟类',
    level: 1, levelLabel: '国家一级', habitat: 'forest', habitatLabel: '森林',
    region: '山西、河北、陕西、北京山地', soundType: 'galliform', vocal: true, color: '#8a6d4b',
    description: '体羽浓褐，尾羽修长上翘，耳后有白色颊须，集群活动于针阔混交林与灌丛，是中国特有珍稀雉类。',
  },
  {
    id: 'B06', name: '白颈长尾雉', latin: 'Syrmaticus ellioti', group: 'bird', groupLabel: '鸟类',
    level: 1, levelLabel: '国家一级', habitat: 'forest', habitatLabel: '森林',
    region: '华东、华南亚热带阔叶林', soundType: 'galliform', vocal: true, color: '#b98a5a',
    description: '雄鸟颈部灰白色，背羽栗褐并具黑色鳞纹，长尾具黑白横斑，隐匿于山地常绿阔叶林，晨昏下地觅食。',
  },
  {
    id: 'B07', name: '白鹤', latin: 'Leucogeranus leucogeranus', group: 'bird', groupLabel: '鸟类',
    level: 1, levelLabel: '国家一级', habitat: 'wetland', habitatLabel: '湿地',
    region: '长江中下游越冬，西伯利亚繁殖', soundType: 'crane', vocal: true, color: '#e8e4da',
    description: '通体白色，初级飞羽黑色，嘴和腿为暗红色，栖息于开阔湖泊、沼泽与滩涂，是大型迁徙涉禽，种群曾极度濒危。',
  },
  {
    id: 'B08', name: '丹顶鹤', latin: 'Grus japonensis', group: 'bird', groupLabel: '鸟类',
    level: 1, levelLabel: '国家一级', habitat: 'wetland', habitatLabel: '湿地',
    region: '东北繁殖，华东湿地越冬', soundType: 'crane', vocal: true, color: '#dfe6e2',
    description: '体羽洁白，头顶裸露朱红，次级和三级飞羽黑色垂于尾上，鸣声嘹亮，是文化中象征长寿与高洁的珍稀鹤类。',
  },
  {
    id: 'B09', name: '黑鹳', latin: 'Ciconia nigra', group: 'bird', groupLabel: '鸟类',
    level: 1, levelLabel: '国家一级', habitat: 'wetland', habitatLabel: '湿地',
    region: '北方繁殖，南方越冬，广布多省', soundType: 'wader', vocal: true, color: '#3a3f45',
    description: '体羽黑褐色并带金属绿紫光泽，腹部白色，嘴腿红色，栖息于河流沿岸、沼泽与湖泊，营巢于高大乔木或岩壁。',
  },
  {
    id: 'B10', name: '朱鹮', latin: 'Nipponia nippon', group: 'bird', groupLabel: '鸟类',
    level: 1, levelLabel: '国家一级', habitat: 'wetland', habitatLabel: '湿地',
    region: '陕西洋县及周边秦岭山麓', soundType: 'wader', vocal: true, color: '#e9a8b0',
    description: '体羽白色染粉红，脸盘裸露红色，嘴细长下弯，枕部具柳叶状冠羽，曾濒临灭绝，经保护后种群逐步恢复，为中国特有旗舰物种。',
  },
  {
    id: 'B11', name: '海南鳽', latin: 'Gorsachius magnificus', group: 'bird', groupLabel: '鸟类',
    level: 1, levelLabel: '国家一级', habitat: 'freshwater', habitatLabel: '淡水水域',
    region: '华南、海南溪流林间', soundType: 'wader', vocal: true, color: '#6b7a5a',
    description: '夜行性鹭类，体羽麻褐色具斑纹，隐匿于山溪旁密林中，白天静伏不动，晨昏活动觅食鱼类和两栖类，野外罕见。',
  },
  {
    id: 'B12', name: '白鹈鹕', latin: 'Pelecanus onocrotalus', group: 'bird', groupLabel: '鸟类',
    level: 1, levelLabel: '国家一级', habitat: 'wetland', habitatLabel: '湿地',
    region: '新疆、青海湖泊及东部越冬地', soundType: 'wader', vocal: true, color: '#e6e9ec',
    description: '大型游禽，体羽白色，喉囊巨大，嘴长而尖，成群活动于开阔湖泊与河口，集体围捕鱼类，翼展可达三米以上。',
  },
  {
    id: 'B13', name: '毛腿雕鸮', latin: 'Bubo bubo', group: 'bird', groupLabel: '鸟类',
    level: 1, levelLabel: '国家一级', habitat: 'mountain', habitatLabel: '高山岩地',
    region: '北方山地与荒漠岩壁', soundType: 'owl', vocal: true, color: '#5c4a3a',
    description: '大型鸮类，耳羽簇明显，体羽斑驳褐黄，跗跖被羽，夜间活动，捕食鼠类、野兔和鸟类，为夜行猛禽。',
  },
  {
    id: 'B14', name: '大杜鹃', latin: 'Cuculus canorus', group: 'bird', groupLabel: '鸟类',
    level: 2, levelLabel: '国家二级', habitat: 'forest', habitatLabel: '森林',
    region: '全国广泛繁殖，南方越冬', soundType: 'cuckoo', vocal: true, color: '#7a8a6a',
    description: '俗名布谷鸟，上体灰褐，腹具横斑，鸣声两声一度，营巢寄生，将卵产于其他雀形目鸟巢中代为抚育。',
  },
  {
    id: 'B15', name: '勺嘴鹬', latin: 'Calidris pygmaea', group: 'bird', groupLabel: '鸟类',
    level: 1, levelLabel: '国家一级', habitat: 'wetland', habitatLabel: '湿地',
    region: '华南沿海滩涂越冬', soundType: 'shorebird', vocal: true, color: '#c9a06a',
    description: '小型涉禽，嘴端呈铲形勺状，繁殖于西伯利亚苔原，越冬于中国沿海潮间带滩涂，全球种群数量极少，极危物种。',
  },
  {
    id: 'B16', name: '黑啄木鸟', latin: 'Dryocopus martius', group: 'bird', groupLabel: '鸟类',
    level: 2, levelLabel: '国家二级', habitat: 'forest', habitatLabel: '森林',
    region: '北方针叶林与混交林', soundType: 'woodpecker', vocal: true, color: '#2f3338',
    description: '体型最大的啄木鸟之一，通体黑色，雄鸟头顶朱红，在树干上凿洞取食蛀虫，敲击树干节奏响亮，为森林益鸟。',
  },
  {
    id: 'B17', name: '黑颈鹤', latin: 'Grus nigricollis', group: 'bird', groupLabel: '鸟类',
    level: 1, levelLabel: '国家一级', habitat: 'wetland', habitatLabel: '湿地',
    region: '青藏高原繁殖，云贵高原越冬', soundType: 'crane', vocal: true, color: '#4a5258',
    description: '世界上唯一栖息于高原的鹤类，体羽灰白，颈与尾近黑色，头顶裸露朱红，夏季在青藏高原沼泽繁殖，冬季迁至云贵高原越冬，是藏族文化中神圣的大鸟。',
  },

  // ============ 哺乳类 22 ============
  {
    id: 'M01', name: '虎', latin: 'Panthera tigris', group: 'mammal', groupLabel: '哺乳类',
    level: 1, levelLabel: '国家一级', habitat: 'forest', habitatLabel: '森林',
    region: '东北、华南、西南山地森林', soundType: 'mammal-roar', vocal: true, color: '#e08a3c',
    description: '大型猫科动物，体背橙黄具黑色横纹，独居山林，捕食鹿、野猪等有蹄类，是森林生态系统的旗舰顶级捕食者。',
  },
  {
    id: 'M02', name: '雪豹', latin: 'Panthera uncia', group: 'mammal', groupLabel: '哺乳类',
    level: 1, levelLabel: '国家一级', habitat: 'mountain', habitatLabel: '高山岩地',
    region: '新疆、西藏、青海、甘肃等高寒山岭', soundType: 'mammal-howl', vocal: true, color: '#9fb4c4',
    description: '栖息于海拔 3000–6000 米高山裸岩，体毛灰白具黑斑，尾粗长蓬松，善攀跃，以岩羊、盘羊等为食，号称"雪山之王"。',
  },
  {
    id: 'M03', name: '豹', latin: 'Panthera pardus', group: 'mammal', groupLabel: '哺乳类',
    level: 1, levelLabel: '国家一级', habitat: 'forest', habitatLabel: '森林',
    region: '华北、西南、华南山地', soundType: 'mammal-roar', vocal: true, color: '#c99a4a',
    description: '体黄满布黑色梅花状斑环，行动隐秘，善爬树与伏击，捕食中小型有蹄类和兽类，适应森林、灌丛与岩坡多种生境。',
  },
  {
    id: 'M04', name: '川金丝猴', latin: 'Rhinopithecus roxellana', group: 'mammal', groupLabel: '哺乳类',
    level: 1, levelLabel: '国家一级', habitat: 'forest', habitatLabel: '森林',
    region: '四川、陕西、甘肃山地森林', soundType: 'mammal-howl', vocal: true, color: '#b8a98a',
    description: '金色长毛，面蓝鼻上仰，树栖群居，活动于海拔 1500–3000 米针阔混交林，以嫩叶、芽、果实和树皮为食。',
  },
  {
    id: 'M05', name: '藏羚羊', latin: 'Pantholops hodgsonii', group: 'mammal', groupLabel: '哺乳类',
    level: 1, levelLabel: '国家一级', habitat: 'grassland', habitatLabel: '草原荒漠',
    region: '青海、西藏、新疆可可西里高原', soundType: 'mammal-bleat', vocal: true, color: '#d8c79a',
    description: '青藏高原特有羚羊，雄羊具黑色长角，适应高寒荒漠草原，季节性长途迁徙产羔，是高原生态系统的代表性物种。',
  },
  {
    id: 'M06', name: '大熊猫', latin: 'Ailuropoda melanoleuca', group: 'mammal', groupLabel: '哺乳类',
    level: 1, levelLabel: '国家一级', habitat: 'forest', habitatLabel: '森林',
    region: '四川、陕西、甘肃岷山邛崃山', soundType: 'mammal-bleat', vocal: true, color: '#e8e2d6',
    description: '中国特有国宝，体黑白相间，主食箭竹，栖息于亚热带山地竹林与针阔混交林，经多年保护种群由濒危降为易危。',
  },
  {
    id: 'M07', name: '亚洲象', latin: 'Elephas maximus', group: 'mammal', groupLabel: '哺乳类',
    level: 1, levelLabel: '国家一级', habitat: 'forest', habitatLabel: '森林',
    region: '云南西双版纳、普洱等地', soundType: 'mammal-roar', vocal: true, color: '#8a8578',
    description: '亚洲现存最大陆生动物，鼻长具指状突，耳较小，群居活动于热带季雨林与沟谷，以枝叶、果实和竹笋为食。',
  },
  {
    id: 'M08', name: '西黑冠长臂猿', latin: 'Nomascus concolor', group: 'mammal', groupLabel: '哺乳类',
    level: 1, levelLabel: '国家一级', habitat: 'forest', habitatLabel: '森林',
    region: '云南哀牢山、无量山', soundType: 'mammal-howl', vocal: true, color: '#4a4640',
    description: '树栖类人猿，臂行于树冠层，晨鸣嘹亮如警笛，家族群活动，栖息于中山湿性常绿阔叶林，全球种群仅千余只。',
  },
  {
    id: 'M09', name: '豺', latin: 'Cuon alpinus', group: 'mammal', groupLabel: '哺乳类',
    level: 1, levelLabel: '国家一级', habitat: 'forest', habitatLabel: '森林',
    region: '西北、西南、华南山地', soundType: 'mammal-howl', vocal: true, color: '#b96a3a',
    description: '形似犬而瘦小，体毛红棕，群居协作捕猎，捕食有蹄类，活动于山地森林与灌丛，种群数量稀少。',
  },
  {
    id: 'M10', name: '白唇鹿', latin: 'Przewalskium albirostris', group: 'mammal', groupLabel: '哺乳类',
    level: 1, levelLabel: '国家一级', habitat: 'mountain', habitatLabel: '高山岩地',
    region: '青藏高原东部高寒草甸灌丛', soundType: 'mammal-bleat', vocal: true, color: '#c9b28a',
    description: '大型鹿类，唇周白色，角大分叉，群居高寒草甸与灌丛，适应高海拔寒冷气候，为中国特有鹿种。',
  },
  {
    id: 'M11', name: '麋鹿', latin: 'Elaphurus davidianus', group: 'mammal', groupLabel: '哺乳类',
    level: 1, levelLabel: '国家一级', habitat: 'wetland', habitatLabel: '湿地',
    region: '江苏大丰、湖北石首等湿地重引入地', soundType: 'mammal-bleat', vocal: true, color: '#c4a878',
    description: '角形特殊似鹿非鹿，蹄宽大，尾长，俗称"四不像"，曾本土灭绝，经国际重引入后在滨海湿地与平原恢复种群。',
  },
  {
    id: 'M12', name: '野牦牛', latin: 'Bos mutus', group: 'mammal', groupLabel: '哺乳类',
    level: 1, levelLabel: '国家一级', habitat: 'grassland', habitatLabel: '草原荒漠',
    region: '青藏高原高寒荒漠草原', soundType: 'mammal-roar', vocal: true, color: '#5a5048',
    description: '体型粗大，体毛深褐下垂，肩峰隆起，群居高寒荒原地带，耐寒耐饥，是青藏高原代表性有蹄类。',
  },
  {
    id: 'M13', name: '蒙古野驴', latin: 'Equus hemionus', group: 'mammal', groupLabel: '哺乳类',
    level: 1, levelLabel: '国家一级', habitat: 'grassland', habitatLabel: '草原荒漠',
    region: '内蒙古、甘肃、新疆荒漠草原', soundType: 'mammal-howl', vocal: true, color: '#b98a5a',
    description: '形似骡而体形轻捷，善奔跑，集群活动于荒漠与半草原地带，耐旱，以荒漠灌木和草本为食。',
  },
  {
    id: 'M14', name: '小熊猫', latin: 'Ailurus fulgens', group: 'mammal', groupLabel: '哺乳类',
    level: 2, levelLabel: '国家二级', habitat: 'forest', habitatLabel: '森林',
    region: '四川、云南、云南高山竹林', soundType: 'mammal-bleat', vocal: true, color: '#d97a4a',
    description: '体红褐，脸面白色具斑纹，尾环粗长，树栖，主食竹笋、嫩叶和果实，栖息于喜马拉雅东坡针阔混交林。',
  },
  {
    id: 'M15', name: '黑熊', latin: 'Ursus thibetanus', group: 'mammal', groupLabel: '哺乳类',
    level: 2, levelLabel: '国家二级', habitat: 'forest', habitatLabel: '森林',
    region: '东北、华北、西南山地森林', soundType: 'mammal-roar', vocal: true, color: '#3a3a38',
    description: '体黑色，胸部具白色新月斑，善爬树，杂食，食果实、根茎、昆虫和小型兽类，冬季于树洞或岩洞冬眠。',
  },
  {
    id: 'M16', name: '棕熊', latin: 'Ursus arctos', group: 'mammal', groupLabel: '哺乳类',
    level: 2, levelLabel: '国家二级', habitat: 'mountain', habitatLabel: '高山岩地',
    region: '东北、西北、青藏高原山地', soundType: 'mammal-roar', vocal: true, color: '#7a5a3e',
    description: '体型硕大，体毛棕褐，肩背隆起，杂食性，活动于山地森林、灌丛和高山草甸，食植物根茎、果实及动物。',
  },
  {
    id: 'M17', name: '紫貂', latin: 'Martes zibellina', group: 'mammal', groupLabel: '哺乳类',
    level: 1, levelLabel: '国家一级', habitat: 'forest', habitatLabel: '森林',
    region: '东北大兴安岭、长白山针叶林', soundType: 'mammal-bleat', vocal: true, color: '#5a3a2e',
    description: '体形细长，体毛黑褐柔密，树栖穴居，捕食鼠类、小鸟和昆虫，活动于寒温带原始针叶林，皮毛名贵。',
  },
  {
    id: 'M18', name: '貂熊', latin: 'Gulo gulo', group: 'mammal', groupLabel: '哺乳类',
    level: 1, levelLabel: '国家一级', habitat: 'forest', habitatLabel: '森林',
    region: '东北大兴安岭寒温带林区', soundType: 'mammal-howl', vocal: true, color: '#4a4038',
    description: '鼬科最大者，体粗壮，体毛黑褐具浅斑，行动强悍，食性杂，捕食小型兽类并食腐，栖息于原始泰加林。',
  },
  {
    id: 'M19', name: '水獭', latin: 'Lutra lutra', group: 'mammal', groupLabel: '哺乳类',
    level: 2, levelLabel: '国家二级', habitat: 'freshwater', habitatLabel: '淡水水域',
    region: '南方及东北河流、湖泊沿岸', soundType: 'mammal-bleat', vocal: true, color: '#5a6a5a',
    description: '半水栖兽类，体流线型，趾具蹼，善潜水捕鱼，活动于水质较好的河流溪谷，岸边穴居。',
  },
  {
    id: 'M20', name: '林麝', latin: 'Moschus berezovskii', group: 'mammal', groupLabel: '哺乳类',
    level: 1, levelLabel: '国家一级', habitat: 'forest', habitatLabel: '森林',
    region: '西北、西南山地针阔混交林', soundType: 'mammal-bleat', vocal: true, color: '#8a7258',
    description: '小型麝类，无角，雄兽具獠牙和麝香腺，耳大直立，栖息于山地密林灌丛，以树叶、嫩芽和苔藓为食。',
  },
  {
    id: 'M21', name: '野牛', latin: 'Bos gaurus', group: 'mammal', groupLabel: '哺乳类',
    level: 1, levelLabel: '国家一级', habitat: 'forest', habitatLabel: '森林',
    region: '云南、西南热带亚热带山林', soundType: 'mammal-roar', vocal: true, color: '#4a3e34',
    description: '现存最大野生牛类，体深褐，四肢下半段白色，群居林缘沟谷，以草本、嫩枝和树叶为食，性情警觉。',
  },
  {
    id: 'M22', name: '蜂猴', latin: 'Nycticebus bengalensis', group: 'mammal', groupLabel: '哺乳类',
    level: 1, levelLabel: '国家一级', habitat: 'forest', habitatLabel: '森林',
    region: '云南、广西热带季雨林', soundType: 'mammal-bleat', vocal: true, color: '#9a8a5a',
    description: '小型原猴，行动缓慢，树栖夜行，眼大面圆，指趾具抓握盘，食果实、昆虫和树胶，为中国最原始的灵长类之一。',
  },
  {
    id: 'M23', name: '华南虎', latin: 'Panthera tigris amoyensis', group: 'mammal', groupLabel: '哺乳类',
    level: 1, levelLabel: '国家一级', habitat: 'forest', habitatLabel: '森林',
    region: '中国南方山地森林（野外几近消失）', soundType: 'mammal-roar', vocal: true, color: '#d97a3a',
    description: '中国特有虎亚种，又称"中国虎"，体较小而毛色鲜亮、条纹较窄，曾广布于南方山林；野外种群几近消失，现主要依靠人工繁育种群维持。',
  },

  // ============ 水生动物 18 ============
  // 鲸豚 6（可发声）
  {
    id: 'A01', name: '中华白海豚', latin: 'Sousa chinensis', group: 'aquatic', groupLabel: '水生动物',
    level: 1, levelLabel: '国家一级', habitat: 'ocean', habitatLabel: '海洋',
    region: '华南沿海河口与近岸海域', soundType: 'cetacean', vocal: true, color: '#e8c9c9',
    description: '近岸齿鲸，体色随年龄由灰转粉白，以调频哨叫和回声定位 click 交流，栖息于河口咸淡水交汇区，有"海上大熊猫"之称。',
  },
  {
    id: 'A02', name: '长江江豚', latin: 'Neophocaena asiaeorientalis', group: 'aquatic', groupLabel: '水生动物',
    level: 1, levelLabel: '国家一级', habitat: 'freshwater', habitatLabel: '淡水水域',
    region: '长江中下游干流及通江湖泊', soundType: 'cetacean', vocal: true, color: '#7a8a8a',
    description: '小型齿鲸，无背鳍，体灰黑，吻短钝，靠鼻道复合体发出嘎吱与啾啾声交流，是长江仅存的淡水鲸类。',
  },
  {
    id: 'A03', name: '糙齿海豚', latin: 'Steno bredanensis', group: 'aquatic', groupLabel: '水生动物',
    level: 2, levelLabel: '国家二级', habitat: 'ocean', habitatLabel: '海洋',
    region: '东海、南海暖水海域', soundType: 'cetacean', vocal: true, color: '#6a7a8a',
    description: '中型海豚，喙细长，体背深灰腹侧渐淡，齿面具皱褶，成群活动于外海，以鱼类和头足类为食。',
  },
  {
    id: 'A04', name: '虎鲸', latin: 'Orcinus orca', group: 'aquatic', groupLabel: '水生动物',
    level: 2, levelLabel: '国家二级', habitat: 'ocean', habitatLabel: '海洋',
    region: '黄海、东海、南海偶见', soundType: 'cetacean', vocal: true, color: '#3a3f45',
    description: '大型齿鲸，体黑白对比鲜明，群居捕猎，靠高频脉冲与哨声协同交流，为海洋顶级捕食者之一。',
  },
  {
    id: 'A05', name: '灰鲸', latin: 'Eschrichtius robustus', group: 'aquatic', groupLabel: '水生动物',
    level: 1, levelLabel: '国家一级', habitat: 'ocean', habitatLabel: '海洋',
    region: '西北太平洋近海洄游通道', soundType: 'cetacean', vocal: true, color: '#8a7a6a',
    description: '须鲸类，体灰褐色具浅色斑，喉部有两条喉沟，近海底栖觅食，发出低频哼鸣用于长距离交流。',
  },
  {
    id: 'A06', name: '儒艮', latin: 'Dugong dugon', group: 'aquatic', groupLabel: '水生动物',
    level: 1, levelLabel: '国家一级', habitat: 'ocean', habitatLabel: '海洋',
    region: '广西北部湾、海南西北沿岸海草床', soundType: 'cetacean', vocal: true, color: '#7a8a7a',
    description: '海牛目草食性海洋兽类，体纺锤形，尾鳍叉形，以海草为食，中国海域种群已极度稀少，为重点保护对象。',
  },
  {
    id: 'A19', name: '白鳍豚', latin: 'Lipotes vexillifer', group: 'aquatic', groupLabel: '水生动物',
    level: 1, levelLabel: '国家一级', habitat: 'freshwater', habitatLabel: '淡水水域',
    region: '长江中下游干流及通江湖泊', soundType: 'cetacean', vocal: true, color: '#8a9aa8',
    description: '中国长江特有淡水鲸类，体纺锤形，吻尖长，皮肤滑腻，眼小如豆，靠回声定位在十几公里外与同伴联系；分布狭窄，比大熊猫更古老、更稀少，现处于极危状态。',
  },
  // 鱼类 7（无声/低鸣，图鉴展示）
  {
    id: 'A07', name: '中华鲟', latin: 'Acipenser sinensis', group: 'aquatic', groupLabel: '水生动物',
    level: 1, levelLabel: '国家一级', habitat: 'freshwater', habitatLabel: '淡水水域',
    region: '长江及东南沿海洄游', soundType: 'none', vocal: false, color: '#6a7a8a',
    description: '大型海河洄游鲟鱼，体被骨板，吻尖长，远古孑遗鱼类，在长江上游产卵、近海育肥，现为极危物种。',
  },
  {
    id: 'A08', name: '长江鲟', latin: 'Acipenser dabryanus', group: 'aquatic', groupLabel: '水生动物',
    level: 1, levelLabel: '国家一级', habitat: 'freshwater', habitatLabel: '淡水水域',
    region: '金沙江下游及长江上游', soundType: 'none', vocal: false, color: '#7a8a9a',
    description: '淡水定居性鲟鱼，不做长距离洄游，曾宣布野外灭绝，经人工放流与原位繁育试验，野外种群正在恢复。',
  },
  {
    id: 'A09', name: '鳇', latin: 'Huso dauricus', group: 'aquatic', groupLabel: '水生动物',
    level: 1, levelLabel: '国家一级', habitat: 'freshwater', habitatLabel: '淡水水域',
    region: '黑龙江、松花江流域', soundType: 'none', vocal: false, color: '#5a6a7a',
    description: '大型鲟科鱼类，体延长，口下位，背骨板明显，冷水性淡水鱼，野外种群受捕捞和水利影响严重。',
  },
  {
    id: 'A10', name: '黄唇鱼', latin: 'Bahaba taipingensis', group: 'aquatic', groupLabel: '水生动物',
    level: 1, levelLabel: '国家一级', habitat: 'ocean', habitatLabel: '海洋',
    region: '东海、南海河口咸淡水', soundType: 'none', vocal: false, color: '#8a7a5a',
    description: '大型石首鱼，体背棕黄，鳔发达，栖息于河口近岸，因过度捕捞资源锐减，为中国特有珍稀鱼类。',
  },
  {
    id: 'A11', name: '松江鲈', latin: 'Trachidermus fasciatus', group: 'aquatic', groupLabel: '水生动物',
    level: 2, levelLabel: '国家二级', habitat: 'freshwater', habitatLabel: '淡水水域',
    region: '东海沿岸及长江、黄河河口', soundType: 'none', vocal: false, color: '#9a8a6a',
    description: '小型降海洄游杜父鱼，体具褐色斑纹，鳃盖膜橘红，历史上为江南名鱼，野生种群需重点保护。',
  },
  {
    id: 'A12', name: '花鳗鲡', latin: 'Anguilla marmorata', group: 'aquatic', groupLabel: '水生动物',
    level: 2, levelLabel: '国家二级', habitat: 'freshwater', habitatLabel: '淡水水域',
    region: '南方溪流及南海洄游', soundType: 'none', vocal: false, color: '#6a5a4a',
    description: '大型降海洄游鳗类，体延长呈蛇形，体表具云状斑纹，淡水生长、深海产卵，栖息于南方山溪河流。',
  },
  {
    id: 'A13', name: '鲸鲨', latin: 'Rhincodon typus', group: 'aquatic', groupLabel: '水生动物',
    level: 2, levelLabel: '国家二级', habitat: 'ocean', habitatLabel: '海洋',
    region: '南海、东海暖水海域', soundType: 'none', vocal: false, color: '#4a6a7a',
    description: '现存最大鱼类，体灰蓝具白色斑点，滤食浮游生物和小型鱼虾，性情温和，为远洋大型软骨鱼。',
  },
  {
    id: 'A18', name: '胭脂鱼', latin: 'Myxocyprinus asiaticus', group: 'aquatic', groupLabel: '水生动物',
    level: 2, levelLabel: '国家二级', habitat: 'freshwater', habitatLabel: '淡水水域',
    region: '长江上游及附属湖泊', soundType: 'none', vocal: false, color: '#c97a6a',
    description: '中国特有大型鲤科鱼类，体侧高，幼鱼体侧具黑色纵纹，成鱼体色偏胭脂红，栖息于江河中下层，为长江珍稀土著鱼。',
  },
  // 龟鳖 4（无声，图鉴展示）
  {
    id: 'A14', name: '绿海龟', latin: 'Chelonia mydas', group: 'aquatic', groupLabel: '水生动物',
    level: 1, levelLabel: '国家一级', habitat: 'ocean', habitatLabel: '海洋',
    region: '南海西沙、南沙及华南沿岸', soundType: 'none', vocal: false, color: '#5a8a6a',
    description: '大型海龟，背甲橄榄绿，鳍状肢善游，成年以海草藻类为食，上沙滩产卵，中国南海有成熟产卵场。',
  },
  {
    id: 'A15', name: '玳瑁', latin: 'Eretmochelys imbricata', group: 'aquatic', groupLabel: '水生动物',
    level: 1, levelLabel: '国家一级', habitat: 'ocean', habitatLabel: '海洋',
    region: '南海珊瑚礁海域', soundType: 'none', vocal: false, color: '#7a9a8a',
    description: '海龟科，嘴呈鹰嘴状，背甲覆瓦状排列，色彩斑斓，以海绵、珊瑚和无脊椎动物为食，栖息于珊瑚礁区。',
  },
  {
    id: 'A16', name: '太平洋丽龟', latin: 'Lepidochelys olivacea', group: 'aquatic', groupLabel: '水生动物',
    level: 1, levelLabel: '国家一级', habitat: 'ocean', habitatLabel: '海洋',
    region: '南海热带海域', soundType: 'none', vocal: false, color: '#8a9a7a',
    description: '小型海龟，背甲橄榄灰色，成群上岸产卵，栖息于热带浅海，是中国海域记录到的海龟种类之一。',
  },
  {
    id: 'A17', name: '红海龟', latin: 'Caretta caretta', group: 'aquatic', groupLabel: '水生动物',
    level: 1, levelLabel: '国家一级', habitat: 'ocean', habitatLabel: '海洋',
    region: '东海、南海近岸', soundType: 'none', vocal: false, color: '#a87a5a',
    description: '大型海龟，头大喙强，背甲红褐，食底栖无脊椎动物和水母，远洋洄游，中国海域有零星记录。',
  },

  // ============ 两栖爬行 11 ============
  {
    id: 'H01', name: '扬子鳄', latin: 'Alligator sinensis', group: 'herp', groupLabel: '两栖爬行',
    level: 1, levelLabel: '国家一级', habitat: 'freshwater', habitatLabel: '淡水水域',
    region: '长江中下游安徽、浙江、江苏', soundType: 'hiss', vocal: true, color: '#6a7a5a',
    description: '中国特有小型鳄类，两亿年孑遗"活化石"，无声带，靠胸腹压气发出鼓噪低吼，穴居河湖浅滩，野外种群经保护逐步恢复。',
  },
  {
    id: 'H02', name: '孟加拉巨蜥', latin: 'Varanus bengalensis', group: 'herp', groupLabel: '两栖爬行',
    level: 1, levelLabel: '国家一级', habitat: 'forest', habitatLabel: '森林',
    region: '云南、广西热带亚热带林区', soundType: 'hiss', vocal: true, color: '#7a6a4a',
    description: '大型蜥蜴，体灰褐具斑纹，四肢强健，善攀爬与游泳，食小型兽类、鸟卵和昆虫，活动于林缘灌丛。',
  },
  {
    id: 'H03', name: '圆鼻巨蜥', latin: 'Varanus salvator', group: 'herp', groupLabel: '两栖爬行',
    level: 1, levelLabel: '国家一级', habitat: 'freshwater', habitatLabel: '淡水水域',
    region: '云南、广西、海南溪流沿岸', soundType: 'hiss', vocal: true, color: '#5a5a4a',
    description: '半水栖巨蜥，鼻孔圆形，体黑黄相间，善泳，活动于河湖岸边与沼泽，食鱼、蛙和动物腐尸。',
  },
  {
    id: 'H04', name: '鳄蜥', latin: 'Shinisaurus crocodilurus', group: 'herp', groupLabel: '两栖爬行',
    level: 1, levelLabel: '国家一级', habitat: 'freshwater', habitatLabel: '淡水水域',
    region: '广西、广东山溪沟谷', soundType: 'hiss', vocal: true, color: '#4a5a4a',
    description: '中国特有珍稀蜥蜴，尾侧扁似鳄，栖于山间溪流旁灌丛，昼伏夜出，捕食昆虫和小型无脊椎动物。',
  },
  {
    id: 'H05', name: '蟒蛇', latin: 'Python bivittatus', group: 'herp', groupLabel: '两栖爬行',
    level: 2, levelLabel: '国家二级', habitat: 'forest', habitatLabel: '森林',
    region: '华南、西南热带亚热带林区', soundType: 'hiss', vocal: true, color: '#6a5a3a',
    description: '大型无毒蛇，体黄褐具云状斑纹，树栖与地面活动，靠缠绕捕猎哺乳类和鸟类，遇扰发出嘶嘶警示声。',
  },
  {
    id: 'H06', name: '眼镜王蛇', latin: 'Ophiophagus hannah', group: 'herp', groupLabel: '两栖爬行',
    level: 2, levelLabel: '国家二级', habitat: 'forest', habitatLabel: '森林',
    region: '云南、贵州、福建、两广、海南', soundType: 'hiss', vocal: true, color: '#3a4a3a',
    description: '世界最长剧毒蛇，颈背具倒 V 形斑纹，主动捕食蛇类，昼行性，受惊时膨颈并发出低沉嘶鸣。',
  },
  {
    id: 'H07', name: '虎纹蛙', latin: 'Hoplobatrachus chinensis', group: 'herp', groupLabel: '两栖爬行',
    level: 2, levelLabel: '国家二级', habitat: 'freshwater', habitatLabel: '淡水水域',
    region: '南方稻田、池塘与沟边', soundType: 'croak', vocal: true, color: '#8a7a3a',
    description: '大型蛙类，体背黄绿具深色虎纹，后肢粗壮，善跳跃，捕食昆虫和小型蛙类，繁殖期雄蛙发出洪亮呱鸣。',
  },
  {
    id: 'H08', name: '海南湍蛙', latin: 'Amolops hainanensis', group: 'herp', groupLabel: '两栖爬行',
    level: 2, levelLabel: '国家二级', habitat: 'freshwater', habitatLabel: '淡水水域',
    region: '海南山溪急流', soundType: 'croak', vocal: true, color: '#5a7a6a',
    description: '溪流型蛙类，指趾具吸盘，贴附于急流岩石，皮肤光滑，适应山溪高氧环境，雄蛙发出溪涧蛙鸣。',
  },
  {
    id: 'H09', name: '务川臭蛙', latin: 'Odorrana wuchuanensis', group: 'herp', groupLabel: '两栖爬行',
    level: 2, levelLabel: '国家二级', habitat: 'freshwater', habitatLabel: '淡水水域',
    region: '贵州喀斯特溶洞溪流', soundType: 'croak', vocal: true, color: '#6a8a8a',
    description: '中国特有臭蛙，栖于喀斯特溶洞周边阴湿溪流，体色翠绿具斑，繁殖期在水边发出清亮呱声。',
  },
  {
    id: 'H10', name: '水城角蟾', latin: 'Xenophrys shuichengensis', group: 'herp', groupLabel: '两栖爬行',
    level: 2, levelLabel: '国家二级', habitat: 'forest', habitatLabel: '森林',
    region: '贵州中山常绿阔叶林溪旁', soundType: 'croak', vocal: true, color: '#7a6a4a',
    description: '角蟾科物种，体扁平，吻部具角状突，隐匿于林下落叶与溪石间，繁殖季雄蟾发出低沉鼓鸣。',
  },
  {
    id: 'H11', name: '凉北齿蟾', latin: 'Oreolalax liangbeiensis', group: 'herp', groupLabel: '两栖爬行',
    level: 2, levelLabel: '国家二级', habitat: 'mountain', habitatLabel: '高山岩地',
    region: '四川凉山高山溪流', soundType: 'croak', vocal: true, color: '#6a5a4a',
    description: '高山蟾类，体背具疣粒，栖于海拔较高山溪石下，蝌蚪溪流生活，成蟾繁殖期发出低鸣鼓噪。',
  }
]

// 详情页预留信息位：后续补充种群数量、习性、濒危现状时，可在对应条目上直接覆盖。
// population 种群数量（野外估算，文字描述）；habit 生活习性；threat 濒危现状与受胁原因。
import { speciesFacts } from './species-facts.js'
const defaults = { population: '', habit: '', threat: '' }
export const speciesListNormalized = speciesList.map((s) => ({
  ...defaults,
  ...s,
  ...(speciesFacts[s.id] || {})
}))
