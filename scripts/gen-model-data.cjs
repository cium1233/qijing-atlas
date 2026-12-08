// 读取 public/models/*.glb，生成 base64 内置数据模块，供页面在 file:// 下内存加载。
// 运行：node scripts/gen-model-data.mjs
const fs = require('fs')
const path = require('path')

const root = path.join(__dirname, '..')
const modelsDir = path.join(root, 'model-assets', 'models')
const outFile = path.join(root, 'src', 'data', 'models-data.js')

const files = fs.readdirSync(modelsDir).filter((f) => f.endsWith('.glb')).sort()
const entries = files.map((f) => {
  const arch = f.replace(/\.glb$/, '')
  const buf = fs.readFileSync(path.join(modelsDir, f))
  return { arch, b64: buf.toString('base64'), kb: Math.round(buf.length / 1024) }
})

let totalKb = 0
const lines = entries.map((e) => {
  totalKb += e.kb
  return `  ${JSON.stringify(e.arch)}: ${JSON.stringify(e.b64)}`
})

const content = `// 自动生成：模型 base64 内置数据，勿手改。重新生成：node scripts/gen-model-data.mjs
// 共 ${entries.length} 个原型，源文件合计约 ${totalKb} KB。
export const MODEL_B64 = {
${lines.join(',\n')}
}
`
fs.writeFileSync(outFile, content, 'utf8')
console.log(`written ${outFile}`)
console.log(`archetypes: ${entries.length}, source total ${totalKb} KB, b64 KB ${Math.round(totalKb * 4 / 3)}`)
