// 读取 china-boundary.geojson，抽取外环并投影为简化 SVG path，输出到 svg-path.txt
import { readFileSync, writeFileSync } from 'node:fs'

const geo = JSON.parse(readFileSync('./china-boundary.geojson', 'utf-8'))

// 收集所有外环（第一环）
const rings = []
for (const f of geo.features) {
  const g = f.geometry
  if (!g) continue
  if (g.type === 'Polygon') rings.push(g.coordinates[0])
  else if (g.type === 'MultiPolygon') g.coordinates.forEach((p) => rings.push(p[0]))
}

// 计算经纬度边界
let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity
for (const r of rings) for (const [x, y] of r) {
  minX = Math.min(minX, x); maxX = Math.max(maxX, x)
  minY = Math.min(minY, y); maxY = Math.max(maxY, y)
}

// 投影到 1000x720 视图框，保留边距
const W = 1000, H = 720, pad = 40
const sx = (v) => pad + ((v - minX) / (maxX - minX)) * (W - pad * 2)
const sy = (v) => H - pad - ((v - minY) / (maxY - minY)) * (H - pad * 2)

// 抽稀：Douglas-Peucker 简化
function dist(a, b) { const dx = a[0]-b[0], dy = a[1]-b[1]; return Math.sqrt(dx*dx+dy*dy) }
function dp(points, epsilon) {
  if (points.length < 3) return points
  let maxD = 0, idx = 0
  for (let i = 1; i < points.length - 1; i++) {
    const d = dist(points[i], points[0]) + dist(points[i], points[points.length-1])
    if (d > maxD) { maxD = d; idx = i }
  }
  if (maxD < epsilon) return [points[0], points[points.length-1]]
  return [...dp(points.slice(0, idx+1), epsilon), ...dp(points.slice(idx), epsilon).slice(1)]
}

// 计算环面积，过滤过小的岛礁碎片
function ringArea(r) {
  let a = 0
  for (let i = 0; i < r.length; i++) {
    const [x1, y1] = r[i], [x2, y2] = r[(i + 1) % r.length]
    a += x1 * y2 - x2 * y1
  }
  return Math.abs(a) / 2
}

const bigRings = rings.filter((r) => ringArea(r) > 0.02)

const paths = bigRings.map((r) => {
  const simple = dp(r, 0.4)
  const d = simple.map((pt, i) => {
    const x = sx(pt[0]).toFixed(1), y = sy(pt[1]).toFixed(1)
    return (i === 0 ? `M${x},${y}` : `L${x},${y}`)
  }).join(' ') + ' Z'
  return d
})

writeFileSync('./svg-path.txt', paths.join('\n'), 'utf-8')

// 生成可直接被组件引用的 JS 模块
const js = `// 由 scripts/geojson-to-svg.mjs 自动生成，请勿手改
export const chinaOutlinePaths = ${JSON.stringify(paths, null, 2)}
`
writeFileSync('./src/data/china-outline.js', js, 'utf-8')

// 物种代表经纬度（lon, lat），用于地图点位落位
const speciesLonLat = {
  // 鸟类
  B01: [103, 36], B02: [126, 46], B03: [114, 26], B04: [102, 31],
  B05: [112, 38], B06: [118, 28], B07: [118, 32], B08: [124, 45],
  B09: [110, 34], B10: [108, 33], B11: [110, 20], B12: [90, 38],
  B13: [100, 40], B14: [112, 30], B15: [116, 22], B16: [125, 48],
  B17: [91, 32],
  // 哺乳类
  M01: [128, 42], M02: [88, 36], M03: [110, 35], M04: [104, 33],
  M05: [92, 35], M06: [104, 33], M07: [101, 22], M08: [101, 25],
  M09: [102, 33], M10: [97, 34], M11: [120, 33], M12: [90, 33],
  M13: [105, 42], M14: [102, 28], M15: [122, 42], M16: [95, 38],
  M17: [124, 49], M18: [123, 50], M19: [113, 30], M20: [105, 35],
  M21: [101, 24], M22: [108, 23], M23: [112, 26],
  // 水生动物
  A01: [114, 22], A02: [115, 30], A03: [122, 28], A04: [120, 33],
  A05: [125, 35], A06: [108, 21], A07: [118, 30], A08: [103, 28],
  A19: [114, 30],
  A09: [127, 48], A10: [119, 26], A11: [120, 35], A12: [115, 24],
  A13: [118, 20], A18: [104, 29], A14: [112, 16], A15: [113, 15],
  A16: [111, 14], A17: [119, 25],
  // 两栖爬行
  H01: [118, 31], H02: [102, 24], H03: [102, 23], H04: [112, 24],
  H05: [108, 25], H06: [105, 25], H07: [113, 27], H08: [110, 19],
  H09: [107, 28], H10: [105, 27], H11: [102, 28]
}

// 与轮廓相同的投影（复用上方 sx/sy）
const points = {}
for (const [id, [lon, lat]] of Object.entries(speciesLonLat)) {
  points[id] = { x: +sx(lon).toFixed(1), y: +sy(lat).toFixed(1) }
}
const pointJs = `// 由 scripts/geojson-to-svg.mjs 自动生成，请勿手改
export const speciesMapPoints = ${JSON.stringify(points, null, 2)}
`
writeFileSync('./src/data/species-map-points.js', pointJs, 'utf-8')

console.log('rings:', rings.length, 'paths written:', paths.length)
console.log('bbox:', minX.toFixed(2), minY.toFixed(2), maxX.toFixed(2), maxY.toFixed(2))
console.log('points:', Object.keys(points).length)
