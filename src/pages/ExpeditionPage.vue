<template>
  <section
    ref="sectionRef"
    class="expedition"
    @pointermove="onMove"
  >
    <!-- 暗夜光晕：随鼠标移动的探照灯 -->
    <div class="exp-light" :style="lightStyle"></div>

    <!-- 顶部栏 -->
    <header class="exp-top">
      <button class="exp-back" @click="emit('back')">{{ t('back') }}</button>
      <div class="exp-title">
        <h2>{{ t('expTitle') }}</h2>
        <p>{{ t('expSub') }}</p>
      </div>
      <div class="exp-count">{{ t('expFound') }} · {{ foundCount }}</div>
    </header>

    <!-- 隐藏线索 -->
    <template v-if="phase === 'search'">
      <button
        v-for="c in clues"
        :key="c.id"
        class="clue"
        :class="{ lit: c.lit, real: c.real, gone: c.gone }"
        :style="{ left: c.x + '%', top: c.y + '%' }"
        @click.stop="onClue(c)"
      >
        <span class="clue-icon">{{ c.type }}</span>
        <span class="clue-ripple"></span>
      </button>
      <p class="phase-hint">{{ t('expHintSearch') }}</p>
    </template>

    <!-- 蹲守聚焦 -->
    <div v-if="phase === 'focus'" class="focus-wrap">
      <div class="mist" :style="{ opacity: 1 - progress / 100 }"></div>
      <img
        v-if="targetImg"
        :src="targetImg"
        class="focus-animal"
        :style="{ opacity: progress / 100 }"
        :alt="spName(target)"
      />
      <div class="reticle" :style="{ '--p': progress / 100 }">
        <span class="reticle-ring"></span>
        <span class="reticle-dot"></span>
      </div>
      <p class="phase-hint">{{ t('expHintFocus') }}</p>
    </div>

    <!-- 光圈锁定，等待快门 -->
    <div v-if="phase === 'ready'" class="ready-wrap" @click="shutter">
      <div class="ready-glow" :class="rarityKey"></div>
      <img v-if="targetImg" :src="targetImg" class="ready-animal" :alt="spName(target)" />
      <p class="phase-hint">{{ t('expReady') }}</p>
    </div>

    <!-- 定格收录卡牌 -->
    <div v-if="phase === 'captured'" class="capture-wrap">
      <article class="capture-card" :class="rarityKey">
        <figure>
          <img v-if="targetImg" :src="targetImg" :alt="spName(target)" />
          <span v-else class="emoji">{{ groupIcon(target.group) }}</span>
        </figure>
        <span class="seal">{{ lvLabel(target.level) }}</span>
        <div class="capture-meta">
          <span class="badge">{{ gLabel(target.group) }}</span>
          <span class="badge">{{ lvLabel(target.level) }}</span>
        </div>
        <h3>{{ spName(target) }}</h3>
        <p class="latin">{{ target.latin }}</p>
        <p class="desc">{{ spDesc(target) }}</p>
        <div class="capture-actions">
          <button class="btn" :disabled="capturedFlag" @click="collectTarget">
            {{ capturedFlag ? t('expCollected') : t('expCollect') }}
          </button>
          <button class="btn ghost" @click="restart">{{ t('expAgain') }}</button>
        </div>
      </article>
    </div>

    <!-- 快门白闪 -->
    <div class="flash" :class="{ on: flashing }"></div>
    <p v-if="toast" class="exp-toast">{{ toast }}</p>
  </section>
</template>

<script setup>
import { ref, computed, onBeforeUnmount } from 'vue'
import { speciesListNormalized } from '../data/species.js'
import { getCardImage } from '../utils/speciesImages.js'
import {
  collection, ownsSpecies, ownSpecies, addFragments, REPEAT_FRAGMENTS
} from '../store/collection.js'
import {
  playSound, playReveal, playShutter, playHeartbeat, playStartle, playRustle
} from '../utils/soundEngine.js'
import { t, gLabel, lvLabel, spName, spDesc } from '../store/i18n.js'

const emit = defineEmits(['back'])

const sectionRef = ref(null)
const phase = ref('search')
const target = ref(null)
const clues = ref([])
const cursor = ref({ x: window.innerWidth / 2, y: window.innerHeight / 2 })
const progress = ref(0)
const focusOrigin = ref({ x: 0, y: 0 })
const capturedFlag = ref(false)
const ownedBefore = ref(false)
const flashing = ref(false)
const toast = ref('')

let focusTimer = 0
let heartbeatTimer = 0
let toastTimer = 0
let cuePlayed = {}

const CLUE_TYPES = ['🐾', '🪶', '💧']
const GROUP_ICONS = { bird: '🦅', mammal: '🐯', aquatic: '🐬', herp: '🦎' }
function groupIcon(g) { return GROUP_ICONS[g] || '🐾' }

const targetImg = computed(() => (target.value ? getCardImage(target.value.id) : null))
const foundCount = computed(() => collection.ownedIds.length)
const rarityKey = computed(() => (target.value?.level === 1 ? 'gold' : 'ice'))

const lightStyle = computed(() => ({
  '--x': cursor.value.x + 'px',
  '--y': cursor.value.y + 'px'
}))

function showToast(msg) {
  toast.value = msg
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => (toast.value = ''), 2200)
}

function pickTarget() {
  return speciesListNormalized[Math.floor(Math.random() * speciesListNormalized.length)]
}

function placeClues() {
  const spots = []
  const real = {
    id: 'real', real: true,
    x: 28 + Math.random() * 44,
    y: 30 + Math.random() * 38,
    type: CLUE_TYPES[Math.floor(Math.random() * CLUE_TYPES.length)],
    lit: false, gone: false
  }
  spots.push(real)
  for (let i = 0; i < 3; i++) {
    spots.push({
      id: 'd' + i, real: false,
      x: 12 + Math.random() * 76,
      y: 18 + Math.random() * 64,
      type: CLUE_TYPES[Math.floor(Math.random() * CLUE_TYPES.length)],
      lit: false, gone: false
    })
  }
  clues.value = spots
}

function initRound() {
  target.value = pickTarget()
  capturedFlag.value = false
  ownedBefore.value = ownsSpecies(target.value.id)
  progress.value = 0
  phase.value = 'search'
  cuePlayed = {}
  placeClues()
}

function cluePx(c) {
  const r = sectionRef.value.getBoundingClientRect()
  return { x: (c.x / 100) * r.width, y: (c.y / 100) * r.height }
}

function onMove(e) {
  cursor.value = { x: e.clientX, y: e.clientY }

  if (phase.value === 'search') {
    clues.value.forEach((c) => {
      const p = cluePx(c)
      const dist = Math.hypot(p.x - cursor.value.x, p.y - cursor.value.y)
      c.lit = dist < 130
      if (c.lit && !cuePlayed[c.id]) {
        cuePlayed[c.id] = true
        if (c.real) playSound(target.value.soundType)
        else playRustle()
      }
      if (!c.lit) cuePlayed[c.id] = false
    })
  } else if (phase.value === 'focus') {
    const dx = e.clientX - focusOrigin.value.x
    const dy = e.clientY - focusOrigin.value.y
    if (Math.hypot(dx, dy) > 10) failFocus()
  }
}

function onClue(c) {
  if (phase.value !== 'search' || c.gone) return
  if (c.real) {
    startFocus()
  } else {
    c.gone = true
    playRustle()
    showToast(t('expDecoy'))
    setTimeout(() => { c.gone = false }, 900)
  }
}

function startFocus() {
  phase.value = 'focus'
  focusOrigin.value = { x: cursor.value.x, y: cursor.value.y }
  progress.value = 0
  playHeartbeat()
  heartbeatTimer = setInterval(playHeartbeat, 1600)
  focusTimer = setInterval(() => {
    progress.value = Math.min(100, progress.value + 5)
    if (progress.value >= 100) readyCapture()
  }, 130)
}

function failFocus() {
  clearInterval(focusTimer)
  clearInterval(heartbeatTimer)
  playStartle()
  showToast(t('expStartle'))
  progress.value = 0
  phase.value = 'search'
  placeClues()
}

function readyCapture() {
  clearInterval(focusTimer)
  clearInterval(heartbeatTimer)
  phase.value = 'ready'
  playReveal()
}

function shutter() {
  if (phase.value !== 'ready') return
  flashing.value = true
  playShutter()
  setTimeout(() => {
    flashing.value = false
    phase.value = 'captured'
  }, 380)
}

function collectTarget() {
  if (!target.value) return
  if (ownedBefore.value) {
    addFragments(REPEAT_FRAGMENTS)
    showToast(t('expDecoy'))
  } else {
    ownSpecies(target.value.id)
  }
  capturedFlag.value = true
}

function restart() {
  clearInterval(focusTimer)
  clearInterval(heartbeatTimer)
  clearTimeout(toastTimer)
  initRound()
}

initRound()

onBeforeUnmount(() => {
  clearInterval(focusTimer)
  clearInterval(heartbeatTimer)
  clearTimeout(toastTimer)
})
</script>

<style scoped>
.expedition {
  position: fixed; inset: 0; overflow: hidden; cursor: none;
  color: #fff; font-family: 'PingFang SC', 'Microsoft YaHei', system-ui, sans-serif;
  background:
    radial-gradient(120% 90% at 50% 100%, #16241a 0%, #0a120d 46%, #050907 100%);
}

/* 暗夜探照灯 */
.exp-light {
  position: absolute; inset: 0; pointer-events: none;
  background: radial-gradient(circle 170px at var(--x) var(--y), transparent 0%, rgba(3, 7, 5, 0.97) 72%);
  z-index: 2;
}

/* 顶部栏 */
.exp-top {
  position: absolute; top: 0; left: 0; right: 0; z-index: 5;
  display: flex; align-items: center; justify-content: space-between;
  padding: 22px 28px; cursor: default;
}
.exp-back {
  background: rgba(10, 14, 10, 0.55); border: 1px solid rgba(255,255,255,0.16);
  border-radius: 12px; padding: 9px 15px; color: #fff; font-size: 14px; cursor: pointer;
}
.exp-title h2 { font-family: 'Noto Serif SC', 'Songti SC', serif; font-size: 22px; letter-spacing: 3px; font-weight: 500; }
.exp-title p { font-size: 12px; color: rgba(255,255,255,0.5); margin-top: 4px; }
.exp-count { font-size: 13px; color: rgba(255,255,255,0.7); background: rgba(10,14,10,0.5); border: 1px solid rgba(255,255,255,0.12); border-radius: 999px; padding: 8px 14px; }

/* 线索 */
.clue {
  position: absolute; z-index: 3; width: 48px; height: 48px;
  transform: translate(-50%, -50%); background: transparent; border: 0; cursor: pointer;
  display: grid; place-items: center; opacity: 0; transition: opacity 0.3s ease, transform 0.3s ease;
}
.clue.lit { opacity: 1; }
.clue.gone { opacity: 0; }
.clue-icon { font-size: 26px; filter: drop-shadow(0 0 8px rgba(230, 220, 160, 0.5)); }
.clue.real.lit .clue-icon { animation: cluePulse 1.4s ease-in-out infinite; }
.clue-ripple {
  position: absolute; inset: 0; border-radius: 50%; border: 1px solid rgba(230, 220, 160, 0.4);
  opacity: 0;
}
.clue.real.lit .clue-ripple { animation: ripple 1.6s ease-out infinite; }
@keyframes cluePulse { 0%,100% { transform: scale(1); } 50% { transform: scale(1.15); } }
@keyframes ripple { 0% { transform: scale(0.6); opacity: 0.8; } 100% { transform: scale(1.7); opacity: 0; } }

.phase-hint {
  position: absolute; bottom: 34px; left: 50%; transform: translateX(-50%); z-index: 5;
  font-size: 14px; color: rgba(255,255,255,0.72); letter-spacing: 1px; cursor: default;
  text-align: center; padding: 0 20px;
}

/* 蹲守聚焦 */
.focus-wrap { position: absolute; inset: 0; z-index: 4; display: grid; place-items: center; }
.mist {
  position: absolute; inset: 0; pointer-events: none;
  background: radial-gradient(60% 55% at 50% 50%, rgba(8, 14, 10, 0.2) 0%, rgba(5, 9, 7, 0.9) 78%);
  transition: opacity 0.3s ease;
}
.focus-animal {
  position: relative; width: 300px; height: 300px; object-fit: cover; border-radius: 24px;
  filter: blur(2px) saturate(0.85); transition: opacity 0.3s ease;
}
.reticle {
  position: absolute; width: 150px; height: 150px; transform: translate(-50%, -50%);
}
.reticle-ring {
  position: absolute; inset: 0; border-radius: 50%;
  border: 2px solid rgba(230, 220, 160, 0.8);
  clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%);
  -webkit-mask: conic-gradient(rgba(0,0,0,0.25) 0 25%, #000 25% 50%, rgba(0,0,0,0.25) 50% 75%, #000 75% 100%);
}
.reticle-ring::before {
  content: ''; position: absolute; inset: 0; border-radius: 50%;
  border: 2px solid transparent;
  border-top-color: #ffe9b0;
  transform: rotate(calc(var(--p) * 360deg));
}
.reticle-dot { position: absolute; left: 50%; top: 50%; width: 8px; height: 8px; transform: translate(-50%,-50%); border-radius: 50%; background: #ffe9b0; }

/* 待快门 */
.ready-wrap { position: absolute; inset: 0; z-index: 4; display: grid; place-items: center; cursor: pointer; }
.ready-glow {
  position: absolute; width: 420px; height: 420px; border-radius: 50%; filter: blur(30px); opacity: 0.5;
}
.ready-glow.gold { background: radial-gradient(circle, rgba(217,178,90,0.55), transparent 70%); }
.ready-glow.ice { background: radial-gradient(circle, rgba(90,150,190,0.5), transparent 70%); }
.ready-animal {
  position: relative; width: 320px; height: 320px; object-fit: cover; border-radius: 26px;
  box-shadow: 0 30px 70px rgba(0,0,0,0.5); animation: riseIn 0.6s ease both;
}
@keyframes riseIn { from { opacity: 0; transform: translateY(40px) scale(0.85); } to { opacity: 1; transform: translateY(0) scale(1); } }

/* 收录卡牌 */
.capture-wrap { position: absolute; inset: 0; z-index: 5; display: grid; place-items: center; cursor: default; }
.capture-card {
  width: 300px; background: rgba(242, 243, 239, 0.94); color: #23261f;
  border-radius: 26px; padding: 16px; position: relative; overflow: hidden;
  box-shadow: 0 30px 70px rgba(0,0,0,0.45);
  animation: riseIn 0.5s ease both;
}
.capture-card.gold { border: 1.5px solid #d9b25a; box-shadow: 0 0 46px rgba(217,178,90,0.32), 0 30px 70px rgba(0,0,0,0.45); }
.capture-card.ice { border: 1.5px solid #5a96be; box-shadow: 0 0 30px rgba(90,150,190,0.22), 0 30px 70px rgba(0,0,0,0.45); }
.capture-card figure { height: 170px; border-radius: 18px; overflow: hidden; background: #263025; }
.capture-card figure img { width: 100%; height: 100%; object-fit: cover; }
.capture-card .emoji { display: grid; place-items: center; height: 100%; font-size: 56px; }
.seal {
  position: absolute; top: 26px; left: 26px; font-size: 11px; letter-spacing: 1px;
  padding: 4px 10px; border-radius: 999px; background: rgba(0,0,0,0.45); color: #fff; z-index: 3;
}
.capture-card.gold .seal { background: linear-gradient(135deg, #e9c877, #c99a3f); color: #3a2c10; }
.capture-meta { display: flex; gap: 8px; margin: 14px 0 8px; }
.badge { font-size: 11px; padding: 3px 10px; border-radius: 999px; background: #e7e9e0; color: #5c6357; }
.capture-card h3 { font-family: 'Noto Serif SC', 'Songti SC', serif; font-size: 24px; font-weight: 500; }
.latin { font-size: 12px; font-style: italic; color: #7c8177; margin-top: 2px; }
.desc { font-size: 13px; line-height: 1.7; color: #5c6357; margin-top: 10px; }
.capture-actions { display: flex; gap: 12px; margin-top: 16px; flex-wrap: wrap; }
.btn {
  height: 42px; padding: 0 18px; border-radius: 999px; border: 1px solid rgba(255,255,255,0.18);
  background: rgba(35,38,31,0.85); color: #fff; font-size: 13px; cursor: pointer;
}
.btn:disabled { opacity: 0.5; cursor: default; }
.btn.ghost { background: transparent; color: #3f453a; border-color: rgba(35,38,31,0.2); }

/* 白闪 */
.flash { position: absolute; inset: 0; background: #fff; opacity: 0; pointer-events: none; z-index: 8; transition: opacity 0.18s ease; }
.flash.on { opacity: 0.9; }

.exp-toast {
  position: absolute; bottom: 80px; left: 50%; transform: translateX(-50%); z-index: 9;
  padding: 10px 18px; border-radius: 12px; background: rgba(20,24,18,0.88);
  border: 1px solid rgba(255,255,255,0.12); font-size: 13px; color: #fff; cursor: default;
}

@media (max-width: 900px) {
  .focus-animal, .ready-animal { width: 230px; height: 230px; }
  .capture-card { width: 280px; }
}
</style>
