// Web Audio 合成音效原型引擎
// 按声音类型生成可区分的模拟音效；真实录音素材缺失时的兜底方案。
// 页面需标注：部分声音为类别化模拟音效。

let audioCtx = null

function getCtx() {
  if (!audioCtx) {
    const AC = window.AudioContext || window.webkitAudioContext
    audioCtx = new AC()
  }
  if (audioCtx.state === 'suspended') audioCtx.resume()
  return audioCtx
}

// 基础：振荡器 + 增益包络
function tone({ freq = 440, type = 'sine', duration = 0.4, gain = 0.15, attack = 0.02, decay = 0.2, slideTo = null, vibrato = 0, vibratoRate = 6 }) {
  const ctx = getCtx()
  const osc = ctx.createOscillator()
  const g = ctx.createGain()
  osc.type = type
  osc.frequency.setValueAtTime(freq, ctx.currentTime)
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, ctx.currentTime + duration)
  if (vibrato > 0) {
    const lfo = ctx.createOscillator()
    const lfoGain = ctx.createGain()
    lfo.frequency.value = vibratoRate
    lfoGain.gain.value = vibrato
    lfo.connect(lfoGain).connect(osc.frequency)
    lfo.start()
    lfo.stop(ctx.currentTime + duration)
  }
  g.gain.setValueAtTime(0, ctx.currentTime)
  g.gain.linearRampToValueAtTime(gain, ctx.currentTime + attack)
  g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration)
  osc.connect(g).connect(ctx.destination)
  osc.start()
  osc.stop(ctx.currentTime + duration)
}

// 基础：噪声脉冲（嘎嘎/嘶嘶/敲击）
function noise({ duration = 0.2, gain = 0.12, filterFreq = 1200, type = 'bandpass', attack = 0.01, repeats = 1, interval = 0.12 }) {
  const ctx = getCtx()
  const bufferSize = ctx.sampleRate * duration
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1
  const src = ctx.createBufferSource()
  src.buffer = buffer
  const filter = ctx.createBiquadFilter()
  filter.type = type
  filter.frequency.value = filterFreq
  const g = ctx.createGain()
  g.gain.setValueAtTime(gain, ctx.currentTime)
  g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration)
  src.connect(filter).connect(g).connect(ctx.destination)
  src.start()
  if (repeats > 1) {
    for (let r = 1; r < repeats; r++) {
      const o = ctx.createBufferSource()
      o.buffer = buffer
      const f = ctx.createBiquadFilter()
      f.type = type; f.frequency.value = filterFreq
      const og = ctx.createGain()
      og.gain.setValueAtTime(gain, ctx.currentTime + r * interval)
      og.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + r * interval + duration)
      o.connect(f).connect(og).connect(ctx.destination)
      o.start(ctx.currentTime + r * interval)
    }
  }
}

// 各原型发声编排
const presets = {
  // 猛禽：粗粝长唳，低频带噪
  raptor() {
    tone({ freq: 320, slideTo: 180, type: 'sawtooth', duration: 0.7, gain: 0.1, vibrato: 30, vibratoRate: 8 })
    noise({ duration: 0.6, gain: 0.05, filterFreq: 900 })
  },
  // 鸭雁：短促嘎嘎脉冲
  waterfowl() {
    noise({ duration: 0.12, gain: 0.12, filterFreq: 700, repeats: 3, interval: 0.16 })
  },
  // 雉鸡：钝音咯咯
  galliform() {
    tone({ freq: 180, type: 'square', duration: 0.1, gain: 0.08, repeats: 3 })
    noise({ duration: 0.08, gain: 0.06, filterFreq: 500, repeats: 3, interval: 0.14 })
  },
  // 鹤：高亢长哨带轻颤
  crane() {
    tone({ freq: 620, slideTo: 760, type: 'sine', duration: 0.9, gain: 0.12, vibrato: 40, vibratoRate: 7 })
  },
  // 涉禽：低噪喉音
  wader() {
    tone({ freq: 140, type: 'triangle', duration: 0.5, gain: 0.1, slideTo: 100 })
    noise({ duration: 0.4, gain: 0.05, filterFreq: 400 })
  },
  // 鸮：低频咕咕，固定节律
  owl() {
    tone({ freq: 220, type: 'sine', duration: 0.25, gain: 0.12 })
    setTimeout(() => tone({ freq: 200, type: 'sine', duration: 0.3, gain: 0.12 }), 350)
  },
  // 杜鹃：固定音节重复
  cuckoo() {
    tone({ freq: 520, type: 'sine', duration: 0.18, gain: 0.12 })
    setTimeout(() => tone({ freq: 390, type: 'sine', duration: 0.28, gain: 0.12 }), 220)
  },
  // 水禽尖啸
  shorebird() {
    tone({ freq: 1200, slideTo: 900, type: 'sine', duration: 0.2, gain: 0.08, repeats: 2 })
  },
  // 啄木：机械敲击
  woodpecker() {
    noise({ duration: 0.05, gain: 0.14, filterFreq: 1800, repeats: 5, interval: 0.09 })
  },
  // 兽类咆哮
  'mammal-roar'() {
    tone({ freq: 120, slideTo: 70, type: 'sawtooth', duration: 0.8, gain: 0.12, vibrato: 20 })
    noise({ duration: 0.7, gain: 0.06, filterFreq: 300 })
  },
  // 兽类咩鸣
  'mammal-bleat'() {
    tone({ freq: 480, slideTo: 360, type: 'sine', duration: 0.3, gain: 0.08, repeats: 2 })
  },
  // 兽类嗥叫
  'mammal-howl'() {
    tone({ freq: 300, slideTo: 520, type: 'sine', duration: 0.7, gain: 0.1, vibrato: 25 })
  },
  // 鲸豚：调频哨音 + click
  cetacean() {
    tone({ freq: 1400, slideTo: 2000, type: 'sine', duration: 0.5, gain: 0.07, vibrato: 60, vibratoRate: 10 })
    noise({ duration: 0.03, gain: 0.05, filterFreq: 3000, repeats: 4, interval: 0.12 })
  },
  // 蛙鸣：鼓噪呱声
  croak() {
    tone({ freq: 200, type: 'square', duration: 0.15, gain: 0.09, repeats: 3, interval: 0.18 })
    noise({ duration: 0.12, gain: 0.05, filterFreq: 600, repeats: 3, interval: 0.18 })
  },
  // 爬行嘶声
  hiss() {
    noise({ duration: 0.5, gain: 0.07, filterFreq: 2500, type: 'highpass' })
  },
  none() {}
}

export function playSound(type) {
  const preset = presets[type] || presets.none
  try {
    preset()
    return true
  } catch (e) {
    console.warn('音效播放失败', e)
    return false
  }
}

// 收集萤火虫：清脆风铃“叮”一声（双高泛音 + 长尾衰减）
export function playChime() {
  try {
    tone({ freq: 1320, type: 'sine', duration: 0.7, gain: 0.12, attack: 0.005, decay: 0.4 })
    tone({ freq: 1980, type: 'sine', duration: 0.5, gain: 0.05, attack: 0.005, decay: 0.3 })
    return true
  } catch (e) {
    return false
  }
}

// 抽卡绽放：柔和光羽绽开的低频铺底音
export function playReveal() {
  try {
    tone({ freq: 392, slideTo: 587, type: 'sine', duration: 0.9, gain: 0.1, attack: 0.05, decay: 0.5, vibrato: 20, vibratoRate: 5 })
    tone({ freq: 784, type: 'sine', duration: 0.6, gain: 0.05, attack: 0.1, decay: 0.3 })
    return true
  } catch (e) {
    return false
  }
}

// 十连滚动：轻快短促的滴答，配合候选卡片高速掠过
export function playRollTick() {
  try {
    tone({ freq: 1500 + Math.random() * 500, type: 'triangle', duration: 0.05, gain: 0.035, attack: 0.004, decay: 0.03 })
    return true
  } catch (e) {
    return false
  }
}

// 传说压轴：上行琶音 + 高频金光闪烁，作为 BGM 高潮原型
export function playFanfare() {
  try {
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5]
    notes.forEach((f, i) => {
      setTimeout(() => tone({ freq: f, type: 'sine', duration: 0.7, gain: 0.11, attack: 0.02, decay: 0.4 }), i * 120)
    })
    noise({ duration: 1.2, gain: 0.05, filterFreq: 5200, type: 'highpass', attack: 0.1 })
    return true
  } catch (e) {
    return false
  }
}

// 小游戏：相机快门“咔嚓”
export function playShutter() {
  try {
    noise({ duration: 0.06, gain: 0.16, filterFreq: 3200, type: 'bandpass' })
    tone({ freq: 1800, type: 'square', duration: 0.05, gain: 0.05, attack: 0.004 })
    return true
  } catch (e) {
    return false
  }
}

// 小游戏：蹲守心跳（双低鼓点）
export function playHeartbeat() {
  try {
    tone({ freq: 72, type: 'sine', duration: 0.18, gain: 0.18, attack: 0.01, decay: 0.12 })
    setTimeout(() => tone({ freq: 60, type: 'sine', duration: 0.2, gain: 0.15, attack: 0.01, decay: 0.14 }), 190)
    return true
  } catch (e) {
    return false
  }
}

// 小游戏：生灵受惊逃走
export function playStartle() {
  try {
    tone({ freq: 300, slideTo: 90, type: 'sawtooth', duration: 0.4, gain: 0.08, vibrato: 20 })
    noise({ duration: 0.3, gain: 0.05, filterFreq: 700 })
    return true
  } catch (e) {
    return false
  }
}

// 小游戏：落叶 / 风声轻响（假线索）
export function playRustle() {
  try {
    noise({ duration: 0.18, gain: 0.05, filterFreq: 2600, type: 'highpass' })
    return true
  } catch (e) {
    return false
  }
}
