import { Link } from '@/i18n/navigation'
import { useLocale } from 'next-intl'
import CaseChoices, { type CaseChoice } from '@/components/CaseChoices'
import SearchSnippets from '@/components/SearchSnippets'
import { h2Class, Section, shell } from '@/components/ui/kit'
import { serviceNameInText } from '@/lib/serviceNames'

type Lang = 'no' | 'en'

const choices: Record<Lang, CaseChoice[]> = {
  no: [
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
],
  en: [
    {
      title: 'Available premises right on the front page', src: 'bara-lokaler', w: 1800, h: 1070, alt: 'The Bara Eiendom front page with three available premises, address and size',
      text: 'People looking for an office want to know three things: where, how big and when. So address, size and move-in date are on every card, and every space has its own page with pictures and a named contact person.',
    },
    {
      title: 'The location, explained in minutes', src: 'bara-kart', w: 1800, h: 980, alt: 'The location page with a map of Bergen and routes to Kronstadparken',
      text: 'A map tells you where Kronstadparken is. The minutes tell you what it is like to work there: 2 to the light rail, 8 to the city centre and 20 to the airport. Both have a page of their own.',
    },
    {
      title: 'Every building gets to tell its story', src: 'bara-bygg', w: 1800, h: 1125, alt: 'The property page with Fabrikkgaten 6, picture, description, size and floors',
      text: 'The properties are gathered on one page, with pictures, size, floors and the history behind each building. A custom search looks through all content on the website.',
    },
  ],
}

const copy = {
  no: {
    title: 'Én nettside, to slags besøkende',
    intro: ['Bara Eiendom har utviklet eiendom i Bergen i tre generasjoner. Hjertet i porteføljen er Kronstadparken, der et gammelt industriområde har blitt til kontorer, restauranter og møteplasser.', 'Nettsiden måtte gjøre to jobber samtidig: hjelpe bedrifter som leter etter lokaler, og vise livet i parken til dem som allerede jobber der. Jeg har designet og bygget den i Webflow, og tatt meg av SEO.'],
    visit: 'Besøk baraeiendom.no',
    choices: 'Tre valg som formet siden',
    seo: 'Skrevet for det folk faktisk søker etter',
    seoText: ['Få søker etter en porteføljeside. De søker etter ledige lokaler i Bergen, eller etter Kronstadparken. Derfor har hver side én oppgave, og en tittel og beskrivelse som svarer på akkurat det søket.', 'Forsiden svarer også på det leietakere pleier å lure på, som leieperiode, innflytting og hva som er inkludert.'],
    more: 'Mer om',
  },
  en: {
    title: 'One website, two kinds of visitors',
    intro: ['Bara Eiendom has been developing property in Bergen for three generations. The heart of the portfolio is Kronstadparken, where an old industrial area has become offices, restaurants and meeting places.', 'The website had to do two jobs at once: help companies looking for premises, and show life in the park to the people who already work there. I designed and built it in Webflow, and took care of SEO.'],
    visit: 'Visit baraeiendom.no',
    choices: 'Three choices that shaped the site',
    seo: 'Written for what people actually search for',
    seoText: ['Few people search for a portfolio page. They search for available premises in Bergen, or for Kronstadparken. So every page has one job, with a title and description that answer exactly that search.', 'The front page also answers what tenants usually wonder about, such as lease period, moving in and what is included.'],
    more: 'More about',
  },
}

const snippets = [
  { path: 'ledige-lokaler', title: 'Ledige næringslokaler i Bergen | Bara Eiendom', text: 'Se ledige kontor- og næringslokaler hos Bara Eiendom i Kronstadparken, Bergen – fra 340 til 1 200 m².' },
  { path: 'kronstadparken', title: 'Kronstadparken – næringsområde i Bergen | Bara Eiendom', text: 'Kronstadparken er Bara Eiendoms største utviklingsprosjekt i Bergen – en levende næringspark med kontorlokaler, restaurant og takterrasse, to minutter fra bybanen.' },
  { path: 'beliggenhet', title: 'Beliggenhet – Kronstadparken i Bergen | Bara Eiendom', text: 'Kronstadparken ligger på Kronstad i Bergen, to minutter fra bybanen og kort vei til sentrum.' },
]

export default function BaraCaseStudy() {
  const lang: Lang = useLocale() === 'en' ? 'en' : 'no'
  const c = copy[lang]
  return (
    <>
      <Section>
        <div className="grid gap-x-16 gap-y-8 lg:grid-cols-[1fr_1.4fr]">
          <h2 className={h2Class}>{c.title}</h2>
          <div className="max-w-[58ch] space-y-5 text-xl leading-relaxed">
            {c.intro.map((p) => <p key={p}>{p}</p>)}
            <a href="https://www.baraeiendom.no" target="_blank" rel="noopener" className="link-flow">{c.visit}</a>
          </div>
        </div>
      </Section>

      <section data-nav="light" className="overflow-clip bg-client-bara py-section text-ink">
        <div className={shell}>
          <h2 className={h2Class}>{c.choices}</h2>
          <CaseChoices items={choices[lang]} />
        </div>
      </section>

      <Section>
        <div className="grid items-start gap-x-16 gap-y-12 lg:grid-cols-2">
          <div className="lg:sticky lg:top-28">
            <h2 className={h2Class}>{c.seo}</h2>
            <div className="mt-6 max-w-[54ch] space-y-5 text-xl leading-relaxed">
              {c.seoText.map((p) => <p key={p}>{p}</p>)}
            </div>
          </div>
          <SearchSnippets site="baraeiendom.no" items={snippets} lang="nb" />
        </div>
        <div className="mt-10 flex flex-wrap gap-x-8">
          <Link href="/tjenester/webdesign" className="link-flow">{c.more} {serviceNameInText('/tjenester/webdesign', lang)}</Link>
          <Link href="/tjenester/webflow" className="link-flow">{c.more} {serviceNameInText('/tjenester/webflow', lang)}</Link>
          <Link href="/tjenester/seo" className="link-flow">{c.more} {serviceNameInText('/tjenester/seo', lang)}</Link>
        </div>
      </Section>
    </>
  )
}
