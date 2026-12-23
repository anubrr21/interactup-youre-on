import {
  WebGLRenderer, Scene, PerspectiveCamera, InstancedBufferGeometry, InstancedBufferAttribute, BufferAttribute, BufferGeometry,
  ShaderMaterial, MeshStandardMaterial, SphereGeometry, CylinderGeometry, LatheGeometry, TorusGeometry, ConeGeometry, PlaneGeometry, Mesh, Points, Group,
  Color, Vector2, MathUtils, CanvasTexture, DataTexture, AdditiveBlending, NormalBlending, BackSide, DoubleSide, SpotLight, PointLight, HalfFloatType, WebGLRenderTarget,
  LinearFilter, LinearMipmapLinearFilter, PMREMGenerator, RepeatWrapping, ACESFilmicToneMapping,
} from 'three'
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js'
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js'
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'

export const TOTAL = 6000
const HIST = 48, KINDS = 8
let seed = 11
const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647)

function paintPeople(S) {
  const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c }
  const W = S * 4, H = S * 4, C = mk(W, H).getContext('2d'), hgt = mk(W, H), G = hgt.getContext('2d'), F = mk(W, H).getContext('2d')
  F.fillStyle = '#fff'; F.fillRect(0, 0, W, H); G.fillStyle = '#000'; G.fillRect(0, 0, W, H)
  const k = S / 512, CLOTH = 'rgb(0,0,0)', SKIN = 'rgb(0,128,0)', HAIR = 'rgb(0,255,0)'
  for (let v = 0; v < 16; v++) {
    const kind = v % KINDS, up = v >= KINDS, x0 = (v % 4) * S, y0 = (v >> 2) * S
    const P = (path, mat, h) => { const l = h * 255; for (const [c, f] of [[C, mat], [G, `rgb(${l},${l},${l})`]]) { c.save(); c.beginPath(); c.rect(x0, y0, S, S); c.clip(); c.translate(x0, y0); c.scale(k, k); c.fillStyle = f; c.beginPath(); path(c); c.fill(); c.restore() } }
    const female = [1, 3, 5, 6].includes(kind), w = female ? 1.06 : 1.27, cx = 256, hy = 196, x = cx + [0, 5, -6, 4, -3, 0, 6, -5][kind], X = d => cx + d * w
    if (kind === 1 || kind === 5) P(c => { c.moveTo(x - 58, hy - 40); c.bezierCurveTo(cx - 112, hy + 30, cx - 100, hy + 120, cx - 88, 352); c.quadraticCurveTo(cx, 384, cx + 90, 350); c.bezierCurveTo(cx + 104, hy + 110, cx + 108, hy + 20, x + 56, hy - 42) }, HAIR, .55)
    if (up) for (const s of [-1, 1]) {
      const phone = kind % 3 === 0 && s > 0, tx = phone ? 150 : 62 + kind * 5, ty = phone ? 50 : 96 + (kind % 4) * 12
      P(c => { c.moveTo(X(s * 112), 330); c.bezierCurveTo(X(s * 200), 330, X(s * 190), 230, cx + s * (tx + 22), ty + 34); c.lineTo(cx + s * (tx - 18), ty + 26); c.bezierCurveTo(X(s * 138), 240, X(s * 130), 300, X(s * 70), 400) }, CLOTH, .72)
      P(c => c.ellipse(cx + s * tx, ty + 6, 21, 32, s * .25, 0, 7), SKIN, .85)
      if (phone) P(c => c.rect(cx + s * tx - 20, ty - 42, 40, 66), HAIR, .95)
    }
    P(c => {
      c.moveTo(X(-168), 520); c.bezierCurveTo(X(-172), 430, X(-164), 358, X(-122), 332); c.bezierCurveTo(X(-88), 314, X(-56), 312, X(-36), 282)
      c.lineTo(X(36), 282); c.bezierCurveTo(X(56), 312, X(88), 314, X(122), 332); c.bezierCurveTo(X(164), 358, X(172), 430, X(168), 520)
    }, CLOTH, .82)
    P(c => { c.moveTo(cx - 33, 236); c.lineTo(cx - 36, 296); c.quadraticCurveTo(cx, kind % 2 ? 352 : 326, cx + 36, 296); c.lineTo(cx + 33, 236) }, SKIN, .8)
    for (const s of [-1, 1]) P(c => c.ellipse(x + s * 64, hy + 6, 11, 21, s * -.15, 0, 7), SKIN, .75)
    P(c => {
      c.moveTo(x - 63, hy - 24); c.bezierCurveTo(x - 66, hy + 34, x - 46, hy + 70, x - 19, hy + 86); c.quadraticCurveTo(x, hy + 95, x + 19, hy + 86)
      c.bezierCurveTo(x + 46, hy + 70, x + 66, hy + 34, x + 63, hy - 24); c.bezierCurveTo(x + 62, hy - 106, x - 62, hy - 106, x - 63, hy - 24)
    }, SKIN, 1)
    if (kind === 4) {
      P(c => { c.moveTo(x - 76, hy - 20); c.bezierCurveTo(x - 98, hy - 122, x - 40, hy - 142, x, hy - 140); c.bezierCurveTo(x + 52, hy - 142, x + 100, hy - 112, x + 76, hy - 18); c.quadraticCurveTo(x + 40, hy - 52, x, hy - 82); c.quadraticCurveTo(x - 40, hy - 52, x - 76, hy - 20) }, CLOTH, 1)
      P(c => { c.moveTo(x - 58, hy + 30); c.quadraticCurveTo(x - 50, hy + 100, x, hy + 112); c.quadraticCurveTo(x + 50, hy + 100, x + 58, hy + 30); c.quadraticCurveTo(x + 30, hy + 46, x, hy + 44); c.quadraticCurveTo(x - 30, hy + 46, x - 58, hy + 30) }, HAIR, .95)
    } else if (kind === 2) {
      for (let i = 0; i < 26; i++) { const a = Math.PI * (1.02 + i / 25 * .96), r = 66 + rand() * 20, s = 14 + rand() * 8; P(c => c.arc(x + Math.cos(a) * r, hy - 34 + Math.sin(a) * r * .98, s, 0, 7), HAIR, .85 + rand() * .15) }
      P(c => c.ellipse(x, hy - 84, 60, 30, 0, 0, 7), HAIR, 1)
    } else if (kind === 6) {
      P(c => { c.moveTo(x - 58, hy - 28); c.quadraticCurveTo(x, hy - 108, x + 58, hy - 28); c.lineTo(x + 64, hy - 80); c.lineTo(x - 64, hy - 80) }, HAIR, 1)
      P(c => { c.moveTo(x - 140, 430); c.bezierCurveTo(x - 130, 350, x - 90, 330, x - 76, hy + 60); c.bezierCurveTo(x - 104, hy - 60, x - 62, hy - 122, x, hy - 122); c.bezierCurveTo(x + 62, hy - 122, x + 104, hy - 60, x + 78, hy + 60); c.bezierCurveTo(x + 90, 330, x + 130, 350, x + 140, 430); c.lineTo(x + 26, 372); c.bezierCurveTo(x + 62, hy + 90, x + 82, hy - 30, x, hy - 82); c.bezierCurveTo(x - 82, hy - 30, x - 62, hy + 90, x - 26, 372) }, CLOTH, .95)
    } else {
      const part = [-22, 12, 0, -14, 0, 20, 0, 26][kind], drop = female ? 26 : 0
      P(c => { c.moveTo(x - 70, hy + drop); c.bezierCurveTo(x - 90, hy - 98, x - 44, hy - 124, x + 4, hy - 122); c.bezierCurveTo(x + 60, hy - 122, x + 88, hy - 88, x + 70, hy + drop); c.bezierCurveTo(x + 66, hy + drop * .4, x + 63, hy - 50, x + part + 10, hy - 84); c.bezierCurveTo(x - 63, hy - 56, x - 66, hy + drop * .4, x - 70, hy + drop) }, HAIR, 1)
      if (kind === 3) P(c => c.ellipse(x + 8, hy - 136, 34, 29, 0, 0, 7), HAIR, .95)
      if (!female) for (let i = 0; i < 12; i++) { const a = x - 62 + i * 11, r = rand() * 8; P(c => { c.moveTo(a - 12, hy - 92); c.quadraticCurveTo(a + 2, hy - 142 + Math.abs(i - 6) * 5 - r, a + 16, hy - 98) }, HAIR, .95) }
      if (kind === 7) P(c => { c.moveTo(x - 50, hy + 38); c.quadraticCurveTo(x - 40, hy + 92, x, hy + 97); c.quadraticCurveTo(x + 40, hy + 92, x + 50, hy + 38); c.quadraticCurveTo(x + 28, hy + 52, x, hy + 50); c.quadraticCurveTo(x - 28, hy + 52, x - 50, hy + 38) }, HAIR, .97)
    }

    F.save(); F.beginPath(); F.rect(x0, y0, S, S); F.clip(); F.translate(x0, y0); F.scale(k, k)
    const soft = (ex, ey, rx, ry, a) => { F.save(); F.translate(ex, ey); F.scale(rx, ry); const g = F.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, `rgba(0,0,0,${a})`); g.addColorStop(1, 'rgba(0,0,0,0)'); F.fillStyle = g; F.fillRect(-1, -1, 2, 2); F.restore() }
    for (const s of [-1, 1]) { soft(x + s * 27, hy + 1, 23, 16, .62); soft(x + s * 27, hy + 4, 10, 6, .95); soft(x + s * 27, hy - 14, 22, 6, .7); soft(x + s * 48, hy + 46, 26, 40, .3); soft(X(s * 104), 470, 24, 90, .35) }
    soft(x, hy + 33, 16, 8, .55); soft(x + 9, hy + 16, 9, 22, .28); soft(x, hy + 55, 23, 7, .72); soft(x, hy + 68, 16, 6, .3); soft(cx, 280, 52, 30, .7); soft(cx, 420, 8, 110, .22)
    F.restore()
  }

  const blur = f => { const a = mk(W / f | 0, H / f | 0), q = mk(W, H).getContext('2d'); const p = a.getContext('2d'); p.imageSmoothingQuality = q.imageSmoothingQuality = 'high'; p.drawImage(hgt, 0, 0, a.width, a.height); q.drawImage(a, 0, 0, W, H); return q.getImageData(0, 0, W, H).data }
  const b1 = blur(8), b2 = blur(20), b3 = blur(40), c = C.getImageData(0, 0, W, H).data, f = F.getImageData(0, 0, W, H).data, d = new Uint8Array(c.length)
  for (let i = 0; i < d.length; i += 4) { d[i] = b1[i] * .3 + b2[i] * .35 + b3[i] * .35; d[i + 1] = c[i + 1]; d[i + 2] = f[i]; d[i + 3] = c[i + 3] }
  const t = new DataTexture(d, W, H); t.generateMipmaps = true; t.minFilter = LinearMipmapLinearFilter; t.magFilter = LinearFilter; t.anisotropy = 4; t.needsUpdate = true
  return t
}

const crowdVert = `
  attribute vec3 iPos; attribute vec4 rnd; attribute vec3 cloth; attribute vec3 skin; attribute vec2 as;
  uniform float uTime, uCheer, uIn, uCalm; uniform float uHist[${HIST}]; uniform vec2 uLook;
  varying vec2 vUv, vUv2; varying vec3 vCloth, vSkin; varying vec4 vRnd; varying float vDist, vLvl, vUp, vNear;
  void main(){
    float dist = length(iPos.xz);
    float f = clamp(dist*.68, 0., ${HIST - 2}.0); int i = int(f);
    float lvl = mix(uHist[i], uHist[i+1], fract(f)); vLvl = lvl;
    float r = rnd.x; float kind = r<.17?0.:r<.34?7.:r<.44?2.:r<.62?1.:r<.80?5.:r<.90?3.:r<.95?6.:4.;
    vec2 q = vec2(position.x*(rnd.y > .5 ? 1. : -1.) + .5, .5 - position.y);
    vUv = (vec2(mod(kind,4.), floor(kind/4.)) + clamp(q, .006, .994)) / 4.; vUv2 = vUv + vec2(0., .5);
    vUp = smoothstep(rnd.z*.7, rnd.z*.7+.3, uCheer);
    vec3 p = vec3(position.x, position.y + .5, 0.);
    p.x += (sin(uTime*(.35+rnd.z*.5)+rnd.w*40.)*.022 + clamp((uLook.x-iPos.x)*.006,-.05,.05))*uCalm*p.y*p.y*1.4;
    p.y += vUp*abs(sin(uTime*(4.6+rnd.z*2.4)+rnd.w*6.))*.13 + lvl*(.05+rnd.w*.1) + sin(uTime*.9+rnd.w*30.)*.004*uCalm;
    p *= as.y;
    vec4 mv = viewMatrix * vec4(iPos + vec3(p.x*cos(as.x), p.y, p.x*sin(as.x)), 1.);
    vDist = dist; vCloth = cloth; vSkin = skin; vRnd = rnd;
    vNear = smoothstep(1.2, 3.4, -mv.z) * clamp(uIn*2.4 - dist/90. - rnd.w*.25, 0., 1.);
    gl_Position = projectionMatrix * mv;
  }`
const crowdFrag = `
  uniform sampler2D uMap; uniform float uDark, uWon, uLevel, uPxl; uniform vec3 uHaze;
  varying vec2 vUv, vUv2; varying vec3 vCloth, vSkin; varying vec4 vRnd; varying float vDist, vLvl, vUp, vNear;
  void main(){
    float soft = 2.8*(1.-smoothstep(5.6,9.6,vDist));
    vec2 uv = vUp > .5 ? vUv2 : vUv;
    vec4 t = texture2D(uMap, uv, soft);
    float a = t.a * vNear; if (a < .03) discard;
    float e = uPxl*2.5;
    float hx = texture2D(uMap, uv+vec2(e,0.), soft+1.).r - texture2D(uMap, uv-vec2(e,0.), soft+1.).r;
    float hy = texture2D(uMap, uv+vec2(0.,e), soft+1.).r - texture2D(uMap, uv-vec2(0.,e), soft+1.).r;
    vec3 n = normalize(vec3(-hx*4.5, hy*4.5, .55)); if (vRnd.y <= .5) n.x = -n.x;
    float skinM = smoothstep(.2,.45,t.g)*(1.-smoothstep(.55,.8,t.g)), hairM = smoothstep(.6,.9,t.g);
    vec3 base = mix(mix(vCloth, vSkin, skinM), vec3(.02,.013,.012), hairM);
    float won = smoothstep(vRnd.w-.03, vRnd.w+.03, uWon)*uDark;
    float fall = 1./(1.+pow(vDist/17., 2.));
    float key = max(0., dot(n, normalize(vec3(-.62,.42,.55))));
    key = pow(key, 1.7)*1.25;
    float stage = mix(.05, .03, uDark)*fall + .006 + won*(.13*fall+.05) + vLvl*.07*(.3+won);
    vec3 col = base*key*stage*mix(vec3(1.,.82,.62), vec3(1.,.72,.42), uDark)*t.b*2.2;
    float edge = pow(1.-clamp(t.r*1.12,0.,1.), 2.3)*1.25;
    float rim = edge*clamp(n.y*.9+.35+n.x*.45*(vRnd.z > .45 ? 1. : -.6),0.,1.5);
    vec3 rimC = mix(vec3(1.,.55,.2), vRnd.z > .72 ? vec3(1.,.22,.12) : vec3(1.,.66,.3), .6);
    col += rimC*rim*(mix(.95,.8,uDark)+won*.45+vLvl*.8)*(.55+.45*hairM+.35*skinM)*mix(1.,.65,smoothstep(20.,60.,vDist));
    col *= mix(.5, 1., smoothstep(5., 11., vDist));
    col = mix(col, uHaze*(.55+.8*uLevel*uDark+.35*(1.-uDark)), (1.-exp(-max(0.,vDist-7.)/30.))*.72);
    gl_FragColor = vec4(col, a);
  }`

function buildMic(env) {
  const g = new Group(), head = new Group(), c = document.createElement('canvas'); c.width = c.height = 128
  const x = c.getContext('2d'); x.fillStyle = '#000'; x.fillRect(0, 0, 128, 128); x.lineWidth = 11
  for (let i = -128; i < 256; i += 32) { x.strokeStyle = '#fff'; x.beginPath(); x.moveTo(i, 0); x.lineTo(i + 128, 128); x.stroke(); x.strokeStyle = '#c4c4c4'; x.beginPath(); x.moveTo(i + 128, 0); x.lineTo(i, 128); x.stroke() }
  const tex = new CanvasTexture(c); tex.wrapS = tex.wrapT = RepeatWrapping; tex.repeat.set(26, 15); tex.anisotropy = 8
  const steel = new MeshStandardMaterial({ color: '#6f6962', metalness: 1, roughness: .36, map: tex, bumpMap: tex, bumpScale: 4, envMap: env, envMapIntensity: .22 })
  const black = new MeshStandardMaterial({ color: '#17130f', metalness: .55, roughness: .45, envMap: env, envMapIntensity: .12, side: DoubleSide })
  const chrome = new MeshStandardMaterial({ color: '#a8a097', metalness: 1, roughness: .24, envMap: env, envMapIntensity: .3, emissive: '#ff9a2e', emissiveIntensity: 0 })
  const ball = new Mesh(new SphereGeometry(.3, 64, 48), steel); ball.scale.y = 1.06; head.add(ball)
  const ring = new Mesh(new TorusGeometry(.302, .024, 18, 80), chrome); ring.rotation.x = Math.PI / 2; ring.position.y = -.03; head.add(ring)
  head.add(new Mesh(new LatheGeometry([[0, -.2], [.215, -.22], [.232, -.27], [.226, -.33], [.2, -.4], [.165, -.6], [.14, -1.1], [.13, -1.5], [0, -1.5]].map(p => new Vector2(...p)), 56), black))
  const clip = new Mesh(new CylinderGeometry(.195, .175, .26, 32, 1, true), black); clip.position.y = -.85; head.add(clip)
  head.rotation.set(.52, 0, -.14); g.add(head)
  const pole = new Mesh(new CylinderGeometry(.032, .032, 5, 20), new MeshStandardMaterial({ color: '#4a443e', metalness: 1, roughness: .3, envMap: env, envMapIntensity: .6 })); pole.position.set(-.1, -3.35, -.52); g.add(pole)
  g.userData.ring = chrome
  return g
}

export function createCrowd(canvas, { reduced = false } = {}) {
  const renderer = new WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' })
  const phone = Math.min(innerWidth, innerHeight) < 600
  let dpr = Math.min(devicePixelRatio || 1, phone ? 1.5 : 1.6)
  renderer.toneMapping = ACESFilmicToneMapping; renderer.toneMappingExposure = 1.12
  const scene = new Scene(), cam = new PerspectiveCamera(48, 1, .1, 220); scene.background = new Color('#070204')
  const env = new PMREMGenerator(renderer).fromScene(new RoomEnvironment(), .04).texture
  const S = phone ? 256 : 512
  const uniforms = {
    uTime: { value: 0 }, uCheer: { value: 0 }, uIn: { value: reduced ? 1 : .25 }, uCalm: { value: reduced ? 0 : 1 }, uHist: { value: new Float32Array(HIST) },
    uLook: { value: new Vector2() }, uDark: { value: 0 }, uWon: { value: 0 }, uLevel: { value: 0 }, uPx: { value: 1 }, uConf: { value: 0 },
    uHaze: { value: new Color('#7a2410') }, uMap: { value: paintPeople(S) }, uPxl: { value: 1 / (S * 4) },
  }

  const spots = [], BALC = [{ r: 50, y: 9.4 }, { r: 57, y: 17.2 }]
  const row = (r, y, half, pitch) => { const st = pitch / r, j = () => (rand() - .5) * .22; for (let a = -half + rand() * st; a < half && spots.length < TOTAL; a += st) spots.push({ x: Math.sin(a) * r + j(), y: y + j() * .2, z: -Math.cos(a) * r + j(), a, r }) }
  for (const b of BALC) for (let i = 0; i < 6; i++) row(b.r + i * 1.05, b.y + i * .62, 1.04, .8)
  for (let i = 0; spots.length < TOTAL; i++) row(5.3 + i * .93, -1.62 + i * .16, 1.06, .74)
  const CL = ['#7c1f16', '#a8371c', '#d9c9b0', '#e9e3d8', '#1c2b3a', '#24483f', '#4b2038', '#8a6a3a', '#2b2622', '#5a6470', '#b8862f', '#903048'], SK = ['#6b4028', '#8a5636', '#a66d46', '#55321f', '#b98058', '#7a4a2e']
  const quad = new PlaneGeometry(1, 1), cc = new Color(), people = new ShaderMaterial({ vertexShader: crowdVert, fragmentShader: crowdFrag, uniforms, transparent: true, depthWrite: false, side: DoubleSide })
  const seat = (list, order) => {
    list.sort((a, b) => b.r - a.r)
    const g = new InstancedBufferGeometry(), n = list.length; g.index = quad.index; g.setAttribute('position', quad.attributes.position); g.instanceCount = n
    const put = (name, size, f) => { const a = new Float32Array(n * size); list.forEach((s, i) => a.set(f(s), i * size)); g.setAttribute(name, new InstancedBufferAttribute(a, size)) }
    put('iPos', 3, s => [s.x, s.y, s.z]); put('rnd', 4, () => [rand(), rand(), rand(), rand()]); put('as', 2, s => [s.a, 1.22 + rand() * .2])
    put('cloth', 3, () => cc.set(CL[rand() * CL.length | 0]).toArray()); put('skin', 3, () => cc.set(SK[rand() * SK.length | 0]).toArray())
    const m = new Mesh(g, people); m.frustumCulled = false; m.renderOrder = order; scene.add(m)
  }
  seat(spots.filter(s => s.r >= 56.9), 1); seat(spots.filter(s => s.r < 56.9 && s.r >= 49.9 && s.y > 9), 3); seat(spots.filter(s => s.y < 9), 5)

  const painted = (geo, y, order, frag) => { const m = new Mesh(geo, new ShaderMaterial({ side: BackSide, uniforms, transparent: true, depthWrite: false, vertexShader: 'varying vec2 vU; void main(){ vU=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: `uniform float uDark,uLevel,uTime; varying vec2 vU; void main(){ ${frag} }` })); m.position.y = y; m.renderOrder = order; scene.add(m) }
  const arc = [96, 1, true, Math.PI * .6, Math.PI * .8]
  painted(new CylinderGeometry(66, 66, 50, ...arc), 14, 0, `
    float x=vU.x*30., y=vU.y*50., b=abs(fract(x)-.5), sc=0.;
    for(int i=0;i<2;i++){ vec2 d=vec2((fract(x)-.5)*13.,y-20.-float(i)*8.); sc+=exp(-dot(d,d)*.05); }
    vec3 c=mix(vec3(.05,.008,.006),vec3(.085,.014,.01),smoothstep(.4,.385,b))+smoothstep(.03,.0,abs(b-.4))*vec3(.05,.018,.004);
    c+=sc*vec3(1.,.36,.09)*mix(.17,.1,uDark)*(1.+uLevel*1.5*uDark);
    gl_FragColor=vec4(c*(smoothstep(50.,26.,y)*.9+.1),1.);`)
  BALC.forEach((b, i) => painted(new CylinderGeometry(b.r - .8, b.r - 1.3, 2.3, ...arc), b.y - .35, i ? 2 : 4, `
    float x=vU.x*64., y=vU.y, rail=smoothstep(.9,.93,y)+smoothstep(.09,.05,y);
    vec2 d=vec2((fract(x)-.5)*2.2,(y-.5)*1.05);
    float orn=smoothstep(.035,.0,abs(length(d*vec2(1.,1.5))-.52));
    vec3 c=mix(vec3(.13,.02,.012),vec3(.05,.008,.006),abs(y-.5)*1.6)+(rail*.55+orn*.32)*vec3(.95,.5,.14)*mix(.5,.32,uDark);
    c+=exp(-pow((y-.98)*5.,2.))*vec3(1.,.42,.1)*.22; gl_FragColor=vec4(c,1.);`))

  const sprite = (list, vs, fs, order = 6) => { const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(list.flatMap(p => p.slice(0, 3))), 3)); g.setAttribute('s', new BufferAttribute(new Float32Array(list.flatMap(p => p.slice(3, 5))), 2)); const m = new Points(g, new ShaderMaterial({ transparent: true, depthWrite: false, depthTest: false, blending: AdditiveBlending, uniforms, vertexShader: vs, fragmentShader: fs })); m.frustumCulled = false; m.renderOrder = order; scene.add(m); return m }
  const SPOTS = [[-31, 25.5], [-19, 27.5], [-7, 28.5], [7, 28.5], [19, 27.5], [31, 25.5]], bulbs = []
  for (const b of BALC) for (let a = -1.02; a <= 1.02; a += 1.55 / b.r) bulbs.push([Math.sin(a) * (b.r - 1.4), b.y + 1, -Math.cos(a) * (b.r - 1.4), 1, rand()])
  for (const [x, y] of SPOTS) bulbs.push([x, y, -46, 9, rand()])
  sprite(bulbs, 'attribute vec2 s; uniform float uPx,uTime,uDark,uLevel; varying float vA,vB; void main(){ vec4 v=viewMatrix*vec4(position,1.); gl_Position=projectionMatrix*v; vB=step(4.,s.x); vA=mix(.5+.12*sin(uTime*1.3+s.y*30.), mix(.42,1.,uDark)+uLevel*.4, vB); gl_PointSize=uPx*mix(620.,9000.,vB)/-v.z; }',
    'varying float vA,vB; void main(){ vec2 q=gl_PointCoord-.5; float d=length(q)*2.; float core=smoothstep(mix(.24,.1,vB),mix(.1,.05,vB),d); float glow=exp(-d*d*mix(9.,16.,vB))*.31; float streak=vB*exp(-abs(q.y)*90.)*exp(-abs(q.x)*7.)*.35; gl_FragColor=vec4(mix(vec3(1.,.5,.16),vec3(1.,.74,.42),vB)*(core*mix(1.5,3.4,vB)+glow+streak)*vA*smoothstep(1.,.75,d),1.); }')
  const beams = SPOTS.map(([x, y], i) => {
    const m = new Mesh(new ConeGeometry(7, 62, 40, 1, true).translate(0, -31, 0), new ShaderMaterial({ transparent: true, depthWrite: false, depthTest: false, blending: AdditiveBlending, side: DoubleSide, uniforms: { ...uniforms, uC: { value: new Color(i % 2 ? '#ff9a3a' : '#ff5a2a') } },
      vertexShader: 'varying float vY; varying vec3 vN,vV,vP; void main(){ vY=-position.y/62.; vP=position; vec4 v=modelViewMatrix*vec4(position,1.); vN=normalize(normalMatrix*normal); vV=normalize(-v.xyz); gl_Position=projectionMatrix*v; }',
      fragmentShader: 'uniform vec3 uC; uniform float uDark,uLevel,uTime; varying float vY; varying vec3 vN,vV,vP; void main(){ float e=pow(abs(dot(normalize(vN),vV)),2.2); float dust=.8+.2*sin(vP.y*.7+uTime*.5+vP.x)*sin(vP.x*.9-uTime*.3); gl_FragColor=vec4(uC*e*dust*(mix(.12,.17,uDark)+uLevel*.12)*pow(max(0.,1.-vY),1.4),1.); }' }))
    m.position.set(x, y, -46); m.userData.s = x / 31; m.renderOrder = 6; scene.add(m); return m
  })
  sprite(spots.filter((s, i) => s.r > 8 && i % 4 === 0).map(s => [s.x + .3, s.y + 1.62, s.z, rand(), rand()]),
    'attribute vec2 s; uniform float uTime,uWon,uDark,uCheer,uPx; varying float vA; void main(){ vec3 p=position; p.x+=sin(uTime*1.4+s.y*5.)*.2; vec4 v=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*v; vA=uDark*max(smoothstep(s.x*.8+.18,s.x*.8+.22,uWon)*.75,uCheer)*(.8+.2*sin(uTime*3.+s.y*50.)); gl_PointSize=uPx*(5.+330./-v.z); }',
    'varying float vA; void main(){ float d=length(gl_PointCoord-.5)*2.; gl_FragColor=vec4(vec3(1.,.9,.74)*vA*(exp(-d*d*9.)*.5+smoothstep(.2,.08,d)*2.2),1.); }')
  sprite(Array.from({ length: phone ? 160 : 420 }, () => [(rand() - .5) * 26, rand() * 11 - 1, -2.5 - rand() * 24, rand(), rand()]),
    'attribute vec2 s; uniform float uTime,uPx; varying float vA; void main(){ vec3 p=position; p.x+=sin(uTime*.12+s.x*30.)*1.4; p.y+=sin(uTime*.1+s.y*30.)*.9; vec4 v=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*v; vA=(.1+.14*s.x)*(.5+.5*sin(uTime*.6+s.y*40.)); gl_PointSize=uPx*(8.+s.y*36.)/max(1.,-v.z*.45); }',
    'varying float vA; void main(){ float d=length(gl_PointCoord-.5)*2.; gl_FragColor=vec4(vec3(1.,.62,.3)*vA*smoothstep(1.,.2,d),1.); }')
  const conf = sprite(Array.from({ length: phone ? 450 : 1000 }, () => [(rand() - .5) * 22, rand() * 13, -2.6 - rand() * 15, rand(), rand()]),
    'attribute vec2 s; uniform float uTime,uConf,uPx; varying vec2 vS; varying float vT; void main(){ vS=s; vT=uTime; vec3 p=position; p.y=9.-mod(position.y+uTime*(1.5+s.x*1.6),13.); p.x+=sin(uTime*(1.+s.y*2.)+s.x*20.)*.5; vec4 v=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*v; gl_PointSize=step(fract(s.x*7.+s.y),uConf)*uPx*(60.+s.x*60.)/-v.z; }',
    'varying vec2 vS; varying float vT; void main(){ vec2 q=gl_PointCoord-.5; float a=vT*(2.+vS.y*5.)+vS.x*6.; q=mat2(cos(a),-sin(a),sin(a),cos(a))*q; float f=cos(a*1.3); if(abs(q.x)>.34||abs(q.y)>.2*abs(f)+.03) discard; float k=fract(vS.x*5.); vec3 c=k<.4?vec3(1.,.5,.03):k<.65?vec3(.9,.06,.015):k<.85?vec3(1.,.86,.62):vec3(1.,.3,.36); gl_FragColor=vec4(c*(.35+.75*abs(f)),1.); }', 7)
  conf.material.blending = NormalBlending

  const mic = buildMic(env); mic.traverse(o => { o.renderOrder = 8; if (o.material) o.material.transparent = true }); scene.add(mic)
  for (const [c, i, p] of [['#ffb765', 62, [3.4, 4.6, -9]], ['#ff5a2a', 46, [-4.5, 3, -8]]]) { const l = new SpotLight(c, i, 30, .6, .6); l.position.set(...p); l.target = mic; scene.add(l) }
  const fill = new PointLight('#ffe2c0', .7, 9); fill.position.set(-.6, 1.9, .4); scene.add(fill)

  const comp = new EffectComposer(renderer, new WebGLRenderTarget(4, 4, { type: HalfFloatType, samples: 2 }))
  const bloom = new UnrealBloomPass(new Vector2(4, 4), .42, .62, .78)
  const lens = new ShaderPass({ uniforms: { tDiffuse: { value: null }, uT: { value: 0 } }, vertexShader: 'varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }',
    fragmentShader: 'uniform sampler2D tDiffuse; uniform float uT; varying vec2 v; float h(vec2 p){ return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5); } void main(){ vec2 c=v-.5; float r=dot(c,c); vec3 o=vec3(texture2D(tDiffuse,v+c*r*.006).r,texture2D(tDiffuse,v).g,texture2D(tDiffuse,v-c*r*.006).b); o*=1.-r*.85; o+=(h(v*vec2(1123.,997.)+fract(uT))-.5)*.035; gl_FragColor=vec4(o,1.); }' })
  comp.addPass(new RenderPass(scene, cam)); comp.addPass(bloom); comp.addPass(new OutputPass()); comp.addPass(lens)

  const state = { level: 0, dark: 0, won: 0, cheer: 0, fly: 0 }, look = new Vector2(), lookT = new Vector2(), hist = uniforms.uHist.value
  let fly = 0, portrait = false
  function size() {
    const W = canvas.clientWidth, H = canvas.clientHeight; if (!W || !H) return
    portrait = W / H < .85; renderer.setPixelRatio(dpr); renderer.setSize(W, H, false); comp.setPixelRatio(dpr); comp.setSize(W, H)
    cam.aspect = W / H; cam.fov = portrait ? 60 : 46; cam.updateProjectionMatrix(); uniforms.uPx.value = dpr * H / 810
  }
  const watch = new ResizeObserver(size); watch.observe(canvas); size()
  addEventListener('pointermove', e => lookT.set((e.clientX / innerWidth - .5) * 16, (e.clientY / innerHeight - .45) * 1.3), { passive: true })
  const born = performance.now()
  let visible = true, last = performance.now(), acc = 0, slow = .016, frames = 0
  const seen = new IntersectionObserver(([e]) => { visible = e.isIntersecting; last = performance.now() }); seen.observe(canvas)

  function frame(now) {
    requestAnimationFrame(frame)
    if (!visible || document.hidden) { last = now; return }
    const dt = Math.max(0, Math.min((now - last) / 1000, .1)); last = now
    const u = uniforms, ease = k => 1 - Math.exp(-dt * k), to = (n, v, k) => (u[n].value += (v - u[n].value) * ease(k))
    u.uTime.value += dt; lens.uniforms.uT.value = reduced ? 0 : u.uTime.value
    if (u.uIn.value < 1) u.uIn.value = Math.min(1, (now - born) / 1700 + .25)
    to('uLevel', state.level, 18); to('uDark', state.dark, 2.6); to('uWon', state.won, 4)
    to('uCheer', reduced ? 0 : state.cheer, state.cheer ? 4 : 1.6); to('uConf', state.cheer && !reduced ? 1 : 0, state.cheer ? 3 : .8); conf.visible = u.uConf.value > .01
    acc += dt; while (acc > 1 / 40) { acc -= 1 / 40; hist.copyWithin(1, 0); hist[0] = reduced ? 0 : u.uLevel.value }
    look.lerp(lookT, ease(4)); u.uLook.value.copy(look); fly += (state.fly - fly) * ease(7)

    const d = u.uDark.value, L = MathUtils.lerp, fl = fly * (1 - d), rise = fl * fl * (3 - 2 * fl), t = u.uTime.value, calm = u.uCalm.value
    cam.position.set(look.x * .03 + Math.sin(t * .23) * .05 * calm, 1.42 + rise * 9, -.2 - d * .3 - rise * 27)
    cam.rotation.set(L(portrait ? .1 : .115, portrait ? .07 : .12, d) - Math.sin(fl * Math.PI) * .12 + rise * .03 - look.y * .012, -look.x * .005, 0)
    mic.position.set(portrait ? .3 : L(1.15, 0, d), portrait ? .5 : L(1.02, .56, d), -3.1); mic.rotation.y = -.35 + look.x * .02
    mic.userData.ring.emissiveIntensity = u.uLevel.value * 3
    for (const b of beams) { const s = b.userData.s; b.rotation.z = s * -.42 + Math.sin(t * .32 + s * 4) * .13 * calm; b.rotation.x = -.92 + Math.sin(t * .21 + s * 2) * .07 * calm - u.uLevel.value * .06 }
    bloom.strength = .4 + u.uLevel.value * .22 * d
    comp.render(dt)
    slow = slow * .95 + dt * .05
    if (++frames > 90 && frames % 60 === 0 && slow > .027 && dpr > .7) { dpr = Math.max(.7, dpr * .8); size() }
  }
  requestAnimationFrame(frame)
  return { state, ripple(v = 1) { hist[0] = hist[1] = v } }
}
