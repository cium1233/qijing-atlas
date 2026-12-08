<template>
  <div class="three-viewer" ref="containerRef">
    <div v-if="loading" class="tv-loading">{{ t('loading3d') }}</div>
  </div>
</template>

<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { MODEL_B64 } from '../data/models-data.js'
import { t } from '../store/i18n.js'

const props = defineProps({
  // 原型模型名（对应内置 MODEL_B64 键）；父组件仅在有原型时挂载本组件
  modelKey: { type: String, default: null },
  // 底座 / 强调色（类群配色）
  accent: { type: String, default: '#c8a24a' },
  autoRotate: { type: Boolean, default: true }
})

const containerRef = ref(null)
const loading = ref(true)

let renderer, scene, camera, controls, rafId, resizeObs
let modelGroup = null

function initScene() {
  const el = containerRef.value
  const w = el.clientWidth || 600
  const h = el.clientHeight || 360

  scene = new THREE.Scene()
  scene.background = new THREE.Color(0x20242b)

  camera = new THREE.PerspectiveCamera(45, w / h, 0.1, 100)
  camera.position.set(0, 0.6, 4.2)

  renderer = new THREE.WebGLRenderer({ antialias: true })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.setSize(w, h)
  el.appendChild(renderer.domElement)

  // 灯光：半球环境光 + 主平行光 + 补光 + 环境光
  const hemi = new THREE.HemisphereLight(0xffffff, 0x3a3f4a, 1.25)
  scene.add(hemi)
  const key = new THREE.DirectionalLight(0xffffff, 1.8)
  key.position.set(3, 5, 4)
  scene.add(key)
  const fill = new THREE.DirectionalLight(0xfff2d8, 0.5)
  fill.position.set(-4, 2, -3)
  scene.add(fill)
  const amb = new THREE.AmbientLight(0xffffff, 0.5)
  scene.add(amb)

  controls = new OrbitControls(camera, renderer.domElement)
  controls.enableDamping = true
  controls.dampingFactor = 0.08
  controls.minDistance = 2.2
  controls.maxDistance = 9
  controls.target.set(0, 0, 0)
  controls.autoRotate = props.autoRotate
  controls.autoRotateSpeed = 1.4

  modelGroup = new THREE.Group()
  scene.add(modelGroup)

  // 展台与地面圆盘（所有形态共用）
  buildPlinth()

  if (props.modelKey && MODEL_B64[props.modelKey]) {
    loadModel(props.modelKey)
  } else {
    loading.value = false
  }

  animate()
  resizeObs = new ResizeObserver(onResize)
  resizeObs.observe(el)
}

// 展台：类群色矮圆柱 + 深色地面圆盘
function buildPlinth() {
  const ground = new THREE.Mesh(
    new THREE.CircleGeometry(1.4, 48),
    new THREE.MeshStandardMaterial({ color: 0x15191f, roughness: 0.95, metalness: 0.1 })
  )
  ground.rotation.x = -Math.PI / 2
  ground.position.y = -0.15
  scene.add(ground)

  const plinth = new THREE.Mesh(
    new THREE.CylinderGeometry(0.48, 0.58, 0.14, 48),
    new THREE.MeshStandardMaterial({ color: new THREE.Color(props.accent), roughness: 0.5, metalness: 0.3 })
  )
  plinth.position.y = -0.07
  scene.add(plinth)
}

// base64 → ArrayBuffer（内存解析，file:// 下不发本地文件请求）
function b64ToArrayBuffer(b64) {
  const bin = atob(b64)
  const arr = new Uint8Array(bin.length)
  for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i)
  return arr.buffer
}

function loadModel(arch) {
  const loader = new GLTFLoader()
  const buffer = b64ToArrayBuffer(MODEL_B64[arch])
  loader.parse(
    buffer,
    '',
    (gltf) => {
      const model = gltf.scene
      // 骨骼蒙皮模型容易出现包围盒失效导致被视锥剔除，统一关闭剔除
      model.traverse((o) => {
        if (o.isMesh || o.isSkinnedMesh) o.frustumCulled = false
      })
      normalizeModel(model)
      modelGroup.add(model)
      loading.value = false
    },
    () => {
      // 模型解析失败：停止加载，场景仅保留展台
      loading.value = false
    }
  )
}

// 归一化：贴地居中缩放到统一尺寸，再按世界包围盒自适应取景（留足留白避免裁切）
function normalizeModel(model) {
  model.updateWorldMatrix(true, true)
  let box = new THREE.Box3().setFromObject(model)
  let size = box.getSize(new THREE.Vector3())

  // 若身体长轴沿纵深 Z，绕 Y 转 90°，让侧面朝向相机，避免只剩一条窄边
  if (size.z > size.x) {
    model.rotation.y = Math.PI / 2
    model.updateWorldMatrix(true, true)
    box = new THREE.Box3().setFromObject(model)
    size = box.getSize(new THREE.Vector3())
  }

  const center = box.getCenter(new THREE.Vector3())
  const maxDim = Math.max(size.x, size.y, size.z)
  const safeMax = (maxDim && Number.isFinite(maxDim) && maxDim > 1e-5) ? maxDim : 1
  const s = 1.2 / safeMax
  model.scale.setScalar(s)
  // 水平居中，底部贴地，避免整体上移被裁切
  model.position.set(-center.x * s, -box.min.y * s, -center.z * s)
  model.updateWorldMatrix(true, true)

  // 按世界坐标重新取包围盒，避免蒙皮 / 骨骼导致尺寸估计偏差
  box = new THREE.Box3().setFromObject(model)
  size = box.getSize(new THREE.Vector3())

  const h = size.y
  const w = size.x
  const fovRad = THREE.MathUtils.degToRad(camera.fov)
  const pad = 0.18
  const distV = (h / 2 + pad) / Math.tan(fovRad / 2)
  const distH = (w / 2 + pad) / (Math.tan(fovRad / 2) * camera.aspect)
  const dist = Math.max(distV, distH) * 1.5
  const cy = (box.min.y + box.max.y) / 2
  camera.position.set(0, cy + 0.15, dist)
  controls.target.set(0, cy, 0)
  controls.minDistance = dist * 0.4
  controls.maxDistance = dist * 2.5
  controls.update()
}

function animate() {
  rafId = requestAnimationFrame(animate)
  controls.update()
  renderer.render(scene, camera)
}

function onResize() {
  const el = containerRef.value
  if (!el || !renderer) return
  const w = el.clientWidth
  const h = el.clientHeight
  camera.aspect = w / h
  camera.updateProjectionMatrix()
  renderer.setSize(w, h)
}

onMounted(initScene)

onBeforeUnmount(() => {
  if (rafId) cancelAnimationFrame(rafId)
  if (resizeObs) resizeObs.disconnect()
  if (controls) controls.dispose()
  if (scene) {
    scene.traverse((obj) => {
      if (obj.geometry) obj.geometry.dispose()
      if (obj.material) {
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material]
        mats.forEach((m) => {
          if (m.map) m.map.dispose()
          m.dispose()
        })
      }
    })
  }
  if (renderer) {
    renderer.dispose()
    if (renderer.domElement && renderer.domElement.parentNode) {
      renderer.domElement.parentNode.removeChild(renderer.domElement)
    }
  }
})
</script>

<style scoped>
.three-viewer {
  position: relative;
  width: 100%;
  height: 100%;
  min-height: 320px;
  border-radius: 16px;
  overflow: hidden;
}
.three-viewer :deep(canvas) { display: block; }
.tv-loading {
  position: absolute; inset: 0; display: grid; place-items: center;
  color: var(--text-soft); font-size: 13px; z-index: 2;
}
</style>
