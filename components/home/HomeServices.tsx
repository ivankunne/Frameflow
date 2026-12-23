'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import { gsap, useGSAP, MOTION_OK } from './motion'

const services = [
  { key: 'webdesign', href: '/tjenester/webdesign', frame: 'betlehem-a' },
  { key: 'seo', href: '/tjenester/seo', frame: 'sportsbytte-d' },
  { key: 'branding', href: '/tjenester/branding', frame: 'h-orbit-a' },
  { key: 'foto', href: '/tjenester/foto-og-videografi', frame: 'ivan' },
  { key: 'sosiale', href: '/tjenester/sosiale-medier', frame: 'h-orbit-e' },
  { key: 'markedsforing', href: '/tjenester/markedsforing', frame: 'sportsbytte-b' },
  { key: 'app', href: '/tjenester/app-utvikling', frame: 'h-orbit-b' },
  { key: 'ai', href: '/tjenester/ai-automasjon', frame: 'sportsbytte-e' },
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
    // A frame trails the cursor and leans into the movement
    mm.add(`${MOTION_OK} and (hover: hover) and (min-width: 1024px)`, () => {
      const list = root.current!.querySelector<HTMLElement>('[data-list]')!
      const peek = root.current!.querySelector<HTMLElement>('[data-peek]')!
      const images = gsap.utils.toArray<HTMLElement>('[data-peek-img]')
      gsap.set(peek, { xPercent: -50, yPercent: -50, scale: 0.4, autoAlpha: 0 })
      const x = gsap.quickTo(peek, 'x', { duration: 0.6, ease: 'power3' })
      const y = gsap.quickTo(peek, 'y', { duration: 0.6, ease: 'power3' })
      const lean = gsap.quickTo(peek, 'rotation', { duration: 0.5, ease: 'power3' })
      let lastX = 0
      const move = (e: PointerEvent) => {
        x(e.clientX); y(e.clientY)
        lean(gsap.utils.clamp(-16, 16, (e.clientX - lastX) * 0.9))
        lastX = e.clientX
      }
      const enter = (e: PointerEvent) => {
        gsap.set(peek, { x: e.clientX, y: e.clientY })
        gsap.to(peek, { scale: 1, autoAlpha: 1, duration: 0.45, ease: 'power3.out' })
      }
      const leave = () => gsap.to(peek, { scale: 0.4, autoAlpha: 0, duration: 0.3, ease: 'power2.in' })
      const over = (e: PointerEvent) => {
        const row = (e.target as Element).closest<HTMLElement>('[data-row]')
        if (!row) return
        const i = Number(row.dataset.row)
        images.forEach((img, j) => gsap.to(img, { yPercent: j === i ? 0 : j < i ? -101 : 101, duration: 0.55, ease: 'power3.out', overwrite: true }))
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
      <ul data-list className="border-t border-ink/15">
        {services.map(({ key, href }, i) => (
          <li key={key} data-row={i} className="border-b border-ink/15 [perspective:900px]">
            <Link href={href} className="row-flow group relative block overflow-hidden focus-visible:outline-offset-[-4px]">
              <span data-row-in className="relative mx-auto grid max-w-[100rem] items-baseline gap-x-8 gap-y-1 px-6 py-5 md:grid-cols-[1.2fr_1fr_auto] md:px-10 md:py-7">
                <h3 className="display-text text-fluid-row !font-semibold transition-transform duration-500 ease-out motion-safe:lg:group-hover:translate-x-5">{t(key)}</h3>
                <span className="text-lg opacity-75">{t(`${key}Desc`)}</span>
                <span className="text-lg font-semibold whitespace-nowrap tabular-nums md:text-right">{t('from')} {prices[key]}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="mx-auto mt-8 flex max-w-[100rem] flex-wrap gap-x-8 px-6 md:px-10">
        <Link href="/tjenester" className="link-flow">{t('all')}</Link>
        <Link href="/bransjer" className="link-flow">{t('industries')}</Link>
      </div>

      <div data-peek aria-hidden="true" className="invisible fixed left-0 top-0 z-30 hidden h-64 w-52 overflow-hidden rounded-2xl pointer-events-none lg:block motion-reduce:!hidden">
        {services.map(({ key, frame }) => (
          <div key={key} data-peek-img className="absolute inset-0">
            <Image src={`/frames/${frame}.webp`} alt="" fill sizes="208px" className="object-cover object-left-top" />
          </div>
        ))}
      </div>
    </section>
  )
}
