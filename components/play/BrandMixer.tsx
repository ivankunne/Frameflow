'use client'

import { useState } from 'react'
import { fieldClass, h2Class, labelClass, Section } from '@/components/ui/kit'

const copy = {
  no: {
    title: 'Bland din egen merkevare.', lead: 'Skriv inn navnet ditt, velg farger og form, og se hvordan det kler skiltet, kortet og posen.',
    name: 'Navnet på bedriften', fallback: 'Din bedrift', colors: 'Farger', mark: 'Symbol', type: 'Skrift', surprise: 'Overrask meg',
    palettes: ['Fjord', 'Solnedgang', 'Mose', 'Lyng', 'Regnfrakk'], marks: ['Sol', 'Bølge', 'Port', 'Gnist'], types: ['Trygg', 'Rund', 'Klassisk'], example: 'Eksempel på visittkort, skilt og handlepose for',
    note: 'En ekte profil starter med hvem kundene dine er. Men det er lov å leke litt først.',
  },
  en: {
    title: 'Mix your own brand.', lead: 'Type your name, pick colours and a symbol, and see how it suits the sign, the card and the bag.',
    name: 'Business name', fallback: 'Your business', colors: 'Colours', mark: 'Symbol', type: 'Lettering', surprise: 'Surprise me',
    palettes: ['Fjord', 'Sunset', 'Moss', 'Heather', 'Raincoat'], marks: ['Sun', 'Wave', 'Gate', 'Spark'], types: ['Steady', 'Round', 'Classic'], example: 'Example business card, sign and shopping bag for',
    note: 'A real identity starts with who your customers are. But you may play a little first.',
  },
}
// [main, on main, accent, paper]
const palettes = [
  ['--color-flow', '--color-bg', '--color-butter', '--color-sky'],
  ['--color-coral', '--color-ink', '--color-butter', '--color-blush'],
  ['--color-client-sportsbytte', '--color-bg', '--color-butter', '--color-mint'],
  ['--color-client-betlehem', '--color-bg', '--color-coral', '--color-blush'],
  ['--color-butter', '--color-ink', '--color-flow', '--color-bg-3'],
]
const fonts: React.CSSProperties[] = [
  { fontFamily: 'var(--font-bricolage)', fontWeight: 700, letterSpacing: '-0.04em' },
  { fontFamily: 'var(--font-figtree)', fontWeight: 800, letterSpacing: '-0.02em', textTransform: 'lowercase' },
  { fontFamily: 'Georgia, serif', fontWeight: 400, letterSpacing: '-0.01em' },
]
const marks = [
  <><circle key="a" cx="50" cy="50" r="22" /><g key="b" strokeWidth="9" strokeLinecap="round" stroke="currentColor"><path d="M50 8v10M50 82v10M8 50h10M82 50h10M20 20l7 7M73 73l7 7M80 20l-7 7M27 73l-7 7" /></g></>,
  <path key="w" d="M6 38c15-20 29-20 44 0s29 20 44 0M6 66c15-20 29-20 44 0s29 20 44 0" fill="none" stroke="currentColor" strokeWidth="13" strokeLinecap="round" />,
  <path key="g" d="M12 90V50a38 38 0 0 1 76 0v40H66V52a16 16 0 0 0-32 0v38Z" />,
  <path key="s" d="M50 4c5 30 16 41 46 46-30 5-41 16-46 46-5-30-16-41-46-46 30-5 41-16 46-46Z" />,
]
const color = (v: string) => `rgb(var(${v}))`

export default function BrandMixer({ lang }: { lang: 'no' | 'en' }) {
  const t = copy[lang]
  const [name, setName] = useState('')
  const [pick, setPick] = useState({ colors: 1, mark: 0, type: 0 })
  const [main, onMain, accent, paper] = palettes[pick.colors].map(color)
  const shown = name.trim() || t.fallback
  // `fits` is how many letters the surface has room for at full size
  const label = (fits: number) => <span style={{ ...fonts[pick.type], fontSize: `${Math.min(1, fits / shown.length)}em` }}>{shown}</span>
  const mark = (c: string, size: string) => <svg viewBox="0 0 100 100" style={{ color: c, fill: c, width: size, height: size }} className="shrink-0 transition-colors duration-500">{marks[pick.mark]}</svg>
  const other = (now: number, n: number) => (now + 1 + Math.floor(Math.random() * (n - 1))) % n

  const group = (key: keyof typeof pick, label: string, options: string[], face: (i: number) => React.ReactNode) => (
    <fieldset>
      <legend className={labelClass}>{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o, i) => (
          <button key={o} type="button" aria-pressed={pick[key] === i} aria-label={o} title={o} onClick={() => setPick({ ...pick, [key]: i })} className={`flex h-14 min-w-14 items-center justify-center overflow-hidden rounded-2xl bg-white text-ink transition-shadow ${pick[key] === i ? 'ring-[3px] ring-ink ring-offset-2 ring-offset-client-horbit' : 'ring-1 ring-ink/25 hover:ring-ink'}`}>
            {face(i)}
          </button>
        ))}
      </div>
    </fieldset>
  )

  return (
    <Section tone="lavender">
      <div className="grid gap-x-14 gap-y-12 lg:grid-cols-[1fr_1.35fr] lg:items-center">
        <div>
          <h2 className={h2Class}>{t.title}</h2>
          <p className="mt-5 max-w-[44ch] text-xl leading-relaxed">{t.lead}</p>
          <div className="mt-8 grid gap-6">
            <div>
              <label htmlFor="brand-name" className={labelClass}>{t.name}</label>
              <input id="brand-name" value={name} maxLength={22} autoComplete="off" onChange={(e) => setName(e.target.value)} placeholder={t.fallback} className={fieldClass} />
            </div>
            {group('colors', t.colors, t.palettes, (i) => <span className="flex h-full w-14">{[0, 2, 3].map((k) => <span key={k} className="h-full flex-1" style={{ background: color(palettes[i][k]) }} />)}</span>)}
            <div className="flex flex-wrap gap-x-8 gap-y-6">
              {group('mark', t.mark, t.marks, (i) => <svg viewBox="0 0 100 100" className="h-8 w-8 fill-current">{marks[i]}</svg>)}
              {group('type', t.type, t.types, (i) => <span className="text-2xl" style={fonts[i]}>Aa</span>)}
            </div>
            <button type="button" className="btn-flow justify-self-start bg-ink text-white" onClick={() => setPick({ colors: other(pick.colors, 5), mark: other(pick.mark, 4), type: other(pick.type, 3) })}>{t.surprise}</button>
          </div>
        </div>

        <div role="img" aria-label={`${t.example} ${shown}`} className="brand-stage relative aspect-[1/0.98] w-full overflow-hidden rounded-[2rem] transition-colors duration-500" style={{ background: paper }}>
          {/* Sign */}
          <div className="absolute left-[7%] top-[8%] flex h-[27%] w-[86%] items-center gap-[4cqw] rounded-[3cqw] px-[5cqw] shadow-[0_1.5rem_3rem_-1.25rem_rgb(var(--color-ink)/0.5)] transition-colors duration-500" style={{ background: main, color: onMain }}>
            {mark(accent, '14cqw')}
            <span className="min-w-0 flex-1 whitespace-nowrap text-[9.5cqw] leading-none">{label(10.5)}</span>
          </div>
          {/* Bag */}
          <div className="absolute bottom-[7%] left-[7%] w-[36%]">
            <div className="mx-auto h-[9cqw] w-[46%] translate-y-[1cqw] rounded-t-full border-[1.3cqw] border-b-0 transition-colors duration-500" style={{ borderColor: main }} />
            <div className="flex aspect-[1/1.12] flex-col items-center justify-center gap-[2.5cqw] rounded-[1.5cqw] bg-white shadow-[0_1.5rem_3rem_-1.25rem_rgb(var(--color-ink)/0.5)]">
              {mark(main, '15cqw')}
              <span className="whitespace-nowrap text-[4.2cqw] leading-none text-ink">{label(14)}</span>
            </div>
          </div>
          {/* Business cards */}
          <div className="absolute bottom-[21%] right-[7%] flex aspect-[1.7] w-[42%] -rotate-6 items-center justify-center rounded-[1.8cqw] shadow-[0_1.5rem_3rem_-1.25rem_rgb(var(--color-ink)/0.5)] transition-colors duration-500" style={{ background: accent }}>{mark(main, '13cqw')}</div>
          <div className="absolute bottom-[8%] right-[9%] flex aspect-[1.7] w-[42%] rotate-3 flex-col justify-between rounded-[1.8cqw] bg-white p-[3cqw] text-ink shadow-[0_1.5rem_3rem_-1.25rem_rgb(var(--color-ink)/0.5)]">
            <span className="flex items-center gap-[1.5cqw] whitespace-nowrap text-[4cqw] leading-none">{mark(main, '5cqw')}{label(12)}</span>
            <span className="grid gap-[1.2cqw]"><i className="block h-[1.1cqw] w-3/5 rounded-full bg-ink/25" /><i className="block h-[1.1cqw] w-2/5 rounded-full bg-ink/25" /></span>
          </div>
        </div>
      </div>
      <p className="mt-10 max-w-[58ch] text-lg">{t.note}</p>
    </Section>
  )
}
