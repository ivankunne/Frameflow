import Image from 'next/image'
import { Link } from '@/i18n/navigation'
import { h2Class, Section, shell } from '@/components/ui/kit'

/** Project body text is Norwegian only, like the other case studies */

const choices = [
  {
    title: 'Ledige lokaler rett på forsiden', src: 'bara-lokaler', w: 1800, h: 1070, alt: 'Forsiden til Bara Eiendom med tre ledige lokaler, adresse og areal',
    text: 'Den som leter etter kontor, vil vite tre ting: hvor, hvor stort og når. Derfor står adresse, areal og innflytting på hvert kort, og hvert lokale har sin egen side med bilder og en navngitt kontaktperson.',
  },
  {
    title: 'Beliggenheten forklart i minutter', src: 'bara-kart', w: 1800, h: 980, alt: 'Beliggenhetssiden med kart over Bergen og reiseveier til Kronstadparken',
    text: 'Et kart sier hvor Kronstadparken ligger. Minuttene sier hvordan det er å jobbe der: 2 til bybanen, 8 til sentrum og 20 til flyplassen. Begge deler har fått sin egen side.',
  },
  {
    title: 'Hvert bygg får fortelle sin historie', src: 'bara-bygg', w: 1800, h: 1125, alt: 'Eiendomssiden med Fabrikkgaten 6, bilde, beskrivelse, areal og etasjer',
    text: 'Eiendommene er samlet på én side, med bilder, areal, etasjer og historien bak hvert bygg. Et eget søk leter gjennom alt innhold på nettsiden.',
  },
]

const snippets = [
  { path: 'ledige-lokaler', title: 'Ledige næringslokaler i Bergen | Bara Eiendom', text: 'Se ledige kontor- og næringslokaler hos Bara Eiendom i Kronstadparken, Bergen – fra 340 til 1 200 m².' },
  { path: 'kronstadparken', title: 'Kronstadparken – næringsområde i Bergen | Bara Eiendom', text: 'Kronstadparken er Bara Eiendoms største utviklingsprosjekt i Bergen – en levende næringspark med kontorlokaler, restaurant og takterrasse, to minutter fra bybanen.' },
  { path: 'beliggenhet', title: 'Beliggenhet – Kronstadparken i Bergen | Bara Eiendom', text: 'Kronstadparken ligger på Kronstad i Bergen, to minutter fra bybanen og kort vei til sentrum.' },
]

export default function BaraCaseStudy() {
  return (
    <>
      <Section>
        <div className="grid gap-x-16 gap-y-8 lg:grid-cols-[1fr_1.4fr]">
          <h2 className={h2Class}>Én nettside, to slags besøkende</h2>
          <div className="max-w-[58ch] space-y-5 text-xl leading-relaxed">
            <p>Bara Eiendom har utviklet eiendom i Bergen i tre generasjoner. Hjertet i porteføljen er Kronstadparken, der et gammelt industriområde har blitt til kontorer, restauranter og møteplasser.</p>
            <p>Nettsiden måtte gjøre to jobber samtidig: hjelpe bedrifter som leter etter lokaler, og vise livet i parken til dem som allerede jobber der. Jeg har designet og bygget den i Webflow, og tatt meg av SEO.</p>
            <a href="https://www.baraeiendom.no" target="_blank" rel="noopener" className="link-flow">Besøk baraeiendom.no</a>
          </div>
        </div>
      </Section>

      <section data-nav="light" className="overflow-clip bg-client-bara py-section text-ink">
        <div className={shell}>
          <h2 className={h2Class}>Tre valg som formet siden</h2>
          <div className="mt-14 grid gap-20 md:mt-20 md:gap-32">
            {choices.map((c, i) => (
              <div key={c.src} className={`grid items-center gap-x-14 gap-y-7 ${i % 2 ? 'lg:grid-cols-[1.7fr_1fr]' : 'lg:grid-cols-[1fr_1.7fr]'}`}>
                <div className={i % 2 ? 'lg:order-2' : undefined}>
                  <h3 className="display-text text-fluid-row !font-semibold">{c.title}</h3>
                  <p className="mt-5 max-w-[44ch] text-lg leading-relaxed md:text-xl md:leading-relaxed">{c.text}</p>
                </div>
                <div style={{ '--tilt': i % 2 ? '3deg' : '-3deg' } as React.CSSProperties} className="rise overflow-hidden rounded-[1.25rem] shadow-[0_2rem_5rem_-1.5rem_rgb(var(--color-ink)/0.5)] md:rounded-[1.75rem]">
                  <Image src={`/frames/${c.src}.webp`} alt={c.alt} width={c.w} height={c.h} sizes="(min-width: 1024px) 60vw, 92vw" className="block h-auto w-full" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Section>
        <div className="grid items-start gap-x-16 gap-y-12 lg:grid-cols-2">
          <div className="lg:sticky lg:top-28">
            <h2 className={h2Class}>Skrevet for det folk faktisk søker etter</h2>
            <div className="mt-6 max-w-[54ch] space-y-5 text-xl leading-relaxed">
              <p>Få søker etter en porteføljeside. De søker etter ledige lokaler i Bergen, eller etter Kronstadparken. Derfor har hver side én oppgave, og en tittel og beskrivelse som svarer på akkurat det søket.</p>
              <p>Forsiden svarer også på det leietakere pleier å lure på, som leieperiode, innflytting og hva som er inkludert.</p>
            </div>
          </div>
          <ul className="grid gap-4">
            {snippets.map((s) => (
              <li key={s.path} className="rise rounded-3xl bg-bg-2 p-6 md:p-8">
                <p className="text-base text-fg-muted">baraeiendom.no › {s.path}</p>
                <p className="mt-1 text-xl font-semibold leading-snug text-flow md:text-2xl">{s.title}</p>
                <p className="mt-2 text-lg leading-snug">{s.text}</p>
              </li>
            ))}
          </ul>
        </div>
        <div data-nav="light" className="rise mt-16 grid items-end gap-x-14 gap-y-6 rounded-[2rem] bg-client-bara p-7 text-ink md:mt-24 md:p-14 lg:grid-cols-[auto_1fr]">
          <p className="display-text whitespace-nowrap text-[clamp(4.5rem,15vw,14rem)] !font-semibold !leading-[0.85] tabular-nums">1 244</p>
          <div>
            <h2 className="display-text text-fluid-row !font-semibold">klikk fra Google på tre måneder</h2>
            <p className="mt-3 max-w-[46ch] text-lg leading-relaxed">Så mange ganger klikket folk seg inn på nettsiden fra Google-søk mellom 22. september og 21. desember 2026. Tallet er fra Google Search Console.</p>
          </div>
        </div>
        <div className="mt-10 flex flex-wrap gap-x-8">
          <Link href="/tjenester/webdesign" className="link-flow">Mer om webdesign</Link>
          <Link href="/tjenester/webflow" className="link-flow">Mer om Webflow</Link>
          <Link href="/tjenester/seo" className="link-flow">Mer om SEO</Link>
        </div>
      </Section>
    </>
  )
}
