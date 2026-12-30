import Image from 'next/image'
import { Link } from '@/i18n/navigation'
import type { ObjectKey } from '@/components/home/serviceObjects'
import type { IndustrySlug } from '@/lib/industryContent'

/** The parts every page is built from. No hooks, so they render on the server. */

export const tones = {
  flow: { field: 'bg-flow text-white', nav: 'dark', row: '--color-flow' },
  ink: { field: 'bg-ink text-white', nav: 'dark', row: '--color-ink' },
  butter: { field: 'bg-butter text-ink', nav: 'light', row: '--color-butter' },
  lavender: { field: 'bg-client-horbit text-ink', nav: 'light', row: '--color-client-horbit' },
  sky: { field: 'bg-sky text-ink', nav: 'light', row: '--color-sky' },
  coral: { field: 'bg-coral text-ink', nav: 'light', row: '--color-coral' },
  mint: { field: 'bg-mint text-ink', nav: 'light', row: '--color-mint' },
  blush: { field: 'bg-blush text-ink', nav: 'light', row: '--color-blush' },
  sage: { field: 'bg-client-bara text-ink', nav: 'light', row: '--color-client-bara' },
  sun: { field: 'bg-client-pawtraits text-ink', nav: 'light', row: '--color-client-pawtraits' },
  wine: { field: 'bg-client-betlehem text-white', nav: 'dark', row: '--color-client-betlehem' },
  pine: { field: 'bg-client-sportsbytte text-white', nav: 'dark', row: '--color-client-sportsbytte' },
} as const
export type Tone = keyof typeof tones

export const isDark = (tone: Tone) => tones[tone].nav === 'dark'
export const primaryButton = (tone?: Tone) => `btn-flow ${tone && isDark(tone) ? 'bg-white text-ink' : 'bg-ink text-white'}`

/** Points the way on everything that can be opened */
export function Arrow({ down = false }: { down?: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={`go-arrow ml-2.5 h-5 w-5 shrink-0 ${down ? 'rotate-90' : ''}`} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12h16M13 5l7 7-7 7" /></svg>
  )
}

/** Colours for a .row-flow row */
export const rowStyle = (tone: Tone) =>
  ({ '--row': `var(${tones[tone].row})`, '--row-ink': isDark(tone) ? '255 255 255' : 'var(--color-ink)' }) as React.CSSProperties

export const objectTone = {
  webdesign: 'flow', seo: 'butter', branding: 'lavender', foto: 'sky', sosiale: 'coral', markedsforing: 'ink', app: 'mint', ai: 'blush',
  aiseo: 'lavender', butikk: 'sky', brev: 'coral', fjell: 'mint', bok: 'butter', prosjekter: 'blush', tilbud: 'sky',
} as const satisfies Partial<Record<ObjectKey, Tone>>

/** One colour per industry, shared by the list and the page */
export const industryTone = {
  tannlege: 'lavender', eiendomsmegler: 'coral', advokat: 'sky', restaurant: 'butter', frisor: 'mint', fysioterapeut: 'blush',
  handverker: 'sky', regnskapsforer: 'lavender', treningssenter: 'coral', bilverksted: 'butter', veterinaer: 'mint', optiker: 'blush',
} as const satisfies Record<IndustrySlug, Tone>

/** The colour each client's cut-out cover stands on */
export const clientTone = (slug: string): Tone =>
  ({ 'bara-eiendom': 'sage', pawtraits: 'sun', betlehem: 'wine', 'h-orbit': 'lavender', sportsbytte: 'pine' } as Record<string, Tone>)[slug] ?? 'sky'

export const shell = 'mx-auto max-w-[100rem] px-6 md:px-10'
export const h2Class = 'display-text text-fluid-title !font-semibold [overflow-wrap:anywhere]'
export const bodyClass = 'text-lg leading-relaxed'

/** A 3D object: a still from the server, a live canvas when an ObjectStage surrounds it */
export function ObjectFigure({ name, className = '', priority = false, hero = false }: { name: ObjectKey; className?: string; priority?: boolean; hero?: boolean }) {
  return (
    <div aria-hidden="true" {...(hero ? { 'data-morph-to': '' } : { 'data-morph': '' })} className={`relative aspect-square ${className}`}>
      <canvas data-object={name} className="peer absolute inset-0 h-full w-full opacity-0 data-[ready]:opacity-100" />
      <Image src={`/objects/${name}.webp`} alt="" fill priority={priority} sizes="(min-width: 1024px) 36vw, 70vw" className="object-contain peer-data-[ready]:opacity-0" />
    </div>
  )
}

export function Section({ tone, className = '', children }: { tone?: Tone | 'soft'; className?: string; children: React.ReactNode }) {
  const look = !tone ? { field: 'bg-bg text-ink', nav: 'light' } : tone === 'soft' ? { field: 'bg-bg-2 text-ink', nav: 'light' } : tones[tone]
  return (
    <section data-nav={look.nav} className={`${look.field} overflow-clip py-section ${className}`}>
      <div className={shell}>{children}</div>
    </section>
  )
}

export function Crumbs({ items, label }: { items: { name: string; href?: string }[]; label: string }) {
  return (
    <nav aria-label={label} className="mb-6 flex flex-wrap items-center gap-x-2 text-sm font-medium md:mb-8">
      {items.map(({ name, href }, i) => (
        <span key={name} className={`flex items-center gap-2 ${i > 1 && !href ? 'max-md:hidden' : ''}`}>
          {i > 0 && <span aria-hidden="true" className="opacity-60">/</span>}
          {href
            ? <Link href={href as any} className="flex min-h-[44px] min-w-[44px] items-center underline-offset-4 md:min-h-[2rem] md:min-w-0 hover:underline">{name}</Link>
            : <span>{name}</span>}
        </span>
      ))}
    </nav>
  )
}

/** Opening field of a page. Put an ObjectStage around it when it has an object. */
export function PageHero({ tone, label, title, lead, object, crumbs, children }: {
  tone: Tone; label?: string; title: React.ReactNode; lead?: React.ReactNode; object?: ObjectKey; crumbs?: React.ReactNode; children?: React.ReactNode
}) {
  return (
    <section data-nav={tones[tone].nav} data-tile className={`${tones[tone].field} flex ${object ? 'min-h-svh' : 'min-h-[60svh]'} flex-col justify-center overflow-clip pb-16 pt-28 md:pb-24 md:pt-36`}>
      <div className={`${shell} w-full ${object ? 'grid items-center gap-x-12 gap-y-6 lg:grid-cols-[1.5fr_1fr]' : ''}`}>
        <div className="min-w-0">
          {crumbs}
          {label && <p className="mb-4 text-lg font-semibold">{label}</p>}
          <h1 className="display-text max-w-[17ch] overflow-hidden pb-[0.12em] text-fluid-page !font-semibold !leading-[1] !tracking-[-0.04em] hyphens-auto [overflow-wrap:anywhere]">
            <span className="line-in block">{title}</span>
          </h1>
          {lead && <p className="mt-6 max-w-[44ch] text-xl leading-snug md:text-2xl md:leading-snug">{lead}</p>}
          {children}
        </div>
        {object && <ObjectFigure name={object} priority hero className="hero-object mx-auto w-[70%] max-w-[34rem] lg:w-full" />}
      </div>
    </section>
  )
}

/** Native <details>: every answer is in the server HTML, matching the FAQPage schema. */
export function Faq({ title, items, name = 'faq', headings = false, children }: { title: string; items: readonly { q: string; a: string }[]; name?: string; headings?: boolean; children?: React.ReactNode }) {
  return (
    <div className="grid grid-cols-1 gap-x-8 gap-y-10 lg:grid-cols-[1fr_1.6fr]">
      <div className="self-start lg:sticky lg:top-28">
        <h2 className={h2Class}>{title}</h2>
        {children}
      </div>
      <Accordion items={items} name={name} headings={headings} />
    </div>
  )
}

export function Accordion({ items, name, headings = false }: { items: readonly { q: string; a: string }[]; name: string; headings?: boolean }) {
  const Question = headings ? 'h3' : 'span'
  return (
    <div>
      {items.map(({ q, a }, i) => (
        <details key={q} name={name} open={i === 0} className="faq-flow group mb-3 rounded-3xl bg-bg-2 text-ink transition-colors duration-300 open:bg-flow open:text-white">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 px-6 py-6 md:px-8 [&::-webkit-details-marker]:hidden">
            <Question className="text-xl font-semibold leading-snug md:text-2xl">{q}</Question>
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6 shrink-0 transition-transform duration-500 group-open:rotate-[135deg]" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M12 4v16M4 12h16" /></svg>
          </summary>
          <p className="max-w-[60ch] px-6 pb-7 text-lg leading-relaxed md:px-8">{a}</p>
        </details>
      ))}
    </div>
  )
}

/** Closing panel above the footer */
export function CtaPanel({ tone, title, text, children }: { tone: Tone; title: string; text?: string; children: React.ReactNode }) {
  return (
    <section data-nav="light" className="overflow-clip bg-bg px-3 pb-section md:px-10">
      <div data-nav={tones[tone].nav} className={`${tones[tone].field} rise mx-auto flex max-w-[95rem] flex-wrap items-end justify-between gap-x-12 gap-y-8 rounded-[2rem] p-7 md:p-14`}>
        <div className="max-w-[46rem]">
          <h2 className={h2Class}>{title}</h2>
          {text && <p className="mt-4 max-w-[46ch] text-xl leading-snug">{text}</p>}
        </div>
        <div className="flex flex-wrap items-center gap-x-7 gap-y-3">{children}</div>
      </div>
    </section>
  )
}

export function Ticks({ items, className = '' }: { items: readonly string[]; className?: string }) {
  return (
    <ul className={`grid gap-x-8 gap-y-3 ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-lg leading-snug">
          <svg aria-hidden="true" viewBox="0 0 24 24" className="mt-0.5 h-5 w-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12.5l5.5 5.5L20 6.5" /></svg>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

/** Tables scroll sideways on narrow screens and can be reached with the keyboard */
export function DataTable({ columns, rows, label }: { columns: readonly string[]; rows: readonly (readonly string[])[]; label: string }) {
  return (
    <div className="edge-fade my-10 overflow-x-auto rounded-3xl bg-bg text-ink ring-1 ring-ink/10" tabIndex={0} role="region" aria-label={label}>
      <table className="w-full border-collapse text-left text-lg">
        <thead>
          <tr className="bg-ink text-white">
            {columns.map((c) => <th key={c} scope="col" className="px-6 py-5 font-semibold">{c}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map(([head, ...cells]) => (
            <tr key={head} className="border-b border-ink/10 last:border-0">
              <th scope="row" className="px-6 py-5 align-top font-semibold">{head}</th>
              {cells.map((c, i) => <td key={i} className="min-w-[13rem] px-6 py-5 align-top leading-relaxed">{c}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export const chipClass = 'chip-go flex min-h-[44px] items-center rounded-2xl bg-bg px-5 font-semibold text-ink ring-1 ring-ink/15 transition-colors hover:bg-ink hover:text-white'

export const labelClass = 'mb-2 block text-lg font-semibold'
export const fieldClass = 'min-h-[56px] w-full rounded-2xl border border-ink/50 bg-white px-5 py-4 text-lg text-ink placeholder:text-fg-muted focus:border-flow focus:outline-none focus:ring-1 focus:ring-inset focus:ring-flow aria-[invalid=true]:border-red-700'
