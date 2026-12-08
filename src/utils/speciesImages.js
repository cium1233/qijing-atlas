// 物种本地图片解析
// 目录约定：src/assets/species/<物种id>/card.jpg （列表卡面）
//           src/assets/species/<物种id>/hero.jpg （详情大图）
// 支持扩展名：.jpg / .jpeg / .png / .webp
// 未放入图片时返回 null，页面自动回退到类群 emoji + 渐变占位。

const cardModules = import.meta.glob('../assets/species/*/card.*', {
  eager: true,
  import: 'default'
})
const heroModules = import.meta.glob('../assets/species/*/hero.*', {
  eager: true,
  import: 'default'
})

function mapById(modules) {
  const out = {}
  for (const [path, url] of Object.entries(modules)) {
    const m = path.match(/species\/([^/]+)\/(card|hero)\./)
    if (m) out[m[1]] = url
  }
  return out
}

const cardMap = mapById(cardModules)
const heroMap = mapById(heroModules)

export function getCardImage(id) {
  return cardMap[id] || null
}

export function getHeroImage(id) {
  return heroMap[id] || null
}
