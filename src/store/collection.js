// 寻迹收集状态：灵韵（萤火虫）/ 已收录物种 / 生态碎片
// 本地 localStorage 持久化，刷新不丢；单文件 file:// 可用。
import { reactive, watch } from 'vue'

const STORAGE_KEY = 'qijing-collection'
export const COLLECT_MAX = 10
export const REPEAT_FRAGMENTS = 50

function load() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}')
  } catch (e) {
    return {}
  }
}

const saved = load()

export const collection = reactive({
  lingyun: typeof saved.lingyun === 'number' ? saved.lingyun : 0,
  fragments: typeof saved.fragments === 'number' ? saved.fragments : 0,
  ownedIds: Array.isArray(saved.ownedIds) ? saved.ownedIds : []
})

function persist() {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        lingyun: collection.lingyun,
        fragments: collection.fragments,
        ownedIds: collection.ownedIds
      })
    )
  } catch (e) {
    // 隐私模式等场景下忽略写入失败
  }
}

watch(collection, persist, { deep: true })

export function ownsSpecies(id) {
  return collection.ownedIds.includes(id)
}

export function addLingyun(n = 1) {
  collection.lingyun = Math.min(COLLECT_MAX, collection.lingyun + n)
}

export function consumeLingyun(n) {
  if (collection.lingyun >= n) {
    collection.lingyun -= n
    return true
  }
  return false
}

export function ownSpecies(id) {
  if (!ownsSpecies(id)) collection.ownedIds.push(id)
}

export function addFragments(n) {
  collection.fragments += n
}

export function resetCollection() {
  collection.lingyun = 0
  collection.fragments = 0
  collection.ownedIds = []
}
