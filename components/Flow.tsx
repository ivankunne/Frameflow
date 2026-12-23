'use client'

import { useRef } from 'react'
import { usePathname } from 'next/navigation'
import { gsap, ScrollTrigger, useGSAP, MOTION_OK } from '@/components/home/motion'

/*
 * One shared background for every page. Where two neighbouring sections have different
 * colours, the background melts from one to the other while the first floats away and
 * the next comes forward, as in the project show. With reduced motion, or before the
 * script runs, every section simply keeps its own colour.
 *
 * A section takes part by being an outermost [data-nav] element. The first one leads
 * (on the homepage: the last project) and the footer closes.
 */

// Where the top of the next section is on the screen (1 = bottom, 0 = top) while each part happens
const SOFT = { melt: [0.9, 0.3], leave: [0.62, 0.22], arrive: [0.88, 0.5] }
/** Between a light and a dark colour the text waits until it can be read on the new one */
const FLIP = { melt: [0.9, 0.4], leave: [0.72, 0.36], arrive: [0.7, 0.42] }
const DRIFT = 48
/** Colours closer than this (white and soft grey) melt without anything floating */
const ALIKE = 24

const isDark = ([r, g, b]: number[]) => r * 0.2126 + g * 0.7152 + b * 0.0722 < 120

const ramp = ([from, to]: number[], at: number) => {
  const t = Math.min(1, Math.max(0, (from - at) / (from - to)))
  return t * t * (3 - 2 * t)
}

export default function Flow({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null)
  const layer = useRef<HTMLDivElement>(null)
  const pathname = usePathname()

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add(MOTION_OK, () => {
      const footer = document.querySelector<HTMLElement>('footer')
      const fields = [...root.current!.querySelectorAll<HTMLElement>('[data-nav]')].filter((el) => !el.parentElement!.closest('[data-nav]'))
      const world = root.current!.querySelector<HTMLElement>('[data-world]:last-of-type')
      const lead = world ?? fields[0]
      if (!lead) return
      const rest = fields.filter((el) => el !== lead && lead.compareDocumentPosition(el) === Node.DOCUMENT_POSITION_FOLLOWING)
      const parts = [lead, ...rest, ...(footer ? [footer] : [])]
      // The colours come from the sections themselves, so the design tokens stay in charge
      const colours = parts.map((el) => gsap.utils.splitColor(getComputedStyle(el).backgroundColor) as number[])
      const content = parts.map((el) => (el === lead || el === footer ? ([...el.children] as HTMLElement[]) : [el]))
      const joints = parts.flatMap((_, i) => {
        const gap = i ? Math.max(...colours[i].map((c, k) => Math.abs(c - colours[i - 1][k]))) : 0
        return gap ? [{ i, top: 0, floats: gap > ALIKE, pace: isDark(colours[i]) === isDark(colours[i - 1]) ? SOFT : FLIP }] : []
      })
      parts.slice(1).forEach((el) => { el.style.backgroundColor = 'transparent' })
      content.flat().forEach((el) => { el.dataset.flow = '' })

      const draw = () => {
        const y = window.scrollY
        const h = window.innerHeight
        let colour = colours[0]
        const seen = parts.map(() => 1)
        const drift = parts.map(() => 0)
        for (const { i, top, floats, pace } of joints) {
          const at = (top - y) / h
          const melt = ramp(pace.melt, at)
          // Melts on from the colour of this moment: short sections can overlap
          if (melt > 0) colour = colour.map((c, k) => c + (colours[i][k] - c) * melt)
          if (!floats) continue
          const here = ramp(pace.arrive, at)
          seen[i - 1] = Math.min(seen[i - 1], 1 - ramp(pace.leave, at))
          seen[i] = Math.min(seen[i], here)
          drift[i] = 1 - here
        }
        const paint = `rgb(${colour.map(Math.round).join(' ')})`
        layer.current!.style.backgroundColor = paint
        lead.style.backgroundColor = paint
        parts.forEach((_, i) => content[i].forEach((el) => {
          el.style.opacity = seen[i] === 1 ? '' : String(seen[i])
          // Individual property: leaves the transforms of the sections' own movements alone
          el.style.translate = drift[i] === 0 ? '' : `0 ${(drift[i] * DRIFT).toFixed(1)}px`
        }))
      }
      const measure = () => {
        // The drift moves an arriving section, so it is taken off the measured place
        joints.forEach((j) => {
          const moved = parts[j.i] === footer ? 0 : parseFloat(parts[j.i].style.translate.split(' ')[1]) || 0
          j.top = parts[j.i].getBoundingClientRect().top - moved + window.scrollY
        })
        draw()
      }

      ScrollTrigger.create({ trigger: root.current, start: 'top top', end: 'max', onUpdate: draw, onRefresh: measure })
      const watch = new ResizeObserver(measure)
      watch.observe(root.current!)
      measure()
      return () => {
        watch.disconnect()
        ;[...parts, ...content.flat()].forEach((el) => {
          el.style.backgroundColor = ''
          el.style.opacity = ''
          el.style.translate = ''
          delete el.dataset.flow
        })
      }
    })
    return () => mm.revert()
  }, { scope: root, dependencies: [pathname], revertOnUpdate: true })

  return (
    <div ref={root} className="relative isolate">
      <div ref={layer} aria-hidden="true" className="pointer-events-none fixed inset-x-0 -inset-y-[12vh] -z-10" />
      {children}
    </div>
  )
}
