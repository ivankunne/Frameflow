'use client'

import { useRef } from 'react'
import { useTranslations } from 'next-intl'
import GoogleStars from '@/components/ui/GoogleStars'
import { GOOGLE_PROFILE } from '@/lib/constants'
import { gsap, useGSAP, MOTION_OK } from './motion'

const quotes = [
  { id: 't3', tone: 'bg-client-pawtraits text-ink', google: true },
  { id: 't2', tone: 'bg-client-horbit text-ink', google: false },
  { id: 't1', tone: 'bg-client-sportsbytte text-white', google: false },
] as const

export default function HomeClients() {
  const root = useRef<HTMLElement>(null)
  const t = useTranslations('home.testimonials')
  const v2 = useTranslations('homeV2.clients')

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add(MOTION_OK, () => {
      const cards = gsap.utils.toArray<HTMLElement>('[data-quote]')
      // Each quote slides over the one before, which leans back
      cards.slice(1).forEach((card, i) => {
        const scrollTrigger = { trigger: card, start: 'top bottom', end: 'top 20%', scrub: true }
        gsap.fromTo(card, { rotation: 5 }, { rotation: 0, ease: 'none', scrollTrigger })
        gsap.fromTo(cards[i].firstElementChild, { scale: 1, rotation: 0 }, { scale: 0.88, rotation: -3, ease: 'none', scrollTrigger })
      })
    })
    return () => mm.revert()
  }, { scope: root })

  return (
    <section ref={root} data-nav="light" className="overflow-x-clip bg-bg px-3 py-section md:px-10">
      <h2 className="display-text mx-auto mb-10 max-w-[95rem] px-3 text-fluid-title !font-semibold text-ink md:mb-14 md:px-0">{v2('title')}</h2>
      <div className="mx-auto max-w-[95rem]">
        {quotes.map(({ id, tone, google }) => (
          <div key={id} data-quote className="mb-6 motion-safe:sticky motion-safe:top-[12svh]">
            <figure className={`${tone} flex min-h-[72svh] flex-col justify-between gap-10 rounded-[2rem] p-7 md:gap-12 md:p-16`}>
              <div>
                {google && <div className="mb-6 md:mb-8"><GoogleStars label={t('t3Stars')} /></div>}
                <blockquote className={`display-text ${google ? 'max-w-[44ch] text-[clamp(1.3rem,2.6vw,2.6rem)]' : 'max-w-[30ch] text-fluid-lead'} !font-medium !leading-[1.15]`}>«{t(id)}»</blockquote>
              </div>
              <figcaption className="text-lg">
                <span className="font-semibold">{t(`${id}Author`)}</span><br />
                {google ? (
                  <>
                    {t('t3Role')}
                    <span className="flex flex-wrap items-baseline gap-x-6">
                      <a href={GOOGLE_PROFILE} target="_blank" rel="noopener" className="link-flow">{t('t3Link')}</a>
                      {t('t3Note') && <span>{t('t3Note')}</span>}
                    </span>
                  </>
                ) : `${t(`${id}JobTitle`)}, ${t(`${id}Role`)}`}
              </figcaption>
            </figure>
          </div>
        ))}
      </div>
    </section>
  )
}
