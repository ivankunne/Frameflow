'use client'

import { useRef } from 'react'
import { usePathname } from 'next/navigation'
import { gsap, ScrollTrigger, useGSAP, MOTION_OK, TOUCH } from '@/components/home/motion'

/*
 * One shared background for every page. Where two neighbouring sections have different
 * colours of the same kind (both light or both dark), the whole background melts from one
 * to the other. Between a light and a dark section the text of one cannot be read on the
 * other, so there the colours stay with their sections and blend only in the empty space
 * between them. On touch screens that blend would trail behind the finger, so there the next
 * section is a sheet with round corners that scrolls with the page. With reduced motion, or before the script runs, every section simply keeps
 * its own colour.
 *
 * A section takes part by being an outermost [data-nav] element. The first one leads
 * (on the homepage: the last project) and the footer closes.
 */

// Where the top of the next section is on the screen (1 = bottom, 0 = top) while each part happens
const MELT = [0.9, 0.3]
const LEAVE = [0.4, 0.05]
const ARRIVE = [0.98, 0.7]
/** The blend between a light and a dark section: at most this part of the screen on each side */
const BLEND = 0.3
/** Distance between the blend and the nearest text or picture */
const CLEAR = 12
const SOLID = 'h1,h2,h3,h4,p,a,li,dt,dd,label,button,input,textarea,summary,img,video,canvas,svg'
/** Smooth start and end, so the blend has no visible edges */
const EASE = [0, 0.1, 0.25, 0.5, 0.75, 0.9, 1]
const DRIFT = 48
/** Radius of a sheet's corners in pixels (globals.css, .flow-sheet) */
const CORNER = 32
/** The layer reaches this part of the screen past the top and bottom (inset-y -12vh) */
const BLEED = 0.12
/** Colours closer than this (white and soft grey) melt without anything floating */
const ALIKE = 24

type RGB = number[]

const mix = (a: RGB, b: RGB, t: number) => a.map((c, k) => c + (b[k] - c) * t)
const css = (c: RGB) => `rgb(${c.map(Math.round).join(' ')})`

const isDark = ([r, g, b]: number[]) => r * 0.2126 + g * 0.7152 + b * 0.0722 < 120

const ramp = ([from, to]: number[], at: number) => {
  const t = Math.min(1, Math.max(0, (from - at) / (from - to)))
  return t * t * (3 - 2 * t)
}

export default function Flow({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null)
  const layer = useRef<HTMLDivElement>(null)
  const sheets = useRef<HTMLDivElement>(null)
  const pathname = usePathname()

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add({ ok: MOTION_OK, touch: TOUCH }, (context) => {
      const { ok, touch } = context.conditions!
      if (!ok) return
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
        return gap ? [{ i, top: 0, above: 0, below: 0, floats: gap > ALIKE, flips: isDark(colours[i]) !== isDark(colours[i - 1]) }] : []
      })
      const turns = joints.filter((j) => j.flips)
      const papers = touch ? turns.map(() => {
        const paper = document.createElement('div')
        paper.className = 'flow-sheet'
        sheets.current!.append(paper)
        return paper
      }) : []
      parts.slice(1).forEach((el) => { el.style.backgroundColor = 'transparent' })
      content.flat().forEach((el) => { el.dataset.flow = '' })

      const draw = () => {
        const y = window.scrollY
        const h = window.innerHeight
        // One colour per run of sections of the same kind, with the place where each run starts
        const runs = [{ colour: colours[0], from: -Infinity, above: 0, below: 0 }]
        const seen = parts.map(() => 1)
        const drift = parts.map(() => 0)
        for (const { i, top, above, below, floats, flips } of joints) {
          const at = (top - y) / h
          if (flips) {
            runs.push({ colour: colours[i], from: top - y, above, below })
          } else {
            // Melts on from the colour of this moment: short sections can overlap
            const run = runs[runs.length - 1]
            run.colour = mix(run.colour, colours[i], ramp(MELT, at))
            if (floats) seen[i - 1] = Math.min(seen[i - 1], 1 - ramp(LEAVE, at))
          }
          // A sheet brings its text along, ready to read
          if (!floats || (flips && touch)) continue
          const here = ramp(ARRIVE, at)
          seen[i] = Math.min(seen[i], here)
          drift[i] = 1 - here
        }
        lead.style.backgroundColor = world ? css(runs[0].colour) : 'transparent'
        parts.forEach((_, i) => content[i].forEach((el) => {
          el.style.opacity = seen[i] === 1 ? '' : String(seen[i])
          // Individual property: leaves the transforms of the sections' own movements alone
          el.style.translate = drift[i] === 0 || touch ? '' : `0 ${(drift[i] * DRIFT).toFixed(1)}px`
        }))
        if (touch) {
          papers.forEach((paper, i) => { paper.style.backgroundColor = css(runs[i + 1].colour) })
          // Behind the sheets, and seen when the page bounces at its ends
          const under = runs.filter((run) => run.from < -CORNER).pop()!
          layer.current!.style.backgroundColor = css(under.colour)
          return
        }
        const near = runs.filter((run, i) => {
          const next = runs[i + 1]
          return run.from - run.above < h * (1 + BLEED) && (!next || next.from + next.below > -h * BLEED)
        })
        const stops = near.slice(1).flatMap((run, i) => EASE.map((t, k) => {
          const place = run.from - run.above + (run.above + run.below) * (k / (EASE.length - 1)) + h * BLEED
          return `${css(mix(near[i].colour, run.colour, t))} ${place.toFixed(1)}px`
        }))
        layer.current!.style.backgroundColor = css(near[0].colour)
        layer.current!.style.backgroundImage = stops.length ? `linear-gradient(${stops.join(',')})` : ''
      }
      const measure = () => {
        // The drift moves an arriving section, so it is taken off the measured place
        const h = window.innerHeight
        joints.forEach((j) => {
          const moved = parts[j.i] === footer ? 0 : parseFloat(parts[j.i].style.translate.split(' ')[1]) || 0
          j.top = parts[j.i].getBoundingClientRect().top - moved + window.scrollY
          if (!j.flips || touch) return
          const boxes = (el: HTMLElement) => [...el.querySelectorAll(SOLID)].map((x) => x.getBoundingClientRect()).filter((x) => x.width && x.height)
          const edge = j.top - window.scrollY
          const last = Math.max(...boxes(parts[j.i - 1]).map((x) => x.bottom))
          const first = Math.min(...boxes(parts[j.i]).map((x) => x.top - moved))
          const room = (space: number) => gsap.utils.clamp(0, h * BLEND, space - CLEAR)
          // The project show paints its own colour, so there the blend sits below it
          j.above = parts[j.i - 1] === world ? 0 : room(edge - last)
          j.below = room(first - edge)
        })
        const from = root.current!.getBoundingClientRect().top + window.scrollY
        const end = (footer ?? root.current!).getBoundingClientRect().bottom + window.scrollY
        papers.forEach((paper, i) => {
          paper.style.top = `${turns[i].top - from}px`
          paper.style.height = `${end - turns[i].top}px`
        })
        draw()
      }

      ScrollTrigger.create({ trigger: root.current, start: 'top top', end: 'max', onUpdate: draw, onRefresh: measure })
      const watch = new ResizeObserver(measure)
      watch.observe(root.current!)
      if (footer) watch.observe(footer)
      measure()
      return () => {
        watch.disconnect()
        papers.forEach((paper) => paper.remove())
        ;[layer.current!, ...parts, ...content.flat()].forEach((el) => {
          el.style.backgroundColor = ''
          el.style.backgroundImage = ''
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
      <div ref={sheets} aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10" />
      {children}
    </div>
  )
}
