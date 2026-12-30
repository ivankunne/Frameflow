'use client'

import { useState } from 'react'
import { Link } from '@/i18n/navigation'
import { Arrow, h2Class, Section } from '@/components/ui/kit'

const copy = {
  no: {
    title: 'Hva skal til for å klatre på Google?', lead: 'Kryss av for det som er på plass, og se bedriften din flytte seg oppover.',
    you: 'Din bedrift', yours: 'dinbedrift.no', other: 'En konkurrent', query: 'rørlegger bergen', now: 'Plass',
    steps: [
      ['Siden laster raskt', 'Folk går tilbake til søket når de må vente.'],
      ['Teksten svarer på det kundene spør om', 'Pris, område og hvor fort du kan komme.'],
      ['Google-profilen er fylt ut', 'Åpningstider, bilder og ferske omtaler.'],
      ['Andre lokale nettsteder lenker til deg', 'Leverandører, foreninger og lokalavisen.'],
    ],
    note: 'Forenklet illustrasjon. I virkeligheten teller mange flere ting, og ingen kan garantere deg førsteplassen.',
    check: 'Sjekk din egen nettside gratis',
  },
  en: {
    title: 'What does it take to climb on Google?', lead: 'Tick off what is in place, and watch your business move up.',
    you: 'Your business', yours: 'yourbusiness.no', other: 'A competitor', query: 'plumber bergen', now: 'Position',
    steps: [
      ['The page loads fast', 'People go back to the results when they have to wait.'],
      ['The text answers what customers ask', 'Price, area and how soon you can come.'],
      ['The Google profile is filled in', 'Opening hours, photos and recent reviews.'],
      ['Other local websites link to you', 'Suppliers, associations and the local paper.'],
    ],
    note: 'A simplified illustration. In reality many more things count, and nobody can guarantee you first place.',
    check: 'Check your own website for free',
  },
}

export default function RankClimb({ lang }: { lang: 'no' | 'en' }) {
  const t = copy[lang]
  const [done, setDone] = useState<boolean[]>([true, false, false, false])
  const count = done.filter(Boolean).length
  const place = 5 - count

  return (
    <Section tone="ink">
      <h2 className={`${h2Class} max-w-[18ch]`}>{t.title}</h2>
      <p className="mt-5 max-w-[46ch] text-xl leading-relaxed">{t.lead}</p>
      <div className="mt-12 grid items-start gap-6 lg:grid-cols-2 lg:gap-14">
        <div className="grid gap-3">
          {t.steps.map(([title, text], i) => (
            <label key={title} className={`flex cursor-pointer items-start gap-4 rounded-3xl p-5 transition-colors duration-300 md:p-6 ${done[i] ? 'bg-butter text-ink' : 'bg-white/10 hover:bg-white/20'} has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-white`}>
              <input type="checkbox" checked={done[i]} onChange={() => setDone(done.map((d, j) => (j === i ? !d : d)))} className="mt-1 h-6 w-6 shrink-0 accent-ink outline-none" />
              <span><span className="block text-xl font-semibold leading-snug">{title}</span><span className="mt-1 block text-lg leading-snug">{text}</span></span>
            </label>
          ))}
        </div>
        <div className="rounded-[2rem] bg-white p-4 text-ink md:p-7">
          <div className="flex items-center justify-between gap-4 rounded-2xl bg-bg-2 px-5 py-4 text-lg">
            <span>{t.query}</span>
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><circle cx="10.5" cy="10.5" r="6.5" /><path d="M15.5 15.5L21 21" /></svg>
          </div>
          <div aria-hidden="true" className="relative mt-4 h-[27.5rem]">
            {[0, 1, 2, 3, 4].map((id) => {
              const mine = id === 4
              const row = mine ? place - 1 : id < place - 1 ? id : id + 1
              return (
                <div key={id} style={{ transform: `translateY(${row * 5.5}rem) scale(${mine ? 1.03 : 1})` }} className={`absolute inset-x-0 flex h-20 items-center gap-4 rounded-2xl px-4 transition-transform duration-700 ease-out motion-reduce:transition-none ${mine ? 'z-10 bg-flow text-white shadow-[0_1rem_2rem_-0.75rem_rgb(var(--color-ink)/0.6)]' : 'bg-bg-2'}`}>
                  <span className="display-text w-8 text-3xl !font-semibold tabular-nums">{row + 1}</span>
                  <span className="min-w-0"><span className="block text-lg font-semibold leading-tight">{mine ? t.you : t.other}</span>{mine ? <span className="block">{t.yours}</span> : <span className="mt-2 block h-2.5 w-40 max-w-full rounded-full bg-ink/15" />}</span>
                </div>
              )
            })}
          </div>
          <p role="status" className="sr-only">{t.you}: {t.now} {place}</p>
        </div>
      </div>
      <p className="mt-8 max-w-[62ch] text-lg">{t.note}</p>
      <Link href="/nettsidesjekk" className="btn-flow mt-7 bg-butter text-ink">{t.check}<Arrow /></Link>
    </Section>
  )
}
