'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import ObjectStage from '@/components/ui/ObjectStage'
import { objectTone, rowStyle } from '@/components/ui/kit'
import { gsap, useGSAP, MOTION_OK } from './motion'

const services = [
  { key: 'webdesign', href: '/tjenester/webdesign' },
  { key: 'seo', href: '/tjenester/seo' },
  { key: 'branding', href: '/tjenester/branding' },
  { key: 'foto', href: '/tjenester/foto-og-videografi' },
  { key: 'sosiale', href: '/tjenester/sosiale-medier' },
  { key: 'markedsforing', href: '/tjenester/markedsforing' },
  { key: 'app', href: '/tjenester/app-utvikling' },
  { key: 'ai', href: '/tjenester/ai-automasjon' },
] as const

export type ServiceKey = (typeof services)[number]['key']

export default function HomeServices({ prices }: { prices: Record<ServiceKey, string> }) {
  const root = useRef<HTMLElement>(null)
  const t = useTranslations('homeV2.services')

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add(MOTION_OK, () => {
      gsap.utils.toArray<HTMLElement>('[data-row]').forEach((row) => {
        gsap.from(row.querySelector('[data-row-in]'), {
          yPercent: 70, rotationX: -50, transformOrigin: '50% 0%', duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: row, start: 'top 94%' },
        })
      })
    })
    // The service's object trails the cursor and leans into the movement. Sideways it
    // stays in the free lane left of the descriptions, so it never covers the text.
    mm.add(`${MOTION_OK} and (hover: hover) and (min-width: 1024px)`, () => {
      const list = root.current!.querySelector<HTMLElement>('[data-list]')!
      const peek = root.current!.querySelector<HTMLElement>('[data-peek]')!
      const objects = gsap.utils.toArray<HTMLElement>('[data-peek-object]')
      gsap.set(peek, { xPercent: -50, yPercent: -50, scale: 0.3, autoAlpha: 0 })
      gsap.set(objects, { scale: 0 })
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
        objects.forEach((el, j) => {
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
      list.addEventListener('pointermove', move)
      list.addEventListener('pointerenter', enter)
      list.addEventListener('pointerleave', leave)
      list.addEventListener('pointerover', over)
      return () => {
        list.removeEventListener('pointermove', move)
        list.removeEventListener('pointerenter', enter)
        list.removeEventListener('pointerleave', leave)
        list.removeEventListener('pointerover', over)
      }
    })
    return () => mm.revert()
  }, { scope: root })

  return (
    <section ref={root} data-nav="light" className="bg-bg text-ink py-section">
      <div className="mx-auto max-w-[100rem] px-6 md:px-10">
        <div className="mb-12 md:mb-16 flex flex-wrap items-end justify-between gap-x-12 gap-y-5">
          <h2 className="display-text text-fluid-title !font-semibold">{t('title')}</h2>
          <p className="max-w-[36ch] text-lg text-fg-muted">{t('intro')}</p>
        </div>
      </div>
      <ObjectStage>
        <ul data-list className="border-t border-ink/15">
          {services.map(({ key, href }, i) => (
            <li key={key} data-row={i} className="border-b border-ink/15 [perspective:900px]">
              <Link href={href} data-tile style={rowStyle(objectTone[key])} className="row-flow group relative block overflow-hidden focus-visible:outline-offset-[-4px]">
                <span data-row-in className="relative mx-auto grid max-w-[100rem] grid-cols-[1fr_6.5rem] items-center gap-x-5 gap-y-1 px-6 py-5 md:grid-cols-[1fr_9rem] md:px-10 lg:grid-cols-[1.1fr_14vw_1fr_10rem] lg:gap-x-8 min-[1600px]:grid-cols-[1.1fr_15rem_1fr_10rem] lg:py-7">
                  <h3 className="display-text text-fluid-row !font-semibold hyphens-auto transition-transform duration-500 ease-out motion-safe:lg:group-hover:translate-x-5">{t(key)}</h3>
                  <span data-text className="text-lg leading-snug max-lg:col-start-1 lg:col-start-3">{t(`${key}Desc`)}</span>
                  <span className="text-lg font-semibold whitespace-nowrap tabular-nums max-lg:col-start-1 lg:text-right">{t('from')} {prices[key]}</span>
                  <span aria-hidden="true" className="relative col-start-2 row-span-3 row-start-1 aspect-square w-full lg:hidden">
                    <canvas data-object={key} className="peer absolute inset-0 h-full w-full opacity-0 data-[ready]:opacity-100" />
                    <Image src={`/objects/${key}.webp`} alt="" fill sizes="144px" className="object-contain peer-data-[ready]:opacity-0" />
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <div data-peek aria-hidden="true" className="invisible fixed left-0 top-0 z-30 hidden aspect-square w-[21vw] max-w-[21rem] pointer-events-none lg:block motion-reduce:!hidden">
          {services.map(({ key }) => (
            <div key={key} data-peek-object className="absolute inset-0">
              <canvas data-object={key} data-solo="" className="h-full w-full" />
            </div>
          ))}
        </div>
      </ObjectStage>
      <div className="mx-auto mt-8 flex max-w-[100rem] flex-wrap gap-x-8 px-6 md:px-10">
        <Link href="/tjenester" className="link-flow">{t('all')}</Link>
        <Link href="/bransjer" className="link-flow">{t('industries')}</Link>
      </div>
    </section>
  )
}
