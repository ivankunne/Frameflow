'use client'

import { useEffect } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger, MOTION_OK } from './motion'

/** Ties Lenis, GSAP's ticker and ScrollTrigger to one clock. */
export default function SmoothScroll() {
  useEffect(() => {
    if (!window.matchMedia(MOTION_OK).matches) return
    const lenis = new Lenis({ lerp: 0.11 })
    const tick = (time: number) => lenis.raf(time * 1000)
    const stop = () => lenis.stop()
    const start = () => lenis.start()
    lenis.on('scroll', () => {
      ScrollTrigger.update()
      window.dispatchEvent(new CustomEvent('flowvelocity', { detail: lenis.velocity }))
    })
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    window.addEventListener('navmenuopen', stop)
    window.addEventListener('navmenuclose', start)
    return () => {
      gsap.ticker.remove(tick)
      window.removeEventListener('navmenuopen', stop)
      window.removeEventListener('navmenuclose', start)
      lenis.destroy()
    }
  }, [])
  return null
}
