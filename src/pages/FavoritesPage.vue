<template>
  <section class="fav-page">
    <header class="fav-header">
      <button class="btn ghost back" @click="emit('back')">{{ t('back') }}</button>
      <div class="fav-title">
        <h2>{{ t('favTitle') }}</h2>
        <p>{{ t('favSub') }}</p>
      </div>
    </header>

    <div v-if="species.length === 0" class="empty-state">
      <div class="empty-icon">🔖</div>
      <p>{{ t('favEmptyTitle') }}</p>
      <span>{{ t('favEmptyHint') }}</span>
    </div>

    <div v-else class="card-grid">
      <article
        v-for="item in species"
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
  </section>
</template>

<script setup>
import { getCardImage } from '../utils/speciesImages.js'
import { t, gLabel, lvLabel, hLabel, spName } from '../store/i18n.js'

const props = defineProps({ species: { type: Array, required: true } })
const emit = defineEmits(['back', 'open-detail'])

function cardImg(item) { return getCardImage(item.id) }
function groupIcon(g) {
  return { bird: '🦅', mammal: '🐯', aquatic: '🐬', herp: '🦎' }[g] || '🐾'
}
function coverBg(item) {
  return `linear-gradient(135deg, ${item.color}30, ${item.color}10)`
}
</script>

<style scoped>
.fav-page { min-height: 100vh; padding: 24px 28px; max-width: 1280px; margin: 0 auto; }
.fav-header { display: flex; align-items: center; gap: 16px; margin-bottom: 22px; }
.fav-title h2 { font-size: 22px; letter-spacing: 2px; }
.fav-title p { color: var(--text-soft); font-size: 13px; margin-top: 4px; }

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

.empty-state {
  text-align: center; padding: 80px 20px; color: var(--text-soft);
  border: 1px dashed var(--border); border-radius: var(--radius);
}
.empty-icon { font-size: 40px; margin-bottom: 10px; }
.empty-state p { font-size: 16px; color: var(--text); margin-bottom: 4px; }
.empty-state span { font-size: 13px; }
</style>
