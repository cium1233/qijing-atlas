<template>
  <section class="map-page">
    <header class="mp-header">
      <button class="btn ghost back" @click="emit('back')">{{ t('back') }}</button>
      <div class="mp-title">
        <h2>{{ t('mapTitle') }}</h2>
        <p>{{ species.length }} {{ t('mpSub') }}</p>
      </div>
      <div class="mp-zoom">
        <button class="zoom-btn" @click="zoomOut" :title="t('zoomOut')">－</button>
        <span class="zoom-level">{{ Math.round(scale * 100) }}%</span>
        <button class="zoom-btn" @click="zoomIn" :title="t('zoomIn')">＋</button>
        <button class="zoom-btn reset" @click="resetZoom" :title="t('zoomReset')">⟲</button>
      </div>
    </header>

    <div class="map-card">
      <div class="map-wrap" @wheel.prevent="onWheel">
        <svg viewBox="0 0 1000 720" class="map-svg" role="img" :aria-label="t('mapAria')">
          <g :transform="`translate(${tx} ${ty}) scale(${scale})`">
            <path v-for="(d, i) in outlinePaths" :key="i" class="map-outline" :d="d" />
            <g
              v-for="pt in mapPoints"
              :key="pt.id"
              class="map-point"
              @click="emit('open-detail', pt.id, 'map')"
              @mouseenter="hoverId = pt.id"
              @mouseleave="hoverId = null"
            >
              <circle class="pt-ring" :cx="pt.x" :cy="pt.y" r="15" />
              <circle class="pt-dot" :cx="pt.x" :cy="pt.y" r="7" :fill="groupColor(pt.group)" />
              <title>{{ spName(pt) }} · {{ lvLabel(pt.level) }}</title>
            </g>
          </g>
        </svg>

        <div v-if="hoverPoint" class="map-tip" :style="tipStyle">
          <strong>{{ spName(hoverPoint) }}</strong>
          <span>{{ gLabel(hoverPoint.group) }} · {{ lvLabel(hoverPoint.level) }}</span>
          <em>{{ t('tipClick') }}</em>
        </div>
      </div>

      <div class="map-legend">
        <span class="legend-item"><span class="legend-dot" style="background:#c8a24a"></span>{{ gLabel('bird') }} {{ groupCount('bird') }}</span>
        <span class="legend-item"><span class="legend-dot" style="background:#3f9e88"></span>{{ gLabel('mammal') }} {{ groupCount('mammal') }}</span>
        <span class="legend-item"><span class="legend-dot" style="background:#5a96be"></span>{{ gLabel('aquatic') }} {{ groupCount('aquatic') }}</span>
        <span class="legend-item"><span class="legend-dot" style="background:#8c6e46"></span>{{ gLabel('herp') }} {{ groupCount('herp') }}</span>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed, ref } from 'vue'
import { chinaOutlinePaths } from '../data/china-outline.js'
import { speciesMapPoints } from '../data/species-map-points.js'
import { t, gLabel, lvLabel, spName } from '../store/i18n.js'

const props = defineProps({ species: { type: Array, required: true } })
const emit = defineEmits(['back', 'open-detail'])

const outlinePaths = chinaOutlinePaths

const mapPoints = computed(() =>
  props.species
    .filter((s) => speciesMapPoints[s.id])
    .map((s) => ({ ...s, ...speciesMapPoints[s.id] }))
)

// 缩放状态：scale 倍数，tx/ty 平移偏移
const scale = ref(1)
const tx = ref(0)
const ty = ref(0)
const MIN = 0.6
const MAX = 4

function clamp(v, min, max) { return Math.min(Math.max(v, min), max) }

function applyZoom(next) {
  scale.value = clamp(next, MIN, MAX)
  if (scale.value === 1) { tx.value = 0; ty.value = 0 }
}
function zoomIn() { applyZoom(scale.value * 1.25) }
function zoomOut() { applyZoom(scale.value / 1.25) }
function resetZoom() { scale.value = 1; tx.value = 0; ty.value = 0 }

function onWheel(e) {
  const next = e.deltaY < 0 ? scale.value * 1.15 : scale.value / 1.15
  applyZoom(next)
}

const hoverId = ref(null)
const hoverPoint = computed(() => mapPoints.value.find((p) => p.id === hoverId.value) || null)

const tipStyle = computed(() => {
  if (!hoverPoint.value) return {}
  const left = Math.min(Math.max((hoverPoint.value.x * scale.value + tx.value) / 1000 * 100, 14), 86)
  const top = Math.min(Math.max((hoverPoint.value.y * scale.value + ty.value) / 720 * 100, 14), 82)
  return { left: left + '%', top: top + '%' }
})

function groupColor(key) {
  return { bird: '#c8a24a', mammal: '#3f9e88', aquatic: '#5a96be', herp: '#8c6e46' }[key] || '#888'
}

function groupCount(key) {
  return props.species.filter((s) => s.group === key).length
}
</script>

<style scoped>
.map-page { min-height: 100vh; padding: 24px 28px; max-width: 1280px; margin: 0 auto; }

.mp-header { display: flex; align-items: center; gap: 16px; margin-bottom: 18px; flex-wrap: wrap; }
.mp-title h2 { font-size: 22px; letter-spacing: 2px; }
.mp-title p { color: var(--text-soft); font-size: 13px; margin-top: 4px; }

.mp-zoom { margin-left: auto; display: flex; align-items: center; gap: 8px; }
.zoom-btn {
  width: 34px; height: 34px; display: grid; place-items: center;
  background: var(--bg-card); border: 1px solid var(--border); border-radius: 10px;
  color: var(--text); font-size: 18px; cursor: pointer; transition: var(--transition);
}
.zoom-btn:hover { border-color: var(--accent); }
.zoom-level { font-size: 13px; color: var(--text-soft); min-width: 48px; text-align: center; }

.map-card {
  background: var(--bg-card); border: 1px solid var(--border); border-radius: var(--radius);
  padding: 18px;
}
.map-wrap { position: relative; width: 100%; height: 62vh; min-height: 380px; overflow: hidden; border-radius: 16px; }
.map-svg { width: 100%; height: 100%; display: block; }

.map-outline { fill: rgba(200,162,74,0.06); stroke: var(--border); stroke-width: 2; }
.map-point { cursor: pointer; }
.pt-ring { fill: none; stroke: var(--accent); stroke-width: 1.5; opacity: 0; transition: var(--transition); }
.map-point:hover .pt-ring { opacity: 0.7; }
.pt-dot {
  transition: transform var(--transition);
  transform-box: fill-box;
  transform-origin: center;
}
.map-point:hover .pt-dot { transform: scale(1.25); }

.map-tip {
  position: absolute; transform: translate(-50%, -110%);
  background: var(--bg-card); border: 1px solid var(--accent); border-radius: 12px;
  padding: 10px 12px; display: flex; flex-direction: column; gap: 2px;
  box-shadow: var(--shadow); pointer-events: none; white-space: nowrap; z-index: 5;
}
.map-tip strong { font-size: 14px; }
.map-tip span { font-size: 12px; color: var(--text-soft); }
.map-tip em { font-style: normal; font-size: 11px; color: var(--accent); margin-top: 2px; }

.map-legend { display: flex; gap: 20px; flex-wrap: wrap; margin-top: 14px; }
.legend-item { display: flex; align-items: center; gap: 8px; font-size: 13px; color: var(--text-soft); }
.legend-dot { width: 10px; height: 10px; border-radius: 50%; }
</style>
