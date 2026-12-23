'use client'

import { useEffect, useRef } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import Image from 'next/image'
import gsap from 'gsap'

/**
 * Page transition: a frame opens from the click, covers the page, and lifts once
 * the next route is in place. Plain links keep working without it.
 */
export default function RouteTransition() {
  const cover = useRef<HTMLDivElement>(null)
  const busy = useRef(false)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const pathname = usePathname()
  const router = useRouter()

  const lift = useRef(() => {
    if (!busy.current || !cover.current) return
    clearTimeout(timer.current)
    gsap.to(cover.current, {
      '--b': '100%', duration: 0.6, delay: 0.08, ease: 'power3.inOut', overwrite: true,
      onComplete: () => { gsap.set(cover.current, { autoAlpha: 0 }); busy.current = false },
    })
  })

  useEffect(() => { lift.current() }, [pathname])

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      if (!window.matchMedia('(prefers-reduced-motion: no-preference)').matches) return
      const a = (e.target as Element).closest?.('a')
      if (!a || a.target === '_blank' || a.hasAttribute('download')) return
      const url = new URL(a.href, location.href)
      if (url.origin !== location.origin || url.pathname === location.pathname || /\.\w+$/.test(url.pathname)) return
      e.preventDefault()
      if (busy.current) return
      busy.current = true
      // Keyboard activation has no coordinates; open from the centre
      const x = e.clientX ? (e.clientX / innerWidth) * 100 : 50
      const y = e.clientY ? (e.clientY / innerHeight) * 100 : 50
      gsap.set(cover.current, { autoAlpha: 1, '--t': `${y}%`, '--r': `${100 - x}%`, '--b': `${100 - y}%`, '--l': `${x}%`, '--c': '32px' })
      gsap.to(cover.current, {
        '--t': '0%', '--r': '0%', '--b': '0%', '--l': '0%', '--c': '0px', duration: 0.5, ease: 'power3.inOut', overwrite: true,
        onComplete: () => router.push(url.pathname + url.search + url.hash),
      })
      timer.current = setTimeout(() => lift.current(), 6000)
    }
    // Capture phase: runs before next/link handles the click
    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [router])

  return (
    <div ref={cover} aria-hidden="true" className="frame-cover invisible fixed inset-0 z-[200] flex items-center justify-center bg-flow">
      <Image src="/Wordmark-white.png" alt="" width={952} height={204} className="h-10 w-auto md:h-16" />
    </div>
  )
}
