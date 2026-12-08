<template>
  <section
    ref="root"
    class="sylva"
    @mousemove="onMove"
    @mouseleave="resetMove"
  >
    <!-- 首屏：背景层 / 导航 / 主文案 / 悬浮卡 -->
    <div class="hero-screen">
      <!-- 背景层：光池 / 竖线 / 巨字 / 花粉 -->
      <div class="sylva-bg" aria-hidden="true">
        <div class="guides"><i v-for="n in 6" :key="n"></i></div>
        <div class="ghost">栖境</div>
        <div class="pool pool-a"></div>
        <div class="pool pool-b"></div>
        <div class="pollen">
          <i v-for="p in particles" :key="p.id" :style="p.style"></i>
        </div>
      </div>

      <!-- 寻迹萤火虫 / 飘羽 -->
      <FireflyField @collected="onCollected" />

      <!-- 顶部悬浮胶囊导航 -->
      <nav class="dock" aria-label="主导航">
        <span class="dock-mark">栖</span>
        <button class="dock-pill" @click="toggleLang" :title="lang.value === 'zh' ? '切换为英文' : 'Switch to Chinese'">{{ t('langLabel') }}</button>
        <button class="dock-pill" @click="openGuide">{{ t('guide') }}</button>
        <button class="dock-pill" @click="openRitual">{{ t('collector') }}</button>
        <button class="dock-pill enter" @click="enter">ENTER ↗</button>
      </nav>

      <!-- 主标题与导语 -->
      <div class="copy par" style="--pd: 14">
        <p class="overline">{{ t('overline') }}</p>
        <h1 class="headline">
          <span><i>{{ t('headlineA') }}</i></span>
          <span><i>{{ t('headlineB') }}</i></span>
        </h1>
        <p class="lede">{{ t('lede') }}</p>
        <button class="pill-cta" @click="enter">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
          {{ t('enterCta') }}
        </button>
      </div>

      <!-- 右侧统计 -->
      <div class="stats par" style="--pd: 10">
        <div class="stat">
          <dt>{{ t('statsSpecies') }}</dt>
          <dd>{{ speciesCount }} {{ t('speciesCountUnit') }}</dd>
        </div>
        <div class="stat">
          <dt>{{ t('statsGroups') }}</dt>
          <dd>{{ groupCount }} {{ t('groupCountUnit') }}</dd>
        </div>
      </div>

      <!-- 悬浮白卡：理念卡（图在上） -->
      <article class="card card-about par" style="--pd: 18">
        <figure v-if="pandaImg"><img :src="pandaImg" :alt="t('aboutTitle')" /></figure>
        <span class="label">{{ t('aboutLabel') }}</span>
        <h2>{{ t('aboutTitle') }}</h2>
        <button class="knob" @click="emit('open-ethos')" :aria-label="t('aboutBtn')">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
            <path d="M7 17L17 7M9 7h8v8" />
          </svg>
        </button>
      </article>

      <!-- 悬浮白卡：野外手记（图在下） -->
      <article class="card card-note par" style="--pd: 22">
        <span class="label">{{ t('noteLabel') }}</span>
        <h2>{{ t('noteTitle') }}</h2>
        <figure v-if="craneImg"><img :src="craneImg" :alt="t('noteTitle')" /></figure>
        <button class="knob" @click="emit('open-notes')" :aria-label="t('noteBtn')">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
            <path d="M7 17L17 7M9 7h8v8" />
          </svg>
        </button>
      </article>

      <p class="foot">{{ t('foot') }}</p>
    </div>

    <!-- 寻迹收集器（右下角） -->
    <button
      class="collector"
      :class="{ full: lingyun >= COLLECT_MAX }"
      @click="openRitual"
      :aria-label="`${t('collector')} · ${t('lifeForce')} ${lingyun}/${COLLECT_MAX}`"
    >
      <span class="vase">🏺</span>
      <span class="collector-meta">
        <span class="collector-title">{{ t('collector') }}</span>
        <span class="collector-count">{{ t('lifeForce') }} {{ lingyun }} / {{ COLLECT_MAX }}</span>
      </span>
      <span v-if="lingyun >= COLLECT_MAX" class="collector-hint">{{ t('collectorHint') }}</span>
    </button>

    <!-- 仪式 / 抽卡层 -->
    <TraceRitual v-if="ritualOpen" @close="ritualOpen = false" />

    <!-- 操作指南弹窗 -->
    <div v-if="guideOpen" class="guide-mask" @click.self="guideOpen = false">
      <div class="guide-panel">
        <header class="guide-head">
          <h3>{{ t('guide') }}</h3>
          <button class="guide-close" @click="guideOpen = false" :aria-label="t('closeGuide')">✕</button>
        </header>
        <ol class="guide-list">
          <li v-for="(g, i) in guideSteps" :key="i"><b>{{ g.title }}</b>：{{ g.text }}</li>
        </ol>
      </div>
    </div>

    <!-- 本页交互模块：精选轮播 + 类群筛选 -->
    <div class="modules">
      <!-- 精选物种轮播 -->
      <section class="band" :aria-label="t('featured')">
        <div class="band-head">
          <div>
            <p class="band-eyebrow">Featured</p>
            <h2 class="band-title">{{ t('featured') }}</h2>
          </div>
          <div class="band-arrows">
            <button class="arrow" @click="scrollCarousel(-1)" :aria-label="t('prev')">‹</button>
            <button class="arrow" @click="scrollCarousel(1)" :aria-label="t('next')">›</button>
          </div>
        </div>
        <div class="carousel" ref="carousel">
          <article
            v-for="s in featured"
            :key="s.id"
            class="feat-card"
            @click="emit('open-detail', s.id)"
          >
            <figure>
              <img v-if="cardImg(s.id)" :src="cardImg(s.id)" :alt="spName(s)" />
              <span v-else class="feat-emoji">{{ groupIcon(s.group) }}</span>
            </figure>
            <div class="feat-meta">
              <span class="feat-level" :class="s.level === 1 ? 'lv1' : 'lv2'">{{ lvLabel(s.level) }}</span>
              <h3>{{ spName(s) }}</h3>
              <p class="feat-latin">{{ s.latin }}</p>
              <p class="feat-desc">{{ spDesc(s) }}</p>
            </div>
          </article>
        </div>
      </section>

      <!-- 类群筛选切换 -->
      <section class="band" :aria-label="t('browseGroup')">
        <div class="band-head">
          <div>
            <p class="band-eyebrow">Browse by group</p>
            <h2 class="band-title">{{ t('browseGroup') }}</h2>
          </div>
          <span class="band-count">{{ filtered.length }} {{ t('speciesCountUnit') }}</span>
        </div>
        <div class="chips">
          <button
            class="chip"
            :class="{ active: activeGroup === 'all' }"
            @click="activeGroup = 'all'"
          >{{ t('all') }}</button>
          <button
            v-for="g in GROUPS"
            :key="g.key"
            class="chip"
            :class="{ active: activeGroup === g.key }"
            @click="activeGroup = g.key"
          >
            <i class="chip-dot" :style="{ background: groupColor(g.key) }"></i>{{ gLabel(g.key) }}
          </button>
        </div>
        <div class="group-grid">
          <div
            v-for="s in filtered"
            :key="s.id"
            class="g-item"
          >
            <img v-if="cardImg(s.id)" :src="cardImg(s.id)" :alt="spName(s)" />
            <span v-else class="g-emoji">{{ groupIcon(s.group) }}</span>
            <span class="g-name">{{ spName(s) }}</span>
          </div>
        </div>
      </section>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { speciesListNormalized, GROUPS } from '../data/species.js'
import { getHeroImage, getCardImage } from '../utils/speciesImages.js'
import FireflyField from '../components/FireflyField.vue'
import TraceRitual from '../components/TraceRitual.vue'
import { collection, COLLECT_MAX } from '../store/collection.js'
import { lang, t, toggleLang, gLabel, lvLabel, spName, spDesc } from '../store/i18n.js'

const emit = defineEmits([
  'enter', 'open-ethos', 'open-notes', 'open-detail'
])

const root = ref(null)
const ritualOpen = ref(false)
const guideOpen = ref(false)
const lingyun = computed(() => collection.lingyun)

function openRitual() { ritualOpen.value = true }
function openGuide() { guideOpen.value = true }
function onCollected() { /* 灵韵由 store 响应式更新，这里预留刷新钩子 */ }
const carousel = ref(null)

const pandaImg = getHeroImage('M06')
const craneImg = getHeroImage('B08')

const speciesCount = speciesListNormalized.length
const groupCount = computed(
  () => new Set(speciesListNormalized.map((s) => s.group)).size
)

// 精选物种（优先有实拍图、跨类群）
const FEATURED_IDS = ['M06', 'B08', 'A01', 'A14', 'M05', 'B02', 'M07', 'H01']
const featured = computed(() =>
  FEATURED_IDS.map((id) => speciesListNormalized.find((s) => s.id === id)).filter(Boolean)
)

// 类群筛选（本页本地过滤，不跳转）
const activeGroup = ref('all')
const filtered = computed(() =>
  activeGroup.value === 'all'
    ? speciesListNormalized
    : speciesListNormalized.filter((s) => s.group === activeGroup.value)
)

const GROUP_COLORS = { bird: '#c8a24a', mammal: '#3f9e88', aquatic: '#5a96be', herp: '#8c6e46' }
const GROUP_ICONS = { bird: '🦅', mammal: '🐯', aquatic: '🐬', herp: '🦎' }
function groupColor(g) { return GROUP_COLORS[g] || '#888' }
function groupIcon(g) { return GROUP_ICONS[g] || '🐾' }
function cardImg(id) { return getCardImage(id) }

function scrollCarousel(dir) {
  const el = carousel.value
  if (!el) return
  el.scrollBy({ left: dir * 264, behavior: 'smooth' })
}

// 飘散花粉 / 微光粒子
const particles = Array.from({ length: 26 }, (_, i) => ({
  id: i,
  style: {
    left: `${Math.random() * 100}%`,
    animationDelay: `${-Math.random() * 12}s`,
    animationDuration: `${9 + Math.random() * 10}s`,
    width: `${2 + Math.random() * 3}px`,
    height: `${2 + Math.random() * 3}px`
  }
}))

let reduced = false
let raf = 0
function enter() {
  emit('enter')
}

const guideSteps = computed(() => lang.value === 'en' ? [
  { title: 'Enter the hall', text: 'Tap ENTER at the top right, or "Enter Qijing", to reach the overview hall.' },
  { title: 'Browse the atlas', text: 'Tap "Species Atlas" to filter by group and protection level; click a card to open its detail page.' },
  { title: 'View distribution', text: 'Tap "Distribution Map" in the hall, scroll to zoom, and click a colored point to open that species.' },
  { title: 'Collect life force', text: 'Back on the main scene, click the floating glowing fireflies to collect life force; the cache at the bottom right shows the current count.' },
  { title: 'Draw a card', text: 'Once you have enough life force, tap the cache to enter the ritual; long-press the amber stone or tap "One Trace" to reveal the card.' },
  { title: 'Interact', text: 'Hover a card for a 3D tilt; tap "Listen" to play a category-based simulated sound; tap "Add to Atlas" to save the species.' }
] : [
  { title: '进入大厅', text: '点击右上角 ENTER，或页面中的「进入栖境」，即可进入概览大厅。' },
  { title: '浏览图鉴', text: '在大厅点「动物图鉴」，可按类群、保护级别筛选，点击卡面查看物种详情。' },
  { title: '查看分布', text: '大厅点「物种分布地图」，滚轮缩放地图，点击彩色点位直达对应物种。' },
  { title: '寻迹收集', text: '回到主界面，点击漂浮的发光萤火虫收集灵韵；右下角收集器会显示当前灵韵数量。' },
  { title: '抽取物种卡', text: '灵韵充足后点「寻迹收集器」进入仪式，长按琥珀石，或点「寻迹一次」，松手后揭晓卡牌。' },
  { title: '卡片互动', text: '悬停卡牌会 3D 倾斜；点「聆听声音」播放类别化模拟音效；点「收录至图鉴」保存该物种。' }
])

function onMove(e) {
  if (reduced) return
  const el = root.value
  if (!el) return
  cancelAnimationFrame(raf)
  raf = requestAnimationFrame(() => {
    const rect = el.getBoundingClientRect()
    const px = ((e.clientX - rect.left) / rect.width) * 2 - 1
    const py = ((e.clientY - rect.top) / rect.height) * 2 - 1
    el.style.setProperty('--px', px.toFixed(3))
    el.style.setProperty('--py', py.toFixed(3))
  })
}

function resetMove() {
  const el = root.value
  if (!el) return
  el.style.setProperty('--px', '0')
  el.style.setProperty('--py', '0')
}

onMounted(() => {
  reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
})

onBeforeUnmount(() => {
  cancelAnimationFrame(raf)
})
</script>

<style scoped>
.sylva {
  position: relative;
  min-height: 100svh;
  isolation: isolate;
  color: #fff;
  background:
    radial-gradient(64% 52% at 27% 84%, rgba(232, 238, 222, 0.085) 0%, rgba(232, 238, 222, 0) 72%),
    radial-gradient(70% 60% at 92% 8%, rgba(24, 28, 20, 0.22) 0%, rgba(24, 28, 20, 0) 68%),
    #3d4236;
  font-family: 'PingFang SC', 'Microsoft YaHei', 'Segoe UI', system-ui, sans-serif;
}

.hero-screen { position: relative; min-height: 100svh; overflow: hidden; }

/* ── 背景层 ─────────────────────────────────────────────── */
.sylva-bg { position: absolute; inset: 0; z-index: 0; pointer-events: none; }

.guides i {
  position: absolute; top: 0; bottom: 0; width: 1px;
  background: linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.055) 12%, rgba(255,255,255,0.055) 78%, rgba(255,255,255,0) 100%);
}
.guides i:nth-child(1) { left: 12%; }
.guides i:nth-child(2) { left: 28%; }
.guides i:nth-child(3) { left: 44%; }
.guides i:nth-child(4) { left: 60%; }
.guides i:nth-child(5) { left: 76%; }
.guides i:nth-child(6) { left: 90%; }

.ghost {
  position: absolute; left: 2%; bottom: -6%;
  font-family: 'Noto Serif SC', 'Songti SC', 'STSong', 'SimSun', serif;
  font-size: clamp(160px, 24vw, 310px);
  line-height: 0.78; font-weight: 400; letter-spacing: 0.06em;
  color: rgba(255, 255, 255, 0.05);
  white-space: nowrap; user-select: none;
}

.pool { position: absolute; border-radius: 50%; filter: blur(70px); }
.pool-a { width: 420px; height: 420px; left: -120px; bottom: -140px; background: rgba(63, 158, 136, 0.18); }
.pool-b { width: 380px; height: 380px; right: -100px; top: -120px; background: rgba(200, 162, 74, 0.16); }

.pollen i {
  position: absolute; bottom: -4vh; border-radius: 50%;
  background: rgba(238, 243, 231, 0.7);
  animation: rise 12s linear infinite;
  opacity: 0;
}
@keyframes rise {
  0%   { transform: translateY(0) translateX(0); opacity: 0; }
  15%  { opacity: 0.7; }
  85%  { opacity: 0.4; }
  100% { transform: translateY(-108vh) translateX(24px); opacity: 0; }
}

/* ── 指针视差 ──────────────────────────────────────────── */
.par {
  transform: perspective(1400px)
    translate3d(calc(var(--px, 0) * var(--pd, 0) * -1px),
                calc(var(--py, 0) * var(--pd, 0) * -0.6px), 0);
  will-change: transform;
}

/* ── 顶部胶囊导航 ──────────────────────────────────────── */
.dock {
  position: absolute; z-index: 5; top: 34px; left: 50%;
  transform: translateX(-50%);
  display: flex; align-items: center; gap: 4px;
  height: 46px; padding: 5px;
  border-radius: 16px; border: 1px solid rgba(255, 255, 255, 0.11);
  background: linear-gradient(180deg, rgba(255,255,255,0.055), rgba(255,255,255,0) 42%), rgba(34, 40, 31, 0.74);
  box-shadow: 0 8px 22px rgba(10, 14, 8, 0.3), inset 0 1px rgba(255, 255, 255, 0.06);
  backdrop-filter: blur(6px);
}
.dock-mark {
  width: 36px; height: 36px; display: grid; place-items: center;
  border-radius: 10px; background: #eef1e7; color: #23261f;
  font-family: 'Noto Serif SC', 'Songti SC', 'SimSun', serif; font-weight: 700; font-size: 17px;
}
.dock-pill {
  display: inline-flex; align-items: center; height: 36px; padding: 0 13px;
  border: 1px solid transparent; border-radius: 10px;
  background: rgba(255, 255, 255, 0.04); color: rgba(255, 255, 255, 0.55);
  font-size: 11px; font-weight: 500; letter-spacing: 1.5px; text-transform: uppercase;
  white-space: nowrap; cursor: pointer;
}
.dock-pill.enter {
  background: rgba(255, 255, 255, 0.075); color: #fff;
  border: 1px solid rgba(255, 255, 255, 0.16); cursor: pointer;
  transition: background 0.2s ease, transform 0.2s ease;
}
.dock-pill.enter:hover { background: rgba(255, 255, 255, 0.14); transform: translateY(-1px); }

/* ── 主文案 ────────────────────────────────────────────── */
.copy {
  position: absolute; z-index: 4; left: 4.5%; top: 22%;
  max-width: 620px;
}
.overline {
  font-size: 13px; letter-spacing: 4px; color: rgba(255, 255, 255, 0.55);
  margin-bottom: 18px;
}
.headline {
  font-family: 'Noto Serif SC', 'Songti SC', 'STSong', 'SimSun', serif;
  font-size: clamp(44px, 5vw, 63px); line-height: 1.04;
  font-weight: 300; letter-spacing: -0.006em; color: #fff;
}
.headline span { display: block; padding-bottom: 0.04em; }
.headline span i { display: inline-block; font-style: normal; }
.lede {
  margin-top: 22px; width: min(320px, 80vw);
  font-size: 16.5px; line-height: 22px; font-weight: 300;
  color: rgba(255, 255, 255, 0.64);
}
.pill-cta {
  margin-top: 30px; display: inline-flex; align-items: center; gap: 12px;
  height: 60px; padding: 0 28px; border: 1px solid rgba(255, 255, 255, 0.16);
  border-radius: 999px; background: rgba(10, 12, 10, 0.42); color: #fff;
  font-size: 15px; font-weight: 500; letter-spacing: 1px;
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.3), inset 0 1px rgba(255, 255, 255, 0.13);
  transition: background 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease;
}
.pill-cta svg { width: 18px; height: 18px; }
.pill-cta:hover {
  background: rgba(8, 10, 8, 0.5); transform: translateY(-2px);
  box-shadow: 0 16px 32px rgba(0, 0, 0, 0.38), inset 0 1px rgba(255, 255, 255, 0.17);
}

/* ── 统计 ──────────────────────────────────────────────── */
.stats {
  position: absolute; z-index: 4; right: 5%; top: 20%;
  display: flex; flex-direction: column; gap: 22px;
}
.stat dt { font-size: 13.5px; font-weight: 300; color: rgba(255, 255, 255, 0.62); line-height: 19px; }
.stat dd { font-size: 15px; font-weight: 600; color: #fff; line-height: 22px; }

/* ── 悬浮白卡 ──────────────────────────────────────────── */
.card {
  position: absolute; z-index: 4;
  width: 320px; background: #f2f3ef; color: #23261f;
  border-radius: 26px; box-shadow: 0 30px 70px rgba(16, 21, 13, 0.3);
  transition: box-shadow 0.8s ease;
}
.card:hover { box-shadow: 0 38px 84px rgba(16, 21, 13, 0.36); }
.card .label { font-size: 13.5px; font-weight: 300; color: #7c8177; }
.card h2 {
  font-family: 'Noto Serif SC', 'Songti SC', 'STSong', 'SimSun', serif;
  font-size: 26px; line-height: 27px; font-weight: 400; letter-spacing: -0.005em;
}
.card figure {
  position: absolute; left: 14px; right: 14px; border-radius: 18px;
  overflow: hidden; background: #263025;
}
.card figure img { width: 100%; height: 100%; object-fit: cover; display: block; }

.card-about { right: 18%; top: 22%; height: 305px; }
.card-about figure { top: 14px; height: 122px; }
.card-about .label { position: absolute; left: 38px; top: 152px; }
.card-about h2 { position: absolute; left: 38px; top: 177px; width: 150px; }

.card-note { right: 6%; top: 52%; height: 310px; }
.card-note .label { position: absolute; left: 38px; top: 45px; }
.card-note h2 { position: absolute; left: 38px; top: 70px; }
.card-note figure { bottom: 14px; height: 158px; }

.knob {
  position: absolute; right: 20px; bottom: 20px; width: 46px; height: 46px;
  border: 0; border-radius: 50%; cursor: pointer; background: #fbfcf8;
  display: grid; place-items: center;
  box-shadow: 0 6px 16px rgba(16, 21, 13, 0.18);
  transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1), background 0.4s ease;
}
.knob svg { width: 18px; height: 18px; color: #3f453a; }
.knob:hover { transform: scale(1.1) rotate(8deg); background: #fff; }
.card-about .knob { right: auto; left: -20px; bottom: 26px; }

/* ── 页脚说明 ────────────────────────────────────────────── */
.foot {
  position: absolute; z-index: 4; bottom: 26px; left: 50%; transform: translateX(-50%);
  font-size: 12px; letter-spacing: 2px; color: rgba(255, 255, 255, 0.44); white-space: nowrap;
}

/* ── 寻迹收集器 ────────────────────────────────────────── */
.collector {
  position: fixed; z-index: 6; right: 26px; bottom: 26px;
  display: flex; align-items: center; gap: 12px;
  padding: 13px 18px; border-radius: 18px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: linear-gradient(180deg, rgba(34, 40, 31, 0.72), rgba(20, 24, 18, 0.72));
  color: #fff; cursor: pointer; backdrop-filter: blur(6px);
  box-shadow: 0 12px 30px rgba(10, 14, 8, 0.32);
  transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
}
.collector:hover { transform: translateY(-2px); }
.collector.full { border-color: rgba(217, 178, 90, 0.55); box-shadow: 0 0 26px rgba(217, 178, 90, 0.3); }
.vase { font-size: 26px; }
.collector-meta { display: flex; flex-direction: column; align-items: flex-start; }
.collector-title { font-size: 12px; color: rgba(255, 255, 255, 0.6); letter-spacing: 1px; }
.collector-count { font-size: 14px; font-weight: 600; }
.collector-hint {
  position: absolute; right: 0; bottom: calc(100% + 10px); white-space: nowrap;
  font-size: 12px; color: #ffe9b0; padding: 6px 12px; border-radius: 10px;
  background: rgba(20, 24, 18, 0.9); border: 1px solid rgba(217, 178, 90, 0.4);
}

/* ── 操作指南弹窗 ────────────────────────────────────────── */
.guide-mask {
  position: fixed; inset: 0; z-index: 50;
  background: rgba(8, 11, 7, 0.72); backdrop-filter: blur(2px);
  display: grid; place-items: center; padding: 24px;
}
.guide-panel {
  width: min(560px, 92vw); background: #f2f3ef; color: #23261f;
  border-radius: 26px; padding: 26px; box-shadow: 0 30px 70px rgba(0, 0, 0, 0.4);
}
.guide-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px; }
.guide-head h3 { font-family: 'Noto Serif SC', 'Songti SC', serif; font-size: 22px; font-weight: 500; }
.guide-close {
  width: 36px; height: 36px; border-radius: 12px; border: 1px solid rgba(35, 38, 31, 0.15);
  background: #e7e9e0; cursor: pointer; color: #3f453a; display: grid; place-items: center;
}
.guide-list { list-style: none; display: flex; flex-direction: column; gap: 14px; }
.guide-list li {
  font-size: 14px; line-height: 1.7; color: #5c6357;
  padding-left: 18px; position: relative;
}
.guide-list li::before {
  content: ''; position: absolute; left: 0; top: 9px; width: 7px; height: 7px;
  border-radius: 50%; background: #3f9e88;
}
.guide-list b { color: #23261f; }

/* ── 本页交互模块 ────────────────────────────────────────── */
.modules { position: relative; z-index: 2; padding: 8px 5% 48px; }
.band { max-width: 1200px; margin: 0 auto 42px; }
.band-head { display: flex; align-items: flex-end; justify-content: space-between; gap: 16px; margin-bottom: 18px; }
.band-eyebrow { font-size: 12px; letter-spacing: 3px; color: rgba(255, 255, 255, 0.5); text-transform: uppercase; margin-bottom: 6px; }
.band-title { font-family: 'Noto Serif SC', 'Songti SC', 'STSong', 'SimSun', serif; font-size: 24px; font-weight: 400; color: #fff; letter-spacing: 1px; }
.band-count { font-size: 13px; color: rgba(255, 255, 255, 0.6); }
.band-arrows { display: flex; gap: 8px; }
.arrow {
  width: 38px; height: 38px; border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.16); background: rgba(10, 12, 10, 0.32);
  color: #fff; font-size: 18px; display: grid; place-items: center; cursor: pointer;
  transition: background 0.2s ease;
}
.arrow:hover { background: rgba(10, 12, 10, 0.5); }

/* 精选轮播 */
.carousel {
  display: flex; gap: 16px; overflow-x: auto; scroll-snap-type: x mandatory;
  padding: 4px 2px 12px; scrollbar-width: none;
}
.carousel::-webkit-scrollbar { display: none; }
.feat-card {
  flex: 0 0 240px; scroll-snap-align: start; background: #f2f3ef; color: #23261f;
  border-radius: 22px; overflow: hidden; cursor: pointer;
  box-shadow: 0 20px 48px rgba(16, 21, 13, 0.28);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}
.feat-card:hover { transform: translateY(-3px); box-shadow: 0 28px 60px rgba(16, 21, 13, 0.34); }
.feat-card figure { height: 150px; overflow: hidden; background: #263025; }
.feat-card figure img { width: 100%; height: 100%; object-fit: cover; display: block; }
.feat-emoji { display: grid; place-items: center; height: 100%; font-size: 52px; }
.feat-meta { padding: 16px 16px 18px; }
.feat-level { display: inline-block; font-size: 11px; padding: 3px 9px; border-radius: 999px; margin-bottom: 10px; }
.feat-level.lv1 { background: rgba(138, 111, 42, 0.14); color: #8a6f2a; }
.feat-level.lv2 { background: rgba(47, 122, 104, 0.14); color: #2f7a68; }
.feat-meta h3 { font-family: 'Noto Serif SC', 'Songti SC', serif; font-size: 19px; font-weight: 500; }
.feat-latin { font-size: 11.5px; font-style: italic; color: #7c8177; margin-top: 3px; }
.feat-desc {
  font-size: 12.5px; line-height: 1.7; color: #5c6357; margin-top: 10px;
  display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden;
}

/* 类群筛选 */
.chips { display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 18px; }
.chip {
  display: inline-flex; align-items: center; gap: 8px; height: 38px; padding: 0 16px;
  border-radius: 999px; border: 1px solid rgba(255, 255, 255, 0.16);
  background: rgba(10, 12, 10, 0.28); color: rgba(255, 255, 255, 0.72);
  font-size: 13px; cursor: pointer;
  transition: background 0.2s ease, color 0.2s ease, border-color 0.2s ease;
}
.chip-dot { width: 9px; height: 9px; border-radius: 50%; }
.chip.active { background: #eef1e7; color: #23261f; border-color: #eef1e7; }
.group-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(124px, 1fr)); gap: 14px; }
.g-item {
  position: relative; border-radius: 18px; overflow: hidden; aspect-ratio: 3 / 4;
  background: #263025; border: 1px solid rgba(255, 255, 255, 0.08); cursor: default;
}
.g-item img { width: 100%; height: 100%; object-fit: cover; display: block; }
.g-emoji { display: grid; place-items: center; height: 100%; font-size: 44px; }
.g-name {
  position: absolute; left: 0; right: 0; bottom: 0; padding: 18px 10px 10px;
  font-size: 13px; color: #fff; background: linear-gradient(180deg, rgba(0, 0, 0, 0), rgba(0, 0, 0, 0.62));
}

/* ── 入场动画（纯 CSS，不依赖 JS 类） ────────────────────── */
@keyframes riseIn {
  from { opacity: 0; transform: translateY(16px); }
  to   { opacity: 1; transform: translateY(0); }
}
@keyframes fadeIn {
  from { opacity: 0; }
  to   { opacity: 1; }
}
.dock       { animation: fadeIn 0.8s ease 0.08s backwards; }
.overline   { animation: riseIn 0.9s ease 0.1s backwards; }
.headline span i { animation: riseIn 1.1s cubic-bezier(0.16,1,0.3,1) 0.18s backwards; }
.lede       { animation: riseIn 1.1s ease 0.3s backwards; }
.pill-cta   { animation: riseIn 1.1s ease 0.42s backwards; }
.stat       { animation: riseIn 1.1s ease 0.5s backwards; }
.card       { animation: riseIn 1.1s ease 0.58s backwards; }
.band       { animation: riseIn 1.1s ease 0.64s backwards; }

/* ── 响应式：窄屏改为纵向堆叠 ────────────────────────────── */
@media (max-width: 1023px) {
  .copy { position: relative; left: auto; top: auto; max-width: 100%; padding: 120px 24px 0; }
  .lede { width: 100%; max-width: 420px; }
  .stats { position: relative; right: auto; top: auto; flex-direction: row; gap: 40px; padding: 28px 24px 0; }
  .card { position: relative; width: min(320px, 86vw); margin: 24px 24px 0; }
  .card-about { right: auto; top: auto; }
  .card-note { right: auto; top: auto; }
  .foot { position: relative; left: auto; transform: none; margin: 30px 24px 24px; white-space: normal; }
  .ghost { font-size: 120px; }
  .modules { padding: 8px 24px 40px; }
}

@media (max-width: 640px) {
  .dock-pill:not(.enter) { display: none; }
  .dock { gap: 8px; }
  .copy { padding-top: 96px; }
  .group-grid { grid-template-columns: repeat(auto-fill, minmax(100px, 1fr)); gap: 10px; }
}

@media (prefers-reduced-motion: reduce) {
  .pollen i { animation: none; }
  .par { transform: none; }
  .dock, .overline, .headline span i, .lede, .pill-cta, .stat, .card, .band { animation: none; }
}
</style>
