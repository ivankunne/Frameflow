'use client'

import { useRef } from 'react'
import { useTranslations } from 'next-intl'
import { gsap, useGSAP, MOTION_OK } from './motion'

const quotes = [
  { id: 't2', tone: 'bg-client-horbit text-ink' },
  { id: 't1', tone: 'bg-client-sportsbytte text-white' },
] as const

export default function HomeClients() {
  const root = useRef<HTMLElement>(null)
  const t = useTranslations('home.testimonials')
  const v2 = useTranslations('homeV2.clients')

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add(MOTION_OK, () => {
      const cards = gsap.utils.toArray<HTMLElement>('[data-quote]')
      // The next quote slides over; the one beneath leans back
      gsap.to(cards[0], { scale: 0.88, rotation: -3, ease: 'none', scrollTrigger: { trigger: cards[1], start: 'top bottom', end: 'top 20%', scrub: true } })
      gsap.from(cards[1], { rotation: 5, ease: 'none', scrollTrigger: { trigger: cards[1], start: 'top bottom', end: 'top 20%', scrub: true } })
    })
    return () => mm.revert()
  }, { scope: root })

  return (
    <section ref={root} data-nav="light" className="overflow-x-clip bg-bg px-3 py-section md:px-10">
      <h2 className="display-text mx-auto mb-10 max-w-[95rem] px-3 text-fluid-title !font-semibold text-ink md:mb-14 md:px-0">{v2('title')}</h2>
      <div className="mx-auto max-w-[95rem]">
        {quotes.map(({ id, tone }) => (
          <figure key={id} data-quote className={`${tone} mb-6 flex min-h-[72svh] flex-col justify-between gap-12 rounded-[2rem] p-7 motion-safe:sticky motion-safe:top-[12svh] md:p-16`}>
            <blockquote className="display-text max-w-[30ch] text-fluid-lead !font-medium !leading-[1.15]">«{t(id)}»</blockquote>
            <figcaption className="text-lg"><span className="font-semibold">{t(`${id}Author`)}</span><br />{t(`${id}JobTitle`)}, {t(`${id}Role`)}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
