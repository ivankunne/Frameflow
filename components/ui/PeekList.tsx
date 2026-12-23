'use client'

import { useRef } from 'react'
import ObjectStage from '@/components/ui/ObjectStage'
import type { ObjectKey } from '@/components/home/serviceObjects'
import { gsap, useGSAP, MOTION_OK } from '@/components/home/motion'

/**
 * A list whose rows each own a 3D object. With a mouse, the object of the row trails
 * the cursor and leans into the movement. Sideways it stays in the free lane left of
 * [data-text], so it never covers the words.
 * Children: one [data-list] holding [data-row="0…n"] in the same order as `objects`.
 */
export default function PeekList({ objects, children }: { objects: readonly ObjectKey[]; children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add(`${MOTION_OK} and (hover: hover) and (min-width: 1024px)`, () => {
      const list = root.current!.querySelector<HTMLElement>('[data-list]')!
      const peek = root.current!.querySelector<HTMLElement>('[data-peek]')!
      const items = gsap.utils.toArray<HTMLElement>('[data-peek-object]')
      gsap.set(peek, { xPercent: -50, yPercent: -50, scale: 0.3, autoAlpha: 0 })
      gsap.set(items, { scale: 0 })
      const x = gsap.quickTo(peek, 'x', { duration: 0.6, ease: 'power3' })
      const y = gsap.quickTo(peek, 'y', { duration: 0.6, ease: 'power3' })
      const lean = gsap.quickTo(peek, 'rotation', { duration: 0.5, ease: 'power3' })
      const text = list.querySelector<HTMLElement>('[data-text]')!
      const laneX = (cursor: number) => {
        const centre = text.getBoundingClientRect().left - innerWidth * 0.105
        return centre + (cursor - centre) * 0.06
      }
      let lastX = 0
      let shown = -1
      const show = (i: number) => {
        if (i === shown) return
        shown = i
        items.forEach((el, j) => {
          const canvas = el.querySelector('canvas')!
          if (j === i) canvas.dataset.on = 'true'
          else delete canvas.dataset.on
          gsap.to(el, { scale: j === i ? 1 : 0, rotation: j === i ? 0 : 25, duration: j === i ? 0.6 : 0.25, ease: j === i ? 'back.out(1.6)' : 'power2.in', overwrite: true })
        })
      }
      const move = (e: PointerEvent) => {
        x(laneX(e.clientX)); y(e.clientY)
        lean(gsap.utils.clamp(-16, 16, (e.clientX - lastX) * 0.9))
        lastX = e.clientX
      }
      const enter = (e: PointerEvent) => {
        lastX = e.clientX
        gsap.set(peek, { x: laneX(e.clientX), y: e.clientY })
        gsap.to(peek, { scale: 1, autoAlpha: 1, duration: 0.45, ease: 'power3.out' })
      }
      const leave = () => {
        show(-1)
        gsap.to(peek, { scale: 0.3, autoAlpha: 0, duration: 0.3, ease: 'power2.in' })
      }
      const over = (e: PointerEvent) => {
        const row = (e.target as Element).closest<HTMLElement>('[data-row]')
        if (row) show(Number(row.dataset.row))
      }
      const off = new AbortController()
      const on = { signal: off.signal }
      list.addEventListener('pointermove', move, on)
      list.addEventListener('pointerenter', enter, on)
      list.addEventListener('pointerleave', leave, on)
      list.addEventListener('pointerover', over, on)
      return () => off.abort()
    })
    return () => mm.revert()
  }, { scope: root })

  return (
    <div ref={root}>
      <ObjectStage>
        {children}
        <div data-peek aria-hidden="true" className="invisible fixed left-0 top-0 z-30 hidden aspect-square w-[21vw] max-w-[21rem] pointer-events-none lg:block motion-reduce:!hidden">
          {objects.map((key) => (
            <div key={key} data-peek-object className="absolute inset-0">
              <canvas data-object={key} data-solo="" className="h-full w-full" />
            </div>
          ))}
        </div>
      </ObjectStage>
    </div>
  )
}
