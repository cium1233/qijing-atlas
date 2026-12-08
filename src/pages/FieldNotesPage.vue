<template>
  <section class="notes-page">
    <header class="np-header">
      <button class="btn ghost back" @click="emit('back')">{{ t('back') }}</button>
      <div class="np-title">
        <h2>{{ t('npTitle') }}</h2>
        <p>{{ t('npSub') }}</p>
      </div>
    </header>

    <div class="np-body">
      <article
        v-for="note in notes"
        :key="note.id"
        class="note-card"
        @click="emit('open-detail', note.id)"
      >
        <figure class="note-thumb">
          <img v-if="note.img" :src="note.img" :alt="spName(note.sp)" />
          <span v-else class="note-emoji">{{ note.icon }}</span>
        </figure>
        <div class="note-body">
          <span class="note-meta">{{ spName(note.sp) }} · {{ hLabel(note.sp.habitat) }}</span>
          <h3>{{ note.title }}</h3>
          <p>{{ note.excerpt }}</p>
          <span class="note-entry">{{ t('noteEntry') }}</span>
        </div>
      </article>

      <p v-if="!notes.length" class="np-empty">{{ t('notesEmpty') }}</p>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { getHeroImage } from '../utils/speciesImages.js'
import { t, lang, hLabel, spName } from '../store/i18n.js'

const props = defineProps({ species: { type: Array, required: true } })
const emit = defineEmits(['back', 'open-detail'])

// 手记条目：id 对应物种，标题与摘录用手记口吻撰写（中英双语）
const noteDefs = [
  {
    id: 'B08',
    zh: { title: '湿地飞羽', excerpt: '芦苇荡与浅滩之间，丹顶鹤羽色素净、红顶鲜明，是湿地生态质量的指示物种。' },
    en: { title: 'Wings over the Wetland', excerpt: 'Between reeds and shallows, the red-crowned crane’s plain plumage and vivid red crown mark it as an indicator of wetland health.' }
  },
  {
    id: 'M06',
    zh: { title: '竹林隐士', excerpt: '栖息于山地针阔混交林与箭竹丛中，憨态之下是森林生态系统的旗舰物种。' },
    en: { title: 'Bamboo Grove Recluse', excerpt: 'Among montane mixed forest and arrow bamboo, its gentle look hides a flagship of the forest ecosystem.' }
  },
  {
    id: 'A01',
    zh: { title: '海湾常客', excerpt: '出没于河口与近岸浅海，通体粉白，是我国近海海洋生态的重要指示动物。' },
    en: { title: 'Regular of the Bay', excerpt: 'Found in estuaries and near-shore shallows, all pinkish-white, a key indicator of China’s coastal marine ecology.' }
  },
  {
    id: 'A14',
    zh: { title: '远洋归巢', excerpt: '洄游于热带亚热带海域，成年后返回出生沙滩产卵，连接海洋与沙滩两地栖息地。' },
    en: { title: 'Ocean Voyager Home', excerpt: 'Migrating through tropical and subtropical seas, adults return to their natal beach to nest, linking ocean and sand habitats.' }
  },
  {
    id: 'M05',
    zh: { title: '高原精灵', excerpt: '驰骋于青藏高原高寒草甸与荒漠，随季节长距离迁徙，完成繁育与觅食。' },
    en: { title: 'Spirit of the Plateau', excerpt: 'Roaming the high-cold meadows and deserts of the Qinghai-Xizang Plateau, migrating long distances by season to breed and feed.' }
  },
  {
    id: 'B02',
    zh: { title: '清溪渔翁', excerpt: '栖息于清澈江河湖泊，潜水捕食鱼虾，是孑遗物种与水环境质量的双重标志。' },
    en: { title: 'Angler of Clear Streams', excerpt: 'Living in clear rivers and lakes, diving for fish and shrimp; both a relict species and a marker of water quality.' }
  }
]

const notes = computed(() =>
  noteDefs
    .map((def) => {
      const sp = props.species.find((s) => s.id === def.id)
      if (!sp) return null
      const copy = def[lang.value]
      return {
        id: sp.id,
        sp,
        img: getHeroImage(sp.id),
        icon: '🐾',
        title: copy.title,
        excerpt: copy.excerpt
      }
    })
    .filter(Boolean)
)
</script>

<style scoped>
.notes-page {
  min-height: 100vh;
  color: #fff;
  background:
    radial-gradient(64% 52% at 27% 84%, rgba(232, 238, 222, 0.085) 0%, rgba(232, 238, 222, 0) 72%),
    radial-gradient(70% 60% at 92% 8%, rgba(24, 28, 20, 0.22) 0%, rgba(24, 28, 20, 0) 68%),
    #3d4236;
}

.np-header {
  display: flex; align-items: center; gap: 16px;
  max-width: 1180px; margin: 0 auto;
  padding: 28px 32px 10px;
}
.np-title h2 {
  font-family: 'Noto Serif SC', 'Songti SC', 'STSong', 'SimSun', serif;
  font-size: 24px; letter-spacing: 2px; font-weight: 400;
}
.np-title p { color: rgba(255, 255, 255, 0.6); font-size: 13px; margin-top: 4px; }

.btn.back {
  padding: 9px 15px; border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  background: rgba(10, 12, 10, 0.32); color: #fff; font-size: 14px;
  transition: background 0.2s ease, transform 0.2s ease;
}
.btn.back:hover { background: rgba(10, 12, 10, 0.5); transform: translateY(-1px); }

.np-body {
  max-width: 1180px; margin: 0 auto;
  padding: 18px 32px 36px;
  display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px;
}

.note-card {
  background: #f2f3ef; color: #23261f;
  border-radius: 26px; overflow: hidden; cursor: pointer;
  box-shadow: 0 30px 70px rgba(16, 21, 13, 0.3);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}
.note-card:hover { transform: translateY(-4px); box-shadow: 0 38px 84px rgba(16, 21, 13, 0.36); }

.note-thumb { height: 180px; overflow: hidden; background: #263025; }
.note-thumb img { width: 100%; height: 100%; object-fit: cover; display: block; }
.note-emoji { display: grid; place-items: center; height: 100%; font-size: 48px; }

.note-body { padding: 20px 22px 22px; }
.note-meta { font-size: 12.5px; color: #7c8177; letter-spacing: 0.5px; }
.note-body h3 {
  font-family: 'Noto Serif SC', 'Songti SC', serif;
  font-size: 22px; font-weight: 400; margin: 8px 0 10px;
}
.note-body p { font-size: 13px; color: #5c6357; line-height: 1.8; }
.note-entry { display: inline-block; margin-top: 14px; font-size: 13.5px; font-weight: 600; color: #3f453a; }

.np-empty { grid-column: 1 / -1; text-align: center; color: rgba(255, 255, 255, 0.6); padding: 40px 0; }

@media (max-width: 1000px) {
  .np-body { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 640px) {
  .np-body { grid-template-columns: 1fr; padding-left: 20px; padding-right: 20px; }
  .np-header { padding-left: 20px; padding-right: 20px; }
}
</style>
