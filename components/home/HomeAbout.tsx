'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import { gsap, useGSAP, MOTION_OK } from './motion'

export default function HomeAbout() {
  const root = useRef<HTMLElement>(null)
  const t = useTranslations('home.about')
  const v2 = useTranslations('homeV2')
  // "Én person. Hele byrået." splits into the two halves that part around the photo
  const [first, ...rest] = t('title').split(/(?<=\.)\s/)

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add(MOTION_OK, () => {
      const q = gsap.utils.selector(root)
      gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: q('[data-open]'), start: 'top 40%', end: 'bottom bottom', scrub: true } })
        .fromTo(q('[data-photo]'), { '--o': 1, rotation: -5 }, { '--o': 0, rotation: 0, duration: 1, ease: 'power1.inOut' }, 0)
        .fromTo(q('[data-photo] img'), { scale: 1.25 }, { scale: 1, duration: 1 }, 0)
        .fromTo(q('[data-half="0"]'), { x: '14vw' }, { x: 0, duration: 1, ease: 'power1.inOut' }, 0)
        .fromTo(q('[data-half="1"]'), { x: '-14vw' }, { x: 0, duration: 1, ease: 'power1.inOut' }, 0)
      gsap.fromTo(q('[data-word]'), { opacity: 0.18 }, {
        opacity: 1, stagger: 0.1, ease: 'none',
        scrollTrigger: { trigger: q('[data-words]'), start: 'top 82%', end: 'bottom 55%', scrub: true },
      })
    })
    return () => mm.revert()
  }, { scope: root })

  return (
    <section ref={root} data-nav="dark" className="bg-ink text-white">
      <div data-open className="relative motion-safe:h-[220svh]">
        <div className="relative h-svh overflow-hidden motion-safe:sticky motion-safe:top-0">
          <div data-photo className="frame-open [--ix:22%] [--iy:26%] md:[--ix:36%] md:[--iy:24%] absolute inset-0 overflow-hidden motion-reduce:inset-x-[30%] motion-reduce:inset-y-[15%]">
            <Image src="/ivan-about.jpg" alt={v2('hero.photoAlt')} fill sizes="100vw" className="object-cover object-[50%_24%]" />
          </div>
          <h2 className="relative flex h-full flex-col justify-between px-6 py-24 text-fluid-hero display-text !font-semibold !leading-[0.95] md:px-10 md:py-20 [text-shadow:0_0_2.5rem_rgb(var(--color-ink)/0.45)]">
            <span data-half="0">{first}</span>{' '}
            <span data-half="1" className="self-end text-right">{rest.join(' ')}</span>
          </h2>
        </div>
      </div>
      <div className="mx-auto max-w-[100rem] px-6 py-section md:px-10">
        <p data-words className="display-text max-w-[34ch] text-fluid-lead !font-medium !leading-[1.18] !tracking-[-0.02em] md:ml-[16%]">
          {t('intro').split(' ').map((word, i) => (
            <span key={i}><span data-word>{word}</span>{' '}</span>
          ))}
        </p>
        <div className="mt-10 max-w-[54ch] text-lg leading-relaxed text-white/80 md:ml-[16%]">
          <p>{t('origin')}</p>
          <div className="mt-6 flex flex-wrap gap-x-8 text-white">
            <Link href="/om-oss" className="link-flow">{v2('about.more')}</Link>
            <Link href="/vestland" className="link-flow">{v2('about.vestland')}</Link>
          </div>
        </div>
      </div>
    </section>
  )
}
