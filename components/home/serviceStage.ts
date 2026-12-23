import { AmbientLight, DirectionalLight, PCFSoftShadowMap, PerspectiveCamera, PMREMGenerator, Scene, WebGLRenderer } from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { disposeObjects, serviceObjects, type ObjectKey, type ServiceObject } from './serviceObjects'

/**
 * One renderer draws every service object and copies each into its tile's own
 * canvas, so the tiles scroll natively. Only tiles on screen are drawn.
 */
export function createServiceStage(canvases: HTMLCanvasElement[]) {
  const renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = PCFSoftShadowMap
  const pmrem = new PMREMGenerator(renderer)
  const env = pmrem.fromScene(new RoomEnvironment(), 0.04)
  const camera = new PerspectiveCamera(26, 1, 0.1, 40)
  camera.position.set(0, 0, 9)

  const listeners = new AbortController()
  const on = { signal: listeners.signal }
  const hovers = window.matchMedia('(hover: hover)').matches

  const build = (key: ObjectKey) => {
    const object = serviceObjects[key]()
    const scene = new Scene()
    scene.environment = env.texture
    scene.environmentIntensity = 0.42
    const light = new DirectionalLight(0xffffff, 1.9)
    light.position.set(-3.5, 5, 6)
    light.castShadow = true
    light.shadow.mapSize.set(1024, 1024)
    light.shadow.radius = 5
    light.shadow.normalBias = 0.03
    Object.assign(light.shadow.camera, { left: -3, right: 3, top: 3, bottom: -3, near: 1, far: 16 })
    scene.add(light, new AmbientLight(0xffffff, 0.35), object.group)
    return { object, scene }
  }

  const tiles = canvases.map((canvas) => {
    const tile = {
      canvas, ctx: canvas.getContext('2d')!, built: null as { object: ServiceObject; scene: Scene } | null,
      // A solo canvas is shown one at a time and comes alive when data-on is set
      solo: canvas.dataset.solo !== undefined,
      visible: canvas.dataset.solo !== undefined, target: 0, hover: 0, px: 0, py: 0, x: 0, y: 0, size: 0,
    }
    const area = canvas.closest<HTMLElement>('[data-tile]')
    if (!area || tile.solo) return tile
    area.addEventListener('pointerenter', () => { tile.target = 1 }, on)
    area.addEventListener('pointerleave', () => { tile.target = 0; tile.px = tile.py = 0 }, on)
    area.addEventListener('pointermove', (e) => {
      const r = area.getBoundingClientRect()
      tile.px = (e.clientX - r.left) / r.width - 0.5
      tile.py = (e.clientY - r.top) / r.height - 0.5
    }, on)
    return tile
  })

  let buffer = 0
  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio, 2)
    buffer = 0
    tiles.forEach((t) => {
      t.size = Math.round(t.canvas.clientWidth * dpr)
      t.canvas.width = t.canvas.height = t.size
      buffer = Math.max(buffer, t.size)
    })
    renderer.setSize(buffer, buffer, false)
    renderer.setScissorTest(true)
  }
  resize()

  let raf = 0
  let last = performance.now()
  let time = 0
  const frame = (now: number) => {
    raf = requestAnimationFrame(frame)
    const dt = Math.min(0.05, (now - last) / 1000)
    last = now
    if (!tiles.some((t) => t.visible)) return
    time += dt
    for (const t of tiles) {
      if (!t.visible || !t.size) continue
      if (t.solo) {
        t.target = t.canvas.dataset.on ? 1 : 0
        if (!t.target && t.hover < 0.02) { t.hover = 0; continue }
      }
      t.built ??= build(t.canvas.dataset.object as ObjectKey)
      const { object, scene } = t.built
      const k = Math.min(1, dt * 6)
      // Without a mouse, a tile comes alive while it passes the middle of the screen
      if (!hovers && !t.solo) {
        const r = t.canvas.getBoundingClientRect()
        t.target = Math.abs(r.top + r.height / 2 - window.innerHeight / 2) < window.innerHeight * 0.2 ? 1 : 0
      }
      t.hover += (t.target - t.hover) * k
      t.x += (t.px - t.x) * k
      t.y += (t.py - t.y) * k
      object.update(time, t.hover)
      object.group.rotation.y += t.x * 0.7
      object.group.rotation.x += t.y * 0.5
      renderer.setViewport(0, 0, t.size, t.size)
      renderer.setScissor(0, 0, t.size, t.size)
      renderer.clear()
      renderer.render(scene, camera)
      t.ctx.clearRect(0, 0, t.size, t.size)
      // WebGL counts from the bottom left, 2D from the top left
      t.ctx.drawImage(renderer.domElement, 0, buffer - t.size, t.size, t.size, 0, 0, t.size, t.size)
      if (!t.canvas.dataset.ready) t.canvas.dataset.ready = 'true'
    }
  }
  raf = requestAnimationFrame(frame)

  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    const tile = tiles.find((t) => t.canvas === e.target)
    if (tile) tile.visible = e.isIntersecting
  }), { rootMargin: '80px' })
  tiles.forEach((t) => { if (!t.solo) io.observe(t.canvas) })
  const ro = new ResizeObserver(resize)
  tiles.forEach((t) => ro.observe(t.canvas))

  return () => {
    cancelAnimationFrame(raf)
    listeners.abort()
    io.disconnect()
    ro.disconnect()
    disposeObjects(tiles.flatMap((t) => (t.built ? [t.built.object] : [])))
    env.dispose()
    pmrem.dispose()
    renderer.dispose()
  }
}
