<template>
  <section class="library">
    <header class="lib-header">
      <button class="btn ghost back" @click="emit('back')">{{ t('backLibrary') }}</button>
      <div class="lib-title">
        <h2>{{ t('libTitle') }}</h2>
        <p>{{ t('libSub') }}</p>
      </div>
      <div class="lib-search">
        <input v-model="keyword" type="text" :placeholder="t('searchPh')" />
      </div>
    </header>

    <div class="lib-body">
      <!-- 左侧竖向分类 -->
      <aside class="lib-side">
        <button
          class="side-item"
          :class="{ active: activeGroup === '' }"
          @click="activeGroup = ''"
        >
          <span class="side-dot"></span>{{ t('allSpecies') }}
        </button>
        <button
          v-for="g in groups"
          :key="g.key"
          class="side-item"
          :class="{ active: activeGroup === g.key }"
          @click="activeGroup = g.key"
        >
          <span class="side-dot" :style="{ background: dotColor(g.key) }"></span>{{ gLabel(g.key) }}
        </button>

        <div class="side-filter">
          <select v-model="filterLevel">
            <option value="">{{ t('allLevel') }}</option>
            <option :value="1">{{ lvLabel(1) }}</option>
            <option :value="2">{{ lvLabel(2) }}</option>
          </select>
          <select v-model="sortBy">
            <option value="name">{{ t('sortName') }}</option>
            <option value="level">{{ t('sortLevel') }}</option>
            <option value="group">{{ t('sortGroup') }}</option>
          </select>
        </div>
      </aside>

      <!-- 右侧卡面网格 -->
      <div class="lib-main">
        <div v-if="loading" class="grid-skeleton">
          <div v-for="n in 6" :key="n" class="skeleton card-skeleton"></div>
        </div>

        <div v-else-if="filtered.length === 0" class="empty-state">
          <div class="empty-icon">🔍</div>
          <p>{{ t('emptyTitle') }}</p>
          <span>{{ t('emptyHint') }}</span>
        </div>

        <div v-else class="card-grid">
          <article
            v-for="item in filtered"
            :key="item.id"
            class="animal-card"
            @click="emit('open-detail', item.id)"
          >
            <div class="card-cover" :style="{ background: coverBg(item) }">
              <img v-if="cardImg(item)" :src="cardImg(item)" :alt="spName(item)" class="cover-img" />
              <span v-else class="cover-emoji">{{ groupIcon(item.group) }}</span>
              <span class="cover-badge" :class="item.level === 1 ? 'level-1' : 'level-2'">
                {{ lvLabel(item.level) }}
              </span>
            </div>
            <div class="card-info">
              <h3>{{ spName(item) }}</h3>
              <p class="latin">{{ item.latin }}</p>
              <div class="card-meta">
                <span>{{ gLabel(item.group) }}</span>
                <span>·</span>
                <span>{{ hLabel(item.habitat) }}</span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'
import { GROUPS } from '../data/species.js'
import { getCardImage } from '../utils/speciesImages.js'
import { t, gLabel, lvLabel, hLabel, spName, lang } from '../store/i18n.js'

const props = defineProps({ species: { type: Array, required: true } })
const emit = defineEmits(['back', 'open-detail'])

const groups = GROUPS
const keyword = ref('')
const activeGroup = ref('')
const filterLevel = ref('')
const sortBy = ref('name')
const loading = ref(true)

const filtered = computed(() => {
  let list = props.species.filter((s) => {
    if (activeGroup.value && s.group !== activeGroup.value) return false
    if (filterLevel.value && String(s.level) !== String(filterLevel.value)) return false
    if (keyword.value) {
      const k = keyword.value.toLowerCase()
      if (!spName(s).toLowerCase().includes(k) && !s.latin.toLowerCase().includes(k)) return false
    }
    return true
  })
  list = [...list].sort((a, b) => {
    if (sortBy.value === 'level') return b.level - a.level
    if (sortBy.value === 'group') return a.group.localeCompare(b.group)
    return spName(a).localeCompare(spName(b), lang.value === 'en' ? 'en' : 'zh')
  })
  return list
})

function cardImg(item) {
  return getCardImage(item.id)
}
function groupIcon(g) {
  return { bird: '🦅', mammal: '🐯', aquatic: '🐬', herp: '🦎' }[g] || '🐾'
}
function dotColor(g) {
  return { bird: '#c8a24a', mammal: '#3f9e88', aquatic: '#5a96be', herp: '#8c6e46' }[g] || '#888'
}
function coverBg(item) {
  return `linear-gradient(135deg, ${item.color}30, ${item.color}10)`
}

setTimeout(() => { loading.value = false }, 500)
</script>

<style scoped>
.library { min-height: 100vh; padding: 24px 28px; max-width: 1280px; margin: 0 auto; }

.lib-header { display: flex; align-items: center; gap: 16px; margin-bottom: 22px; flex-wrap: wrap; }
.lib-title h2 { font-size: 22px; letter-spacing: 2px; }
.lib-title p { color: var(--text-soft); font-size: 13px; margin-top: 4px; }
.lib-search { flex: 1; min-width: 180px; max-width: 320px; margin-left: auto; }
.lib-search input {
  width: 100%; background: var(--bg-soft); border: 1px solid var(--border); color: var(--text);
  border-radius: 10px; padding: 9px 12px; outline: none;
}

.lib-body { display: grid; grid-template-columns: 200px 1fr; gap: 20px; }

/* 左侧竖向分类 */
.lib-side {
  display: flex; flex-direction: column; gap: 6px;
  background: var(--bg-card); border: 1px solid var(--border); border-radius: var(--radius);
  padding: 14px; height: fit-content;
}
.side-item {
  display: flex; align-items: center; gap: 10px;
  background: none; border: none; color: var(--text-soft);
  padding: 11px 12px; border-radius: 10px; font-size: 14px; text-align: left;
  transition: var(--transition);
}
.side-item:hover { background: var(--bg-soft); color: var(--text); }
.side-item.active { background: var(--bg-soft); color: var(--accent); font-weight: 600; }
.side-dot { width: 8px; height: 8px; border-radius: 50%; }

.side-filter { display: flex; flex-direction: column; gap: 8px; margin-top: 14px; }
.side-filter select {
  background: var(--bg-soft); border: 1px solid var(--border); color: var(--text);
  border-radius: 10px; padding: 8px 10px; outline: none;
}

/* 右侧卡面网格 */
.card-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(210px, 1fr)); gap: 16px; }
.animal-card {
  background: var(--bg-card); border: 1px solid var(--border); border-radius: var(--radius);
  overflow: hidden; cursor: pointer; transition: var(--transition);
}
.animal-card:hover { transform: translateY(-4px); border-color: var(--accent); box-shadow: 0 12px 28px var(--card-glow); }

.card-cover { height: 150px; position: relative; display: grid; place-items: center; overflow: hidden; }
.cover-img { width: 100%; height: 100%; object-fit: cover; }
.cover-emoji { font-size: 54px; opacity: 0.9; }
.cover-badge { position: absolute; top: 10px; right: 10px; }

.card-info { padding: 12px 14px; }
.card-info h3 { font-size: 16px; }
.latin { font-size: 12px; color: var(--text-faint); font-style: italic; margin: 3px 0; }
.card-meta { font-size: 12px; color: var(--text-soft); display: flex; gap: 6px; }

.grid-skeleton { display: grid; grid-template-columns: repeat(auto-fill, minmax(210px, 1fr)); gap: 16px; }
.card-skeleton { height: 210px; }

.empty-state {
  text-align: center; padding: 60px 20px; color: var(--text-soft);
  border: 1px dashed var(--border); border-radius: var(--radius);
}
.empty-icon { font-size: 40px; margin-bottom: 10px; }
.empty-state p { font-size: 16px; color: var(--text); margin-bottom: 4px; }
.empty-state span { font-size: 13px; }

@media (max-width: 800px) {
  .lib-body { grid-template-columns: 1fr; }
}
</style>
