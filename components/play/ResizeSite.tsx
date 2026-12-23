'use client'

import { useEffect, useRef, useState } from 'react'
import { h2Class, Section } from '@/components/ui/kit'

const copy = {
  no: {
    title: 'Dra, og se nettsiden tilpasse seg.', lead: 'Nettstedet ditt åpnes på alt fra små telefoner til store skjermer. Dra i kontrollen og se hva som skjer med innholdet.',
    slider: 'Skjermbredde', devices: ['Mobil', 'Nettbrett', 'Skrivebord'],
    site: { name: 'Bakeriet', nav: ['Meny', 'Bestill', 'Om oss'], h: 'Ferskt brød, hver morgen', p: 'Stekt i steinovn siden klokka fire.', cta: 'Bestill til i morgen', cards: ['Surdeig', 'Skillingsboller', 'Kaker'] },
  },
  en: {
    title: 'Drag, and watch the website adapt.', lead: 'Your website is opened on everything from small phones to large screens. Drag the control and see what happens to the content.',
    slider: 'Screen width', devices: ['Phone', 'Tablet', 'Desktop'],
    site: { name: 'The Bakery', nav: ['Menu', 'Order', 'About'], h: 'Fresh bread, every morning', p: 'Out of the stone oven since four.', cta: 'Order for tomorrow', cards: ['Sourdough', 'Cinnamon buns', 'Cakes'] },
  },
}
const MIN = 320
const MAX = 1100

/** A small site in a frame. The slider sets its width; container queries do the rest. */
export default function ResizeSite({ lang }: { lang: 'no' | 'en' }) {
  const t = copy[lang]
  const stage = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(MAX)
  const [room, setRoom] = useState({ w: MAX, h: 600 })

  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setRoom({ w: e.contentRect.width, h: e.contentRect.height }))
    ro.observe(stage.current!)
    return () => ro.disconnect()
  }, [])

  const height = 620
  const scale = Math.min(1, room.w / width, room.h / height)
  const device = t.devices[width < 600 ? 0 : width < 900 ? 1 : 2]

  return (
    <Section tone="sky">
      <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-5">
        <h2 className={`${h2Class} max-w-[16ch]`}>{t.title}</h2>
        <p className="max-w-[44ch] text-xl leading-relaxed">{t.lead}</p>
      </div>

      <div ref={stage} aria-hidden="true" className="relative mt-10 h-[min(38rem,120vw)] md:mt-14">
        <div className="absolute left-1/2 top-1/2" style={{ width, height, transform: `translate(-50%, -50%) scale(${scale})` }}>
          <div className={`mini-site h-full overflow-hidden bg-white shadow-[0_2.5rem_5rem_-2rem_rgb(var(--color-ink)/0.5)] ${width < 600 ? 'rounded-[2.75rem] ring-[10px] ring-ink' : 'rounded-3xl ring-[6px] ring-ink'}`}>
            <div className="mini-nav">
              <span className="display-text text-2xl">{t.site.name}</span>
              <span className="mini-links">{t.site.nav.map((n) => <span key={n}>{n}</span>)}</span>
              <span className="mini-burger"><i /><i /></span>
            </div>
            <div className="mini-hero">
              <div>
                <p className="display-text mini-h">{t.site.h}</p>
                <p className="mt-3 text-lg">{t.site.p}</p>
                <span className="mt-5 inline-flex h-12 items-center rounded-2xl bg-ink px-6 font-semibold text-white">{t.site.cta}</span>
              </div>
              <svg viewBox="0 0 300 210" className="mini-pic">
                <ellipse cx="150" cy="186" rx="126" ry="14" fill="rgb(var(--color-ink) / 0.14)" />
                <path d="M28 142c0-58 54-96 122-96s122 38 122 96c0 26-18 40-44 40H72c-26 0-44-14-44-40Z" fill="rgb(var(--color-coral))" />
                <path d="M88 74l34 54M138 62l34 58M190 66l28 48" stroke="rgb(var(--color-butter))" strokeWidth="15" strokeLinecap="round" />
              </svg>
            </div>
            <div className="mini-cards">
              {t.site.cards.map((c, i) => <div key={c} className={['bg-mint', 'bg-blush', 'bg-client-horbit'][i]}>{c}</div>)}
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-[44rem]">
        <label className="flex justify-between text-lg font-semibold" htmlFor="site-width"><span>{t.slider}</span><span className="tabular-nums">{device}, {width} px</span></label>
        <input id="site-width" type="range" min={MIN} max={MAX} step={10} value={width} onChange={(e) => setWidth(+e.target.value)} aria-valuetext={`${device}, ${width} px`} className="range-flow mt-3" />
      </div>
    </Section>
  )
}
