'use client'

import { useEffect, useRef } from 'react'

/**
 * Brings the 3D objects inside it to life. The stills are in the server HTML and
 * stay when motion is reduced or WebGL is missing. One stage per page section:
 * never nest them.
 */
export default function ObjectStage({ children, className }: { children: React.ReactNode; className?: string }) {
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = root.current
    if (!el || !window.matchMedia('(prefers-reduced-motion: no-preference)').matches) return
    let cancelled = false
    let destroy: (() => void) | undefined
    const near = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      near.disconnect()
      import('@/components/home/serviceStage')
        .then(({ createServiceStage }) => {
          if (!cancelled) destroy = createServiceStage([...el.querySelectorAll<HTMLCanvasElement>('canvas[data-object]')])
        })
        .catch(() => { /* No WebGL: the stills stay */ })
    }, { rootMargin: '100% 0px' })
    near.observe(el)
    return () => { cancelled = true; near.disconnect(); destroy?.() }
  }, [])

  return <div ref={root} className={className}>{children}</div>
}
