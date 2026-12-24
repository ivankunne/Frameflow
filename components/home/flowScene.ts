import {
  Color, DoubleSide, Group, LinearFilter, LinearMipmapLinearFilter, Mesh, PerspectiveCamera,
  PlaneGeometry, Scene, ShaderMaterial, Texture, TextureLoader, Vector2, WebGLRenderer,
} from 'three'
import { CARD_HEIGHT as HEIGHT, FOV, LANDING_FRAME, landing } from './landing'

/** Real project frames, in the order they travel along the stream. */
const FRAMES = [
  'stream/bara-hjem', 'stream/paw-c', 'stream/paw-hjem', 'stream/ho-login-c', 'stream/bet-hjem', 'stream/bara-c', 'stream/paw-butikk',
  'stream/bet-cal', 'stream/paw-m', 'stream/bara-park', 'stream/bet-c', 'stream/ho-hjem', 'stream/sb-a',
]

const GAP = 0.16
const RADIUS = 2.75
const PITCH = 1.95
/** Lower edge of the fixed menu in pixels */
const MENU = 68

const vertexShader = /* glsl */ `
  uniform float uS, uW, uTime, uUnroll, uEnergy, uIntro, uFlat, uSeed;
  varying vec2 vUv;
  varying float vFacing;
  varying float vDepth;

  mat3 turn(float a, float b) {
    float ca = cos(a), sa = sin(a), cb = cos(b), sb = sin(b);
    return mat3(ca, 0.0, -sa, 0.0, 1.0, 0.0, sa, 0.0, ca) * mat3(1.0, 0.0, 0.0, 0.0, cb, sb, 0.0, -sb, cb);
  }

  void main() {
    vUv = uv;
    float s = uS + position.x * uW;
    float r = ${RADIUS.toFixed(2)};
    float a = s / r;
    // Coiled: a rising helix. Unrolled: a gently waving strip.
    vec3 coil = vec3(sin(a) * r, a * ${(PITCH / (Math.PI * 2)).toFixed(4)}, cos(a) * r);
    vec3 strip = vec3(s, 0.16 * sin(s * 0.7 + uTime * 0.8), 0.35 * sin(s * 0.45 + uTime * 0.5)) * vec3(1.0, vec2(1.0 - uFlat));
    float t = smoothstep(0.0, 1.0, uUnroll);
    vec3 p = mix(coil, strip, t);
    float y = position.y * ${HEIGHT.toFixed(2)};
    // Cloth-like lift when the stream is pushed by scroll or cursor
    float lift = sin(s * 1.6 + uTime * 2.2) * uEnergy * (1.0 - uFlat);
    p += mix(vec3(sin(a), 0.0, cos(a)), vec3(0.0, 0.0, 1.0), t) * lift * (0.35 + uv.y);
    p.y += y;
    // Entrance: loose frames fly in from all around, one after another, and settle in the coil
    float e = clamp(uIntro * 1.55 - fract(uSeed * 0.618) * 0.55, 0.0, 1.0);
    e = 1.0 - pow(1.0 - e, 4.0);
    float around = uSeed * 2.4 + (1.0 - e) * 1.6;
    vec3 loose = vec3(cos(around) * 7.5, sin(uSeed * 4.1) * 4.6, sin(around) * 5.5);
    loose += turn(uSeed * 1.7 + (1.0 - e) * 2.2, sin(uSeed * 2.3) * 0.9) * vec3(position.x * uW, y, 0.0);
    p = mix(loose, p, e);
    vec3 n = normalize(mix(vec3(sin(a), 0.0, cos(a)), vec3(0.0, 0.0, 1.0), t));
    vFacing = (modelViewMatrix * vec4(n, 0.0)).z;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vDepth = -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`

const fragmentShader = /* glsl */ `
  uniform sampler2D uMap;
  uniform vec3 uInk;
  uniform vec2 uRes;
  uniform float uAspect, uAlpha, uUnroll, uPortrait, uCam, uEdge, uSide;
  varying vec2 vUv;
  varying float vFacing;
  varying float vDepth;

  void main() {
    vec2 q = abs(vUv - 0.5) * vec2(uAspect, 1.0) - vec2(uAspect, 1.0) * 0.5 + 0.05;
    float d = length(max(q, 0.0)) - 0.05;
    float mask = 1.0 - smoothstep(-fwidth(d), fwidth(d) * 0.5, d);
    if (mask < 0.01) discard;

    vec3 c = texture2D(uMap, vUv).rgb;
    float front = smoothstep(-0.15, 0.25, vFacing);
    c = mix(mix(uInk, c, 0.22) + vec3(0.02, 0.07, 0.16), c * (0.62 + 0.38 * abs(vFacing)), front);
    // Air between the viewer and the far side of the coil
    c = mix(c, uInk, clamp((vDepth - uCam) * 0.13, 0.0, 0.75) * (1.0 - uUnroll));
    // Keep the headline side in shadow
    vec2 sc = gl_FragCoord.xy / uRes;
    float land = smoothstep(uSide, uSide + 0.32, sc.x);
    float port = smoothstep(uEdge, uEdge + 0.26, sc.y);
    float shade = mix(mix(land, port, uPortrait), 1.0, uUnroll);
    c = mix(uInk, c, 0.1 + 0.9 * shade);
    // And the header readable
    c = mix(c, uInk, 0.8 * smoothstep(0.87, 0.95, sc.y) * (1.0 - uUnroll));
    gl_FragColor = vec4(c, mask * uAlpha);
  }
`

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

export interface FlowScene {
  setProgress: (p: number) => void
  setActive: (on: boolean) => void
  /** The page has taken over the landing frame */
  setHanded: (on: boolean) => void
  push: (velocity: number) => void
  destroy: () => void
}

export async function createFlowScene(canvas: HTMLCanvasElement, headline: HTMLElement | null, onReady: () => void): Promise<FlowScene> {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' })
  const ink = new Color().setRGB(8 / 255, 18 / 255, 40 / 255)
  const scene = new Scene()
  const camera = new PerspectiveCamera(FOV, 1, 0.1, 60)
  const group = new Group()
  scene.add(group)

  const loader = new TextureLoader()
  // The frame that fills the screen gets the sharp version where the screen is large
  const sharp = canvas.clientWidth >= 768
  const loaded = await Promise.all(
    FRAMES.map((name) => loader.loadAsync(`/frames/${sharp && name.endsWith(LANDING_FRAME) ? LANDING_FRAME : name}.webp`).catch(() => null as Texture | null)),
  )
  const textures = loaded.filter((t): t is Texture => t !== null)
  textures.forEach((t) => {
    t.minFilter = LinearMipmapLinearFilter
    t.magFilter = LinearFilter
    t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy())
  })

  const shared = {
    uTime: { value: 0 }, uUnroll: { value: 0 }, uEnergy: { value: 0 }, uIntro: { value: 0 }, uFlat: { value: 0 },
    uInk: { value: ink }, uRes: { value: new Vector2() }, uPortrait: { value: 0 }, uCam: { value: 9 }, uEdge: { value: 0.36 }, uSide: { value: 0.34 },
  }
  const geometry = new PlaneGeometry(1, 1, 28, 1)

  // Two laps of the set, so the coil always runs off both ends of the screen
  let cursor = 0
  const cards = [...textures, ...textures].map((map, i) => {
    const img = map.image as { width: number; height: number }
    const aspect = img.width / img.height
    const w = HEIGHT * aspect
    const at = cursor + w / 2
    cursor += w + GAP
    const material = new ShaderMaterial({
      vertexShader, fragmentShader, side: DoubleSide, transparent: true,
      uniforms: { ...shared, uMap: { value: map }, uS: { value: 0 }, uW: { value: w }, uSeed: { value: i + 1 }, uAspect: { value: aspect }, uAlpha: { value: 1 } },
    })
    const mesh = new Mesh(geometry, material)
    mesh.frustumCulled = false
    group.add(mesh)
    return { mesh, material, at, lands: loaded[0] !== null && map === loaded[0] }
  })
  const length = cursor
  const wrap = (s: number) => (((s % length) + length) % length) - length / 2

  let progress = 0
  let active = true
  let visible = true
  let energy = 0
  const lead = cards.filter((c) => c.lands)
  // Start with the landing frame about to pass the front of the coil
  let drift = length / 2 - (lead[0]?.at ?? 0) - 4.5
  let target: number | null = null
  let handed = false
  let landed = 4.3
  // Where the coil hangs in portrait: camera distance and height
  let far = 10.4
  let lift = 0
  let raf = 0
  let last = performance.now()
  let started = 0
  const pointer = new Vector2()
  const eased = new Vector2()

  const resize = () => {
    const w = canvas.clientWidth
    const h = canvas.clientHeight
    if (!w || !h) return
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, w < 768 ? 1.75 : 1.75))
    renderer.setSize(w, h, false)
    renderer.getDrawingBufferSize(shared.uRes.value)
    camera.aspect = w / h
    shared.uPortrait.value = w / h < 1 ? 1 : 0
    // Short phones and tablets: the text reaches further up the screen
    shared.uEdge.value = h < 740 ? 0.7 : 0.64
    far = w < h ? 13.5 : 10.4
    lift = 1.75
    if (w < 768 && w < h && headline) {
      // Phones: the coil gets exactly the space between the menu and the headline
      const top = headline.offsetTop
      far = Math.min(18, Math.max(13.5, (13.5 * 360) / (top - MENU)))
      lift = (0.5 - (MENU + top) / 2 / h) * 2 * far * Math.tan((FOV * Math.PI) / 360)
      shared.uEdge.value = 1 - top / h - 0.08
    }
    // A phone held sideways: the text reaches further across
    shared.uSide.value = h < 480 ? 0.52 : 0.34
    landed = landing(w, h).camera
    camera.updateProjectionMatrix()
  }

  const frame = (now: number) => {
    raf = requestAnimationFrame(frame)
    const dt = Math.min(0.05, (now - last) / 1000)
    last = now
    if (!active || !visible) return
    if (!started) started = now

    const u = progress
    // A page opened halfway down skips the entrance
    const intro = Math.max(Math.min(1, (now - started) / 2400), Math.min(1, u * 4))
    shared.uIntro.value = intro
    const settle = Math.pow(1 - intro, 3)
    shared.uTime.value += dt
    energy *= Math.pow(0.04, dt)
    shared.uEnergy.value += (Math.min(0.32, Math.abs(energy) * 0.32) - shared.uEnergy.value) * Math.min(1, dt * 6)
    eased.lerp(pointer, Math.min(1, dt * 3))

    // While the coil unrolls, scrolling takes over from time and steers the landing
    // frame to the exact middle, where the page picks it up
    const steer = smooth(0.12, 1, u)
    const flat = smooth(0.6, 1, u)
    if (steer === 0 || !lead.length) target = null
    else if (target === null) {
      target = lead.map((c) => drift - wrap(c.at + drift)).sort((a, b) => Math.abs(a - drift) - Math.abs(b - drift))[0]
    }
    drift += (dt * (0.42 + energy * 5) + settle * dt * 5) * (1 - steer)
    const travel = target === null ? drift : drift + (target - drift) * steer

    const portrait = shared.uPortrait.value === 1
    shared.uUnroll.value = u
    shared.uFlat.value = flat
    const k = 1 - u
    const loose = 1 - flat
    group.rotation.set(0.16 * k - eased.y * 0.14 * loose, eased.x * 0.24 * (k + 0.3) * loose, -0.36 * k)
    group.position.set(portrait ? 0.2 * k : 2.35 * k, portrait ? lift * k : 0.1 * k, 0)
    const cam = far + (landed - far) * u * u
    camera.position.set(0, 0, cam)
    shared.uCam.value = cam - RADIUS

    for (const card of cards) {
      const s = wrap(card.at + travel)
      card.material.uniforms.uS.value = s
      const edge = length / 2 - Math.abs(s)
      card.material.uniforms.uAlpha.value = Math.min(1, Math.max(0, (edge - 0.8) / 2)) * Math.min(1, intro * 5)
      card.mesh.renderOrder = Math.cos(s / RADIUS + group.rotation.y) * 100
      card.mesh.visible = !(handed && card.lands && Math.abs(s) < 0.5)
    }
    renderer.render(scene, camera)
  }

  const onPointer = (e: PointerEvent) => {
    const x = (e.clientX / window.innerWidth) * 2 - 1
    const y = -((e.clientY / window.innerHeight) * 2 - 1)
    energy += Math.min(0.12, Math.hypot(x - pointer.x, y - pointer.y) * 0.35)
    pointer.set(x, y)
  }
  const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting })
  const ro = new ResizeObserver(resize)
  io.observe(canvas)
  ro.observe(canvas)
  window.addEventListener('pointermove', onPointer, { passive: true })
  resize()
  raf = requestAnimationFrame(frame)
  onReady()

  return {
    setProgress: (p) => { progress = p },
    setActive: (on) => { active = on },
    setHanded: (on) => { handed = on },
    push: (v) => { energy = Math.max(-1.2, Math.min(1.2, energy + v)) },
    destroy: () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      ro.disconnect()
      window.removeEventListener('pointermove', onPointer)
      cards.forEach((c) => c.material.dispose())
      textures.forEach((t) => t.dispose())
      geometry.dispose()
      renderer.dispose()
    },
  }
}
