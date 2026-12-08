<template>
  <section class="ethos-page">
    <header class="ep-header">
      <button class="btn ghost back" @click="emit('back')">{{ t('back') }}</button>
      <div class="ep-title">
        <h2>{{ t('epTitle') }}</h2>
        <p>{{ t('epSub') }}</p>
      </div>
    </header>

    <div class="ep-body">
      <!-- 主张陈述 -->
      <div class="ep-hero">
        <p class="ep-overline">{{ t('epOverline') }}</p>
        <h1 class="ep-statement" v-html="t('epStatement')"></h1>
        <p class="ep-lead">
          {{ t('epLead') }}
        </p>
      </div>

      <!-- 四条理念 -->
      <div class="ep-grid">
        <div class="ep-card" v-for="p in principles" :key="p.title">
          <span class="ep-icon">{{ p.icon }}</span>
          <h3>{{ p.title }}</h3>
          <p>{{ p.desc }}</p>
        </div>
      </div>

      <!-- 收录概况 -->
      <div class="ep-nums">
        <div class="en">
          <span class="en-num">{{ speciesCount }}</span>
          <span class="en-label">{{ t('statsSpecies') }}</span>
        </div>
        <div class="en">
          <span class="en-num lv1">{{ level1 }}</span>
          <span class="en-label">{{ lvLabel(1) }}</span>
        </div>
        <div class="en">
          <span class="en-num lv2">{{ level2 }}</span>
          <span class="en-label">{{ lvLabel(2) }}</span>
        </div>
      </div>

      <div class="ep-quote">
        <p>{{ t('epQuote') }}</p>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { speciesListNormalized } from '../data/species.js'
import { t, lang, lvLabel } from '../store/i18n.js'

const emit = defineEmits(['back'])

const speciesCount = speciesListNormalized.length
const level1 = computed(() => speciesListNormalized.filter((s) => s.level === 1).length)
const level2 = computed(() => speciesListNormalized.filter((s) => s.level === 2).length)

const principles = computed(() => lang.value === 'en' ? [
  { icon: '📷', title: 'True Records', desc: 'Present wild state through real photographs and species records, documenting appearance, habitat and habits honestly, without exaggeration or invention.' },
  { icon: '🔍', title: 'Digital Empowerment', desc: 'Atlas, calls, distribution maps and 3D views bring scattered species information together for easy browsing and comparison.' },
  { icon: '🔗', title: 'Shared Resources', desc: 'Connects conservation status, geographic distribution and personal favorites so science materials link and reuse into a complete species trail.' },
  { icon: '🌱', title: 'Co-living Stewardship', desc: 'Alongside recording endangered status, we convey habitat protection and population recovery, promoting coexistence between people and wildlife.' }
] : [
  { icon: '📷', title: '真实记录', desc: '以实拍影像与物种档案呈现野生状态，如实记录外形、栖息地与习性，不夸张、不臆造。' },
  { icon: '🔍', title: '数字赋能', desc: '用图鉴、声音、分布地图与 3D 视图，把分散在各处的物种信息整理汇聚，便于查阅与对照。' },
  { icon: '🔗', title: '资源互通', desc: '打通生存现状、地理分布与个人收藏，让科普资料可串联、可复用，形成完整的物种线索。' },
  { icon: '🌱', title: '共生守护', desc: '在记录濒危现状的同时，传递栖息地保护与种群恢复的理念，推动人与野生动物共生共存。' }
])
</script>

<style scoped>
.ethos-page {
  min-height: 100vh;
  color: #fff;
  background:
    radial-gradient(64% 52% at 27% 84%, rgba(232, 238, 222, 0.085) 0%, rgba(232, 238, 222, 0) 72%),
    radial-gradient(70% 60% at 92% 8%, rgba(24, 28, 20, 0.22) 0%, rgba(24, 28, 20, 0) 68%),
    #3d4236;
}

.ep-header {
  display: flex; align-items: center; gap: 16px;
  max-width: 1180px; margin: 0 auto;
  padding: 28px 32px 10px;
}
.ep-title h2 {
  font-family: 'Noto Serif SC', 'Songti SC', 'STSong', 'SimSun', serif;
  font-size: 24px; letter-spacing: 2px; font-weight: 400;
}
.ep-title p { color: rgba(255, 255, 255, 0.6); font-size: 13px; margin-top: 4px; }

.btn.back {
  padding: 9px 15px; border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  background: rgba(10, 12, 10, 0.32); color: #fff; font-size: 14px;
  transition: background 0.2s ease, transform 0.2s ease;
}
.btn.back:hover { background: rgba(10, 12, 10, 0.5); transform: translateY(-1px); }

.ep-body {
  max-width: 1180px; margin: 0 auto;
  padding: 18px 32px 36px;
  display: flex; flex-direction: column; gap: 22px;
}

/* 主张 */
.ep-hero { padding: 26px 4px 6px; }
.ep-overline { font-size: 13px; letter-spacing: 4px; color: rgba(255, 255, 255, 0.55); margin-bottom: 18px; }
.ep-statement {
  font-family: 'Noto Serif SC', 'Songti SC', 'STSong', 'SimSun', serif;
  font-size: clamp(30px, 3.6vw, 44px); line-height: 1.25; font-weight: 300; letter-spacing: 0.01em;
}
.ep-lead { margin-top: 18px; max-width: 560px; font-size: 15.5px; line-height: 1.9; color: rgba(255, 255, 255, 0.66); }

/* 四条理念纸卡 */
.ep-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 18px; }
.ep-card {
  background: #f2f3ef; color: #23261f;
  border-radius: 26px; padding: 22px;
  box-shadow: 0 30px 70px rgba(16, 21, 13, 0.3);
}
.ep-icon { font-size: 30px; display: block; margin-bottom: 14px; }
.ep-card h3 { font-size: 17px; font-weight: 500; margin-bottom: 10px; }
.ep-card p { font-size: 13px; color: #5c6357; line-height: 1.8; }

/* 收录数字 */
.ep-nums { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; }
.en {
  background: rgba(34, 40, 31, 0.5); border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 20px; padding: 20px; text-align: center;
}
.en-num {
  display: block; font-family: 'Noto Serif SC', 'Songti SC', serif;
  font-size: 30px; font-weight: 600; color: #fff;
}
.en-num.lv1 { color: #e6c878; }
.en-num.lv2 { color: #6fc7b2; }
.en-label { font-size: 12.5px; color: rgba(255, 255, 255, 0.6); margin-top: 6px; display: block; }

.ep-quote {
  border: 1px dashed rgba(255, 255, 255, 0.18); border-radius: 20px;
  padding: 22px; text-align: center;
}
.ep-quote p { font-size: 15px; color: rgba(255, 255, 255, 0.7); letter-spacing: 1px; }

@media (max-width: 1000px) {
  .ep-grid { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 640px) {
  .ep-grid, .ep-nums { grid-template-columns: 1fr; }
  .ep-header, .ep-body { padding-left: 20px; padding-right: 20px; }
}
</style>
