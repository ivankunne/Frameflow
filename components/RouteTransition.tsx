'use client'

import { useEffect, useLayoutEffect } from 'react'
import { usePathname, useRouter } from 'next/navigation'

// Module level: switching language remounts the layout in the middle of a transition
let arrived: (() => void) | undefined

const MORPH = 'morph'
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))

/** The picture or 3D object that belongs to the clicked link, if it is on screen */
function morphSource(link: Element) {
  const el =
    document.querySelector<HTMLElement>('[data-peek-object]:has(canvas[data-on])') ??
    link.querySelector<HTMLElement>('[data-morph]') ??
    link.closest('[data-tile]')?.querySelector<HTMLElement>('[data-morph]')
  return el && onScreen(el) ? el : undefined
}
function onScreen(el: Element) {
  const r = el.getBoundingClientRect()
  return r.width > 0 && r.bottom > 0 && r.top < innerHeight
}

/**
 * Page transition: the next page glides up over the current one while the menu stays
 * put, and whatever was clicked travels to its place on the new page. Built on the
 * View Transitions API; without it, links simply work as links.
 */
export default function RouteTransition() {
  const pathname = usePathname()
  const router = useRouter()

  useLayoutEffect(() => { arrived?.() }, [pathname])

  useEffect(() => {
    let busy = false
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      if (!document.startViewTransition || !matchMedia('(prefers-reduced-motion: no-preference)').matches) return
      const a = (e.target as Element).closest?.('a')
      if (!a || a.target === '_blank' || a.hasAttribute('download')) return
      const url = new URL(a.href, location.href)
      if (url.origin !== location.origin || url.pathname === location.pathname || /\.\w+$/.test(url.pathname)) return
      e.preventDefault()
      if (busy) return
      busy = true

      const from = morphSource(a)
      if (from) from.style.viewTransitionName = MORPH
      let to: HTMLElement | null = null

      const transition = document.startViewTransition(async () => {
        const arrival = new Promise<void>((r) => { arrived = r })
        router.push(url.pathname + url.search + url.hash)
        await Promise.race([arrival, wait(3000)])
        arrived = undefined
        if (from) from.style.viewTransitionName = ''
        to = from ? document.querySelector<HTMLElement>('[data-morph-to]') : null
        if (!to || !onScreen(to)) { to = null; return }
        to.style.viewTransitionName = MORPH
        // Give the picture a moment, so it does not land as an empty box
        await Promise.race([to.querySelector('img')?.decode().catch(() => {}), wait(120)])
      })
      transition.ready.catch(() => {})
      transition.finished.catch(() => {}).finally(() => {
        busy = false
        if (to) to.style.viewTransitionName = ''
      })
    }
    // Capture phase: runs before next/link handles the click
    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [router])

  return null
}
