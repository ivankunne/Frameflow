'use client'

import { useRef } from 'react'
import { usePathname } from 'next/navigation'
import { gsap, ScrollTrigger, useGSAP, MOTION_OK, TOUCH } from '@/components/home/motion'

/*
 * One shared background for every page. Where two neighbouring sections have different
 * colours, the whole background melts from one to the other. Between a light and a dark
 * section the text turns along with it: whatever stands directly on the background becomes
 * white or ink at the moment that reads best, so it can be read all the way. Text on a card
 * or a button keeps its own colours. With reduced motion, or before the script runs, every
 * section simply keeps its own colour.
 *
 * A section takes part by being an outermost [data-nav] element. The first one leads
 * (on the homepage: the last project) and the footer closes.
 */

// Where the top of the next section is on the screen (1 = bottom, 0 = top) while each part happens
const MELT = [0.9, 0.3]
const LEAVE = [0.4, 0.05]
const ARRIVE = [0.98, 0.7]
/** Between light and dark: around the middle, when both sections are in view */
const TURN = [0.78, 0.36]
/** White to dark blue would pass through a dull grey: a touch of the brand blue halfway */
const GLOW = 0.32
/** Touch: a hard flick crosses several colours at once, so they glide after it (seconds) */
const GLIDE = 0.14
const DRIFT = 48
/** Colours closer than this (white and soft grey) melt without anything floating */
const ALIKE = 24

type RGB = number[]

const mix = (a: RGB, b: RGB, t: number) => a.map((c, k) => c + (b[k] - c) * t)
const css = (c: RGB) => `rgb(${c.map(Math.round).join(' ')})`
/** Darker than this, white reads better than ink */
const isDark = ([r, g, b]: RGB) => r * 0.2126 + g * 0.7152 + b * 0.0722 < 121

const ramp = ([from, to]: number[], at: number) => {
  const t = Math.min(1, Math.max(0, (from - at) / (from - to)))
  return t * t * (3 - 2 * t)
}

/** Everything with text or a drawn icon that stands directly on the section's background */
function bare(section: HTMLElement) {
  const cards = new Map<Element, boolean>([[section, false]])
  const onCard = (el: Element): boolean => {
    const known = cards.get(el)
    if (known !== undefined) return known
    const own = !/^(transparent|rgba\(.*, 0\))$/.test(getComputedStyle(el).backgroundColor)
    const result = own || onCard(el.parentElement!)
    cards.set(el, result)
    return result
  }
  return [...section.querySelectorAll<HTMLElement>('*')].filter((el) => {
    const speaks = el.tagName === 'svg' || [...el.childNodes].some((n) => n.nodeType === Node.TEXT_NODE && n.textContent!.trim())
    return speaks && !el.closest('option, script, style') && !onCard(el)
  })
}

export default function Flow({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null)
  const layer = useRef<HTMLDivElement>(null)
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
      const colours = parts.map((el) => gsap.utils.splitColor(getComputedStyle(el).backgroundColor) as RGB)
      const brand = getComputedStyle(document.documentElement).getPropertyValue('--color-flow').trim().split(/\s+/).map(Number)
      const content = parts.map((el) => (el === lead || el === footer ? ([...el.children] as HTMLElement[]) : [el]))
      const joints = parts.flatMap((_, i) => {
        const gap = i ? Math.max(...colours[i].map((c, k) => Math.abs(c - colours[i - 1][k]))) : 0
        return gap ? [{ i, top: 0, floats: gap > ALIKE, turns: isDark(colours[i]) !== isDark(colours[i - 1]) }] : []
      })
      parts.slice(1).forEach((el) => { el.style.backgroundColor = 'transparent' })
      content.flat().forEach((el) => { el.dataset.flow = '' })

      // Which tone the bare text of each section has been turned to ('' = its own)
      const turned = parts.map(() => '')
      const paintText = (i: number) => bare(parts[i]).forEach((el) => {
        if (turned[i]) el.dataset.turned = turned[i]
        else delete el.dataset.turned
      })

      let shown = colours[0]
      let goal = colours[0]
      let active = parts.map(() => false)
      const paint = () => {
        const far = Math.max(...goal.map((c, k) => Math.abs(c - shown[k])))
        if (touch && far > 1.5) shown = mix(shown, goal, 1 - Math.exp(-Math.min(0.05, gsap.ticker.deltaRatio(60) / 60) / GLIDE))
        else shown = goal
        const dark = isDark(shown)
        parts.forEach((_, i) => {
          // While it melts, soft greys and blue labels need full strength too
          const tone = !active[i] && far < ALIKE && dark === isDark(colours[i]) ? '' : dark ? 'white' : 'ink'
          if (tone === turned[i]) return
          turned[i] = tone
          paintText(i)
        })
        layer.current!.style.backgroundColor = css(shown)
        lead.style.backgroundColor = css(shown)
        if (shown === goal) gsap.ticker.remove(paint)
      }

      const draw = () => {
        const y = window.scrollY
        const h = window.innerHeight
        let colour = colours[0]
        const seen = parts.map(() => 1)
        const drift = parts.map(() => 0)
        const busy = parts.map(() => false)
        for (const { i, top, floats, turns } of joints) {
          const at = (top - y) / h
          // Melts on from the colour of this moment: short sections can overlap
          const t = ramp(turns ? TURN : MELT, at)
          colour = mix(colour, colours[i], t)
          if (turns && t > 0 && t < 1) {
            colour = mix(colour, brand, 4 * t * (1 - t) * GLOW)
            busy[i - 1] = busy[i] = true
          }
          if (!floats || turns) continue
          const here = ramp(ARRIVE, at)
          seen[i - 1] = Math.min(seen[i - 1], 1 - ramp(LEAVE, at))
          seen[i] = Math.min(seen[i], here)
          drift[i] = 1 - here
        }
        goal = colour
        active = busy
        if (touch) gsap.ticker.add(paint)
        else paint()
        parts.forEach((_, i) => content[i].forEach((el) => {
          el.style.opacity = seen[i] === 1 ? '' : String(seen[i])
          // Individual property: leaves the transforms of the sections' own movements alone
          el.style.translate = drift[i] === 0 || touch ? '' : `0 ${(drift[i] * DRIFT).toFixed(1)}px`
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
      // A form step or an opened answer can bring new text into a turned section
      let late = 0
      const grown = () => {
        measure()
        clearTimeout(late)
        late = window.setTimeout(() => turned.forEach((tone, i) => { if (tone) paintText(i) }), 150)
      }

      // A jump within the page aims for where a section will stand, not where it is while still drifting
      const onJump = (e: MouseEvent) => {
        const link = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]')
        const target = link && document.getElementById(link.hash.slice(1))
        if (!target || touch || e.metaKey || e.ctrlKey || e.shiftKey) return
        e.preventDefault()
        let top = -parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) - parseFloat(getComputedStyle(target).scrollMarginTop)
        for (let el: HTMLElement | null = target; el; el = el.offsetParent as HTMLElement | null) top += el.offsetTop
        target.tabIndex = -1
        target.focus({ preventScroll: true })
        window.scrollTo({ top })
      }
      document.addEventListener('click', onJump)

      ScrollTrigger.create({ trigger: root.current, start: 'top top', end: 'max', onUpdate: draw, onRefresh: measure })
      const watch = new ResizeObserver(grown)
      watch.observe(root.current!)
      measure()
      shown = goal
      paint()
      return () => {
        watch.disconnect()
        document.removeEventListener('click', onJump)
        gsap.ticker.remove(paint)
        clearTimeout(late)
        document.querySelectorAll<HTMLElement>('[data-turned]').forEach((el) => { delete el.dataset.turned })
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
