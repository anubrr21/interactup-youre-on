import { FORMATS } from './data.js'
const $ = s => document.querySelector(s)
const TICK = 50
const FILLERS = /\b(um+|uh+|erm*|hmm+|like|basically|actually|literally|you know|i mean|sort of|kind of)\b/gi

let ac
const audio = () => { ac ||= new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); return ac }

export function applause(secs = 3.4, strength = 1) {
  const c = audio(), len = c.sampleRate * secs, buf = c.createBuffer(2, len, c.sampleRate)
  for (let ch = 0; ch < 2; ch++) {
    const d = buf.getChannelData(ch), claps = 260 * secs * strength
    for (let i = 0; i < claps; i++) {
      const at = Math.random() ** 0.9 * (len - 1500) | 0, n = 500 + Math.random() * 900, g = 0.12 + Math.random() * 0.3
      for (let k = 0; k < n; k++) d[at + k] += (Math.random() * 2 - 1) * g * Math.exp(-k / (n * 0.16))
    }
  }
  const src = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(), t = c.currentTime
  f.type = 'bandpass'; f.frequency.value = 1500; f.Q.value = 0.5
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.5, t + 0.35); g.gain.setValueAtTime(0.5, t + secs * 0.5); g.gain.linearRampToValueAtTime(0, t + secs)
  src.buffer = buf; src.connect(f).connect(g).connect(c.destination); src.start()
}

export function score(levels, secs, words, transcript) {
  const speakMs = levels.filter(v => v > 0.12).length * TICK
  let run = 0, longest = 0, pauses = 0, started = false
  for (const v of levels) {
    if (v > 0.12) { if (started && run * TICK > 900) pauses++; if (started) longest = Math.max(longest, run); run = 0; started = true } else run++
  }
  if (started) longest = Math.max(longest, run)
  const loud = levels.filter(v => v > 0.12), mean = loud.reduce((a, b) => a + b, 0) / (loud.length || 1)
  const sd = Math.sqrt(loud.reduce((a, b) => a + (b - mean) ** 2, 0) / (loud.length || 1))
  return {
    spoke: Math.min(secs, Math.round(speakMs / 1000)), secs, pauses, longest: +(longest * TICK / 1000).toFixed(1),
    range: mean ? sd / mean : 0, words, wpm: words ? Math.round(words / secs * 60) : null,
    fillers: words ? (transcript.match(FILLERS) || []).length : null,
    won: Math.min(1, speakMs / 1000 / (secs * 0.72)),
  }
}

export function coach(r) {
  if (r.spoke < 2) return ['We could not hear you.', 'Check that the right microphone is selected, move closer and try once more. Nobody saw a thing.']
  const good = r.spoke / r.secs > 0.75 ? 'You held the floor nearly the whole time.' : r.longest < 2.5 && r.spoke / r.secs > 0.5 ? 'You never left the room hanging for long.' : r.range > 0.45 ? 'Your voice has range. People stay awake for that.' : 'You started. That is the hardest part, and it is done.'
  const next = r.fillers > 4 ? `You used about ${r.fillers} filler words. Next time, swap one of them for a silent breath.`
    : r.wpm > 170 ? `At ${r.wpm} words a minute you are racing. Slow down on the line that matters most.`
    : r.longest > 4 ? `Your longest silence was ${r.longest} seconds. Keep one spare example ready to fill it.`
    : r.range < 0.32 ? 'Your volume stayed level. Try saying your last line quieter than the rest.'
    : r.spoke / r.secs < 0.5 ? 'Try the same topic again and say just one sentence more.' : 'Take the same topic again and open with a question.'
  return [good, next]
}

export function drawPoster(cv, { levels, topic, r, name, format, demo }) {
  const W = cv.width = 1080, H = cv.height = 1350, x = cv.getContext('2d')
  const F = w => `${w} ` , disp = '"Anybody Variable", Impact, sans-serif', body = '"Figtree Variable", Arial, sans-serif'
  x.fillStyle = '#ffc21a'; x.fillRect(0, 0, W, H)
  const cx = W / 2, cy = 560, N = 180
  const bins = Array.from({ length: N }, (_, i) => { const a = i / N * levels.length | 0, b = Math.max(a + 1, (i + 1) / N * levels.length | 0); let m = 0; for (let k = a; k < b; k++) m = Math.max(m, levels[k] || 0); return m })

  const cols = ['#f0421c', '#2b0d22', '#ffffff', '#d6336c', '#1f6f78']
  bins.forEach((v, i) => {
    const a = i / N * Math.PI * 2 - Math.PI / 2, dots = 2 + Math.round(v * 13)
    for (let k = 0; k < dots; k++) {
      const rad = 150 + k * 17.5; x.beginPath()
      x.arc(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad, 2.2 + k * 0.28, 0, 7)
      x.fillStyle = cols[(i * 7 + k * 3 + (i * k) % 5) % 5]; x.fill()
    }
  })

  x.fillStyle = '#16120e'; x.beginPath(); x.arc(cx, cy - 26, 56, 0, 7); x.fill()
  x.fillRect(cx - 9, cy + 28, 18, 62); x.fillRect(cx - 44, cy + 84, 88, 14)
  x.fillStyle = '#f0421c'; x.fillRect(cx - 57, cy - 22, 114, 13)
  x.fillStyle = '#16120e'; x.textAlign = 'left'; x.textBaseline = 'alphabetic'
  x.font = F(700) + '34px ' + body; x.fillText(name ? name + ' took the mic' : 'I took the mic', 70, 96)
  x.textAlign = 'right'; x.fillText('InteractUp', W - 70, 96); x.textAlign = 'left'
  let size = 92, lines
  do {
    x.font = F(900) + size + 'px ' + disp; lines = ['']
    for (const w of topic.split(' ')) { const t = (lines.at(-1) + ' ' + w).trim(); if (x.measureText(t).width > W - 140 && lines.at(-1)) lines.push(w); else lines[lines.length - 1] = t }
    size -= 6
  } while (lines.length > 2 && size > 48)
  lines.forEach((l, i) => x.fillText(l, 70, 1090 + i * (size + 8)))
  x.font = F(600) + '32px ' + body
  x.fillText(demo ? 'Sample voice, not a real speaker' : `${format}, ${r.spoke} of ${r.secs} seconds speaking`, 70, 1286)
  x.textAlign = 'right'; x.fillText('interactup.in', W - 70, 1286)
}

export function initBooth(stage) {
  const dlg = $('#booth'), root = document.documentElement
  let mode = 'extempore', topic = '', run = null, result = null
  const show = s => { dlg.dataset.step = s; const f = dlg.querySelector(`[data-in~="${s}"] [data-focus]`); f && setTimeout(() => f.focus({ preventScroll: true }), 60) }
  const say = t => ($('#b-live').textContent = t)
  const newTopic = () => {
    const list = FORMATS[mode].topics.filter(t => t !== topic); topic = list[Math.random() * list.length | 0]
    $('#b-topic').textContent = topic; $('#b-line').textContent = FORMATS[mode].line
  }
  const setLevel = v => { stage.state.level = v; root.style.setProperty('--v', v.toFixed(3)) }

  function open() {
    if (dlg.open) return
    dispatchEvent(new Event('go-home'))
    dlg.show(); root.classList.add('onstage'); scrollTo({ top: 0, behavior: 'instant' })
    stage.state.dark = 1; stage.state.won = 0; stage.state.cheer = 0; newTopic(); show('pick')
  }
  function close() { stop(true); dlg.close(); root.classList.remove('onstage', 'flip'); Object.assign(stage.state, { dark: 0, won: 0, cheer: 0 }); setLevel(0); $('#hero-mic').focus({ preventScroll: true }) }

  async function start(demo) {
    say(''); $('#b-error').hidden = true
    let stream = null, an, data
    const me = run = { levels: [], words: '', dead: false }
    try {
      audio()
      if (!demo) {
        if (!navigator.mediaDevices?.getUserMedia) throw new Error('unsupported')
        stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } })
        if (me.dead) { stream.getTracks().forEach(t => t.stop()); return }
        an = audio().createAnalyser(); an.fftSize = 1024; data = new Float32Array(an.fftSize)
        me.src = audio().createMediaStreamSource(stream); me.src.connect(an)
        me.stream = stream
      }
    } catch (e) {
      $('#b-error').hidden = false
      $('#b-error').textContent = e.name === 'NotAllowedError' ? 'Your browser is blocking the microphone. Allow it from the address bar, or watch the sample below.' : 'We could not find a working microphone. Plug one in, or watch the sample below.'
      return
    }
    const f = FORMATS[mode], total = f.secs
    show('count')
    for (const n of [3, 2, 1]) { $('#b-count').textContent = n; say(String(n)); stage.ripple(0.5); await new Promise(r => setTimeout(r, 750)); if (me.dead) return }
    show('speak'); $('#b-now').textContent = topic
    $('#b-side').textContent = mode === 'turncoat' ? 'Argue for it' : ''
    say('Speak now')

    if (stream && window.MediaRecorder) {
      try { me.rec = new MediaRecorder(stream); me.chunks = []; me.rec.ondataavailable = e => e.data.size && me.chunks.push(e.data); me.rec.start() } catch { me.rec = null }
    }
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!demo && SR && $('#b-tr').checked) {
      try {
        const s = me.sr = new SR(); s.lang = 'en-IN'; s.continuous = true; s.interimResults = true
        let kept = ''
        s.onresult = e => { let t = ''; for (const q of e.results) t += q[0].transcript + ' '; me.words = (kept + t).trim(); $('#b-cap').textContent = me.words.split(' ').slice(-14).join(' ') }
        s.onend = () => { if (!me.dead && !me.done) { kept = me.words + ' '; try { s.start() } catch {} } }
        s.onerror = () => {}
        s.start()
      } catch {}
    }
    const t0 = performance.now(); let floor = 0.008, flipped = false
    me.timer = setInterval(() => {
      const el = (performance.now() - t0) / 1000
      let v
      if (demo) { const p = Math.sin(el * 1.3) + Math.sin(el * 0.47 + 1); v = p < -0.95 ? 0 : Math.max(0, 0.42 + 0.3 * Math.sin(el * 9) * Math.sin(el * 2.1) + (Math.random() - 0.5) * 0.35) }
      else {
        an.getFloatTimeDomainData(data); let s = 0; for (const q of data) s += q * q
        const rms = Math.sqrt(s / data.length)
        floor = rms < floor ? rms * 0.3 + floor * 0.7 : Math.min(0.03, floor * 1.0015)
        v = Math.min(1, Math.max(0, rms - floor * 1.8) * 9)
      }

      const want = Math.min(total * 1000, el * 1000) / TICK | 0
      while (me.levels.length < want) me.levels.push(v)
      setLevel(v)
      const r = score(me.levels, total, 0, ''); stage.state.won = r.won
      $('#b-won').textContent = Math.round(r.won * 6000).toLocaleString('en-IN')
      $('#b-left').textContent = Math.max(0, Math.ceil(total - el)); $('#b-bar').style.transform = `scaleX(${Math.max(0, 1 - el / total)})`
      if (mode === 'turncoat' && !flipped && el > total / 2) { flipped = true; root.classList.add('flip'); $('#b-side').textContent = 'Switch! Argue against it'; say('Switch sides'); stage.ripple(1) }
      if (el >= total) finish(me, demo)
    }, TICK)
  }

  async function finish(me, demo) {
    if (me.done) return; me.done = true
    clearInterval(me.timer); root.classList.remove('flip'); setLevel(0)
    try { me.sr?.stop() } catch {}
    if (me.rec?.state === 'recording') await new Promise(r => { me.rec.onstop = r; me.rec.stop() })
    me.stream?.getTracks().forEach(t => t.stop())
    if (me.dead) return
    const f = FORMATS[mode], words = me.words ? me.words.split(/\s+/).length : 0
    const r = score(me.levels, f.secs, words, me.words)
    result = { levels: me.levels, topic, r, format: f.name, demo, name: '' }
    stage.state.won = r.won
    const play = $('#b-play'); if (play.src) URL.revokeObjectURL(play.src)
    play.hidden = !me.chunks?.length; if (me.chunks?.length) play.src = URL.createObjectURL(new Blob(me.chunks, { type: me.rec.mimeType }))
    const [good, next] = demo ? ['That was a sample voice.', 'Now it is your turn. Same crowd, same topic, your voice.'] : coach(r)
    $('#b-good').textContent = good; $('#b-next').textContent = next
    const stats = [[`${r.spoke}s`, `speaking, of ${r.secs}s`], [r.pauses, r.pauses === 1 ? 'long pause' : 'long pauses']]
    if (r.wpm) stats.push([r.wpm, 'words a minute'], [r.fillers, 'filler words heard'])
    else stats.push([`${r.longest}s`, 'longest silence'])
    $('#b-stats').style.setProperty('--n', stats.length === 3 ? 3 : 2)
    $('#b-stats').replaceChildren(...stats.map(([a, b]) => { const d = document.createElement('div'), s = document.createElement('strong'); s.textContent = a; d.append(s, b); return d }))
    await document.fonts.load('900 60px "Anybody Variable"').catch(() => {})
    drawPoster($('#b-poster'), result)
    show('done'); say(good + ' ' + next)
    if (r.spoke >= 2) { stage.state.cheer = 1; if (!$('#b-mute').checked) applause(3.6, 0.5 + r.won * 0.7); setTimeout(() => (stage.state.cheer = 0), 4200) }
  }
  function stop() {
    if (!run) return; run.dead = true; clearInterval(run.timer)
    try { run.sr?.stop(); run.rec?.state === 'recording' && run.rec.stop() } catch {}
    run.stream?.getTracks().forEach(t => t.stop()); run = null; root.classList.remove('flip'); setLevel(0)
  }

  document.querySelectorAll('[data-open-booth]').forEach(b => b.addEventListener('click', () => { if (b.dataset.openBooth) pick(b.dataset.openBooth); open() }))
  const pick = m => { mode = m; const i = $(`#m-${m}`); if (i) i.checked = true; newTopic() }
  dlg.querySelectorAll('[name=mode]').forEach(i => i.addEventListener('change', () => pick(i.value)))
  $('#b-shuffle').onclick = newTopic
  $('#b-start').onclick = () => start(false)
  $('#b-demo').onclick = () => start(true)
  $('#b-close').onclick = close
  $('#b-early').onclick = () => { stop(); stage.state.won = 0; show('pick') }
  $('#b-again').onclick = () => { stage.state.won = 0; stage.state.cheer = 0; $('#b-play').pause(); show('pick') }
  addEventListener('keydown', e => e.key === 'Escape' && dlg.open && close())
  $('#b-name').oninput = e => { result.name = e.target.value.trim(); drawPoster($('#b-poster'), result) }
  const blob = () => new Promise(r => $('#b-poster').toBlob(r, 'image/png'))
  $('#b-save').onclick = async () => { const a = document.createElement('a'); a.href = URL.createObjectURL(await blob()); a.download = 'i-took-the-mic.png'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000) }
  $('#b-share').onclick = async () => {
    const text = `I took the mic at InteractUp: "${result.topic}". Your turn.`, url = location.href.split('#')[0] + '#mic'
    const file = new File([await blob()], 'i-took-the-mic.png', { type: 'image/png' })
    try {
      if (navigator.canShare?.({ files: [file] })) await navigator.share({ files: [file], text: text + ' ' + url })
      else window.open('https://wa.me/?text=' + encodeURIComponent(text + ' ' + url), '_blank', 'noopener')
    } catch {}
  }
  if (!(window.SpeechRecognition || window.webkitSpeechRecognition)) $('#b-tr').closest('label').hidden = true
  addEventListener('hashchange', () => location.hash === '#mic' && open())
  if (location.hash === '#mic') open()
  return { open }
}
