<template>
  <div class="firefly-field" aria-hidden="true">
    <!-- 可收集萤火虫 -->
    <div
      v-for="f in flies"
      :key="f.id"
      class="fly"
      :class="{ collected: f.state === 'collected' }"
      :style="{ left: f.x + '%', top: f.y + '%', transform: `translate(${f.ax}px, ${f.ay}px)` }"
      :ref="(el) => bindEl(f.id, el)"
      @click="collect(f)"
    >
      <span class="fly-body" :style="{ animationDelay: f.delay, animationDuration: f.dur }"></span>
      <span class="fly-glow"></span>
    </div>
    <!-- 装饰飘羽（不可点） -->
    <span v-for="p in feathers" :key="p.id" class="feather" :style="{ left: p.x + '%', animationDelay: p.delay, animationDuration: p.dur }">❀</span>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, onBeforeUnmount } from 'vue'
import { addLingyun, collection } from '../store/collection.js'
import { playChime } from '../utils/soundEngine.js'

const emit = defineEmits(['collected'])

const FLY_COUNT = 7
const flies = reactive([])
const feathers = reactive([])
let reduced = false
let seq = 0

function rand(min, max) { return min + Math.random() * (max - min) }

function spawnFly() {
  flies.push({
    id: ++seq,
    x: rand(8, 92),
    y: rand(16, 82),
    ax: 0, ay: 0,
    delay: `${rand(0, 6)}s`,
    dur: `${rand(7, 13)}s`,
    state: 'idle'
  })
}

function collect(f) {
  if (f.state !== 'idle') return
  f.state = 'collected'
  playChime()
  addLingyun(1)
  emit('collected', collection.lingyun)
  setTimeout(() => {
    const i = flies.findIndex((x) => x.id === f.id)
    if (i >= 0) flies.splice(i, 1)
    if (!reduced) spawnFly()
  }, 900)
}

function onMove(e) {
  if (reduced) return
  for (const f of flies) {
    const el = flyEls.get(f.id)
    if (!el) continue
    const r = el.getBoundingClientRect()
    const cx = r.left + r.width / 2
    const cy = r.top + r.height / 2
    const dx = cx - e.clientX
    const dy = cy - e.clientY
    const d = Math.hypot(dx, dy)
    if (d < 110 && d > 0.01) {
      const k = (110 - d) / 110
      f.ax = (dx / d) * 26 * k
      f.ay = (dy / d) * 26 * k
    } else {
      f.ax = 0
      f.ay = 0
    }
  }
}

const flyEls = new Map()
function bindEl(id, el) { if (el) flyEls.set(id, el); else flyEls.delete(id) }

onMounted(() => {
  reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  for (let i = 0; i < FLY_COUNT; i++) spawnFly()
  for (let i = 0; i < 5; i++) {
    feathers.push({
      id: ++seq,
      x: rand(5, 95),
      delay: `${rand(0, 10)}s`,
      dur: `${rand(14, 22)}s`
    })
  }
  window.addEventListener('pointermove', onMove, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('pointermove', onMove)
  flyEls.clear()
})
</script>

<style scoped>
.firefly-field { position: absolute; inset: 0; z-index: 3; pointer-events: none; overflow: hidden; }

.fly {
  position: absolute; width: 18px; height: 18px;
  pointer-events: auto; cursor: pointer;
  transition: transform 0.25s ease;
}
.fly-body {
  position: absolute; left: 50%; top: 50%; width: 7px; height: 7px;
  transform: translate(-50%, -50%); border-radius: 50%;
  background: #f4ffd8;
  box-shadow: 0 0 10px 3px rgba(214, 240, 140, 0.8), 0 0 22px 6px rgba(214, 240, 140, 0.35);
  animation: flicker 3.2s ease-in-out infinite;
}
.fly-glow {
  position: absolute; inset: -12px; border-radius: 50%;
  background: radial-gradient(circle, rgba(220, 240, 150, 0.18) 0%, rgba(220, 240, 150, 0) 70%);
}
@keyframes flicker {
  0%, 100% { opacity: 0.55; }
  50% { opacity: 1; }
}

.fly.collected .fly-body { animation: gather 0.9s ease forwards; }
@keyframes gather {
  0% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
  60% { transform: translate(-50%, -50%) scale(0.5); opacity: 0.9; }
  100% { transform: translate(-50%, -50%) scale(0.1); opacity: 0; }
}

.feather {
  position: absolute; top: -4vh; font-size: 14px; color: rgba(238, 243, 231, 0.28);
  animation: fall 18s linear infinite;
}
@keyframes fall {
  0% { transform: translateY(0) rotate(0deg); opacity: 0; }
  12% { opacity: 0.7; }
  88% { opacity: 0.5; }
  100% { transform: translateY(108vh) rotate(220deg); opacity: 0; }
}

@media (prefers-reduced-motion: reduce) {
  .fly-body, .feather { animation: none; }
}
</style>
