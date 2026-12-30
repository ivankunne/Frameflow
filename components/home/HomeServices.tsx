'use client'

import { useRef } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import ObjectStage from '@/components/ui/ObjectStage'
import PeekList from '@/components/ui/PeekList'
import { Arrow, ObjectFigure, objectTone, rowStyle, Ticks, tones } from '@/components/ui/kit'
import { serviceName } from '@/lib/serviceNames'
import { gsap, useGSAP, MOTION_OK } from './motion'

/** The two that support a website, under the big webdesign card */
const support = [
  { key: 'foto', href: '/tjenester/foto-og-videografi' },
  { key: 'seo', href: '/tjenester/seo' },
] as const

const others = [
  { key: 'branding', href: '/tjenester/branding' },
  { key: 'sosiale', href: '/tjenester/sosiale-medier' },
  { key: 'markedsforing', href: '/tjenester/markedsforing' },
  { key: 'app', href: '/tjenester/app-utvikling' },
  { key: 'ai', href: '/tjenester/ai-automasjon' },
] as const

export type ServiceKey = 'webdesign' | (typeof support)[number]['key'] | (typeof others)[number]['key']

const card = 'group relative block h-full overflow-hidden rounded-[2rem] p-7 focus-visible:outline-offset-4 md:p-10'
const lift = 'transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.05]'

export default function HomeServices({ prices }: { prices: Record<ServiceKey, string> }) {
  const root = useRef<HTMLElement>(null)
  const t = useTranslations('homeV2.services')
  const locale = useLocale()

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add(MOTION_OK, () => {
      gsap.utils.toArray<HTMLElement>('[data-rise-in]').forEach((el) => {
        gsap.from(el, { y: 40, opacity: 0, duration: 0.9, ease: 'sine.out', scrollTrigger: { trigger: el, start: 'top 94%' } })
      })
    })
    return () => mm.revert()
  }, { scope: root })

  return (
    <section ref={root} data-nav="light" className="bg-bg text-ink py-section">
      <div className="mx-auto max-w-[100rem] px-6 md:px-10">
        <div className="mb-10 md:mb-14 flex flex-wrap items-end justify-between gap-x-12 gap-y-5">
          <h2 className="display-text text-fluid-title !font-semibold">{t('title')}</h2>
          <p className="max-w-[36ch] text-lg text-fg-muted">{t('intro')}</p>
        </div>
      </div>

      <ObjectStage className="mx-auto grid max-w-[100rem] gap-4 px-3 md:grid-cols-2 md:gap-6 md:px-10">
        <div data-rise-in className="md:col-span-2">
          <Link href="/tjenester/webdesign" className={`${card} ${tones[objectTone.webdesign].field} md:!p-14`}>
            <div className="grid items-center gap-x-12 gap-y-4 md:grid-cols-[1.35fr_1fr]">
              <div>
                <h3 className="display-text text-fluid-world !font-semibold !leading-[0.95] hyphens-auto">{serviceName('/tjenester/webdesign', locale)}</h3>
                <span className="mt-4 block max-w-[34ch] text-xl leading-snug md:mt-6 md:text-2xl md:leading-snug">{t('webdesignDesc')}</span>
                <Ticks items={[t('web1'), t('web2'), t('web3')]} className="mt-6 md:mt-8" />
                <span className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4 md:mt-10">
                  <span className="btn-flow bg-white text-ink">{t('read')}<Arrow /></span>
                  <span className="text-xl font-semibold tabular-nums">{t('from')} {prices.webdesign}</span>
                </span>
              </div>
              <ObjectFigure name="webdesign" className={`mx-auto w-[70%] max-w-[30rem] max-md:row-start-1 max-md:-my-4 md:w-full ${lift}`} />
            </div>
          </Link>
        </div>
        {support.map(({ key, href }) => (
          <div key={key} data-rise-in>
            <Link href={href} className={`${card} ${tones[objectTone[key]].field}`}>
              <div className="grid h-full grid-cols-[1fr_7.5rem] gap-x-4 lg:grid-cols-[1fr_minmax(9rem,16rem)]">
                <div className="flex flex-col">
                  <h3 className="display-text text-fluid-row !font-semibold">{serviceName(href, locale)}</h3>
                  <span className="mt-3 block max-w-[30ch] text-lg leading-snug">{t(`${key}Desc`)}</span>
                  <span className="mt-5 block text-lg font-semibold tabular-nums md:mt-auto md:pt-8">{t('from')} {prices[key]}</span>
                </div>
                <ObjectFigure name={key} className={`w-full self-center ${lift}`} />
              </div>
            </Link>
          </div>
        ))}
      </ObjectStage>

      <p className="display-text mx-auto mb-5 mt-14 max-w-[100rem] px-6 text-2xl !font-semibold md:mt-20 md:px-10 md:text-3xl">{t('more')}</p>
      <PeekList objects={others.map((s) => s.key)}>
        <ul data-list className="border-t border-ink/15">
          {others.map(({ key, href }, i) => (
            <li key={key} data-row={i} className="border-b border-ink/15">
              <Link href={href} data-tile style={rowStyle(objectTone[key])} className="row-flow group relative block overflow-hidden focus-visible:outline-offset-[-4px]">
                <span className="relative mx-auto grid max-w-[100rem] grid-cols-[1fr_auto] items-baseline gap-x-5 px-6 py-4 md:px-10 lg:grid-cols-[1.1fr_14vw_1fr_10rem] lg:gap-x-8 lg:py-5 min-[1600px]:grid-cols-[1.1fr_15rem_1fr_10rem]">
                  <h3 className="display-text text-[1.35rem] !font-semibold transition-transform duration-500 ease-out motion-safe:lg:group-hover:translate-x-5 md:text-[1.75rem]">{serviceName(href, locale)}</h3>
                  <span data-text className="text-lg leading-snug max-lg:hidden lg:col-start-3">{t(`${key}Desc`)}</span>
                  <span className="font-semibold whitespace-nowrap tabular-nums md:text-lg lg:text-right">{t('from')} {prices[key]}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </PeekList>
      <div className="mx-auto mt-10 flex max-w-[100rem] flex-wrap items-center gap-x-8 gap-y-3 px-6 md:px-10">
        <Link href="/tilbud" className="btn-flow bg-flow text-white">{t('quote')}<Arrow /></Link>
        <Link href="/tjenester" className="link-flow">{t('all')}</Link>
        <Link href="/bransjer" className="link-flow">{t('industries')}</Link>
      </div>
    </section>
  )
}
