<template>
  <div class="ritual" @pointerdown.stop>
    <div class="ritual-mask" @click="close"></div>

    <!-- 仪式台 -->
    <div v-if="phase === 'altar'" class="altar">
      <p class="altar-eyebrow">{{ t('ritualEyebrow') }}</p>

      <button
        class="amber"
        :class="{ charging }"
        @pointerdown="startPress"
        @pointerup="endPress"
        @pointerleave="endPress"
        @pointercancel="endPress"
      >
        <span class="amber-stone"></span>
        <span class="amber-light"></span>
      </button>

      <p class="altar-hint">
        {{ lingyun < 1 ? t('hintLow') : t('hintPress') }}
      </p>

      <div class="ritual-actions">
        <button class="btn single" :disabled="lingyun < 1" @click="doDraw">{{ t('single') }}</button>
        <button class="btn ten" :class="{ lit: lingyun >= 10 }" @click="tenDraw">{{ t('ten') }}</button>
      </div>

      <button class="ritual-close" @click="close">{{ t('ritualClose') }}</button>
    </div>

    <!-- 滚动洗牌：百灵掠过，择优十枚 -->
    <div v-else-if="phase === 'rolling'" class="rolling">
      <p class="altar-eyebrow">{{ t('rollTitle') }}</p>

      <div class="roll-stage">
        <figure class="roll-flash" :class="rarity(rolling.flash).key">
          <img v-if="cardImg(rolling.flash.id)" :src="cardImg(rolling.flash.id)" :alt="spName(rolling.flash)" />
          <span v-else class="emoji">{{ groupIcon(rolling.flash.group) }}</span>
        </figure>
        <div class="roll-minis">
          <span v-for="(m, i) in rolling.minis" :key="i" class="roll-mini">
            <img v-if="cardImg(m.id)" :src="cardImg(m.id)" alt="" />
            <span v-else class="emoji">{{ groupIcon(m.group) }}</span>
          </span>
        </div>
      </div>

      <p class="altar-hint">{{ t('rollSub') }}</p>
      <div class="roll-progress"><span :style="{ width: rollPct + '%' }"></span></div>
      <p class="roll-count">{{ rolling.count }} / {{ rolling.total }}</p>
    </div>

    <!-- 单抽揭晓 -->
    <div v-else-if="phase === 'single'" class="reveal">
      <article
        ref="cardRef"
        class="draw-card"
        :class="rarity(drawn).key"
        :style="tiltStyle"
        @mousemove="tilt"
        @mouseleave="resetTilt"
      >
        <figure>
          <img v-if="cardImg(drawn.id)" :src="cardImg(drawn.id)" :alt="spName(drawn)" />
          <span v-else class="emoji">{{ groupIcon(drawn.group) }}</span>
        </figure>
        <span class="rarity-tag">{{ rarity(drawn).label }}</span>
        <div class="draw-meta">
          <span class="badge">{{ lvLabel(drawn.level) }}</span>
          <span class="badge">{{ gLabel(drawn.group) }}</span>
        </div>
        <h3>{{ spName(drawn) }}</h3>
        <p class="latin">{{ drawn.latin }}</p>
        <p class="desc">{{ spDesc(drawn) }}</p>
        <button class="sound-btn" @click="playSound(drawn.soundType)">{{ t('listen') }}</button>
      </article>

      <div class="reveal-actions">
        <button class="btn" :disabled="collectedFlag" @click="collectDrawn">
          {{ collectedFlag ? t('collectCollected') : t('collectToAtlas') }}
        </button>
        <button class="btn ghost" :disabled="lingyun < 1" @click="doDraw">{{ t('redraw') }}</button>
        <button class="btn ghost" @click="close">{{ t('backHome') }}</button>
      </div>
    </div>

    <!-- 十连开屏：扇形展开十卡 -->
    <div v-else-if="phase === 'ten'" class="reveal ten-reveal">
      <header class="ten-head">
        <h3>{{ t('tenTitle') }}</h3>
        <p>{{ t('tenDesc') }}</p>
      </header>

      <div class="ten-fan">
        <article
          v-for="(entry, i) in tenCards"
          :key="entry.sp.id"
          class="ten-card"
          :class="rarity(entry.sp).key"
          :style="{ '--delay': i * 0.09 + 's', '--rot': ((i - 4.5) * 1.8) + 'deg' }"
        >
          <figure>
            <img v-if="cardImg(entry.sp.id)" :src="cardImg(entry.sp.id)" :alt="spName(entry.sp)" />
            <span v-else class="emoji">{{ groupIcon(entry.sp.group) }}</span>
          </figure>
          <span class="rarity-tag">{{ rarity(entry.sp).label }}</span>
          <div class="ten-meta">
            <span class="badge">{{ lvLabel(entry.sp.level) }}</span>
            <span class="badge">{{ gLabel(entry.sp.group) }}</span>
          </div>
          <h4>{{ spName(entry.sp) }}</h4>
          <p class="latin">{{ entry.sp.latin }}</p>
          <div class="ten-actions">
            <button class="sound-btn" @click="playSound(entry.sp.soundType)">{{ t('listen') }}</button>
            <button class="collect-btn" :disabled="entry.collected" @click="collectOne(entry)">
              {{ entry.collected ? t('collectedBadge') : entry.ownedBefore ? t('ownedBadge') : t('collectToAtlas') }}
            </button>
          </div>
        </article>
      </div>

      <div class="reveal-actions">
        <button class="btn" :disabled="allCollected" @click="collectAll">
          {{ allCollected ? t('allCollected') : t('collectAll') }}
        </button>
        <button class="btn ghost" :disabled="lingyun < 10" @click="tenDraw">{{ t('redrawTen') }}</button>
        <button class="btn ghost" @click="close">{{ t('backHome') }}</button>
      </div>
    </div>

    <!-- 传说压轴：金光大卡飞出 -->
    <div v-else-if="phase === 'finale' && finaleCard" class="finale">
      <div class="finale-rays"></div>
      <p class="altar-eyebrow">{{ t('finaleTitle') }}</p>

      <article class="draw-card gold finale-card">
        <figure>
          <img v-if="cardImg(finaleCard.sp.id)" :src="cardImg(finaleCard.sp.id)" :alt="spName(finaleCard.sp)" />
          <span v-else class="emoji">{{ groupIcon(finaleCard.sp.group) }}</span>
        </figure>
        <span class="rarity-tag">{{ rarity(finaleCard.sp).label }}</span>
        <div class="draw-meta">
          <span class="badge">{{ lvLabel(finaleCard.sp.level) }}</span>
          <span class="badge">{{ gLabel(finaleCard.sp.group) }}</span>
        </div>
        <h3>{{ spName(finaleCard.sp) }}</h3>
        <p class="latin">{{ finaleCard.sp.latin }}</p>
        <p class="desc">{{ spDesc(finaleCard.sp) }}</p>
      </article>

      <p class="altar-hint">{{ t('finaleHint') }}</p>
      <button class="btn" @click="phase = 'ten'">{{ t('tapContinue') }}</button>
    </div>

    <p v-if="toast" class="toast">{{ toast }}</p>
  </div>
</template>

<script setup>
import { ref, computed, onBeforeUnmount } from 'vue'
import { speciesListNormalized } from '../data/species.js'
import { getCardImage } from '../utils/speciesImages.js'
import {
  collection, ownsSpecies, ownSpecies, addFragments,
  consumeLingyun, REPEAT_FRAGMENTS
} from '../store/collection.js'
import { playReveal, playSound, playRollTick, playFanfare } from '../utils/soundEngine.js'
import { t, gLabel, lvLabel, spName, spDesc } from '../store/i18n.js'

const emit = defineEmits(['close', 'collected'])

const phase = ref('altar')
const drawn = ref(null)
const charging = ref(false)
const collectedFlag = ref(false)
const ownedBefore = ref(false)
const toast = ref('')
const tiltStyle = ref({})
const cardRef = ref(null)

// 十连
const tenCards = ref([])
const finaleCard = ref(null)
const rolling = ref({ count: 0, total: 100, flash: null, minis: [] })

const lingyun = computed(() => collection.lingyun)
const rollPct = computed(() => Math.round((rolling.value.count / rolling.value.total) * 100))
const allCollected = computed(
  () => tenCards.value.length > 0 && tenCards.value.every((e) => e.collected)
)

let pressTimer = 0
let toastTimer = 0
let rollTimer = 0
let finaleTimer = 0

const GROUP_ICONS = { bird: '🦅', mammal: '🐯', aquatic: '🐬', herp: '🦎' }
function groupIcon(g) { return GROUP_ICONS[g] || '🐾' }
function cardImg(id) { return getCardImage(id) }

function rarity(s) {
  return s.level === 1
    ? { key: 'gold', label: t('rarityGold') }
    : { key: 'ice', label: t('rarityIce') }
}

function randomSp() {
  return speciesListNormalized[Math.floor(Math.random() * speciesListNormalized.length)]
}

function showToast(msg) {
  toast.value = msg
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => (toast.value = ''), 2200)
}

/* ── 单抽 ── */
function startPress() {
  if (lingyun.value < 1) return
  charging.value = true
  pressTimer = setTimeout(() => { /* 长按达成，松手即抽 */ }, 550)
}

function endPress() {
  if (!charging.value) return
  clearTimeout(pressTimer)
  charging.value = false
  doDraw()
}

function doDraw() {
  if (lingyun.value < 1) {
    showToast(t('toastLowLingyun'))
    return
  }
  if (!consumeLingyun(1)) return
  const s = randomSp()
  ownedBefore.value = ownsSpecies(s.id)
  drawn.value = s
  collectedFlag.value = false
  playReveal()
  phase.value = 'single'
}

/* ── 十连：先滚动洗牌，再定格十枚 ── */
function tenDraw() {
  if (lingyun.value < 10) {
    showToast(t('toastTenNeed'))
    return
  }
  if (!consumeLingyun(10)) return

  // 先从物种池内不放回抽出 10 枚
  const pool = [...speciesListNormalized]
  const picked = []
  while (picked.length < 10 && pool.length) {
    const i = Math.floor(Math.random() * pool.length)
    picked.push(pool.splice(i, 1)[0])
  }
  tenCards.value = picked.map((sp) => ({
    sp,
    ownedBefore: ownsSpecies(sp.id),
    collected: false
  }))
  finaleCard.value = null

  // 进入高速滚动阶段
  phase.value = 'rolling'
  rolling.value.count = 0
  rolling.value.flash = randomSp()
  rolling.value.minis = Array.from({ length: 8 }, randomSp)

  clearInterval(rollTimer)
  rollTimer = setInterval(() => {
    rolling.value.count++
    rolling.value.flash = randomSp()
    for (let i = 0; i < rolling.value.minis.length; i++) rolling.value.minis[i] = randomSp()
    playRollTick()
    if (rolling.value.count >= rolling.value.total) finishRoll()
  }, 60)
}

function finishRoll() {
  clearInterval(rollTimer)
  phase.value = 'ten'
  playReveal()

  // 十枚落位后，若含一级传说，压轴飞出金光大卡
  finaleTimer = setTimeout(() => {
    const gold = tenCards.value.find((c) => c.sp.level === 1)
    if (gold) {
      finaleCard.value = gold
      phase.value = 'finale'
      playFanfare()
    }
  }, 1500)
}

/* ── 收录 ── */
function collectOne(entry) {
  if (entry.collected) return
  if (entry.ownedBefore) {
    addFragments(REPEAT_FRAGMENTS)
    showToast(t('toastOwnedConvert'))
  } else {
    ownSpecies(entry.sp.id)
    showToast(t('toastCollected'))
  }
  entry.collected = true
  emit('collected')
}

function collectAll() {
  let repeats = 0
  tenCards.value.forEach((e) => {
    if (e.collected) return
    if (e.ownedBefore) {
      addFragments(REPEAT_FRAGMENTS)
      repeats++
    } else {
      ownSpecies(e.sp.id)
    }
    e.collected = true
  })
  emit('collected')
  showToast(repeats > 0 ? `${t('toastCollectAll')}（${t('repeatNote')}）` : t('toastCollectAll'))
}

function collectDrawn() {
  if (!drawn.value) return
  if (ownedBefore.value) {
    addFragments(REPEAT_FRAGMENTS)
    showToast(t('toastOwnedConvert'))
  } else {
    ownSpecies(drawn.value.id)
    showToast(t('toastCollected'))
  }
  collectedFlag.value = true
  emit('collected')
}

function close() {
  clearInterval(rollTimer)
  clearTimeout(finaleTimer)
  clearTimeout(pressTimer)
  clearTimeout(toastTimer)
  emit('close')
}

function tilt(e) {
  const el = cardRef.value
  if (!el) return
  const r = el.getBoundingClientRect()
  const px = (e.clientX - r.left) / r.width - 0.5
  const py = (e.clientY - r.top) / r.height - 0.5
  tiltStyle.value = `rotateY(${px * 12}deg) rotateX(${-py * 12}deg)`
}

function resetTilt() {
  tiltStyle.value = {}
}

onBeforeUnmount(() => {
  clearInterval(rollTimer)
  clearTimeout(finaleTimer)
  clearTimeout(pressTimer)
  clearTimeout(toastTimer)
})
</script>

<style scoped>
.ritual {
  position: fixed; inset: 0; z-index: 50;
  display: grid; place-items: center;
  color: #fff; font-family: 'PingFang SC', 'Microsoft YaHei', system-ui, sans-serif;
}
.ritual-mask {
  position: absolute; inset: 0;
  background: radial-gradient(60% 55% at 50% 45%, rgba(20, 26, 18, 0.55) 0%, rgba(8, 11, 7, 0.92) 78%);
  backdrop-filter: blur(2px);
  animation: maskIn 0.6s ease;
}
@keyframes maskIn { from { opacity: 0; } to { opacity: 1; } }

/* ── 仪式台 ── */
.altar { position: relative; z-index: 1; display: flex; flex-direction: column; align-items: center; gap: 22px; }
.altar-eyebrow { font-size: 12px; letter-spacing: 4px; color: rgba(255,255,255,0.5); text-transform: uppercase; }

.amber {
  position: relative; width: 150px; height: 150px; border: 0; background: transparent; cursor: pointer;
  display: grid; place-items: center;
}
.amber-stone {
  width: 96px; height: 118px; border-radius: 50% 50% 46% 46% / 60% 60% 40% 40%;
  background: linear-gradient(160deg, rgba(214, 196, 140, 0.22), rgba(120, 96, 50, 0.32));
  border: 1px solid rgba(238, 220, 170, 0.35);
  box-shadow: inset 0 0 30px rgba(255, 235, 180, 0.12), 0 0 40px rgba(214, 196, 140, 0.18);
  backdrop-filter: blur(2px);
}
.amber-light {
  position: absolute; inset: 10px; border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 240, 190, 0.28) 0%, rgba(255,240,190,0) 65%);
  animation: breathe 3.2s ease-in-out infinite;
}
.amber.charging .amber-stone { animation: tremor 0.18s ease-in-out infinite; box-shadow: inset 0 0 40px rgba(255, 235, 180, 0.3), 0 0 60px rgba(255, 220, 150, 0.35); }
@keyframes breathe { 0%,100% { opacity: 0.5; } 50% { opacity: 1; } }
@keyframes tremor { 0% { transform: translate(0,0); } 50% { transform: translate(1px,-1px); } 100% { transform: translate(-1px,1px); } }

.altar-hint { font-size: 14px; color: rgba(255,255,255,0.66); }
.ritual-actions { display: flex; gap: 14px; flex-wrap: wrap; justify-content: center; }
.btn {
  height: 46px; padding: 0 22px; border-radius: 999px; border: 1px solid rgba(255,255,255,0.18);
  background: rgba(10, 12, 10, 0.4); color: #fff; font-size: 14px; cursor: pointer;
  transition: background 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;
}
.btn:hover:not(:disabled) { background: rgba(10,12,10,0.6); transform: translateY(-1px); }
.btn:disabled { opacity: 0.4; cursor: not-allowed; }
.btn.single { background: rgba(63, 158, 136, 0.22); border-color: rgba(63,158,136,0.4); }
.btn.ten { background: rgba(200, 162, 74, 0.16); border-color: rgba(200,162,74,0.3); }
.btn.ten.lit {
  background: linear-gradient(135deg, rgba(217, 178, 90, 0.34), rgba(160, 118, 44, 0.3));
  border-color: rgba(230, 196, 120, 0.6); color: #ffe9b0;
  box-shadow: 0 0 22px rgba(217, 178, 90, 0.28);
}
.btn.ghost { background: transparent; }
.ritual-close { position: absolute; top: 26px; right: 26px; background: transparent; border: 0; color: rgba(255,255,255,0.6); font-size: 14px; cursor: pointer; }

/* ── 滚动洗牌 ── */
.rolling { position: relative; z-index: 1; display: flex; flex-direction: column; align-items: center; gap: 18px; }
.roll-stage { display: flex; flex-direction: column; align-items: center; gap: 16px; }
.roll-flash {
  width: 210px; height: 250px; border-radius: 24px; overflow: hidden; position: relative;
  background: #263025; box-shadow: 0 24px 60px rgba(0,0,0,0.5);
  animation: flashSwap 0.12s ease;
}
.roll-flash img { width: 100%; height: 100%; object-fit: cover; display: block; }
@keyframes flashSwap { 0% { transform: scale(0.94); opacity: 0.4; } 100% { transform: scale(1); opacity: 1; } }
.roll-minis { display: flex; gap: 8px; flex-wrap: wrap; justify-content: center; max-width: 360px; }
.roll-mini {
  width: 42px; height: 52px; border-radius: 10px; overflow: hidden;
  background: rgba(255,255,255,0.08); display: grid; place-items: center;
}
.roll-mini img { width: 100%; height: 100%; object-fit: cover; }
.roll-mini .emoji { font-size: 20px; }
.roll-progress { width: 280px; height: 6px; border-radius: 999px; background: rgba(255,255,255,0.12); overflow: hidden; }
.roll-progress span { display: block; height: 100%; border-radius: 999px; background: linear-gradient(90deg, #3f9e88, #d9b25a); transition: width 0.08s linear; }
.roll-count { font-size: 13px; color: rgba(255,255,255,0.6); letter-spacing: 2px; }

/* ── 揭晓卡牌（单抽 / 压轴共用） ── */
.reveal { position: relative; z-index: 1; display: flex; flex-direction: column; align-items: center; gap: 26px; }
.draw-card {
  width: 300px; background: rgba(242, 243, 239, 0.92); color: #23261f;
  border-radius: 26px; padding: 16px; position: relative; overflow: hidden;
  box-shadow: 0 30px 70px rgba(0,0,0,0.45);
  transform-style: preserve-3d; transition: transform 0.25s ease;
}
.draw-card::before {
  content: ''; position: absolute; inset: 8px; border-radius: 19px;
  border: 1px solid transparent; pointer-events: none; z-index: 2;
}

/* 传说 · 流金（国家一级） */
.draw-card.gold {
  border: 1.5px solid #d9b25a;
  box-shadow: 0 0 46px rgba(217, 178, 90, 0.32), 0 30px 70px rgba(0, 0, 0, 0.45);
}
.draw-card.gold::before { border-color: rgba(217, 178, 90, 0.38); }
.draw-card.gold figure { box-shadow: inset 0 0 0 1px rgba(217, 178, 90, 0.4); }
.draw-card.gold .rarity-tag {
  background: linear-gradient(135deg, #e9c877, #c99a3f);
  color: #3a2c10; border: 1px solid rgba(255, 235, 180, 0.5);
}

/* 珍品 · 冰蓝（国家二级） */
.draw-card.ice {
  border: 1.5px solid #5a96be;
  box-shadow: 0 0 30px rgba(90, 150, 190, 0.22), 0 30px 70px rgba(0, 0, 0, 0.45);
}
.draw-card.ice::before { border-color: rgba(90, 150, 190, 0.3); }
.draw-card.ice figure { box-shadow: inset 0 0 0 1px rgba(90, 150, 190, 0.35); }
.draw-card.ice .rarity-tag {
  background: rgba(90, 150, 190, 0.92);
  color: #fff; border: 1px solid rgba(180, 214, 236, 0.4);
}
.draw-card figure { height: 180px; border-radius: 18px; overflow: hidden; background: #263025; }
.draw-card figure img { width: 100%; height: 100%; object-fit: cover; display: block; }
.emoji { display: grid; place-items: center; height: 100%; font-size: 56px; }
.rarity-tag { position: absolute; top: 26px; left: 26px; font-size: 11px; letter-spacing: 1px; padding: 4px 10px; border-radius: 999px; background: rgba(0,0,0,0.45); color: #fff; z-index: 3; }
.draw-meta { display: flex; gap: 8px; margin: 14px 0 8px; }
.badge { font-size: 11px; padding: 3px 10px; border-radius: 999px; background: #e7e9e0; color: #5c6357; }
.draw-card h3 { font-family: 'Noto Serif SC', 'Songti SC', serif; font-size: 24px; font-weight: 500; }
.latin { font-size: 12px; font-style: italic; color: #7c8177; margin-top: 2px; }
.desc { font-size: 13px; line-height: 1.7; color: #5c6357; margin-top: 10px; }
.sound-btn { margin-top: 14px; height: 38px; padding: 0 16px; border-radius: 12px; border: 1px solid rgba(35,38,31,0.15); background: #e7e9e0; color: #3f453a; font-size: 13px; cursor: pointer; }
.reveal-actions { display: flex; gap: 12px; flex-wrap: wrap; justify-content: center; }

/* ── 十连扇形开屏 ── */
.ten-reveal { max-width: 1080px; padding: 0 24px; }
.ten-head { text-align: center; }
.ten-head h3 { font-family: 'Noto Serif SC', 'Songti SC', serif; font-size: 24px; font-weight: 500; letter-spacing: 2px; }
.ten-head p { font-size: 13px; color: rgba(255,255,255,0.6); margin-top: 6px; }

.ten-fan {
  display: flex; flex-wrap: wrap; justify-content: center; gap: 16px;
  perspective: 1200px;
}
.ten-card {
  width: 168px; background: rgba(242, 243, 239, 0.94); color: #23261f;
  border-radius: 20px; padding: 12px; position: relative; overflow: hidden;
  transform: rotate(var(--rot));
  animation: tenIn 0.55s cubic-bezier(0.2, 0.8, 0.3, 1.2) both;
  animation-delay: var(--delay);
  transition: transform 0.25s ease, box-shadow 0.25s ease, z-index 0.2s ease;
  cursor: default;
}
.ten-card:hover {
  transform: rotate(0deg) scale(1.14); z-index: 6;
  box-shadow: 0 26px 60px rgba(0,0,0,0.5);
}
@keyframes tenIn {
  from { opacity: 0; transform: translateY(40px) rotate(var(--rot)) scale(0.8); }
  to { opacity: 1; transform: translateY(0) rotate(var(--rot)) scale(1); }
}
.ten-card figure { height: 108px; border-radius: 14px; overflow: hidden; background: #263025; }
.ten-card figure img { width: 100%; height: 100%; object-fit: cover; display: block; }
.ten-card .emoji { font-size: 40px; }
.ten-card h4 { font-family: 'Noto Serif SC', 'Songti SC', serif; font-size: 16px; font-weight: 500; margin-top: 10px; }
.ten-card .latin { font-size: 10.5px; }
.ten-meta { display: flex; gap: 6px; margin: 8px 0 4px; flex-wrap: wrap; }
.ten-meta .badge { font-size: 10px; padding: 2px 8px; }
.ten-actions { display: flex; gap: 8px; margin-top: 10px; }
.collect-btn {
  flex: 1; height: 32px; border-radius: 10px; border: 1px solid rgba(35,38,31,0.15);
  background: #e7e9e0; color: #3f453a; font-size: 12px; cursor: pointer;
}
.collect-btn:disabled { opacity: 0.5; cursor: default; }
.ten-card .sound-btn { margin-top: 0; height: 32px; padding: 0 10px; font-size: 12px; }

/* 十连卡框配色 */
.ten-card.gold { border: 1.5px solid #d9b25a; box-shadow: 0 0 26px rgba(217,178,90,0.28), 0 18px 44px rgba(0,0,0,0.4); }
.ten-card.gold .rarity-tag { background: linear-gradient(135deg, #e9c877, #c99a3f); color: #3a2c10; }
.ten-card.ice { border: 1.5px solid #5a96be; box-shadow: 0 0 18px rgba(90,150,190,0.2), 0 18px 44px rgba(0,0,0,0.4); }
.ten-card.ice .rarity-tag { background: rgba(90,150,190,0.92); color: #fff; }

/* ── 传说压轴 ── */
.finale { position: relative; z-index: 1; display: flex; flex-direction: column; align-items: center; gap: 22px; }
.finale-rays {
  position: absolute; inset: -20%; z-index: 0; pointer-events: none;
  background: conic-gradient(from 0deg, rgba(217,178,90,0.18), rgba(217,178,90,0) 18%, rgba(217,178,90,0.18) 36%, rgba(217,178,90,0) 54%, rgba(217,178,90,0.18) 72%, rgba(217,178,90,0) 90%);
  animation: spinRays 9s linear infinite;
}
@keyframes spinRays { to { transform: rotate(360deg); } }
.finale-card { animation: finaleOut 0.7s cubic-bezier(0.2, 0.8, 0.3, 1.2) both; z-index: 1; }
@keyframes finaleOut {
  0% { opacity: 0; transform: translateY(60px) scale(0.7); }
  60% { opacity: 1; transform: translateY(-8px) scale(1.06); }
  100% { opacity: 1; transform: translateY(0) scale(1); }
}

.toast {
  position: fixed; bottom: 40px; left: 50%; transform: translateX(-50%);
  padding: 10px 18px; border-radius: 12px; background: rgba(20, 24, 18, 0.88);
  border: 1px solid rgba(255,255,255,0.12); font-size: 13px; color: #fff; z-index: 60;
}
</style>
