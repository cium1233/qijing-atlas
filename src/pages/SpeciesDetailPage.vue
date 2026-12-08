<template>
  <section class="detail-page">
    <header class="dp-header">
      <button class="btn ghost back" @click="emit('back')">{{ t('backLibrary') }}</button>
      <div class="dp-title">
        <h2>{{ species ? spName(species) : t('detailFallback') }}</h2>
        <p v-if="species" class="latin">{{ species.latin }}</p>
      </div>
    </header>

    <div v-if="!species" class="dp-empty">{{ t('detailFallback') }}</div>

    <div v-else class="dp-body">
      <!-- 左侧竖向操作栏（对应王者英雄页左侧入口） -->
      <aside class="dp-side">
        <button
          class="side-action"
          :class="{ liked: favorited }"
          @click="toggleFavorite"
        >
          <span class="sa-icon">{{ favorited ? '💛' : '🤍' }}</span>
          <span class="sa-label">{{ favorited ? t('favorited') : t('favorite') }}</span>
        </button>
        <button
          class="side-action"
          :disabled="!species.vocal"
          @click="toggleSound"
        >
          <span class="sa-icon">{{ playing ? '🔊' : '🔈' }}</span>
          <span class="sa-label">{{ playing ? t('playing') : t('listen') }}</span>
        </button>
      </aside>

      <!-- 中景大图 / 3D 视图 -->
      <div class="dp-stage">
        <div class="stage-toolbar">
          <button
            class="tool-btn"
            :class="{ active: viewMode === 'image' }"
            @click="viewMode = 'image'"
          >{{ t('viewImage') }}</button>
          <button
            class="tool-btn"
            :class="{ active: viewMode === '3d' }"
            @click="viewMode = '3d'"
          >{{ t('view3d') }}</button>
          <span v-if="viewMode === '3d'" class="stage-hint">{{ t('hintDrag') }}</span>
        </div>
        <div v-if="viewMode === 'image'" class="stage-hero" :style="{ background: heroBg(species) }">
          <img v-if="heroImg" :src="heroImg" :alt="spName(species)" class="stage-img" />
          <span v-else class="stage-emoji">{{ groupIcon(species.group) }}</span>
        </div>
        <div v-else-if="modelArch" class="stage-hero stage-3d" :style="{ background: heroBg(species) }">
          <ThreeViewer
            :model-key="modelArch"
            :accent="species.color"
          />
        </div>
        <div v-else class="stage-hero stage-missing" :style="{ background: heroBg(species) }">
          <div class="missing-box">
            <span class="missing-icon">🧊</span>
            <p class="missing-title">{{ t('missingModel') }}</p>
            <span class="missing-sub">{{ t('missingSub') }}</span>
          </div>
        </div>
        <div class="stage-tags">
          <span class="badge" :class="species.level === 1 ? 'level-1' : 'level-2'">{{ lvLabel(species.level) }}</span>
          <span class="badge level-2">{{ gLabel(species.group) }}</span>
        </div>
      </div>

      <!-- 右侧详细介绍 -->
      <aside class="dp-info">
        <div class="info-block">
          <h3>{{ t('intro') }}</h3>
          <p>{{ spDesc(species) }}</p>
        </div>

        <div class="info-block">
          <h3>{{ t('range') }}</h3>
          <p>{{ spRegion(species) }}</p>
        </div>

        <div class="info-grid">
          <div class="info-item">
            <span class="info-label">{{ t('groupLabel') }}</span>
            <span>{{ gLabel(species.group) }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">{{ t('habitatLabel') }}</span>
            <span>{{ hLabel(species.habitat) }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">{{ t('levelLabel') }}</span>
            <span :class="species.level === 1 ? 'lv1' : 'lv2'">{{ lvLabel(species.level) }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">{{ t('threatLabel') }}</span>
            <span>{{ species.threat || t('threatPending') }}</span>
          </div>
        </div>

        <div class="info-block">
          <h3>{{ t('habitLabel') }}</h3>
          <p>{{ species.habit || t('habitPending') }}</p>
        </div>

        <div class="info-block">
          <h3>{{ t('populationLabel') }}</h3>
          <p>{{ species.population || t('popPending') }}</p>
        </div>

        <p class="dp-note">{{ t('detailNote') }}</p>
      </aside>
    </div>
  </section>
</template>

<script setup>
import { ref, watch, inject, computed } from 'vue'
import { playSound } from '../utils/soundEngine.js'
import { getHeroImage, getCardImage } from '../utils/speciesImages.js'
import { getModelArch } from '../utils/speciesModels.js'
import ThreeViewer from '../components/ThreeViewer.vue'
import { t, gLabel, lvLabel, hLabel, spName, spDesc, spRegion } from '../store/i18n.js'

const props = defineProps({ species: { type: Object, default: null }, favorited: { type: Boolean, default: false } })
const emit = defineEmits(['back', 'toggle-favorite'])

const playing = ref(false)
const viewMode = ref(new URLSearchParams(location.search).get('view') === '3d' ? '3d' : 'image')
const toast = inject('toast', { push: () => {} })

const heroImg = computed(() => (props.species ? getHeroImage(props.species.id) : null))
const cardImg = computed(() => (props.species ? getCardImage(props.species.id) : null))
const modelArch = computed(() => (props.species ? getModelArch(props.species.id) : null))

watch(() => props.species?.id, () => {
  playing.value = false
  viewMode.value = 'image'
})

function toggleFavorite() {
  if (!props.species) return
  emit('toggle-favorite', props.species.id)
  toast.push(props.favorited ? t('toastRemovedFav') : t('toastAddedFav'))
}

function toggleSound() {
  if (!props.species?.vocal) return
  const ok = playSound(props.species.soundType)
  if (ok) {
    playing.value = true
    setTimeout(() => (playing.value = false), 1200)
  } else {
    toast.push(t('toastSoundFail'), 'error')
  }
}

function groupIcon(g) {
  return { bird: '🦅', mammal: '🐯', aquatic: '🐬', herp: '🦎' }[g] || '🐾'
}
function heroBg(s) {
  return `linear-gradient(160deg, ${s.color}45, ${s.color}12)`
}
</script>

<style scoped>
.detail-page { min-height: 100vh; padding: 24px 28px; max-width: 1280px; margin: 0 auto; }

.dp-header { display: flex; align-items: center; gap: 16px; margin-bottom: 22px; }
.dp-title h2 { font-size: 22px; letter-spacing: 2px; }
.dp-title .latin { font-size: 13px; color: var(--text-faint); font-style: italic; margin-top: 4px; }

.dp-body { display: grid; grid-template-columns: 96px 1.1fr 1fr; gap: 20px; }

/* 左侧操作栏 */
.dp-side { display: flex; flex-direction: column; gap: 12px; }
.side-action {
  display: flex; flex-direction: column; align-items: center; gap: 6px;
  background: var(--bg-card); border: 1px solid var(--border); border-radius: var(--radius);
  padding: 16px 8px; color: var(--text-soft); transition: var(--transition);
}
.side-action:hover { border-color: var(--accent); color: var(--text); }
.side-action:disabled { opacity: 0.4; cursor: not-allowed; }
.side-action.liked { border-color: var(--gold); }
.sa-icon { font-size: 24px; }
.sa-label { font-size: 12px; }

/* 中景大图 */
.dp-stage { display: flex; flex-direction: column; gap: 14px; }
.stage-toolbar { display: flex; align-items: center; gap: 10px; }
.tool-btn {
  background: var(--bg-card); border: 1px solid var(--border); border-radius: 10px;
  padding: 7px 13px; color: var(--text-soft); font-size: 13px; cursor: pointer; transition: var(--transition);
}
.tool-btn.active { border-color: var(--accent); color: var(--text); background: var(--bg-card-hover); }
.stage-hint { font-size: 12px; color: var(--text-faint); margin-left: auto; }
.stage-hero {
  height: 380px; border-radius: var(--radius); border: 1px solid var(--border);
  display: grid; place-items: center; overflow: hidden;
}
.stage-3d { padding: 0; }
.stage-missing { flex-direction: column; gap: 10px; }
.missing-box { display: flex; flex-direction: column; align-items: center; gap: 8px; text-align: center; padding: 20px; }
.missing-icon { font-size: 52px; opacity: 0.85; }
.missing-title { font-size: 15px; color: var(--text); font-weight: 600; }
.missing-sub { font-size: 12px; color: var(--text-faint); }
.stage-img { width: 100%; height: 100%; object-fit: cover; }
.stage-emoji { font-size: 120px; opacity: 0.92; }
.stage-tags { display: flex; gap: 10px; flex-wrap: wrap; }

/* 右侧信息 */
.dp-info { display: flex; flex-direction: column; gap: 18px; }
.info-block h3 { font-size: 15px; margin-bottom: 8px; color: var(--text); }
.info-block p { font-size: 14px; color: var(--text-soft); line-height: 1.8; }

.info-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.info-item {
  background: var(--bg-soft); border-radius: 12px; padding: 12px;
  display: flex; flex-direction: column; gap: 4px;
}
.info-label { font-size: 12px; color: var(--text-faint); }
.info-item span:last-child { font-size: 14px; }
.lv1 { color: var(--gold-soft); font-weight: 600; }
.lv2 { color: var(--teal); font-weight: 600; }

.dp-note { font-size: 12px; color: var(--text-faint); }

@media (max-width: 900px) {
  .dp-body { grid-template-columns: 1fr; }
  .stage-hero { height: 260px; }
}
</style>
