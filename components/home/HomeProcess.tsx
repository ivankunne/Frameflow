'use client'

import { useRef } from 'react'
import { useTranslations } from 'next-intl'
import { gsap, useGSAP, MOTION_OK } from './motion'

const steps = ['1', '2', '3', '4'] as const

export default function HomeProcess() {
  const root = useRef<HTMLElement>(null)
  const t = useTranslations('home.process')

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add(MOTION_OK, () => {
      const q = gsap.utils.selector(root)
      // The ribbon runs from the first card to behind the last. It only ever travels downwards, so uncovering it from the top reads as drawing
      gsap.fromTo(q('[data-ribbon]'), { '--b': '100%' }, {
        '--b': '-40%', ease: 'none',
        scrollTrigger: { trigger: q('[data-track]'), start: 'top 70%', end: 'bottom 45%', scrub: true },
      })
      q('[data-step]').forEach((step) => {
        gsap.from(step, { y: 70, scale: 0.95, opacity: 0, duration: 1, ease: 'sine.out', scrollTrigger: { trigger: step, start: 'top 90%' } })
      })
    })
    return () => mm.revert()
  }, { scope: root })

  return (
    <section ref={root} data-mood data-nav="dark" className="relative overflow-hidden bg-flow text-white py-section">
      <div className="mx-auto max-w-[100rem] px-6 md:px-10">
        <h2 className="display-text text-fluid-title !font-semibold">{t('title')}</h2>
        <div data-track className="relative mt-14 md:mt-20">
          <svg data-ribbon aria-hidden="true" viewBox="0 0 1000 1600" preserveAspectRatio="none" className="ribbon-draw absolute inset-0 hidden h-full w-full overflow-visible md:block">
            <path d="M210 0C210 180 780 170 780 430S230 640 230 830S790 1000 790 1230V1420" fill="none" stroke="rgb(var(--color-ink))" strokeWidth="64" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          </svg>
          <ol className="relative grid gap-5 md:gap-0">
            {steps.map((n, i) => (
              <li key={n} data-step={i} className={`rounded-[1.75rem] bg-white p-7 text-ink md:w-[46%] md:p-11 ${i % 2 ? 'md:ml-auto' : ''} ${i ? 'md:-mt-16' : ''}`}>
                <span aria-hidden="true" className="display-text text-6xl !font-semibold text-flow md:text-8xl">{n}</span>
                <h3 className="display-text mt-5 text-2xl !font-semibold md:text-4xl">{t(`step${n}Title`)}</h3>
                <p className="mt-3 text-lg leading-relaxed">{t(`step${n}Desc`)}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
