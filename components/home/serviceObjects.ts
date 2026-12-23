import {
  BufferGeometry, ConeGeometry, CylinderGeometry, ExtrudeGeometry, Group, LatheGeometry, Material, Mesh,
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

/** Four-point star */
function starShape(r: number) {
  const s = new Shape()
  const q = r * 0.16
  s.moveTo(0, r).quadraticCurveTo(q, q, r, 0).quadraticCurveTo(q, -q, 0, -r).quadraticCurveTo(-q, -q, -r, 0).quadraticCurveTo(-q, q, 0, r)
  return s
}

/** The answer from an AI search: a speech bubble with a star */
function aiseo(): ServiceObject {
  const group = new Group()
  add(group, extrude(roundedShape(3, 2.1, 0.5), 0.3, 0.08), paint('white'), 0, 0.2)
  const tail = new Shape()
  tail.moveTo(-0.3, 0.1).lineTo(0.35, 0.1).lineTo(-0.4, -0.55).closePath()
  add(group, extrude(tail, 0.24, 0.05), paint('white'), -0.75, -1.05)
  const big = add(group, extrude(starShape(0.82), 0.22, 0.05), paint('coral', 0.3), -0.35, 0.2, 0.45)
  const minis = [add(group, extrude(starShape(0.4), 0.16, 0.04), paint('butter', 0.3), 0.75, 0.62, 0.42), add(group, extrude(starShape(0.28), 0.14, 0.03), paint('blue', 0.3), 0.72, -0.28, 0.42)]
  return {
    group,
    update: (t, h) => {
      big.rotation.y = Math.sin(t * 0.9) * 0.35 + h * 3.14
      big.position.z = 0.45 + h * 0.4
      minis.forEach((m, i) => { m.scale.setScalar(1 + 0.18 * Math.sin(t * 2.4 + i * 2) + h * 0.35); m.position.z = 0.42 + h * 0.5 })
      group.rotation.set(0.14, -0.38 + 0.08 * Math.sin(t * 0.6), 0.04)
    },
  }
}

/** A shop front. Each industry hangs its own sign above the awning. */
const shop = (awningTone: Tone, plate: Tone, symbol: (sign: Group) => void) => (): ServiceObject => {
  const group = new Group()
  add(group, box(3, 2, 1.3, 0.1), paint('white'), 0, -0.35)
  add(group, box(3.4, 0.2, 1.7, 0.08), paint('ink'), 0, -1.42)
  add(group, box(1.35, 1.0, 0.12, 0.05), paint('blue', 0.12), 0.62, -0.42, 0.65)
  add(group, box(1.5, 0.14, 0.3, 0.05), paint('butter'), 0.62, -0.99, 0.7)
  const door = new Group()
  add(door, box(0.8, 1.35, 0.1, 0.05), paint(awningTone), 0.4, 0)
  add(door, new SphereGeometry(0.06, 20, 14), paint('butter'), 0.66, 0, 0.09)
  door.position.set(-1.22, -0.65, 0.68)
  group.add(door)
  const awning = new Group()
  for (let i = 0; i < 7; i++) add(awning, box(0.47, 0.14, 1.0, 0.06), paint(i % 2 ? 'white' : awningTone), -1.41 + i * 0.47, 0, 0.45)
  awning.position.set(0, 0.68, 0.5)
  group.add(awning)
  const sign = new Group()
  add(sign, disc(0.82, 0.2), paint(plate))
  const icon = new Group()
  symbol(icon)
  icon.position.z = 0.16
  sign.add(icon)
  sign.position.set(0, 1.42, 0.5)
  group.add(sign)
  return {
    group,
    update: (t, h) => {
      door.rotation.y = -h * 1.15
      awning.rotation.x = 0.5 + 0.04 * Math.sin(t * 1.5) - h * 0.22
      sign.rotation.set(0, 0.35 + 0.1 * Math.sin(t * 1.1) + h * 0.15 * Math.sin(t * 5), 0.03 * Math.sin(t * 1.7))
      sign.scale.setScalar(1 + h * 0.14)
      group.rotation.set(0.2, -0.5 + 0.08 * Math.sin(t * 0.6), 0)
      group.position.y = -0.18
      group.scale.setScalar(0.81)
    },
  }
}

const poly = (points: [number, number][]) => {
  const s = new Shape()
  points.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y)))
  return s
}
const ring = (r: number, tube: number) => new TorusGeometry(r, tube, 18, 48)

const shops = {
  butikk: shop('coral', 'white', (g) => {
    add(g, extrude(heartShape(0.42), 0.1, 0.03), paint('coral'))
  }),
  'butikk-tannlege': shop('blue', 'blue', (g) => {
    const s = new Shape()
    s.moveTo(0, 0.34).bezierCurveTo(0.2, 0.52, 0.52, 0.44, 0.46, 0.08).bezierCurveTo(0.42, -0.14, 0.36, -0.5, 0.22, -0.5)
      .bezierCurveTo(0.1, -0.5, 0.14, -0.14, 0, -0.14).bezierCurveTo(-0.14, -0.14, -0.1, -0.5, -0.22, -0.5)
      .bezierCurveTo(-0.36, -0.5, -0.42, -0.14, -0.46, 0.08).bezierCurveTo(-0.52, 0.44, -0.2, 0.52, 0, 0.34)
    add(g, extrude(s, 0.14, 0.05), paint('white', 0.2))
  }),
  'butikk-eiendomsmegler': shop('blue', 'butter', (g) => {
    add(g, box(0.66, 0.5, 0.18, 0.04), paint('white'), 0, -0.16)
    add(g, extrude(poly([[-0.52, 0], [0.52, 0], [0, 0.44]]), 0.2, 0.03), paint('coral'), 0, 0.28, 0.02)
    add(g, box(0.18, 0.3, 0.08, 0.03), paint('ink'), 0, -0.26, 0.09)
  }),
  'butikk-advokat': shop('ink', 'butter', (g) => {
    add(g, box(0.09, 0.9, 0.09, 0.04), paint('ink'), 0, 0)
    add(g, box(0.5, 0.1, 0.14, 0.04), paint('ink'), 0, -0.46)
    add(g, box(1.02, 0.09, 0.09, 0.04), paint('ink'), 0, 0.32).rotation.z = 0.12
    ;[[-0.46, 0], [0.46, 0.11]].forEach(([x, y]) => {
      add(g, box(0.03, 0.3, 0.03, 0.01), paint('ink'), x, y + 0.12)
      add(g, disc(0.2, 0.1), paint('coral'), x, y - 0.1).scale.y = 0.55
    })
  }),
  'butikk-restaurant': shop('mint', 'white', (g) => {
    add(g, box(0.1, 0.92, 0.08, 0.04), paint('ink'), -0.26, -0.02)
    add(g, box(0.36, 0.1, 0.08, 0.04), paint('ink'), -0.26, 0.12)
    ;[-0.13, 0, 0.13].forEach((x) => add(g, box(0.07, 0.36, 0.08, 0.03), paint('ink'), -0.26 + x, 0.3))
    add(g, box(0.1, 0.46, 0.08, 0.04), paint('coral'), 0.26, -0.26)
    add(g, box(0.17, 0.56, 0.06, 0.03), paint('ink'), 0.29, 0.22)
  }),
  'butikk-frisor': shop('coral', 'butter', (g) => {
    ;[1, -1].forEach((side) => {
      const half = new Group()
      add(half, box(0.1, 0.72, 0.07, 0.03), paint('ink'), 0, 0.24)
      add(half, ring(0.17, 0.055), paint('coral'), side * 0.08, -0.34)
      half.rotation.z = side * 0.38
      half.position.z = side * 0.04
      g.add(half)
    })
    add(g, disc(0.06, 0.2), paint('white'))
  }),
  'butikk-fysioterapeut': shop('blue', 'white', (g) => {
    // Someone stretching (a red cross would be a protected emblem)
    const limb = (x: number, y: number, length: number, angle: number, tone: Tone = 'coral') => { add(g, box(0.15, length, 0.15, 0.07), paint(tone), x, y).rotation.z = angle }
    add(g, new SphereGeometry(0.15, 28, 20), paint('coral'), 0.12, 0.42)
    limb(-0.02, 0.06, 0.52, -0.2)
    limb(0.3, 0.2, 0.5, -1.15)
    limb(-0.26, 0.3, 0.46, 1.1)
    limb(-0.26, -0.32, 0.52, -0.75, 'ink')
    limb(0.14, -0.34, 0.5, 0.75, 'ink')
  }),
  'butikk-handverker': shop('blue', 'butter', (g) => {
    const hammer = new Group()
    add(hammer, box(0.13, 0.95, 0.12, 0.05), paint('coral'), 0, -0.1)
    add(hammer, box(0.62, 0.24, 0.22, 0.05), paint('ink'), 0.02, 0.36)
    hammer.rotation.z = -0.6
    g.add(hammer)
  }),
  'butikk-regnskapsforer': shop('blue', 'white', (g) => {
    ;([['coral', 0.3], ['lavender', 0.52], ['blue', 0.8]] as [Tone, number][]).forEach(([tone, h], i) =>
      add(g, box(0.22, h, 0.18, 0.05), paint(tone), -0.32 + i * 0.32, -0.4 + h / 2))
  }),
  'butikk-treningssenter': shop('coral', 'ink', (g) => {
    const bar = new Group()
    add(bar, box(1.1, 0.1, 0.1, 0.04), paint('white'))
    ;[[0.3, 0.56], [0.46, 0.38]].forEach(([x, h]) => [1, -1].forEach((s) => add(bar, box(0.13, h, 0.3, 0.05), paint('coral'), s * x)))
    bar.rotation.z = 0.35
    g.add(bar)
  }),
  'butikk-bilverksted': shop('coral', 'white', (g) => {
    add(g, box(1.06, 0.26, 0.22, 0.09), paint('blue'), 0, -0.06)
    add(g, box(0.6, 0.28, 0.2, 0.09), paint('blue'), -0.04, 0.16)
    add(g, box(0.46, 0.15, 0.1, 0.03), paint('white'), -0.04, 0.17, 0.08)
    ;[-0.3, 0.3].forEach((x) => { add(g, disc(0.15, 0.14), paint('ink'), x, -0.2, 0.1); add(g, disc(0.06, 0.18), paint('white'), x, -0.2, 0.1) })
  }),
  'butikk-veterinaer': shop('blue', 'butter', (g) => {
    add(g, new SphereGeometry(0.28, 32, 24), paint('ink'), 0, -0.17).scale.set(1.15, 0.9, 0.5)
    ;[[-0.4, 0.08], [-0.15, 0.32], [0.15, 0.32], [0.4, 0.08]].forEach(([x, y]) => { add(g, new SphereGeometry(0.13, 24, 18), paint('ink'), x, y).scale.set(0.9, 1.2, 0.7) })
  }),
  'butikk-optiker': shop('coral', 'butter', (g) => {
    ;[-0.3, 0.3].forEach((x) => { add(g, ring(0.23, 0.055), paint('ink'), x, 0); add(g, disc(0.2, 0.04), paint('white', 0.08), x, 0) })
    add(g, box(0.18, 0.08, 0.08, 0.03), paint('ink'), 0, 0.05)
  }),
}

/** Bryggen: the wharf in Bergen, its gables hopping along the quay */
function bryggen(): ServiceObject {
  const group = new Group()
  add(group, box(4, 0.3, 1.9, 0.1), paint('blue', 0.15), 0, -1.35, 0.35)
  add(group, box(3.7, 0.16, 1.1, 0.05), paint('butter'), 0, -1.12, -0.05)
  const houses = ([['coral', 1.75], ['white', 1.45], ['butter', 1.9], ['lavender', 1.55]] as [Tone, number][]).map(([tone, h], i) => {
    const w = 0.84
    const house = new Group()
    add(house, extrude(poly([[-w / 2, 0], [w / 2, 0], [w / 2, h - 0.45], [0, h], [-w / 2, h - 0.45]]), 0.8, 0.02), paint(tone), 0, h / 2)
    ;[1, -1].forEach((s) => { add(house, box(0.68, 0.08, 1.02, 0.03), paint('ink'), s * 0.22, h - 0.2, 0).rotation.z = s * -0.82 })
    for (let row = 0; row < 2; row++) [-0.2, 0.2].forEach((x) => add(house, box(0.2, 0.26, 0.06, 0.02), paint(tone === 'white' ? 'blue' : 'white'), x, h - 0.75 - row * 0.42, 0.43))
    add(house, box(0.12, 0.12, 0.06, 0.02), paint('ink'), 0, h - 0.35, 0.43)
    house.position.set(-1.34 + i * 0.9, -1.04, -0.05)
    group.add(house)
    return house
  })
  const boat = new Group()
  add(boat, extrude(poly([[-0.42, 0.12], [0.42, 0.12], [0.28, -0.12], [-0.28, -0.12]]), 0.22, 0.04), paint('white'))
  add(boat, box(0.05, 0.62, 0.05, 0.02), paint('ink'), 0, 0.4)
  add(boat, extrude(poly([[0, 0], [0.36, 0], [0, 0.46]]), 0.02, 0.015), paint('coral'), 0.22, 0.42)
  group.add(boat)
  return {
    group,
    update: (t, h) => {
      houses.forEach((house, i) => {
        house.position.y = -1.04 + h * 0.32 * Math.max(0, Math.sin(t * 5 - i * 0.9))
        house.rotation.z = 0.012 * Math.sin(t * 1.3 + i)
      })
      boat.position.set(1.15 * Math.sin(t * 0.35), -1.0 + 0.03 * Math.sin(t * 2.2), 1.0)
      boat.rotation.z = 0.06 * Math.sin(t * 1.8)
      group.rotation.set(0.22, -0.38 + 0.08 * Math.sin(t * 0.5), 0)
      group.position.y = 0.2
      group.scale.setScalar(0.82)
    },
  }
}

/** An envelope with a letter on its way out */
function brev(): ServiceObject {
  const group = new Group()
  add(group, box(3.1, 2.05, 0.1, 0.05), paint('butter'), 0, -0.35, -0.16)
  const letter = new Group()
  add(letter, box(2.6, 1.8, 0.07, 0.03), paint('white'))
  add(letter, box(1.3, 0.14, 0.05, 0.02), paint('ink'), -0.45, 0.6, 0.05)
  ;[0.3, 0.08].forEach((y, i) => add(letter, box(i ? 1.7 : 2.1, 0.09, 0.04, 0.02), paint('grey'), i ? -0.25 : -0.05, y, 0.05))
  group.add(letter)
  const front = new Shape()
  front.moveTo(-1.5, 0.98).lineTo(0, -0.12).lineTo(1.5, 0.98).lineTo(1.5, -0.98).lineTo(-1.5, -0.98).closePath()
  add(group, extrude(front, 0.08, 0.04), paint('butter'), 0, -0.35, 0.16)
  const heart = add(group, extrude(heartShape(0.34), 0.12, 0.05), paint('coral', 0.28), 0, -0.55, 0.32)
  return {
    group,
    update: (t, h) => {
      letter.position.y = mix(0.18 + 0.05 * Math.sin(t * 1.3), 1.05, h)
      heart.scale.setScalar(1 + 0.05 * Math.sin(t * 3) + h * 0.2)
      group.position.y = -0.1 - h * 0.25
      group.rotation.set(0.12, -0.4 + 0.08 * Math.sin(t * 0.6), 0.08)
    },
  }
}

/** Mountains and a pin: Vestland */
function fjell(): ServiceObject {
  const group = new Group()
  add(group, new CylinderGeometry(2, 2.1, 0.28, 64), paint('mint'), 0, -1.25)
  const peak = (r: number, y: number, x: number, z: number, tone: Tone) => {
    add(group, new ConeGeometry(r, y, 5), paint(tone, 0.6), x, -1.12 + y / 2, z).rotation.y = 0.4
    const cap = 0.36
    add(group, new ConeGeometry(r * cap * 1.06, y * cap, 5), paint('white'), x, -1.1 + y - (y * cap) / 2 + 0.02, z).rotation.y = 0.4
  }
  peak(1.15, 2.7, -0.5, -0.3, 'blue')
  peak(0.8, 1.8, 0.75, -0.35, 'ink')
  peak(0.55, 1.1, -1.25, 0.55, 'lavender')
  const pin = new Group()
  add(pin, new SphereGeometry(0.36, 40, 28), paint('coral', 0.25), 0, 0.72)
  add(pin, new ConeGeometry(0.3, 0.72, 40).rotateX(Math.PI), paint('coral', 0.25), 0, 0.26)
  add(pin, new SphereGeometry(0.15, 28, 20), paint('white'), 0, 0.75, 0.28)
  group.add(pin)
  return {
    group,
    update: (t, h) => {
      pin.position.set(0.72, -1.05 + 0.08 * (1 + Math.sin(t * 1.8)) + h * 0.45 * Math.abs(Math.sin(t * 4)), 0.95)
      group.rotation.set(0.3, 0.12 + 0.16 * Math.sin(t * 0.4) + h * 0.5, 0)
      group.position.y = 0.2
      group.scale.setScalar(0.86)
    },
  }
}

/** An open book whose page turns */
function bok(): ServiceObject {
  const group = new Group()
  const half = (side: 1 | -1) => {
    const g = new Group()
    add(g, box(1.75, 2.4, 0.12, 0.05), paint('blue'), side * 0.86, 0, -0.12)
    add(g, box(1.6, 2.2, 0.18, 0.04), paint('white'), side * 0.82, 0, 0.02)
    g.rotation.y = side * -0.28
    group.add(g)
    return g
  }
  const left = half(-1)
  const right = half(1)
  add(left, box(1.15, 0.72, 0.06, 0.03), paint('coral'), -0.85, 0.55, 0.13)
  ;[-0.1, -0.35, -0.6].forEach((y, i) => add(left, box(i === 2 ? 0.7 : 1.15, 0.09, 0.04, 0.02), paint('grey'), i === 2 ? -1.07 : -0.85, y, 0.13))
  add(right, box(0.95, 0.16, 0.04, 0.02), paint('ink'), 0.72, 0.75, 0.13)
  ;[0.42, 0.18, -0.06, -0.3].forEach((y) => add(right, box(1.15, 0.09, 0.04, 0.02), paint('grey'), 0.82, y, 0.13))
  add(right, box(0.6, 0.24, 0.07, 0.03), paint('butter'), 0.55, -0.72, 0.13)
  const page = new Group()
  add(page, box(1.55, 2.12, 0.03, 0.01), paint('white'), 0.8, 0)
  page.position.z = 0.16
  group.add(page)
  return {
    group,
    update: (t, h) => {
      page.rotation.y = mix(-0.42 + 0.06 * Math.sin(t * 1.4), -2.65, h * h * (3 - 2 * h))
      group.rotation.set(-0.42, 0.28 + 0.08 * Math.sin(t * 0.6), 0.08)
      group.scale.setScalar(0.92)
    },
  }
}

/** Finished screens fanning out */
function prosjekter(): ServiceObject {
  const group = new Group()
  const screen = (tone: Tone, accent: Tone) => {
    const g = new Group()
    add(g, box(2.7, 1.8, 0.12, 0.05), paint('white'))
    add(g, box(2.5, 1.35, 0.06, 0.03), paint(tone), 0, -0.1, 0.06)
    add(g, box(1.1, 0.18, 0.06, 0.03), paint('white'), -0.5, 0.12, 0.11)
    add(g, box(0.6, 0.2, 0.08, 0.04), paint(accent), -0.75, -0.3, 0.11)
    add(g, disc(0.32, 0.08), paint(accent), 0.7, -0.05, 0.11)
    group.add(g)
    return g
  }
  const screens = [screen('lavender', 'ink'), screen('ink', 'coral'), screen('mint', 'blue')]
  return {
    group,
    update: (t, h) => {
      screens.forEach((g, i) => {
        const k = i - 1
        g.position.set(k * mix(0.3, 0.42, h), k * -mix(0.42, 0.78, h) + 0.04 * Math.sin(t * 1.2 + i), k * mix(0.62, 0.95, h))
        g.rotation.z = -k * mix(0.05, 0.12, h)
      })
      group.rotation.set(0.2, -0.52 + 0.08 * Math.sin(t * 0.6), 0.04)
      group.scale.setScalar(0.78)
    },
  }
}

/** A brief being ticked off */
function tilbud(): ServiceObject {
  const group = new Group()
  add(group, box(2.4, 3.1, 0.16, 0.07), paint('coral'))
  add(group, box(2.05, 2.65, 0.08, 0.03), paint('white'), 0, -0.1, 0.1)
  add(group, box(1.0, 0.34, 0.24, 0.1), paint('ink'), 0, 1.48, 0.12)
  const ticks = [0.65, -0.02, -0.69].map((y, i) => {
    add(group, box(0.42, 0.42, 0.08, 0.03), paint('grey'), -0.66, y, 0.15)
    add(group, box(i === 1 ? 0.8 : 1.05, 0.13, 0.05, 0.02), paint('ink'), i === 1 ? 0.12 : 0.25, y, 0.15)
    const tick = new Group()
    add(tick, box(0.12, 0.3, 0.1, 0.04), paint('blue'), -0.12, -0.04).rotation.z = 0.75
    add(tick, box(0.12, 0.56, 0.1, 0.04), paint('blue'), 0.12, 0.06).rotation.z = -0.65
    tick.position.set(-0.64, y + 0.04, 0.28)
    group.add(tick)
    return tick
  })
  return {
    group,
    update: (t, h) => {
      ticks.forEach((m, i) => { m.scale.setScalar(Math.max(0.001, i === 0 ? 1 : Math.min(1, Math.max(0, h * 2.4 - (i - 1) * 0.9)))) })
      group.rotation.set(0.14, -0.46 + 0.08 * Math.sin(t * 0.6), 0.09)
      group.scale.setScalar(0.94)
    },
  }
}

export const serviceObjects = { webdesign, seo, branding, foto, sosiale, markedsforing, app, ai, aiseo, ...shops, bryggen, brev, fjell, bok, prosjekter, tilbud }
export type ObjectKey = keyof typeof serviceObjects

export function disposeObjects(objects: ServiceObject[]) {
  objects.forEach(({ group }) => group.traverse((o) => { if (o instanceof Mesh) o.geometry.dispose() }))
  cache.forEach((m) => m.dispose())
  cache.clear()
}
