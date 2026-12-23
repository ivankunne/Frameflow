import {
  Color, DoubleSide, Group, LinearFilter, LinearMipmapLinearFilter, Mesh, PerspectiveCamera,
  PlaneGeometry, Scene, ShaderMaterial, Texture, TextureLoader, Vector2, WebGLRenderer,
} from 'three'

/** Real project frames, in the order they travel along the stream. */
const FRAMES = [
  'stream/bara-hjem', 'stream/paw-c', 'stream/paw-hjem', 'stream/ho-login-c', 'stream/bet-hjem', 'stream/bara-c', 'stream/paw-butikk',
  'stream/bet-cal', 'stream/paw-m', 'stream/bara-park', 'stream/bet-c', 'stream/ho-hjem', 'stream/sb-a',
]

const HEIGHT = 1.55
const GAP = 0.16
const RADIUS = 2.75
const PITCH = 1.95

const vertexShader = /* glsl */ `
  uniform float uS, uW, uTime, uUnroll, uEnergy, uIntro;
  varying vec2 vUv;
  varying float vFacing;
  varying float vDepth;

  void main() {
    vUv = uv;
    float s = uS + position.x * uW;
    float r = ${RADIUS.toFixed(2)};
    float a = s / r;
    // Coiled: a rising helix. Unrolled: a gently waving strip.
    vec3 coil = vec3(sin(a) * r, a * ${(PITCH / (Math.PI * 2)).toFixed(4)}, cos(a) * r);
    vec3 strip = vec3(s, 0.16 * sin(s * 0.7 + uTime * 0.8), 0.35 * sin(s * 0.45 + uTime * 0.5));
    float t = smoothstep(0.0, 1.0, uUnroll);
    vec3 p = mix(coil, strip, t);
    float y = position.y * ${HEIGHT.toFixed(2)};
    // Cloth-like lift when the stream is pushed by scroll or cursor
    float lift = sin(s * 1.6 + uTime * 2.2) * uEnergy;
    p += mix(vec3(sin(a), 0.0, cos(a)), vec3(0.0, 0.0, 1.0), t) * lift * (0.35 + uv.y);
    p.y += y + (1.0 - uIntro) * (-5.0 - 2.0 * sin(s));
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
  uniform float uAspect, uAlpha, uUnroll, uPortrait, uCam, uEdge;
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
    float land = smoothstep(0.34, 0.66, sc.x);
    float port = smoothstep(uEdge, uEdge + 0.26, sc.y);
    float shade = mix(mix(land, port, uPortrait), 1.0, uUnroll);
    c = mix(uInk, c, 0.1 + 0.9 * shade);
    // And the header readable
    c = mix(c, uInk, 0.8 * smoothstep(0.87, 0.95, sc.y) * (1.0 - uUnroll));
    gl_FragColor = vec4(c, mask * uAlpha);
  }
`

export interface FlowScene {
  setProgress: (p: number) => void
  setActive: (on: boolean) => void
  push: (velocity: number) => void
  destroy: () => void
}

export async function createFlowScene(canvas: HTMLCanvasElement, onReady: () => void): Promise<FlowScene> {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' })
  const ink = new Color().setRGB(8 / 255, 18 / 255, 40 / 255)
  const scene = new Scene()
  const camera = new PerspectiveCamera(35, 1, 0.1, 60)
  const group = new Group()
  scene.add(group)

  const loader = new TextureLoader()
  const loaded = await Promise.all(
    FRAMES.map((name) => loader.loadAsync(`/frames/${name}.webp`).catch(() => null as Texture | null)),
  )
  const textures = loaded.filter((t): t is Texture => t !== null)
  textures.forEach((t) => {
    t.minFilter = LinearMipmapLinearFilter
    t.magFilter = LinearFilter
    t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy())
  })

  const shared = {
    uTime: { value: 0 }, uUnroll: { value: 0 }, uEnergy: { value: 0 }, uIntro: { value: 0 },
    uInk: { value: ink }, uRes: { value: new Vector2() }, uPortrait: { value: 0 }, uCam: { value: 9 }, uEdge: { value: 0.36 },
  }
  const geometry = new PlaneGeometry(1, 1, 28, 1)

  // Two laps of the set, so the coil always runs off both ends of the screen
  let cursor = 0
  const cards = [...textures, ...textures].map((map) => {
    const img = map.image as { width: number; height: number }
    const aspect = img.width / img.height
    const w = HEIGHT * aspect
    const at = cursor + w / 2
    cursor += w + GAP
    const material = new ShaderMaterial({
      vertexShader, fragmentShader, side: DoubleSide, transparent: true,
      uniforms: { ...shared, uMap: { value: map }, uS: { value: 0 }, uW: { value: w }, uAspect: { value: aspect }, uAlpha: { value: 1 } },
    })
    const mesh = new Mesh(geometry, material)
    mesh.frustumCulled = false
    group.add(mesh)
    return { mesh, material, at }
  })
  const length = cursor

  let progress = 0
  let active = true
  let visible = true
  let energy = 0
  let drift = 0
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
    shared.uEdge.value = h < 740 ? 0.7 : w >= 768 ? 0.64 : 0.36
    camera.updateProjectionMatrix()
  }

  const frame = (now: number) => {
    raf = requestAnimationFrame(frame)
    const dt = Math.min(0.05, (now - last) / 1000)
    last = now
    if (!active || !visible) return
    if (!started) started = now

    const intro = Math.min(1, (now - started) / 1900)
    shared.uIntro.value = 1 - Math.pow(1 - intro, 4)
    shared.uTime.value += dt
    energy *= Math.pow(0.04, dt)
    shared.uEnergy.value += (Math.min(0.32, Math.abs(energy) * 0.32) - shared.uEnergy.value) * Math.min(1, dt * 6)
    drift += dt * (0.42 + energy * 5) + (1 - shared.uIntro.value) * dt * 7
    eased.lerp(pointer, Math.min(1, dt * 3))

    const u = progress
    const portrait = shared.uPortrait.value === 1
    shared.uUnroll.value = u
    const k = 1 - u
    group.rotation.set(0.16 * k - eased.y * 0.14, eased.x * 0.24 * (k + 0.3), -0.36 * k)
    group.position.set(portrait ? 0.2 * k : 2.35 * k, portrait ? 1.75 * k : 0.1 * k, 0)
    const cam = (portrait ? 13.5 : 10.4) + (4.3 - (portrait ? 13.5 : 10.4)) * u * u
    camera.position.set(0, 0, cam)
    shared.uCam.value = cam - RADIUS

    for (const card of cards) {
      const s = ((((card.at + drift) % length) + length) % length) - length / 2
      card.material.uniforms.uS.value = s
      const edge = length / 2 - Math.abs(s)
      card.material.uniforms.uAlpha.value = Math.min(1, Math.max(0, (edge - 0.8) / 2))
      card.mesh.renderOrder = Math.cos(s / RADIUS + group.rotation.y) * 100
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
