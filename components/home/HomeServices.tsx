'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import { gsap, useGSAP, MOTION_OK } from './motion'

// `span` is the tile's place in the grid: two large, then two rows of three
const services = [
  { key: 'webdesign', href: '/tjenester/webdesign', tone: 'bg-flow text-white', span: 'md:col-span-2 lg:col-span-7', wide: true },
  { key: 'seo', href: '/tjenester/seo', tone: 'bg-butter text-ink', span: 'lg:col-span-5' },
  { key: 'branding', href: '/tjenester/branding', tone: 'bg-client-horbit text-ink', span: 'lg:col-span-4' },
  { key: 'foto', href: '/tjenester/foto-og-videografi', tone: 'bg-sky text-ink', span: 'lg:col-span-4' },
  { key: 'sosiale', href: '/tjenester/sosiale-medier', tone: 'bg-coral text-ink', span: 'lg:col-span-4' },
  { key: 'markedsforing', href: '/tjenester/markedsforing', tone: 'bg-ink text-white', span: 'lg:col-span-4' },
  { key: 'app', href: '/tjenester/app-utvikling', tone: 'bg-mint text-ink', span: 'lg:col-span-4' },
  { key: 'ai', href: '/tjenester/ai-automasjon', tone: 'bg-blush text-ink', span: 'md:col-span-2 lg:col-span-4' },
] as const

export type ServiceKey = (typeof services)[number]['key']

export default function HomeServices({ prices }: { prices: Record<ServiceKey, string> }) {
  const root = useRef<HTMLElement>(null)
  const t = useTranslations('homeV2.services')

  // The still images are there from the start; the live objects take over close to the section
  useEffect(() => {
    const el = root.current
    if (!el || !window.matchMedia(MOTION_OK).matches) return
    let cancelled = false
    let destroy: (() => void) | undefined
    const near = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      near.disconnect()
      import('./serviceStage')
        .then(({ createServiceStage }) => {
          if (!cancelled) destroy = createServiceStage([...el.querySelectorAll<HTMLCanvasElement>('canvas[data-object]')])
        })
        .catch(() => { /* No WebGL: the stills stay */ })
    }, { rootMargin: '100% 0px' })
    near.observe(el)
    return () => { cancelled = true; near.disconnect(); destroy?.() }
  }, [])

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add(MOTION_OK, () => {
      gsap.utils.toArray<HTMLElement>('[data-rise-tile]').forEach((tile, i) => {
        gsap.from(tile, {
          y: 110, rotation: i % 2 ? 3 : -3, scale: 0.94, duration: 1, ease: 'power3.out', clearProps: 'transform',
          scrollTrigger: { trigger: tile, start: 'top 96%' },
        })
      })
    })
    return () => mm.revert()
  }, { scope: root })

  return (
    <section ref={root} data-nav="light" className="overflow-hidden bg-bg text-ink py-section">
      <div className="mx-auto max-w-[100rem] px-4 md:px-10">
        <div className="mb-10 md:mb-16 flex flex-wrap items-end justify-between gap-x-12 gap-y-5 max-md:px-2">
          <h2 className="display-text text-fluid-title !font-semibold">{t('title')}</h2>
          <p className="max-w-[36ch] text-lg text-fg-muted">{t('intro')}</p>
        </div>
        <ul className="grid gap-3 md:grid-cols-2 md:gap-5 lg:grid-cols-12">
          {services.map((service) => {
            const { key, href, tone, span } = service
            const wide = 'wide' in service
            return (
              <li key={key} data-rise-tile className={span}>
                <Link
                  href={href}
                  data-tile
                  className={`${tone} group grid h-full grid-cols-[1fr_36%] grid-rows-[1fr_auto] gap-x-2 overflow-hidden rounded-[1.75rem] p-5 md:p-8 focus-visible:outline-offset-4 ${
                    wide ? 'md:grid-cols-[2fr_3fr]' : 'md:grid-cols-1 md:grid-rows-[auto_1fr_auto]'
                  }`}
                >
                  <div className="relative z-10">
                    <h3 className={`display-text !font-semibold hyphens-auto text-[1.4rem] ${wide ? 'md:text-fluid-lead' : 'md:text-[1.75rem] xl:text-[2.1rem]'}`}>{t(key)}</h3>
                    <p className={`mt-2 leading-snug md:text-lg ${wide ? 'md:mt-4 md:text-xl' : ''}`}>{t(`${key}Desc`)}</p>
                  </div>
                  <div
                    aria-hidden="true"
                    className={`relative col-start-2 row-span-2 row-start-1 aspect-square w-[118%] self-center justify-self-center ${
                      wide ? 'md:w-full' : 'md:col-start-1 md:row-span-1 md:row-start-2 md:w-full md:max-w-[26rem]'
                    }`}
                  >
                    <canvas data-object={key} className="peer absolute inset-0 h-full w-full opacity-0 data-[ready]:opacity-100" />
                    <Image src={`/objects/${key}.webp`} alt="" fill sizes="(min-width: 1024px) 34vw, (min-width: 768px) 45vw, 40vw" className="object-contain peer-data-[ready]:opacity-0" />
                  </div>
                  <span className="relative z-10 mt-4 text-lg font-semibold whitespace-nowrap tabular-nums md:text-xl">{t('from')} {prices[key]}</span>
                </Link>
              </li>
            )
          })}
        </ul>
        <div className="mt-8 flex flex-wrap gap-x-8 max-md:px-2">
          <Link href="/tjenester" className="link-flow">{t('all')}</Link>
          <Link href="/bransjer" className="link-flow">{t('industries')}</Link>
        </div>
      </div>
    </section>
  )
}
