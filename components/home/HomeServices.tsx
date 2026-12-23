'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { useLocale, useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import PeekList from '@/components/ui/PeekList'
import { objectTone, rowStyle } from '@/components/ui/kit'
import { serviceName } from '@/lib/serviceNames'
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
  const locale = useLocale()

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
      <PeekList objects={services.map((s) => s.key)}>
        <ul data-list className="border-t border-ink/15">
          {services.map(({ key, href }, i) => (
            <li key={key} data-row={i} className="border-b border-ink/15 [perspective:900px]">
              <Link href={href} data-tile style={rowStyle(objectTone[key])} className="row-flow group relative block overflow-hidden focus-visible:outline-offset-[-4px]">
                <span data-row-in className="relative mx-auto grid max-w-[100rem] grid-cols-[1fr_6.5rem] items-center gap-x-5 gap-y-1 px-6 py-5 md:grid-cols-[1fr_9rem] md:px-10 lg:grid-cols-[1.1fr_14vw_1fr_10rem] lg:gap-x-8 min-[1600px]:grid-cols-[1.1fr_15rem_1fr_10rem] lg:py-7">
                  <h3 className="display-text text-fluid-row !font-semibold hyphens-auto transition-transform duration-500 ease-out motion-safe:lg:group-hover:translate-x-5">{serviceName(href, locale)}</h3>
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
      </PeekList>
      <div className="mx-auto mt-10 flex max-w-[100rem] flex-wrap items-center gap-x-8 gap-y-3 px-6 md:px-10">
        <Link href="/tilbud" className="btn-flow bg-flow text-white">{t('quote')}</Link>
        <Link href="/tjenester" className="link-flow">{t('all')}</Link>
        <Link href="/bransjer" className="link-flow">{t('industries')}</Link>
      </div>
    </section>
  )
}
