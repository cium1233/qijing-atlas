<template>
  <section class="overview">
    <header class="ov-header">
      <button class="btn ghost back" @click="emit('back')">{{ t('back') }}</button>
      <div class="ov-title">
        <h2>{{ t('ovTitle') }}</h2>
        <p>{{ t('ovSub') }}</p>
      </div>
    </header>

    <div class="ov-body">
      <!-- 最左：竖向菜单（收藏可用，其余预留占位） -->
      <aside class="ov-nav">
        <button
          v-for="item in navItems"
          :key="item.key"
          class="nav-item"
          :class="{ 'nav-placeholder': !item.action }"
          @click="onNav(item)"
        >
          <span class="ni-icon">{{ item.icon }}</span>
          <span class="ni-text">{{ t(item.labelKey) }}</span>
        </button>

        <div class="nav-legend">
          <h4>{{ t('legend') }}</h4>
          <div v-for="g in groupStats" :key="g.key" class="legend-item">
            <span class="legend-dot" :style="{ background: groupColor(g.key) }"></span>
            <span>{{ gLabel(g.key) }}</span>
            <span class="legend-count">{{ g.count }}</span>
          </div>
        </div>
      </aside>

      <!-- 中左：保护动物现状（三模块合并为一张概览入口卡，点进去查看详情） -->
      <div class="ov-col col-status">
        <div class="col-card status-hero" @click="emit('open-status')">
          <div class="status-thumb" @mousemove="onCoverMove" @mouseleave="onCoverLeave">
            <img class="rhino-layer rhino-a" :src="rhinoA" alt="受伤的犀牛" />
            <img class="rhino-layer rhino-b" :src="rhinoB" alt="偷猎者出现在犀牛身旁" />
          </div>
          <div class="sh-head">
            <h3>{{ t('statusTitle') }}</h3>
            <span class="sh-entry flow-entry">{{ t('statusEntry') }}</span>
          </div>
          <p class="status-lead">
            {{ t('statusLead') }}
          </p>
          <div class="status-nums">
            <div class="sn">
              <span class="sn-num">{{ species.length }}</span>
              <span class="sn-label">{{ t('statCollected') }}</span>
            </div>
            <div class="sn">
              <span class="sn-num lv1">{{ level1 }}</span>
              <span class="sn-label">{{ lvLabel(1) }}</span>
            </div>
            <div class="sn">
              <span class="sn-num lv2">{{ level2 }}</span>
              <span class="sn-label">{{ lvLabel(2) }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- 中中：动物图鉴入口 -->
      <div class="ov-col col-atlas">
        <div class="col-card atlas-card" @click="emit('enter-library')">
          <div class="atlas-thumb" @mousemove="onCoverMove" @mouseleave="onCoverLeave">
            <img :src="atlasArt" class="thumb-img" alt="竹林薄雾中的大熊猫" />
          </div>
          <h3>{{ t('atlasTitle') }}</h3>
          <p>{{ t('atlasDesc') }}</p>
          <div class="atlas-entry flow-entry">{{ t('atlasEntry') }}</div>
        </div>
      </div>

      <!-- 中右：分布地图入口（点进去查看可缩放地图） -->
      <div class="ov-col col-map">
        <div class="col-card atlas-card map-entry" @click="emit('open-map')">
          <div class="atlas-thumb map-thumb" @mousemove="onCoverMove" @mouseleave="onCoverLeave">
            <img :src="mapCover" class="thumb-img" alt="山水分布意境图" />
          </div>
          <h3>{{ t('mapTitle') }}</h3>
          <p>{{ t('mapDesc') }}</p>
          <div class="atlas-entry flow-entry">{{ t('mapEntry') }}</div>
        </div>
      </div>
    </div>

    <!-- 个性化 · 主题面板 -->
    <div v-if="themeOpen" class="theme-mask" @click.self="themeOpen = false">
      <div class="theme-panel">
        <h3>{{ t('themeTitle') }}</h3>
        <p class="theme-desc">{{ t('themeDesc') }}</p>
        <button
          class="theme-opt"
          :class="{ active: theme === 'dark' }"
          @click="setTheme('dark'); themeOpen = false"
        >
          <span class="opt-icon">🌙</span>
          <span>{{ t('themeDark') }}</span>
        </button>
        <button
          class="theme-opt"
          :class="{ active: theme === 'light' }"
          @click="setTheme('light'); themeOpen = false"
        >
          <span class="opt-icon">☀️</span>
          <span>{{ t('themeLight') }}</span>
        </button>

        <div class="font-divider">{{ t('fontSection') }}</div>
        <div class="font-grid">
          <button
            v-for="f in fontOptions"
            :key="f.key"
            class="amb-opt"
            :class="{ active: fontSize === f.key }"
            @click="setFontSize(f.key)"
          >
            <span class="opt-icon">{{ f.icon }}</span>
            <span>{{ t(f.labelKey) }}</span>
          </button>
        </div>

        <div class="amb-divider">{{ t('ambSection') }}</div>
        <div class="amb-grid">
          <button
            v-for="a in ambienceOptions"
            :key="a.key"
            class="amb-opt"
            :class="{ active: ambience === a.key }"
            @click="setAmbience(a.key)"
          >
            <span class="opt-icon">{{ a.icon }}</span>
            <span>{{ t('amb' + a.key[0].toUpperCase() + a.key.slice(1)) }}</span>
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, inject } from 'vue'
import { GROUPS } from '../data/species.js'
import rhinoA from '../assets/status/rhino-a.jpg'
import rhinoB from '../assets/status/rhino-b.jpg'
import atlasPanda from '../assets/status/atlas-panda.jpg'
import mapCover from '../assets/status/map-cover.jpg'
import { t, gLabel, lvLabel } from '../store/i18n.js'

const props = defineProps({ species: { type: Array, required: true } })
const emit = defineEmits(['enter-library', 'back', 'open-detail', 'open-status', 'open-map', 'open-favorites', 'open-expedition'])

const theme = inject('theme', { value: 'dark' })
const setTheme = inject('setTheme', () => {})
const ambience = inject('ambience', { value: 'none' })
const setAmbience = inject('setAmbience', () => {})
const fontSize = inject('fontSize', { value: 'md' })
const setFontSize = inject('setFontSize', () => {})
const themeOpen = ref(false)

const ambienceOptions = [
  { key: 'none', icon: '🌫️' },
  { key: 'rain', icon: '🌧️' },
  { key: 'snow', icon: '❄️' },
  { key: 'plum', icon: '🌸' },
  { key: 'birds', icon: '🕊️' },
  { key: 'sakura', icon: '🌷' }
]

const fontOptions = [
  { key: 'sm', icon: 'A', labelKey: 'fontSm' },
  { key: 'md', icon: 'A', labelKey: 'fontMd' },
  { key: 'lg', icon: 'A', labelKey: 'fontLg' }
]

// 三张入口卡的代表图：大熊猫（图鉴）、丹顶鹤（现状）；地图卡用中国轮廓剪影
const atlasArt = atlasPanda

const level1 = computed(() => props.species.filter((s) => s.level === 1).length)
const level2 = computed(() => props.species.filter((s) => s.level === 2).length)

const groupStats = computed(() =>
  GROUPS.map((g) => ({
    ...g,
    count: props.species.filter((s) => s.group === g.key).length
  }))
)

// 竖条入口：收藏可进入，其余为预留占位
const navItems = [
  { key: 'atlas', icon: '🎮', labelKey: 'navAtlas', action: 'expedition' },
  { key: 'fav', icon: '🔖', labelKey: 'navFav', action: 'favorites' },
  { key: 'theme', icon: '🎨', labelKey: 'navTheme', action: 'theme' }
]

function groupColor(key) {
  return { bird: '#c8a24a', mammal: '#3f9e88', aquatic: '#5a96be', herp: '#8c6e46' }[key] || '#888'
}

function onNav(item) {
  if (item.action === 'favorites') emit('open-favorites')
  else if (item.action === 'expedition') emit('open-expedition')
  else if (item.action === 'theme') themeOpen.value = true
}

// 封面照片：仅在图片区域内做视差跟随，不影响整卡
function onCoverMove(e) {
  const el = e.currentTarget
  const r = el.getBoundingClientRect()
  const px = ((e.clientX - r.left) / r.width - 0.5) * 2
  const py = ((e.clientY - r.top) / r.height - 0.5) * 2
  el.style.setProperty('--px', px.toFixed(3))
  el.style.setProperty('--py', py.toFixed(3))
}
function onCoverLeave(e) {
  const el = e.currentTarget
  el.style.setProperty('--px', '0')
  el.style.setProperty('--py', '0')
}
</script>

<style scoped>
/* ── Sylva 风概览大厅 ───────────────────────────────────── */
.overview {
  --ov-bg:
    radial-gradient(64% 52% at 27% 84%, rgba(232, 238, 222, 0.085) 0%, rgba(232, 238, 222, 0) 72%),
    radial-gradient(70% 60% at 92% 8%, rgba(24, 28, 20, 0.22) 0%, rgba(24, 28, 20, 0) 68%),
    #3d4236;
  --ov-text: #fff;
  --ov-sub: rgba(255, 255, 255, 0.6);
  --nav-bg: rgba(34, 40, 31, 0.55);
  --nav-border: rgba(255, 255, 255, 0.1);
  --nav-text: rgba(255, 255, 255, 0.86);
  --nav-hover-bg: rgba(34, 40, 31, 0.78);
  --legend-bg: rgba(34, 40, 31, 0.4);
  --card-bg: #f2f3ef;
  --card-text: #23261f;
  --back-bg: rgba(10, 12, 10, 0.32);
  --back-border: rgba(255, 255, 255, 0.16);
  min-height: 100vh;
  color: var(--ov-text);
  background: var(--ov-bg);
  transition: background 0.3s ease, color 0.3s ease;
}

/* 浅色主题覆盖 */
[data-theme='light'] .overview {
  --ov-bg:
    radial-gradient(64% 52% at 27% 84%, rgba(122, 150, 110, 0.12) 0%, rgba(122, 150, 110, 0) 72%),
    radial-gradient(70% 60% at 92% 8%, rgba(122, 116, 72, 0.1) 0%, rgba(122, 116, 72, 0) 68%),
    #eef0e6;
  --ov-text: #262a24;
  --ov-sub: rgba(38, 42, 36, 0.6);
  --nav-bg: rgba(255, 255, 255, 0.75);
  --nav-border: #ddd6c4;
  --nav-text: #3f453a;
  --nav-hover-bg: #ffffff;
  --legend-bg: rgba(255, 255, 255, 0.6);
  --card-bg: #ffffff;
  --card-text: #262a24;
  --back-bg: #ffffff;
  --back-border: #ddd6c4;
}

.ov-header {
  position: relative; z-index: 3;
  display: flex; align-items: center; gap: 16px;
  max-width: 1440px; margin: 0 auto;
  padding: 28px 32px 22px;
}
.ov-title h2 {
  font-family: 'Noto Serif SC', 'Songti SC', 'STSong', 'SimSun', serif;
  font-size: 26px; letter-spacing: 2px; font-weight: 400;
}
.ov-title p { color: var(--ov-sub); font-size: 13px; margin-top: 5px; }

.btn.back {
  padding: 9px 15px; border-radius: 12px;
  border: 1px solid var(--back-border);
  background: var(--back-bg);
  color: var(--ov-text); font-size: 14px;
  transition: background 0.2s ease, transform 0.2s ease;
}
.btn.back:hover { background: var(--nav-hover-bg); transform: translateY(-1px); }

.ov-body {
  position: relative; z-index: 3;
  display: grid; grid-template-columns: 172px 1fr 1fr 1fr; gap: 18px;
  max-width: 1440px; margin: 0 auto;
  padding: 0 32px 32px;
}

/* 左竖条：半透明停靠 */
.ov-nav { display: flex; flex-direction: column; gap: 10px; }
.nav-item {
  display: flex; align-items: center; gap: 12px;
  background: var(--nav-bg);
  border: 1px solid var(--nav-border);
  border-radius: 16px; padding: 13px 14px;
  color: var(--nav-text);
  transition: border-color 0.2s ease, background 0.2s ease, transform 0.2s ease;
}
.nav-item:hover { border-color: var(--nav-border); background: var(--nav-hover-bg); transform: translateY(-1px); }
.nav-placeholder { opacity: 0.55; border-style: dashed; }
.ni-icon { font-size: 18px; }
.ni-text { font-size: 14px; }

.nav-legend {
  margin-top: 10px; background: var(--legend-bg);
  border: 1px solid var(--nav-border);
  border-radius: 16px; padding: 14px;
}
.nav-legend h4 { font-size: 13px; margin-bottom: 10px; color: var(--ov-sub); }
.legend-item { display: flex; align-items: center; gap: 8px; font-size: 13px; padding: 4px 0; color: var(--nav-text); }
.legend-dot { width: 10px; height: 10px; border-radius: 50%; }
.legend-count { margin-left: auto; color: var(--ov-sub); }

/* 三栏通用纸卡 */
.ov-col { display: flex; flex-direction: column; gap: 16px; height: 100%; }
.col-card {
  position: relative;
  display: flex; flex-direction: column;
  background: var(--card-bg); color: var(--card-text);
  border: 1px solid var(--nav-border);
  border-radius: 28px; padding: 24px;
  box-shadow:
    0 1px 2px rgba(16, 21, 13, 0.06),
    0 18px 40px rgba(16, 21, 13, 0.16),
    0 40px 80px rgba(16, 21, 13, 0.18);
  flex: 1 1 auto; height: 100%;
  overflow: hidden;
  transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.35s ease, border-color 0.3s ease;
}

/* 卡身动态柔光：角落渐变光晕 + 缓慢扫过的流光 */
.col-card::before {
  content: ''; position: absolute; inset: 0; border-radius: inherit; pointer-events: none;
  background:
    radial-gradient(120% 80% at 15% 0%, rgba(200, 162, 74, 0.10), transparent 55%),
    radial-gradient(120% 80% at 100% 100%, rgba(63, 158, 136, 0.10), transparent 55%);
}
.col-card::after {
  content: ''; position: absolute; inset: -25%; pointer-events: none;
  background: linear-gradient(115deg, transparent 42%, rgba(255, 255, 255, 0.10) 50%, transparent 58%);
  transform: translateX(-35%);
  animation: cardSheen 8s ease-in-out infinite;
}
@keyframes cardSheen {
  0%, 100% { transform: translateX(-35%); }
  50% { transform: translateX(35%); }
}
.col-card h3 { font-size: 19px; margin-bottom: 10px; font-weight: 500; letter-spacing: 0.5px; }
.col-card h4 { font-size: 14px; margin-bottom: 10px; color: #7c8177; }

/* 现状栏 */
.status-hero { cursor: pointer; }
.status-hero:hover {
  transform: translateY(-5px);
  border-color: rgba(200, 162, 74, 0.35);
  box-shadow:
    0 2px 4px rgba(16, 21, 13, 0.08),
    0 26px 56px rgba(16, 21, 13, 0.24),
    0 48px 96px rgba(16, 21, 13, 0.22);
}
.sh-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px; }
.sh-entry {
  display: inline-flex; align-items: center; gap: 6px;
  padding: 8px 15px; border-radius: 999px;
  background: linear-gradient(135deg, rgba(200, 162, 74, 0.14), rgba(63, 158, 136, 0.14));
  border: 1px solid rgba(200, 162, 74, 0.25);
  color: #3f453a; font-size: 13px; font-weight: 600;
}
.status-hero .status-lead { font-size: 13.5px; color: #5c6357; line-height: 1.8; }
.status-nums { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin-top: auto; padding-top: 18px; }
.sn {
  background: linear-gradient(160deg, #eef0e7, #e4e7dc);
  border: 1px solid rgba(16, 21, 13, 0.05);
  border-radius: 18px; padding: 16px 8px; text-align: center;
  transition: transform 0.25s ease;
}
.status-hero:hover .sn { transform: translateY(-1px); }
.sn-num { font-size: 24px; font-weight: 600; color: #23261f; display: block; font-family: 'Noto Serif SC', 'Songti SC', serif; }
.sn-num.lv1 { color: #8a6f2a; }
.sn-num.lv2 { color: #2f7a68; }
.sn-label { font-size: 11.5px; color: #7c8177; margin-top: 5px; display: block; }

/* 图鉴 / 地图入口栏 */
.atlas-card { cursor: pointer; }
.atlas-card:hover {
  transform: translateY(-5px);
  border-color: rgba(200, 162, 74, 0.35);
  box-shadow:
    0 2px 4px rgba(16, 21, 13, 0.08),
    0 26px 56px rgba(16, 21, 13, 0.24),
    0 48px 96px rgba(16, 21, 13, 0.22);
}
.atlas-thumb {
  position: relative; overflow: hidden;
  height: 140px; border-radius: 22px; margin-bottom: 18px;
  background: linear-gradient(135deg, rgba(63, 110, 74, 0.32), rgba(122, 116, 72, 0.28));
  display: grid; place-items: center;
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.12);
}
.atlas-emoji { font-size: 56px; }
.thumb-img {
  position: absolute; inset: 0; width: 100%; height: 100%;
  object-fit: cover; object-position: center top; border-radius: 22px;
  transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
  transform: translate(calc(var(--px, 0) * 10px), calc(var(--py, 0) * 10px));
}

/* 现状卡横幅图：双图层，仅在图片区内视差跟随 */
.status-thumb {
  position: relative;
  height: 140px; border-radius: 22px; margin-bottom: 18px;
  overflow: hidden; background: #dfe3d6;
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.12);
}
.status-thumb .rhino-layer {
  position: absolute; inset: 0; width: 100%; height: 100%;
  object-fit: cover; object-position: center top;
  transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.5s ease;
  transform: translate(calc(var(--px, 0) * 10px), calc(var(--py, 0) * 10px));
}
.status-thumb .rhino-b { opacity: 0; }
.status-thumb:hover .rhino-b { opacity: 1; }

.atlas-card p { font-size: 13.5px; color: #5c6357; line-height: 1.75; }
.atlas-entry {
  display: inline-flex; align-items: center; gap: 6px;
  margin-top: auto; padding: 9px 16px; border-radius: 999px;
  background: linear-gradient(135deg, rgba(200, 162, 74, 0.14), rgba(63, 158, 136, 0.14));
  border: 1px solid rgba(200, 162, 74, 0.25);
  color: #3f453a; font-size: 13.5px; font-weight: 600;
  transition: background 0.25s ease, transform 0.25s ease;
}
.atlas-card:hover .atlas-entry {
  background: linear-gradient(135deg, rgba(200, 162, 74, 0.22), rgba(63, 158, 136, 0.22));
  transform: translateX(2px);
}

/* 流光按钮：高光扫过 + 金/墨绿呼吸发光边框 */
.flow-entry {
  position: relative; overflow: hidden; isolation: isolate;
}
.flow-entry::before {
  content: ''; position: absolute; inset: 0; border-radius: inherit; pointer-events: none;
  background: linear-gradient(115deg, transparent 32%, rgba(255, 255, 255, 0.38) 50%, transparent 68%);
  transform: translateX(-130%);
  animation: entryFlow 3.4s ease-in-out infinite;
}
.flow-entry::after {
  content: ''; position: absolute; inset: 0; border-radius: inherit; pointer-events: none;
  animation: entryGlow 3.4s ease-in-out infinite;
}
@keyframes entryFlow {
  0% { transform: translateX(-130%); }
  55%, 100% { transform: translateX(130%); }
}
@keyframes entryGlow {
  0%, 100% { box-shadow: 0 0 0 1px rgba(200, 162, 74, 0.18), 0 4px 14px rgba(200, 162, 74, 0.10); }
  50% { box-shadow: 0 0 0 1px rgba(63, 158, 136, 0.3), 0 6px 18px rgba(63, 158, 136, 0.16); }
}

@media (max-width: 1000px) {
  .ov-body { grid-template-columns: 1fr; }
  .ov-nav { flex-direction: row; flex-wrap: wrap; }
}

@media (prefers-reduced-motion: reduce) {
  .col-card::after { animation: none; }
  .flow-entry::before,
  .flow-entry::after { animation: none; }
  .col-card:hover .thumb-img { transform: none; }
}

/* 主题面板 */
.theme-mask {
  position: fixed; inset: 0; z-index: 40;
  background: rgba(8, 12, 9, 0.5);
  display: grid; place-items: center;
}
.theme-panel {
  width: 300px; background: var(--card-bg); color: var(--card-text);
  border-radius: 22px; padding: 22px; box-shadow: 0 30px 70px rgba(0, 0, 0, 0.4);
}
.theme-panel h3 { font-size: 17px; margin-bottom: 6px; font-weight: 500; }
.theme-desc { font-size: 12.5px; color: var(--ov-sub); margin-bottom: 16px; line-height: 1.7; }
.theme-opt {
  display: flex; align-items: center; gap: 12px; width: 100%;
  padding: 13px 14px; border-radius: 14px; border: 1px solid var(--nav-border);
  background: transparent; color: var(--card-text); font-size: 14px;
  margin-bottom: 10px; cursor: pointer; transition: border-color 0.2s ease, background 0.2s ease;
}
.theme-opt.active { border-color: var(--gold); background: var(--nav-bg); }
.opt-icon { font-size: 20px; }

/* 氛围背景选项 */
.amb-divider {
  margin: 16px 0 10px; font-size: 12.5px; color: var(--ov-sub);
  letter-spacing: 1px;
}
.amb-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
.amb-opt {
  display: flex; flex-direction: column; align-items: center; gap: 6px;
  padding: 11px 6px; border-radius: 14px; border: 1px solid var(--nav-border);
  background: transparent; color: var(--card-text); font-size: 12.5px;
  cursor: pointer; transition: border-color 0.2s ease, background 0.2s ease;
}
.amb-opt.active { border-color: var(--gold); background: var(--nav-bg); }
.amb-opt .opt-icon { font-size: 18px; }
</style>
