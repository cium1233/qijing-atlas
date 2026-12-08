// 3D 原型模型映射
// 规则：仅当内置低模与物种外形大类匹配时才绑定；找不到合适模型的物种返回 null，
// 详情页 3D 视图显示「缺少模型」，不再用近似原型勉强搭配（如猫凑虎、鸽凑鹤）。
// 原型模型在构建期由 scripts/gen-model-data.cjs 转为 base64 内置进 models-data.js，
// 查看器内存解析，不请求外部文件，双击 file:// 即可显示。

// 物种 id → 原型名（原型名对应 MODEL_B64 的键）
const SPECIES_ARCH = {
  // 哺乳类（外形大类匹配的物种）
  M06: 'bear',      // 大熊猫（熊科）
  M07: 'elephant',  // 亚洲象
  M05: 'goat',      // 藏羚羊（有蹄类）
  M10: 'deer',      // 白唇鹿
  M12: 'cow',       // 野牦牛（牛科）
  M13: 'donkey',    // 蒙古野驴（马科）
  // 鸟类
  B13: 'owl',       // 毛腿雕鸮（鸮形猛禽）
  B02: 'duck',      // 中华秋沙鸭（游禽）
  // 水生动物
  A01: 'dolphin',   // 中华白海豚（鲸豚）
  A13: 'shark',     // 鲸鲨（软骨鱼）
  A14: 'turtle',    // 绿海龟
  // 两栖爬行
  H01: 'croc',      // 扬子鳄
  H07: 'frog',      // 虎纹蛙
}

// 按物种 id 取原型名；无对应原型时返回 null
export function getModelArch(id) {
  return SPECIES_ARCH[id] || null
}
