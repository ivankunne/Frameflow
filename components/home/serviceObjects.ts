import {
  BufferGeometry, CylinderGeometry, ExtrudeGeometry, Group, LatheGeometry, Material, Mesh,
  MeshPhysicalMaterial, Shape, SphereGeometry, TorusGeometry, Path, Vector2,
} from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

/**
 * One small object per service, built in code so nothing has to be downloaded.
 * `hover` runs 0 to 1 and is what the object does when someone points at it.
 */
export type ServiceObject = { group: Group; update: (time: number, hover: number) => void }

const C = {
  white: 0xffffff, ink: 0x0b1a3a, blue: 0x1b5cd6, coral: 0xff6a45, butter: 0xffcb4d, mint: 0x86d9ae, lavender: 0xb9a2f5, grey: 0xdfe5f0,
}
type Tone = keyof typeof C

const cache = new Map<string, MeshPhysicalMaterial>()
const paint = (tone: Tone, roughness = 0.42) => {
  const key = `${tone}${roughness}`
  let m = cache.get(key)
  if (!m) {
    m = new MeshPhysicalMaterial({ color: C[tone], roughness, clearcoat: 0.5, clearcoatRoughness: 0.35 })
    cache.set(key, m)
  }
  return m
}

const add = (parent: Group, geometry: BufferGeometry, material: Material, x = 0, y = 0, z = 0) => {
  const mesh = new Mesh(geometry, material)
  mesh.position.set(x, y, z)
  mesh.castShadow = true
  mesh.receiveShadow = true
  parent.add(mesh)
  return mesh
}
const box = (w: number, h: number, d: number, r = 0.08) => new RoundedBoxGeometry(w, h, d, 5, Math.min(r, w / 2.01, h / 2.01, d / 2.01))
/** Cylinder facing the viewer */
const disc = (r: number, d: number, r2 = r) => new CylinderGeometry(r, r2, d, 56).rotateX(Math.PI / 2)
const extrude = (shape: Shape, depth: number, bevel = 0.06) =>
  new ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 5, curveSegments: 28 }).center()
const mix = (a: number, b: number, t: number) => a + (b - a) * t

function roundedShape(w: number, h: number, r: number) {
  const s = new Shape()
  s.moveTo(-w / 2 + r, -h / 2).lineTo(w / 2 - r, -h / 2).quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r)
    .lineTo(w / 2, h / 2 - r).quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2)
    .lineTo(-w / 2 + r, h / 2).quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r)
    .lineTo(-w / 2, -h / 2 + r).quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2)
  return s
}
function heartShape(s: number) {
  const h = new Shape()
  h.moveTo(0, -0.9 * s).bezierCurveTo(-1.5 * s, 0.05 * s, -0.95 * s, 1.05 * s, 0, 0.42 * s)
    .bezierCurveTo(0.95 * s, 1.05 * s, 1.5 * s, 0.05 * s, 0, -0.9 * s)
  return h
}

/** A page coming together: the parts lift off the browser window */
function webdesign(): ServiceObject {
  const group = new Group()
  add(group, box(3.5, 2.5, 0.16, 0.14), paint('white'))
  add(group, box(3.5, 0.36, 0.2, 0.1), paint('ink'), 0, 1.07, 0.02)
  ;(['coral', 'butter', 'mint'] as const).forEach((c, i) => add(group, disc(0.07, 0.06), paint(c), -1.52 + i * 0.22, 1.07, 0.14))
  const parts: [Mesh, number, number][] = [
    [add(group, box(1.55, 0.95, 0.18), paint('coral'), -0.8, 0.25), 0.18, 0.75],
    [add(group, box(1.3, 0.2, 0.14, 0.07), paint('ink'), 0.88, 0.55), 0.14, 0.5],
    [add(group, box(1.0, 0.14, 0.12, 0.06), paint('grey'), 0.73, 0.26), 0.13, 0.35],
    [add(group, box(0.74, 0.28, 0.2, 0.13), paint('blue'), 0.6, -0.07), 0.2, 0.95],
    [add(group, box(0.95, 0.62, 0.16), paint('butter'), -1.1, -0.76), 0.15, 0.45],
    [add(group, box(0.95, 0.62, 0.16), paint('lavender'), 0, -0.76), 0.15, 0.7],
    [add(group, box(0.95, 0.62, 0.16), paint('mint'), 1.1, -0.76), 0.15, 0.55],
  ]
  group.scale.setScalar(1)
  return {
    group,
    update: (t, h) => {
      parts.forEach(([m, rest, out], i) => { m.position.z = rest + mix(0.1 + 0.05 * Math.sin(t * 1.3 + i), out, h) })
      group.rotation.set(0.28, -0.5 + 0.08 * Math.sin(t * 0.6) + h * 0.14, 0.06)
    },
  }
}

/** The result that climbs to the top while the magnifier looks on */
function seo(): ServiceObject {
  const group = new Group()
  const rows = (['grey', 'grey', 'coral'] as const).map((tone, i) => {
    const row = new Group()
    add(row, box(2.9, 0.62, 0.22, 0.16), paint(tone === 'coral' ? 'coral' : 'white'))
    add(row, disc(0.16, 0.1), paint(tone === 'coral' ? 'white' : 'grey'), -1.1, 0, 0.14)
    add(row, box(1.15, 0.12, 0.08, 0.05), paint(tone === 'coral' ? 'white' : 'ink'), -0.15, 0.09, 0.13)
    add(row, box(0.8, 0.08, 0.06, 0.03), paint(tone === 'coral' ? 'butter' : 'grey'), -0.32, -0.12, 0.13)
    row.position.y = 0.85 - i * 0.82
    group.add(row)
    return row
  })
  const glass = new Group()
  add(glass, new TorusGeometry(0.62, 0.12, 24, 64), paint('ink'))
  add(glass, new CylinderGeometry(0.12, 0.15, 1.05, 32), paint('blue'), 0, -1.22)
  glass.rotation.z = 0.7
  group.add(glass)
  return {
    group,
    update: (t, h) => {
      const climb = h * h * (3 - 2 * h)
      rows[2].position.y = mix(-0.79, 0.85, climb)
      rows[2].position.z = mix(0.12, 0.3, climb) + Math.sin(climb * Math.PI) * 0.7
      rows[0].position.y = mix(0.85, 0.03, climb)
      rows[1].position.y = mix(0.03, -0.79, climb)
      glass.position.set(0.95, mix(-0.62, 0.72, climb) + 0.06 * Math.sin(t * 1.4), 0.85)
      group.rotation.set(0.14, 0.42 + 0.07 * Math.sin(t * 0.7), -0.05)
      group.position.set(-0.22, 0.12, 0)
      group.scale.setScalar(0.84)
    },
  }
}

/** Swatch cards that fan out */
function branding(): ServiceObject {
  const group = new Group()
  const cards = (['ink', 'blue', 'mint', 'butter', 'coral'] as const).map((tone, i) => {
    const pivot = new Group()
    const card = new Group()
    add(card, box(1.1, 2.7, 0.09, 0.045), paint('white'))
    add(card, box(0.94, 1.9, 0.05, 0.02), paint(tone), 0, 0.3, 0.05)
    add(card, box(0.5, 0.09, 0.03, 0.015), paint('ink'), -0.2, -0.86, 0.05)
    card.position.y = 1.15
    pivot.add(card)
    pivot.position.set(0, -1.35, i * 0.12 - 0.24)
    group.add(pivot)
    return pivot
  })
  add(group, disc(0.12, 0.85), paint('ink'), 0, -1.35, 0.05)
  return {
    group,
    update: (t, h) => {
      const spread = mix(0.23, 0.42, h) + 0.012 * Math.sin(t * 1.2)
      cards.forEach((c, i) => { c.rotation.z = (2 - i) * spread })
      group.rotation.set(-0.1, -0.35 + 0.08 * Math.sin(t * 0.6), 0)
      group.position.y = -0.1
      group.scale.setScalar(mix(0.95, 0.88, h))
    },
  }
}

/** A camera whose lens zooms */
function foto(): ServiceObject {
  const group = new Group()
  add(group, box(3, 1.9, 0.95, 0.24), paint('butter'))
  add(group, box(3.02, 0.5, 0.97, 0.18), paint('white'), 0, 0.72)
  add(group, box(0.95, 0.42, 0.7, 0.14), paint('white'), 0, 1.08)
  add(group, new CylinderGeometry(0.2, 0.2, 0.2, 40), paint('coral'), -1.02, 1.04)
  const flash = add(group, box(0.5, 0.22, 0.08, 0.04), paint('grey', 0.15), 1.05, 0.72, 0.49)
  const rings = [
    add(group, disc(0.86, 0.3), paint('ink'), 0, -0.12, 0.55),
    add(group, disc(0.74, 0.4), paint('blue'), 0, -0.12, 0.72),
    add(group, disc(0.62, 0.4), paint('ink'), 0, -0.12, 0.95),
  ]
  const lens = add(group, new SphereGeometry(0.62, 48, 24, 0, Math.PI * 2, 0, 0.75).rotateX(Math.PI / 2), paint('blue', 0.06), 0, -0.12, 0.72)
  const glint = add(group, disc(0.09, 0.02), paint('white'), -0.17, 0.08, 1.3)
  return {
    group,
    update: (t, h) => {
      const zoom = h * 0.55 + 0.03 * Math.sin(t * 1.6)
      rings[1].position.z = 0.72 + zoom * 0.5
      rings[2].position.z = 0.95 + zoom
      lens.position.z = 0.72 + zoom
      glint.position.z = 1.32 + zoom
      flash.scale.setScalar(1 + 0.25 * Math.max(0, Math.sin(h * Math.PI)))
      group.rotation.set(0.2, -0.52 + 0.1 * Math.sin(t * 0.6), 0.05)
      group.scale.setScalar(0.96)
    },
  }
}

/** A message that gets a heart */
function sosiale(): ServiceObject {
  const group = new Group()
  const bubble = (w: number, h: number, tone: Tone, flip: number) => {
    const g = new Group()
    add(g, extrude(roundedShape(w, h, 0.42), 0.26, 0.07), paint(tone))
    const tail = new Shape()
    tail.moveTo(-0.24, 0.1).lineTo(0.28, 0.1).lineTo(-0.3 * flip, -0.46).closePath()
    add(g, extrude(tail, 0.2, 0.05), paint(tone), -w * 0.26 * flip, -h / 2 - 0.12)
    group.add(g)
    return g
  }
  const back = bubble(1.9, 1.15, 'butter', -1)
  ;[-0.45, 0, 0.45].forEach((x) => add(back, new SphereGeometry(0.13, 32, 20), paint('ink'), x, 0, 0.22))
  const front = bubble(2.35, 1.65, 'white', 1)
  const heart = add(front, extrude(heartShape(0.62), 0.24, 0.09), paint('coral', 0.28), 0, 0.02, 0.4)
  const minis = [0, 1, 2].map((i) => add(group, extrude(heartShape(0.2), 0.1, 0.04), paint(i === 1 ? 'white' : 'blue', 0.3)))
  return {
    group,
    update: (t, h) => {
      back.position.set(0.78, 1.02 + 0.05 * Math.sin(t * 1.1), -0.5)
      front.position.set(-0.32, -0.42 + 0.05 * Math.sin(t * 1.1 + 1.6), 0.1)
      heart.scale.setScalar(1 + 0.05 * Math.sin(t * 3) + h * 0.22 * (1 + 0.35 * Math.sin(t * 9)))
      minis.forEach((m, i) => {
        const p = (t * 0.55 + i / 3) % 1
        m.position.set(1.05 + 0.25 * Math.sin(p * 7 + i * 2), mix(-1, 1.5, p), 0.75)
        m.scale.setScalar(Math.max(0.001, h * Math.sin(p * Math.PI) * 1.2))
      })
      group.rotation.set(0.1, 0.36 + 0.08 * Math.sin(t * 0.6), 0)
      group.scale.setScalar(0.95)
    },
  }
}

/** A megaphone sending out rings */
function markedsforing(): ServiceObject {
  const group = new Group()
  const horn = new Group()
  const profile = [[0.34, 0], [0.4, 0.5], [0.62, 1.1], [1.02, 1.6], [1.16, 1.72], [1.16, 1.82], [1.02, 1.8], [0.55, 1.15], [0.3, 0.6], [0.02, 0.5]]
  add(horn, new LatheGeometry(profile.map(([x, y]) => new Vector2(x, y)), 64), paint('white'))
  ;(horn.children[0] as Mesh<LatheGeometry, MeshPhysicalMaterial>).material.side = 2
  add(horn, new TorusGeometry(1.12, 0.09, 20, 64).rotateX(Math.PI / 2), paint('coral'), 0, 1.78)
  add(horn, new CylinderGeometry(0.46, 0.46, 0.85, 48), paint('coral'), 0, -0.3)
  add(horn, new SphereGeometry(0.46, 40, 20, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), paint('ink'), 0, -0.72)
  add(horn, new SphereGeometry(0.24, 32, 20), paint('butter'), 0, 0.95)
  const grip = add(horn, box(0.36, 1.0, 0.36, 0.15), paint('ink'), 0.72, -0.35)
  grip.rotation.z = 0.25 + Math.PI / 2
  horn.rotation.z = -1.05
  horn.position.set(-0.75, -0.42, 0)
  group.add(horn)
  const rings = [0, 1, 2].map((i) => add(horn, new TorusGeometry(1, 0.055, 14, 72).rotateX(Math.PI / 2), paint(i === 1 ? 'butter' : 'blue')))
  return {
    group,
    update: (t, h) => {
      rings.forEach((r, i) => {
        const p = (t * mix(0.16, 0.5, h) + i / 3) % 1
        r.position.y = 1.95 + p * 1.25
        r.scale.setScalar(0.85 + p * 0.45)
        const thick = Math.sin(p * Math.PI)
        r.scale.multiplyScalar(thick > 0.05 ? 1 : 0.001)
      })
      horn.rotation.z = -1.05 + 0.03 * Math.sin(t * mix(1.5, 14, h)) * (0.6 + h)
      group.rotation.set(0.22, -0.42 + 0.08 * Math.sin(t * 0.6), 0)
      group.position.x = -0.3
      group.scale.setScalar(0.72)
    },
  }
}

/** Icons popping out of a phone */
function app(): ServiceObject {
  const group = new Group()
  add(group, box(1.75, 3.3, 0.24, 0.12), paint('ink', 0.3))
  add(group, box(1.55, 3.08, 0.06, 0.03), paint('white'), 0, 0, 0.12)
  add(group, box(0.5, 0.11, 0.05, 0.025), paint('ink'), 0, 1.38, 0.16)
  const tones: Tone[] = ['coral', 'blue', 'butter', 'mint', 'lavender', 'coral']
  const icons = tones.map((tone, i) => add(group, box(0.6, 0.6, 0.2, 0.1), paint(tone), (i % 2 ? 1 : -1) * 0.36, 0.86 - Math.floor(i / 2) * 0.73, 0.26))
  const dock = add(group, box(1.3, 0.34, 0.12, 0.06), paint('grey'), 0, -1.24, 0.18)
  return {
    group,
    update: (t, h) => {
      icons.forEach((m, i) => {
        const side = i % 2 ? 1 : -1
        m.position.z = 0.26 + mix(0.06 + 0.04 * Math.sin(t * 1.5 + i * 1.3), 0.75 + 0.18 * Math.sin(t * 1.7 + i), h)
        m.position.x = side * mix(0.36, 0.62, h)
        m.rotation.set(0, 0, h * side * 0.18)
      })
      dock.position.z = 0.18 + h * 0.2
      group.rotation.set(0.16, -0.5 + 0.09 * Math.sin(t * 0.6), 0.1)
      group.scale.setScalar(0.93)
    },
  }
}

function gearGeometry(r: number, teeth: number, depth: number) {
  const s = new Shape()
  const step = (Math.PI * 2) / teeth
  for (let i = 0; i < teeth; i++) {
    const a = i * step
    ;[[r, 0], [r, 0.22], [r * 1.0 + 0.22, 0.32], [r * 1.0 + 0.22, 0.68], [r, 0.78]].forEach(([rad, f], j) => {
      const x = Math.cos(a + f * step) * rad
      const y = Math.sin(a + f * step) * rad
      if (i === 0 && j === 0) s.moveTo(x, y)
      else s.lineTo(x, y)
    })
  }
  s.closePath()
  const hole = new Path()
  hole.absarc(0, 0, r * 0.42, 0, Math.PI * 2, true)
  s.holes.push(hole)
  return extrude(s, depth, 0.04)
}

/** Meshing gears: the work that runs by itself */
function ai(): ServiceObject {
  const group = new Group()
  const big = add(group, gearGeometry(0.98, 12, 0.36), paint('coral'), -0.62, 0.42, 0)
  const small = add(group, gearGeometry(0.6, 8, 0.36), paint('butter'), 1.08, -0.42, 0)
  const third = add(group, gearGeometry(0.6, 8, 0.36), paint('lavender'), -0.52, -1.42, 0)
  add(group, disc(0.26, 0.66), paint('white'), -0.62, 0.42, 0)
  add(group, disc(0.16, 0.66), paint('white'), 1.08, -0.42, 0)
  add(group, disc(0.16, 0.66), paint('white'), -0.52, -1.42, 0)
  let angle = 0
  let last = 0
  return {
    group,
    update: (t, h) => {
      angle += Math.min(0.1, Math.max(0, t - last)) * mix(0.35, 1.9, h)
      last = t
      big.rotation.z = angle
      small.rotation.z = -angle * 1.5 + 0.17
      third.rotation.z = -angle * 1.5 + 0.35
      group.rotation.set(0.12, -0.45 + 0.08 * Math.sin(t * 0.6), 0)
      group.position.set(-0.1, 0.36, 0)
      group.scale.setScalar(0.98)
    },
  }
}

export const serviceObjects = { webdesign, seo, branding, foto, sosiale, markedsforing, app, ai }
export type ServiceKey = keyof typeof serviceObjects

export function disposeObjects(objects: ServiceObject[]) {
  objects.forEach(({ group }) => group.traverse((o) => { if (o instanceof Mesh) o.geometry.dispose() }))
  cache.forEach((m) => m.dispose())
  cache.clear()
}
