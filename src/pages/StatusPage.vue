<template>
  <section class="status-page">
    <header class="sp-header">
      <button class="btn ghost back" @click="emit('back')">{{ t('back') }}</button>
      <div class="sp-title">
        <h2>{{ t('spTitle') }}</h2>
        <p>{{ t('spSub') }}</p>
      </div>
    </header>

    <div class="sp-body">
      <!-- 顶部概览数字 -->
      <div class="sp-hero">
        <h3>{{ t('overview') }}</h3>
        <p class="sp-lead">
          {{ t('spLead') }}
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

      <!-- 什么是濒危动物 -->
      <div class="sp-card">
        <h3>{{ t('whatIs') }}</h3>
        <p class="sp-paragraph">
          {{ t('whatIsP1') }}
        </p>
        <p class="sp-paragraph">
          {{ t('whatIsP2') }}
        </p>
      </div>

      <div class="sp-grid">
        <!-- 主要受胁因素 -->
        <div class="sp-card">
          <h3>{{ t('threatsTitle') }}</h3>
          <ul class="threat-list">
            <li v-for="th in threats" :key="th.title">
              <span class="th-dot"></span>
              <div>
                <strong>{{ th.title }}</strong>
                <p>{{ th.desc }}</p>
              </div>
            </li>
          </ul>
        </div>

        <!-- 类群现状 -->
        <div class="sp-card">
          <h3>{{ t('groupStatus') }}</h3>
          <div class="group-row" v-for="g in groupStats" :key="g.key">
            <span class="legend-dot" :style="{ background: groupColor(g.key) }"></span>
            <span>{{ gLabel(g.key) }}</span>
            <span class="group-count">{{ g.count }} {{ t('speciesCountUnit') }}</span>
          </div>
        </div>
      </div>

      <!-- 现状：存留地与野外数量 -->
      <div class="sp-grid two-col">
        <div class="sp-card">
          <h3>{{ t('rangeStatus') }}</h3>
          <p class="sp-paragraph">
            {{ t('rangePara') }}
          </p>
        </div>
        <div class="sp-card">
          <h3>{{ t('trend') }}</h3>
          <p class="sp-paragraph">
            {{ t('trendPara') }}
          </p>
        </div>
      </div>

      <!-- 六大濒危原因 -->
      <div class="sp-card">
        <h3>{{ t('causesTitle') }}</h3>
        <ul class="cause-grid">
          <li v-for="c in causes" :key="c.title">
            <strong>{{ c.title }}</strong>
            <p>{{ c.desc }}</p>
          </li>
        </ul>
      </div>

      <!-- 保护措施与成效 -->
      <div class="sp-card">
        <h3>{{ t('casesTitle') }}</h3>
        <p class="sp-paragraph">
          {{ t('casePara') }}
        </p>
        <div class="case-list">
          <div class="case" v-for="c in cases" :key="c.id">
            <strong>{{ spName(c.sp) }}</strong>
            <p>{{ c.text }}</p>
          </div>
        </div>
      </div>

      <div class="sp-card sp-quote">
        <p>{{ t('spQuote') }}</p>
      </div>

      <p class="sp-note">{{ t('spNote') }}</p>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { GROUPS } from '../data/species.js'
import { t, lang, gLabel, lvLabel, spName } from '../store/i18n.js'

const props = defineProps({ species: { type: Array, required: true } })
const emit = defineEmits(['back'])

const level1 = computed(() => props.species.filter((s) => s.level === 1).length)
const level2 = computed(() => props.species.filter((s) => s.level === 2).length)

const groupStats = computed(() =>
  GROUPS.map((g) => ({ ...g, count: props.species.filter((s) => s.group === g.key).length }))
)

const threats = computed(() => lang.value === 'en' ? [
  { title: 'Habitat Fragmentation & Degradation', desc: 'Logging, wetland reclamation and grassland degradation split continuous habitat, shrinking room to feed, breed and migrate.' },
  { title: 'Illegal Hunting, Trade & Disturbance', desc: 'Poaching, illegal wildlife trade and tourism or construction directly threaten survival and disrupt breeding behavior.' },
  { title: 'Water Pollution & Fishery Decline', desc: 'Pollution, overfishing and water projects in rivers, lakes and seas affect aquatic prey resources, migration routes and spawning grounds.' },
  { title: 'Climate Change', desc: 'Shifting temperature and rainfall patterns affect migration rhythms of birds, breeding seasons of amphibians, and suitable ranges of alpine and polar species.' }
] : [
  { title: '栖息地破碎化与生境退化', desc: '森林砍伐、湿地围垦与草原退化割裂了物种的连续栖息地，压缩觅食、繁殖与迁徙空间。' },
  { title: '非法捕猎、贸易与人为干扰', desc: '盗猎、非法野生动物贸易及旅游、施工等人为活动，直接威胁种群存续并惊扰繁殖行为。' },
  { title: '水体污染与渔业资源衰退', desc: '江河湖海的污染、过度捕捞与水利工程，影响水生动物的饵料资源、洄游通道与产卵场。' },
  { title: '气候变化影响迁徙与繁殖', desc: '气温与降水格局改变，影响候鸟迁徙节律、两栖类繁殖期，以及高山、极地相关物种的适生范围。' }
])

// 六大濒危原因（来自公开科普资料归纳）
const causes = computed(() => lang.value === 'en' ? [
  { title: 'Direct Natural Disasters', desc: 'Catastrophes kill large numbers of already small populations; severe food shortage can wipe out whole groups, as when mass arrow-bamboo flowering once threatened pandas.' },
  { title: 'Human Activity Isolates Populations', desc: 'Direct and indirect impacts split animals into isolated small groups that struggle to adapt to sharp habitat change and are often the first to go extinct.' },
  { title: 'Low Numbers of Top Predators', desc: 'Large animals at the top of the food chain are already few; once food and habitat are damaged or change abruptly, they are more easily pushed toward endangerment.' },
  { title: 'Over-harvest of High-value Species', desc: 'Wild animals with high economic or commercial value were once heavily hunted for fur or medicinal use, causing populations to drop sharply.' },
  { title: 'Inbreeding Harms Reproduction', desc: 'Residual populations have fewer genetic exchanges; long-term inbreeding lowers genetic diversity and weakens adaptability and breeding capacity.' },
  { title: 'Environmental Destruction & Pollution', desc: 'Economic activity and modern production seriously damage and pollute the environment, injuring or killing individuals and threatening fish, waterbirds and other aquatic life.' }
] : [
  { title: '自然灾害直接破坏', desc: '灾变使数量本就不多的种群个体大量死亡；食物严重缺乏时会造成整群饥饿致死，如箭竹大面积开花枯死曾威胁大熊猫生存。' },
  { title: '人类活动导致种群隔离', desc: '直接或间接影响使动物在地理上形成孤立小种群，小种群难以适应生境的剧烈变化，往往最先走向绝灭。' },
  { title: '食物链顶端大型动物基数低', desc: '处于食物链顶端的大型兽类本身数量不多，一旦遇到食物和栖息地的破坏与急剧变化，更容易沦为濒危种类。' },
  { title: '高经济价值物种遭过度猎捕', desc: '具较高经济价值和商业价值的野生动物，曾因皮毛、药用等需求被大量猎捕，种群因此急剧减少。' },
  { title: '近亲繁殖损害繁衍', desc: '残留种群基因交流机会减少，长期近亲繁殖导致遗传多样性下降，损害种群的适应力与繁衍能力。' },
  { title: '环境破坏与污染', desc: '经济活动和现代化生产对自然环境造成严重破坏和污染，导致个体受损或死亡，威胁鱼类、水鸟等水生生物。' }
])

// 保护恢复成效案例
const cases = computed(() => {
  const find = (id) => props.species.find((s) => s.id === id)
  const en = lang.value === 'en'
  return [
    { id: 'M05', sp: find('M05'), text: en ? 'Once nearly wiped out by poaching for wool, the population recovered from fewer than 70,000 in the 1980s–90s to about 300,000 after anti-poaching and conservation; its status moved from Endangered to Near Threatened.' : '曾因盗猎取羊绒数量锐减，经反盗猎与生态保护，数量由二十世纪八九十年代不足 7 万只恢复至约 30 万只，受胁等级由濒危降为近危。' },
    { id: 'M06', sp: find('M06'), text: en ? 'A national treasure endemic to China; after years of in-situ protection and captive breeding, the IUCN downgraded it from Endangered to Vulnerable in 2016, earning international recognition.' : '中国特有国宝，经多年就地保护与人工繁育，2016 年 IUCN 将其受威胁程度由"濒危"调整为"易危"，保护成效获得国际肯定。' },
    { id: 'B10', sp: find('B10'), text: en ? 'Rediscovered in Yang County, Shaanxi in 1981 with only 7 birds; through breeding and rewilding the Qinling population recovered to over 7,000, with a global population above 12,000.' : '1981 年在陕西洋县重新发现时仅存 7 只，经保护繁育与野化放归，秦岭一带种群已恢复至 7000 余只，全球种群超 1.2 万只。' },
    { id: 'M11', sp: find('M11'), text: en ? 'Extinct in the wild in China around 1900, with a few kept in Europe; after a century of care and international reintroduction, wild populations have recovered in coastal wetlands.' : '曾于 1900 年在我国本土灭绝，少量个体存于欧洲，经一个世纪养护与国际合作重引入，已在滨海湿地恢复野化种群。' }
  ].filter((c) => c.sp)
})

function groupColor(key) {
  return { bird: '#c8a24a', mammal: '#3f9e88', aquatic: '#5a96be', herp: '#8c6e46' }[key] || '#888'
}
</script>

<style scoped>
.status-page { min-height: 100vh; padding: 24px 28px; max-width: 1280px; margin: 0 auto; }

.sp-header { display: flex; align-items: center; gap: 16px; margin-bottom: 22px; }
.sp-title h2 { font-size: 22px; letter-spacing: 2px; }
.sp-title p { color: var(--text-soft); font-size: 13px; margin-top: 4px; }

.sp-body { display: flex; flex-direction: column; gap: 18px; }

.sp-hero {
  background: var(--bg-card); border: 1px solid var(--border); border-radius: var(--radius); padding: 20px;
}
.sp-hero h3 { font-size: 17px; margin-bottom: 10px; }
.sp-lead { font-size: 14px; color: var(--text-soft); line-height: 1.9; }

.status-nums { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin-top: 16px; }
.sn { background: var(--bg-soft); border-radius: 12px; padding: 12px 8px; text-align: center; }
.sn-num { font-size: 22px; font-weight: 700; color: var(--accent); display: block; }
.sn-num.lv1 { color: var(--gold-soft); }
.sn-num.lv2 { color: var(--teal); }
.sn-label { font-size: 12px; color: var(--text-soft); margin-top: 4px; display: block; }

.sp-grid { display: grid; grid-template-columns: 1.2fr 1fr; gap: 18px; }
.sp-card {
  background: var(--bg-card); border: 1px solid var(--border); border-radius: var(--radius); padding: 18px;
}
.sp-card h3 { font-size: 16px; margin-bottom: 12px; }

.threat-list { list-style: none; display: flex; flex-direction: column; gap: 14px; }
.threat-list li { display: flex; gap: 12px; }
.th-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--gold); flex: none; margin-top: 7px; }
.threat-list strong { font-size: 14px; }
.threat-list p { font-size: 13px; color: var(--text-soft); line-height: 1.7; margin-top: 3px; }

.group-row { display: flex; align-items: center; gap: 10px; font-size: 14px; padding: 8px 0; }
.group-count { margin-left: auto; color: var(--text-faint); }
.legend-dot { width: 10px; height: 10px; border-radius: 50%; }

.sp-quote { border-style: dashed; }
.sp-quote p { font-size: 15px; color: var(--text-faint); line-height: 1.8; }

.sp-paragraph { font-size: 13.5px; color: var(--text-soft); line-height: 1.9; }
.sp-paragraph + .sp-paragraph { margin-top: 10px; }

.sp-grid.two-col { grid-template-columns: 1fr 1fr; }

.cause-grid { list-style: none; display: grid; grid-template-columns: repeat(2, 1fr); gap: 14px; }
.cause-grid li {
  background: var(--bg-soft); border: 1px solid var(--border); border-radius: 12px; padding: 14px;
}
.cause-grid strong { font-size: 14px; color: var(--text); }
.cause-grid p { font-size: 12.5px; color: var(--text-soft); line-height: 1.7; margin-top: 5px; }

.case-list { display: grid; grid-template-columns: repeat(2, 1fr); gap: 14px; margin-top: 12px; }
.case { background: var(--bg-soft); border-left: 3px solid var(--gold); border-radius: 12px; padding: 14px; }
.case strong { font-size: 14px; color: var(--gold-soft); }
.case p { font-size: 12.5px; color: var(--text-soft); line-height: 1.7; margin-top: 5px; }

.sp-note { font-size: 12px; color: var(--text-faint); }

@media (max-width: 900px) {
  .sp-grid, .sp-grid.two-col { grid-template-columns: 1fr; }
  .cause-grid, .case-list { grid-template-columns: 1fr; }
}
</style>
