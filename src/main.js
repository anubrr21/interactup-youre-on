import { SEATS, GROUPS, WANTS, LINEUP, POSTERS, LADDER, FAQ, WA_TEAM } from './data.js'
import { initRooms } from './rooms.js'
import { initBooth } from './booth.js'
const $ = s => document.querySelector(s)
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches

const stage = { state: { level: 0, dark: 0, won: 0, cheer: 0, fly: 0 }, ripple() {} }
initBooth(stage)
import('./hall.js').then(({ createCrowd }) => {
  const c = createCrowd($('#crowd'), { reduced })
  Object.assign(c.state, stage.state); stage.state = c.state; stage.ripple = c.ripple
  $('#crowd').addEventListener('pointerdown', () => c.ripple(0.9))
}).catch(() => document.documentElement.classList.add('no3d'))

initRooms({ reduced })

{
  const sec = $('#stage'), wrap = $('#flight')
  const move = () => { const p = Math.min(1, Math.max(0, scrollY / (wrap.offsetHeight - sec.offsetHeight || 1))); stage.state.fly = reduced ? 0 : p; wrap.style.setProperty('--p', p.toFixed(3)) }
  addEventListener('scroll', move, { passive: true }); move()
}

$('#lineup').innerHTML = LINEUP.map(e => `<li><a href="${e.u}" target="_blank" rel="noopener"><span class="n">${e.n}</span><span class="d">${e.d}</span><span class="go">Enter</span></a></li>`).join('')

const PHOTO = { A: 'fluency', B: 'core-community', C: 'theatre-group', D: 'live-projects', E: 'mind-nutrients', F: 'linkedin-branding', G: 'professionals', H: 'blueprint-syndicate', I: 'startup-group', J: 'inspire-talk', K: 'connect-circle', L: 'interactup-social', M: 'interactup-international' }

{
  const tiers = [{ ids: 'ABC', r: 150, a: 62 }, { ids: 'DEFG', r: 262, a: 68 }, { ids: 'HIJKLM', r: 374, a: 68 }]
  const cx = 320, cy = 470, svg = $('#map')
  let out = `<path d="M210 ${cy + 40}Q320 ${cy - 34} 430 ${cy + 40}z" fill="#16120e"/><text x="320" y="${cy + 26}" fill="#fff" text-anchor="middle" style="font:700 17px var(--body)">You</text>`
  for (const t of tiers) {
    const n = t.ids.length, span = 2 * t.a / n
    ;[...t.ids].forEach((id, k) => {
      const s = SEATS.find(s => s.id === id), a0 = -t.a + k * span + 2.6 * 150 / t.r, a1 = -t.a + (k + 1) * span - 2.6 * 150 / t.r
      let dots = ''
      for (let row = 0; row < 5; row++) {
        const r = t.r + row * 20, m = Math.max(3, Math.round((a1 - a0) * Math.PI / 180 * r / 19))
        for (let i = 0; i < m; i++) { const a = (a0 + (a1 - a0) * i / (m - 1)) * Math.PI / 180; dots += `<circle cx="${(cx + Math.sin(a) * r).toFixed(1)}" cy="${(cy - Math.cos(a) * r).toFixed(1)}" r="6.6"/>` }
      }
      const am = (a0 + a1) / 2 * Math.PI / 180, rm = t.r + 40, x = cx + Math.sin(am) * rm, y = cy - Math.cos(am) * rm, c = GROUPS[s.g].color
      out += `<g class="block" data-id="${id}" fill="${c}">${dots}<circle cx="${x}" cy="${y}" r="21" stroke="#ffd3dc" stroke-width="5" style="r:21px;opacity:1"/><text x="${x}" y="${y}">${id}</text></g>`
    })
  }
  svg.innerHTML = out
  svg.setAttribute('viewBox', '-90 0 820 512')
  $('#seatlist').innerHTML = SEATS.map(s => `<li><button data-id="${s.id}"><i style="background:${GROUPS[s.g].color}">${s.id}</i>${s.n}</button></li>`).join('')
  $('#wants').innerHTML = WANTS.map(([k, t]) => `<button data-w="${k}">${t}</button>`).join('')
  let want = 'voice', sel = 'A'
  const draw = () => {
    const on = s => s.w.includes(want), s = SEATS.find(s => s.id === sel), g = GROUPS[s.g]
    document.querySelectorAll('.block,#seatlist button').forEach(b => {
      b.classList.toggle('off', !on(SEATS.find(s => s.id === b.dataset.id)) && b.dataset.id !== sel); b.classList.toggle('sel', b.dataset.id === sel)
      if (b.tagName === 'BUTTON') b.setAttribute('aria-pressed', b.dataset.id === sel)
    })
    document.querySelectorAll('#wants button').forEach(b => b.setAttribute('aria-pressed', b.dataset.w === want))
    $('#ticket').innerHTML = `<img src="./photos/${PHOTO[s.id]}.webp" alt=""><div class="main"><h3>${s.n}</h3><p>${s.d}</p><p class="t">${s.t}</p><a class="btn ink" href="${s.u}" target="_blank" rel="noopener">Take this seat</a></div><div class="stub" style="background:${g.color}"><span>Block<b>${s.id}</b></span></div>`
  }
  $('#wants').onclick = e => { const b = e.target.closest('button'); if (!b) return; want = b.dataset.w; sel = SEATS.find(s => s.w[0] === want)?.id || SEATS.find(s => s.w.includes(want)).id; draw() }
  const choose = e => { const b = e.target.closest('[data-id]'); if (b) { sel = b.dataset.id; draw() } }
  svg.onclick = choose; $('#seatlist').onclick = choose; draw()
}

{
  const cols = ['#e08a4f', '#e08a4f', '#d9dde2', '#d9dde2', '#ffc21a', '#ffc21a']
  $('#stairs').innerHTML = '<div style="--i:-1">Start</div>' + LADDER.map((l, i) => `<div style="--i:${i};--c:${cols[i]}">${l}</div>`).join('') +
    `<span id="climber"><svg viewBox="0 0 60 100"><circle cx="30" cy="20" r="17" fill="#c08556"/><path d="M13 18a17 17 0 0 1 34 0q-17-9-34 0z" fill="#16120e"/><circle cx="24" cy="22" r="2.400"/><circle cx="36" cy="22" r="2.400"/><path d="M12 98q-1-56 18-56t18 56z" fill="#f0421c"/></svg></span>`
  let at = -1
  const all = [...document.querySelectorAll('#stairs div')], steps = all.slice(1), man = $('#climber')
  const place = () => { steps.forEach((s, i) => s.classList.toggle('got', i <= at)); man.style.transform = `translate(${(at + 1) * 100}%,${-all[at + 1].offsetHeight}px)` }
  $('#win').onclick = () => {
    if (at === 5) { at = -1; $('#rung').textContent = 'Back to the start. Go again.' }
    else { at++; $('#rung').textContent = at === 5 ? 'Gold 1. The top step.' : `${LADDER[at]}. Certificate earned, on to ${LADDER[at + 1]}.` }
    $('#win').textContent = at === 5 ? 'Start again' : 'Win a round'; place()
  }
  $('#lose').onclick = () => { $('#rung').textContent = at < 0 ? 'Lost one. Nothing to lose yet, so go again.' : `Lost one. You’re still on ${LADDER[at]}.`; man.classList.remove('shake'); void man.offsetWidth; man.classList.add('shake') }
  new ResizeObserver(place).observe($('#stairs')); place()
}

{
  const wall = $('#wall'), zoom = $('#zoom')
  wall.innerHTML = POSTERS.map(([f, t], i) => `<button data-i="${i}" style="--r:${[-2, 1.5, -1, 2.2, -1.6, 1][i % 6]}deg"><img src="./posters/${f}.webp" alt="${t}" loading="lazy" height="440"></button>`).join('')
  let x0 = null, s0, moved = 0
  wall.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse') { x0 = e.clientX; s0 = wall.scrollLeft } moved = 0 })
  addEventListener('pointermove', e => { if (x0 === null) return; moved = Math.max(moved, Math.abs(e.clientX - x0)); if (moved > 4) wall.classList.add('drag'); wall.scrollLeft = s0 - (e.clientX - x0) })
  addEventListener('pointerup', () => { x0 = null; wall.classList.remove('drag') })
  wall.onclick = e => { const b = e.target.closest('button'); if (!b || moved > 6) return; const [f, t] = POSTERS[b.dataset.i]; const im = zoom.querySelector('img'); im.src = `./posters/${f}.webp`; im.alt = t; zoom.showModal() }
  zoom.onclick = e => { if (e.target.tagName !== 'IMG') zoom.close() }
}

{
  const KIND = {
    college: { l: 'College name', p: 'our college', o: ['a campus chapter', 'an immersion programme in New Delhi', 'campus competitions', 'internships for our students'] },
    company: { l: 'Company name', p: 'our company', o: ['a mystery audit', 'a stock or asset audit', 'market and youth research', 'a branded competition', 'a campus activation'] },
    community: { l: 'Community name', p: 'our community', o: ['a joint event', 'a guest speaker', 'a social drive', 'an international session'] },
  }
  const pre = { college: 1, company: 0, community: 0 }
  let who = 'college'
  const inr = n => '₹' + n.toLocaleString('en-IN')
  const list = a => a.length < 2 ? a[0] : a.slice(0, -1).join(', ') + ' and ' + a.at(-1)
  const draw = () => {
    const k = KIND[who], org = $('#org').value.trim(), picks = [...document.querySelectorAll('#needs input:checked')].map(i => i.value)
    const s = +$('#r-s').value, d = +$('#r-d').value, imm = picks.includes(KIND.college.o[1])
    $('#o-s').textContent = s; $('#o-d').textContent = d; $('#price').textContent = inr(3000 * s * d); $('#est').hidden = !imm
    const m = `Hello InteractUp team,\n\nI’m writing from ${org || k.p}. We’d like to talk about ${picks.length ? list(picks) : 'working together'}.` +
      (imm ? `\n\nFor the immersion we have about ${s} students in mind, for ${d} days. At your starting rate that comes to ${inr(3000 * s * d)}.` : '') + `\n\nWhen could we speak?`
    $('#msg').textContent = m; $('#send').href = `https://wa.me/${WA_TEAM}?text=${encodeURIComponent(m)}`
  }
  const kind = () => {
    $('#org-l').textContent = KIND[who].l
    $('#needs').innerHTML = KIND[who].o.map((o, i) => `<label><input type="checkbox" value="${o}" ${i === pre[who] ? 'checked' : ''}>${o[0].toUpperCase() + o.slice(1)}</label>`).join(''); draw()
  }
  $('#brief').addEventListener('input', e => { if (e.target.name === 'who') { who = e.target.value; kind() } else draw() })
  $('#brief').onsubmit = e => e.preventDefault(); kind()
}

$('#faq').innerHTML = FAQ.map(([q, a], i) => `<details${i ? '' : ' open'}><summary>${q}</summary><p>${a}</p></details>`).join('')
