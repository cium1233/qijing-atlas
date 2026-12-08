// 批量为物种抓取本地配图：src/assets/species/<id>/card.jpg（卡面）与 hero.jpg（详情大图）
// 数据源：iNaturalist 公开分类数据 API，按拉丁学名匹配物种，取前两张不同野外照片。
// 用法：node scripts/fetch-species-images.mjs [id1 id2 ...]   不传则全部
// 说明：仅用于课程演示；未取到图的物种保留 emoji 渐变回退。
import https from 'node:https'
import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { speciesList } from '../src/data/species.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const OUT = path.join(ROOT, 'src/assets/species')
const UA = 'Mozilla/5.0 (compatible; QijingAtlas/1.0)'

function request(url, redirects = 0) {
  return new Promise((resolve, reject) => {
    const lib = url.startsWith('https:') ? https : http
    lib.get(url, { headers: { 'User-Agent': UA, Accept: 'application/json,image/*' } }, (res) => {
      if ([301, 302, 303, 307, 308].includes(res.statusCode) && res.headers.location && redirects < 5) {
        const next = new URL(res.headers.location, url).toString()
        res.resume()
        return resolve(request(next, redirects + 1))
      }
      if (res.statusCode >= 400) { res.resume(); return reject(new Error('HTTP ' + res.statusCode)) }
      const chunks = []
      res.on('data', (c) => chunks.push(c))
      res.on('end', () => resolve({ buf: Buffer.concat(chunks), type: res.headers['content-type'] || '' }))
    }).on('error', reject)
  })
}

async function getJson(url) {
  const { buf } = await request(url)
  return JSON.parse(buf.toString('utf8'))
}

// 把 square/small/medium 缩略图链接替换为 large 原图
function toLarge(thumbUrl) {
  return thumbUrl.replace(/\/(square|small|medium|thumbnail)\./, '/large.')
}

async function findTaxon(latin) {
  const q = encodeURIComponent(latin)
  const auto = await getJson(`https://api.inaturalist.org/v1/taxa/autocomplete?q=${q}`)
  let t = (auto.results || []).find((r) => r.name && r.name.toLowerCase() === latin.toLowerCase())
    || (auto.results || [])[0]
  if (!t) return null
  // 取详情以拿到 taxon_photos
  const detail = await getJson(`https://api.inaturalist.org/v1/taxa/${t.id}`)
  const full = detail.results && detail.results[0]
  return full || t
}

const IMG_MAGIC = [
  ['jpg', [0xff, 0xd8, 0xff]],
  ['png', [0x89, 0x50, 0x4e, 0x47]],
  ['webp', [0x52, 0x49, 0x46, 0x46]]
]
function sniff(buf) {
  for (const [ext, sig] of IMG_MAGIC) {
    if (sig.every((b, i) => buf[i] === b)) return ext
  }
  return null
}

async function downloadImage(url) {
  const { buf, type } = await request(url)
  if (buf.length < 6000) throw new Error('too small ' + buf.length)
  const ext = sniff(buf) || (type.includes('png') ? 'png' : type.includes('webp') ? 'webp' : 'jpg')
  return { buf, ext }
}

async function ensureTwo(sp) {
  const dir = path.join(OUT, sp.id)
  fs.mkdirSync(dir, { recursive: true })
  const taxon = await findTaxon(sp.latin)
  const photos = (taxon && taxon.taxon_photos || []).map((p) => p.photo && p.photo.url).filter(Boolean)
  if (!photos.length) { console.log(`✗ ${sp.id} ${sp.name} 分类无照片`); return false }

  const picked = []
  const seen = new Set()
  for (const thumb of photos) {
    if (picked.length >= 2) break
    const large = toLarge(thumb)
    const key = large.split('/photos/')[1]?.split('/')[0] || large
    if (seen.has(key)) continue
    seen.add(key)
    try {
      const img = await downloadImage(large)
      picked.push(img)
    } catch { /* 该 large 不可用，跳过 */ }
  }
  if (!picked.length) { console.log(`✗ ${sp.id} ${sp.name} 图片下载失败`); return false }

  const roles = ['card', 'hero']
  picked.forEach((img, i) => {
    fs.writeFileSync(path.join(dir, `${roles[i]}.${img.ext}`), img.buf)
  })
  console.log(`${picked.length === 2 ? '✓' : '△'} ${sp.id} ${sp.name}  ${picked.length}/2 张`)
  return true
}

const only = process.argv.slice(2)
const list = only.length ? speciesList.filter((s) => only.includes(s.id)) : speciesList

for (const sp of list) {
  try { await ensureTwo(sp) } catch (e) { console.log(`✗ ${sp.id} ${sp.name} ${e.message}`) }
}
console.log('done')
