<template>
  <div class="ambience-layer" :class="'amb-' + ambience" aria-hidden="true">
    <canvas ref="canvasRef" class="amb-canvas"></canvas>
  </div>
</template>

<script setup>
import { ref, watch, onMounted, onBeforeUnmount, inject, computed } from 'vue'

const ambience = inject('ambience', { value: 'none' })
const theme = inject('theme', { value: 'dark' })

const canvasRef = ref(null)
let ctx = null
let W = 0
let H = 0
let parts = []
let raf = 0
let tick = 0

const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches

function rand(min, max) { return min + Math.random() * (max - min) }

function resize() {
  const c = canvasRef.value
  if (!c) return
  W = c.width = window.innerWidth
  H = c.height = window.innerHeight
}

// 按当前氛围类型生成粒子
function seed() {
  parts = []
  const type = ambience.value
  if (type === 'rain') {
    for (let i = 0; i < 130; i++) {
      parts.push({ x: rand(0, W), y: rand(-H, H), l: rand(12, 28), s: rand(9, 16), o: rand(0.15, 0.4) })
    }
  } else if (type === 'snow') {
    for (let i = 0; i < 90; i++) {
      parts.push({ x: rand(0, W), y: rand(-H, H), r: rand(1.4, 4.2), s: rand(0.6, 1.7), ph: rand(0, Math.PI * 2), o: rand(0.5, 0.95) })
    }
  } else if (type === 'plum') {
    for (let i = 0; i < 36; i++) {
      parts.push({ x: rand(0, W), y: rand(-H, H), r: rand(5, 10), s: rand(0.7, 1.5), rot: rand(0, Math.PI * 2), vr: rand(-0.03, 0.03), ph: rand(0, Math.PI * 2), pink: Math.random() > 0.45 })
    }
  } else if (type === 'birds') {
    for (let i = 0; i < 10; i++) {
      parts.push({ x: rand(0, W), y: rand(50, H * 0.55), s: rand(1.2, 2.6), flap: rand(0, Math.PI * 2), size: rand(8, 16), dir: Math.random() > 0.5 ? 1 : -1 })
    }
  } else if (type === 'sakura') {
    for (let i = 0; i < 40; i++) {
      parts.push({ x: rand(0, W), y: rand(-H, H), r: rand(5, 9), s: rand(0.8, 1.6), rot: rand(0, Math.PI * 2), vr: rand(-0.03, 0.03), ph: rand(0, Math.PI * 2), pink: Math.random() > 0.4 })
    }
  }
}

function clearCanvas() {
  if (ctx) ctx.clearRect(0, 0, W, H)
}

function draw() {
  const type = ambience.value
  if (!ctx) return
  clearCanvas()
  if (type === 'none') return

  tick++

  if (type === 'rain') {
    ctx.lineWidth = 1.1
    for (const p of parts) {
      ctx.strokeStyle = `rgba(178, 198, 224, ${p.o})`
      ctx.beginPath()
      ctx.moveTo(p.x, p.y)
      ctx.lineTo(p.x - 3, p.y + p.l)
      ctx.stroke()
      p.y += p.s
      p.x -= 1.4
      if (p.y > H) { p.y = -p.l; p.x = rand(0, W + 40) }
    }
  } else if (type === 'snow') {
    for (const p of parts) {
      ctx.fillStyle = `rgba(255, 255, 255, ${p.o})`
      ctx.beginPath()
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
      ctx.fill()
      p.y += p.s
      p.x += Math.sin(tick / 40 + p.ph) * 0.5
      if (p.y > H + 4) { p.y = -4; p.x = rand(0, W) }
    }
  } else if (type === 'plum') {
    for (const p of parts) {
      ctx.save()
      ctx.translate(p.x, p.y)
      ctx.rotate(p.rot)
      ctx.fillStyle = p.pink ? 'rgba(246, 208, 216, 0.85)' : 'rgba(255, 240, 242, 0.9)'
      ctx.beginPath()
      ctx.ellipse(0, 0, p.r, p.r * 0.62, 0, 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()
      p.y += p.s
      p.x += Math.sin(tick / 36 + p.ph) * 0.7
      p.rot += p.vr
      if (p.y > H + 12) { p.y = -12; p.x = rand(0, W) }
    }
  } else if (type === 'birds') {
    const dark = theme.value !== 'light'
    ctx.strokeStyle = dark ? 'rgba(255,255,255,0.5)' : 'rgba(40,45,38,0.55)'
    ctx.lineWidth = 1.6
    ctx.lineCap = 'round'
    for (const p of parts) {
      const wing = Math.sin(tick / 6 + p.flap) * 4
      const s = p.size
      ctx.beginPath()
      ctx.moveTo(p.x - s, p.y + wing)
      ctx.quadraticCurveTo(p.x, p.y - 2, p.x, p.y)
      ctx.quadraticCurveTo(p.x, p.y - 2, p.x + s, p.y + wing)
      ctx.stroke()
      p.x += p.s * p.dir
      if (p.dir > 0 && p.x > W + 20) { p.x = -20; p.y = rand(50, H * 0.55) }
      if (p.dir < 0 && p.x < -20) { p.x = W + 20; p.y = rand(50, H * 0.55) }
    }
  } else if (type === 'sakura') {
    for (const p of parts) {
      ctx.save()
      ctx.translate(p.x, p.y)
      ctx.rotate(p.rot)
      ctx.fillStyle = p.pink ? 'rgba(255, 176, 192, 0.85)' : 'rgba(255, 210, 220, 0.9)'
      ctx.beginPath()
      ctx.ellipse(0, 0, p.r, p.r * 0.66, 0, 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()
      p.y += p.s
      p.x += Math.sin(tick / 36 + p.ph) * 0.7
      p.rot += p.vr
      if (p.y > H + 12) { p.y = -12; p.x = rand(0, W) }
    }
  }
}

function frame() {
  draw()
  raf = requestAnimationFrame(frame)
}

onMounted(() => {
  const c = canvasRef.value
  ctx = c ? c.getContext('2d') : null
  resize()
  seed()
  window.addEventListener('resize', resize)
  if (!reduced) frame()
  else { seed(); draw() }
})

watch(ambience, () => { resize(); seed(); if (!reduced) draw() })

onBeforeUnmount(() => {
  cancelAnimationFrame(raf)
  window.removeEventListener('resize', resize)
})
</script>

<style scoped>
.ambience-layer {
  position: fixed; inset: 0; z-index: 2;
  pointer-events: none; overflow: hidden;
}
.amb-canvas { width: 100%; height: 100%; display: block; }
</style>
