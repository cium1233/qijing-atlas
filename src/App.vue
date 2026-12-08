<template>
  <div class="app-shell" :data-theme="theme" :data-font="fontSize">
    <AmbienceLayer />

    <!-- 页面一：启动页 -->
    <HomeSplash
      v-if="page === 'splash'"
      @enter="goHome"
      @open-ethos="goEthos"
      @open-notes="goNotes"
      @open-detail="(id) => openDetail(id, 'splash')"
    />

    <!-- 平台理念介绍页 -->
    <EthosPage v-else-if="page === 'ethos'" @back="goSplash" />

    <!-- 野外手记列表页 -->
    <FieldNotesPage
      v-else-if="page === 'notes'"
      :species="species"
      @back="goSplash"
      @open-detail="(id) => openDetail(id, 'notes')"
    />

    <!-- 页面二：概览主页 -->
    <HomeOverview
      v-else-if="page === 'home'"
      :species="species"
      @enter-library="goLibrary"
      @back="goSplash"
      @open-detail="openDetail"
      @open-status="goStatus"
      @open-map="goMap"
      @open-favorites="goFavorites"
      @open-expedition="goExpedition"
    />

    <!-- 页面二·补：生存现状详情 -->
    <StatusPage
      v-else-if="page === 'status'"
      :species="species"
      @back="goHome"
    />

    <!-- 页面二·补：物种分布地图（可缩放） -->
    <MapPage
      v-else-if="page === 'map'"
      :species="species"
      @back="goHome"
      @open-detail="openDetail"
    />

    <!-- 页面二·补：我的收藏 -->
    <FavoritesPage
      v-else-if="page === 'favorites'"
      :species="favoriteSpecies"
      @back="goHome"
      @open-detail="openDetail"
    />

    <!-- 小游戏：寻觅之境 -->
    <ExpeditionPage
      v-else-if="page === 'expedition'"
      @back="goHome"
    />

    <!-- 页面三：图鉴列表 -->
    <SpeciesLibrary
      v-else-if="page === 'library'"
      :species="species"
      @back="goHome"
      @open-detail="openDetail"
    />

    <!-- 页面四：物种详情 -->
    <SpeciesDetailPage
      v-else
      :species="activeSpecies"
      :favorited="isFavorited(selectedId)"
      @back="goDetailBack"
      @toggle-favorite="toggleFavorite"
    />

    <ToastHost />
  </div>
</template>

<script setup>
import { ref, computed, provide, onMounted } from 'vue'
import { speciesListNormalized } from './data/species.js'
import HomeSplash from './pages/HomeSplash.vue'
import HomeOverview from './pages/HomeOverview.vue'
import StatusPage from './pages/StatusPage.vue'
import MapPage from './pages/MapPage.vue'
import FavoritesPage from './pages/FavoritesPage.vue'
import ExpeditionPage from './pages/ExpeditionPage.vue'
import SpeciesLibrary from './pages/SpeciesLibrary.vue'
import SpeciesDetailPage from './pages/SpeciesDetailPage.vue'
import EthosPage from './pages/EthosPage.vue'
import FieldNotesPage from './pages/FieldNotesPage.vue'
import ToastHost from './components/ToastHost.vue'
import AmbienceLayer from './components/AmbienceLayer.vue'

const AMBIENCES = ['none', 'rain', 'snow', 'plum', 'birds', 'sakura']
const FONT_SIZES = ['sm', 'md', 'lg']

const theme = ref(loadTheme())
const ambience = ref(loadAmbience())
const fontSize = ref(loadFontSize())
const species = ref([...speciesListNormalized])

function loadTheme() {
  try {
    const saved = localStorage.getItem('qijing-theme')
    return saved === 'light' ? 'light' : 'dark'
  } catch (e) {
    return 'dark'
  }
}

function setTheme(v) {
  theme.value = v === 'light' ? 'light' : 'dark'
  try { localStorage.setItem('qijing-theme', theme.value) } catch (e) {}
  document.documentElement.dataset.theme = theme.value
}

function loadAmbience() {
  try {
    const saved = localStorage.getItem('qijing-ambience')
    return AMBIENCES.includes(saved) ? saved : 'none'
  } catch (e) {
    return 'none'
  }
}

function setAmbience(v) {
  ambience.value = AMBIENCES.includes(v) ? v : 'none'
  try { localStorage.setItem('qijing-ambience', ambience.value) } catch (e) {}
}

function loadFontSize() {
  try {
    const saved = localStorage.getItem('qijing-fontsize')
    return FONT_SIZES.includes(saved) ? saved : 'md'
  } catch (e) {
    return 'md'
  }
}

function setFontSize(v) {
  fontSize.value = FONT_SIZES.includes(v) ? v : 'md'
  try { localStorage.setItem('qijing-fontsize', fontSize.value) } catch (e) {}
}

function toggleTheme() {
  setTheme(theme.value === 'dark' ? 'light' : 'dark')
}

// 页面状态：splash 启动 / home 概览 / ethos 理念 / notes 手记 / status 现状 / map 地图 / favorites 收藏 / library 列表 / detail 详情
const page = ref('splash')
const selectedId = ref(null)
// 详情页来源，便于返回时回到上一级
const detailFrom = ref('library')

// 收藏 id 集合（全局状态，跨页面联动）
const favoriteIds = ref([])

const activeSpecies = computed(
  () => species.value.find((s) => s.id === selectedId.value) || null
)
const favoriteSpecies = computed(() =>
  species.value.filter((s) => favoriteIds.value.includes(s.id))
)

function goSplash() { page.value = 'splash' }
function goHome() { page.value = 'home' }
function goEthos() { page.value = 'ethos' }
function goNotes() { page.value = 'notes' }
function goStatus() { page.value = 'status' }
function goMap() { page.value = 'map' }
function goFavorites() { page.value = 'favorites' }
function goExpedition() { page.value = 'expedition' }
function goLibrary() { page.value = 'library' }
function openDetail(id, from) {
  selectedId.value = id
  detailFrom.value = from || 'library'
  page.value = 'detail'
}
function goDetailBack() {
  const valid = ['home', 'status', 'map', 'favorites', 'library', 'notes', 'splash', 'expedition']
  page.value = valid.includes(detailFrom.value) ? detailFrom.value : 'library'
}

function isFavorited(id) { return favoriteIds.value.includes(id) }
function toggleFavorite(id) {
  if (!id) return
  const i = favoriteIds.value.indexOf(id)
  if (i >= 0) favoriteIds.value.splice(i, 1)
  else favoriteIds.value.push(id)
}

provide('toggleTheme', toggleTheme)
provide('theme', theme)
provide('setTheme', setTheme)
provide('ambience', ambience)
provide('setAmbience', setAmbience)
provide('fontSize', fontSize)
provide('setFontSize', setFontSize)

onMounted(() => {
  document.documentElement.dataset.theme = theme.value
  // 临时调试：URL ?sp=物种id 直达详情页，便于直接校验 3D
  const sp = new URLSearchParams(location.search).get('sp')
  if (sp && species.value.some((s) => s.id === sp)) {
    selectedId.value = sp
    page.value = 'detail'
  }
  // 临时调试：?page=home 直达概览大厅，便于截图验收
  const pg = new URLSearchParams(location.search).get('page')
  if (pg && ['home', 'ethos', 'notes', 'status', 'map', 'favorites', 'library', 'expedition'].includes(pg)) {
    page.value = pg
  }
})
</script>

<style scoped>
.app-shell { min-height: 100%; }
</style>
