'use client'

import { useRef } from 'react'
import { gsap, ScrollTrigger, useGSAP, MOTION_OK } from './motion'

/*
 * One shared background for the whole homepage. Where two neighbouring sections have
 * different colours, the background melts from one to the other while the first floats
 * away and the next comes forward, as in the project show. With reduced motion, or
 * before the script runs, every section simply keeps its own colour.
 */

// Where the top of the next section is on the screen (1 = bottom, 0 = top) while each part happens
const MELT = [0.9, 0.3]
const LEAVE = [0.62, 0.22]
const ARRIVE = [0.88, 0.5]

const ramp = ([from, to]: number[], at: number) => {
  const t = Math.min(1, Math.max(0, (from - at) / (from - to)))
  return t * t * (3 - 2 * t)
}

export default function HomeFlow({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null)
  const layer = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add(MOTION_OK, () => {
      const footer = document.querySelector<HTMLElement>('footer')
      const lead = root.current!.querySelector<HTMLElement>('[data-world]:last-of-type')!
      const parts = [lead, ...root.current!.querySelectorAll<HTMLElement>('[data-mood]'), ...(footer ? [footer] : [])]
      // The colours come from the sections themselves, so the design tokens stay in charge
      const colours = parts.map((el) => getComputedStyle(el).backgroundColor)
      const content = parts.map((el) => (el === lead || el === footer ? ([...el.children] as HTMLElement[]) : [el]))
      const joints = parts.flatMap((_, i) => (i && colours[i] !== colours[i - 1]
        ? [{ i, top: 0, mix: gsap.utils.interpolate(colours[i - 1], colours[i]) }] : []))
      parts.slice(1).forEach((el) => { el.style.backgroundColor = 'transparent' })

      const measure = () => {
        joints.forEach((j) => { j.top = parts[j.i].getBoundingClientRect().top + window.scrollY })
        draw()
      }
      const draw = () => {
        const y = window.scrollY
        const h = window.innerHeight
        let colour = colours[0]
        const seen = parts.map(() => 1)
        const drift = parts.map(() => 0)
        for (const { i, top, mix } of joints) {
          const at = (top - y) / h
          const melt = ramp(MELT, at)
          if (melt > 0) colour = mix(melt)
          const gone = ramp(LEAVE, at)
          const here = ramp(ARRIVE, at)
          seen[i - 1] = Math.min(seen[i - 1], 1 - gone)
          seen[i] = Math.min(seen[i], here)
          drift[i] = 1 - here
        }
        layer.current!.style.backgroundColor = colour
        lead.style.backgroundColor = colour
        parts.forEach((_, i) => content[i].forEach((el) => {
          el.style.opacity = seen[i] === 1 ? '' : String(seen[i])
          // Individual property: leaves the transforms of the sections' own movements alone
          el.style.translate = drift[i] === 0 ? '' : `0 ${(drift[i] * 48).toFixed(1)}px`
        }))
      }

      ScrollTrigger.create({ trigger: root.current, start: 'top top', end: 'max', onUpdate: draw, onRefresh: measure })
      const watch = new ResizeObserver(measure)
      watch.observe(root.current!)
      return () => {
        watch.disconnect()
        ;[...parts, ...content.flat()].forEach((el) => {
          el.style.backgroundColor = ''
          el.style.opacity = ''
          el.style.translate = ''
        })
      }
    })
    return () => mm.revert()
  }, { scope: root })

  return (
    <div ref={root} className="home-flow relative isolate">
      <div ref={layer} aria-hidden="true" className="pointer-events-none fixed inset-x-0 -inset-y-[12vh] -z-10" />
      {children}
    </div>
  )
}
