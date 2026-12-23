import Image from 'next/image'
import { useLocale, useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import CaseChoices, { type CaseChoice } from '@/components/CaseChoices'
import SearchSnippets from '@/components/SearchSnippets'
import GoogleStars from '@/components/ui/GoogleStars'
import { h2Class, Section, shell } from '@/components/ui/kit'
import { GOOGLE_PROFILE } from '@/lib/constants'
import { serviceNameInText } from '@/lib/serviceNames'

type Lang = 'no' | 'en'

const choices: Record<Lang, CaseChoice[]> = {
  no: [
  {
    title: 'Fire måter å ta vare på bildet', src: 'paw-butikk', w: 1800, h: 1150, alt: 'Nettbutikken til Pawtraits med digitale filer, bilder på plast, innrammede bilder og løse bilder',
    text: 'Digitalt, på plast, i ramme eller som løse bilder. Hvert valg har sin egen farge og et bilde av hvordan det blir, så man ser forskjellen før man har lest et ord.',
  },
  {
    title: 'Et nummer er alt kunden trenger', src: 'paw-produkt', w: 1800, h: 1125, alt: 'Produktside hos Pawtraits med pris, format og felt for fotonummer',
    text: 'Kunden får et fotonummer når dyret blir fotografert. I nettbutikken skriver de det inn, velger størrelse og bestiller. Slik kan et portrett bestilles igjen lenge etterpå.',
  },
  {
    title: 'Hvor er fotografen neste gang?', src: 'paw-agenda', w: 1800, h: 1125, alt: 'Agendaen til Pawtraits med kalender og liste over butikker som får besøk',
    text: 'Agendaen viser fotodagene i en kalender og stedene i en liste ved siden av, med klokkeslett og veibeskrivelse til butikken.',
  },
],
  en: [
    {
      title: 'Four ways to keep the picture', src: 'paw-butikk', w: 1800, h: 1150, alt: 'The Pawtraits store with digital files, pictures on plastic, framed pictures and loose prints',
      text: 'Digital, on plastic, framed or as loose prints. Each choice has its own colour and a picture of how it turns out, so you see the difference before you have read a word.',
    },
    {
      title: 'A number is all the customer needs', src: 'paw-produkt', w: 1800, h: 1125, alt: 'Product page at Pawtraits with price, format and a field for the photo number',
      text: 'Customers get a photo number when their pet is photographed. In the store they type it in, choose a size and order. That way a portrait can be ordered again long afterwards.',
    },
    {
      title: 'Where is the photographer next?', src: 'paw-agenda', w: 1800, h: 1125, alt: 'The Pawtraits agenda with a calendar and a list of shops getting a visit',
      text: 'The agenda shows the photo days in a calendar and the places in a list beside it, with opening hours and directions to the shop.',
    },
  ],
}

const copy = {
  no: {
    title: 'Før og etter at bildet blir tatt',
    intro: ['Pawtraits tar portretter av kjæledyr. Ikke i et studio, men i dyrebutikker og hagesentre over hele Nederland, der hunder, papegøyer og slanger får sin tur foran kameraet.', 'Selve fotograferingen klarer de fint selv. Nettsiden tar seg av resten: den viser hvor de kommer neste gang, og lar folk bestille bildet sitt etterpå. Jeg har laget nettside og nettbutikk i Shopify, og tatt meg av SEO.'],
    visit: 'Besøk paw-traits.nl',
    choices: 'Tre ting nettsiden gjør enkelt',
    seo: 'Tre slags søk, tre sider',
    seoText: ['Noen vil vite når fotografen kommer i nærheten. Noen vil bestille et bilde de allerede har tatt. Og noen eier en butikk og vil ha en fotodag hos seg.', 'De søker etter helt forskjellige ting. Derfor har hver av dem fått sin egen side, med en tittel og beskrivelse på nederlandsk som svarer på akkurat det søket.'],
    phones: ['Forsiden til Pawtraits på mobil, med portretter av en papegøye, en slange og hunder', 'Agendaen til Pawtraits på mobil, med fotodagene i januar'],
    sell: 'Skal du selge på nett?',
    sellText: 'Fortell hva du selger og hvordan kundene bestiller i dag, så ser jeg på hva nettbutikken må kunne.',
    more: 'Mer om',
  },
  en: {
    title: 'Before and after the picture is taken',
    intro: ['Pawtraits takes portraits of pets. Not in a studio, but in pet shops and garden centres all over the Netherlands, where dogs, parrots and snakes get their turn in front of the camera.', 'They handle the photography just fine themselves. The website does the rest: it shows where they are going next, and lets people order their picture afterwards. I made the website and online store in Shopify, and took care of SEO.'],
    visit: 'Visit paw-traits.nl',
    choices: 'Three things the website makes easy',
    seo: 'Three kinds of searches, three pages',
    seoText: ['Some want to know when the photographer is nearby. Some want to order a picture that has already been taken. And some own a shop and want to host a photo day.', 'They search for completely different things. So each of them has a page of their own, with a title and description in Dutch that answer exactly that search.'],
    phones: ['The Pawtraits front page on a phone, with portraits of a parrot, a snake and dogs', 'The Pawtraits agenda on a phone, with the photo days in January'],
    sell: 'Do you want to sell online?',
    sellText: 'Tell me what you sell and how customers order today, and I will look at what the store needs to do.',
    more: 'More about',
  },
}

const snippets = [
  { path: 'agenda', title: 'Fotoshoot voor je huisdier – agenda & locaties | Pawtraits', text: 'Bekijk waar Pawtraits binnenkort fotoshoots houdt in dierenwinkels en tuincentra door heel Nederland en laat je hond, kat of konijn fotograferen.' },
  { path: 'webshop', title: 'Huisdierportret bestellen – foto\'s van je huisdier | Pawtraits', text: 'Bestel je huisdierportret als losse foto, op kunststof, in een aluminium lijst of als digitaal bestand. Eenvoudig nabestellen met je fotonummer.' },
  { path: 'voor-de-ondernemer', title: 'Dierenfotograaf in uw winkel – fotodag organiseren | Pawtraits', text: 'Een professionele dierenfotograaf in uw dierenwinkel of tuincentrum? Pawtraits organiseert fotodagen die klanten naar uw winkel trekken. Lees hoe het werkt.' },
]

const phone = 'overflow-hidden rounded-[clamp(1.25rem,2.6vw,2.5rem)] border-[clamp(0.25rem,0.5vw,0.5rem)] border-ink shadow-[0_2rem_5rem_-1rem_rgb(var(--color-ink)/0.6)]'

export default function PawtraitsCaseStudy() {
  const lang: Lang = useLocale() === 'en' ? 'en' : 'no'
  const c = copy[lang]
  const t = useTranslations('home.testimonials')
  return (
    <>
      <Section>
        <div className="grid gap-x-16 gap-y-8 lg:grid-cols-[1fr_1.4fr]">
          <h2 className={h2Class}>{c.title}</h2>
          <div className="max-w-[58ch] space-y-5 text-xl leading-relaxed">
            {c.intro.map((p) => <p key={p}>{p}</p>)}
            <a href="https://www.paw-traits.nl" target="_blank" rel="noopener" className="link-flow">{c.visit}</a>
          </div>
        </div>
      </Section>

      <section data-nav="light" className="overflow-clip bg-client-pawtraits py-section text-ink">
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
          <SearchSnippets site="paw-traits.nl" items={snippets} lang="nl" />
        </div>
      </Section>

      <section data-nav="dark" className="overflow-clip bg-client-pawtraits-deep py-section text-white">
        <div className={`${shell} grid items-center gap-x-16 gap-y-16 lg:grid-cols-[1.35fr_1fr]`}>
          <figure>
            <GoogleStars label={t('t3Stars')} />
            <blockquote className="display-text mt-8 max-w-[32ch] text-fluid-lead !font-medium !leading-[1.15]">«{t('t3')}»</blockquote>
            <figcaption className="mt-10 text-lg">
              <span className="font-semibold">{t('t3Author')}</span><br />{t('t3Role')}
              <span className="mt-3 flex flex-wrap items-baseline gap-x-6">
                <a href={GOOGLE_PROFILE} target="_blank" rel="noopener" className="link-flow">{t('t3Link')}</a>
                {t('t3Note') && <span className="text-white/80">{t('t3Note')}</span>}
              </span>
            </figcaption>
          </figure>
          <div className="mx-auto grid w-full max-w-[34rem] grid-cols-2 items-start gap-4 md:gap-6">
            <div className="rise" style={{ '--tilt': '-5deg' } as React.CSSProperties}><div className={phone}><Image src="/frames/paw-m.webp" alt={c.phones[0]} width={640} height={1385} sizes="(min-width: 1024px) 18vw, 44vw" className="block h-auto w-full" /></div></div>
            <div className="rise mt-16 md:mt-28" style={{ '--tilt': '5deg' } as React.CSSProperties}><div className={phone}><Image src="/frames/paw-c.webp" alt={c.phones[1]} width={640} height={1385} sizes="(min-width: 1024px) 18vw, 44vw" className="block h-auto w-full" /></div></div>
          </div>
        </div>
      </section>

      <Section>
        <h2 className={h2Class}>{c.sell}</h2>
        <p className="mt-6 max-w-[54ch] text-xl leading-relaxed">{c.sellText}</p>
        <div className="mt-8 flex flex-wrap gap-x-8">
          <Link href="/tjenester/webdesign" className="link-flow">{c.more} {serviceNameInText('/tjenester/webdesign', lang)}</Link>
          <Link href="/tjenester/seo" className="link-flow">{c.more} {serviceNameInText('/tjenester/seo', lang)}</Link>
          {lang === 'no' && <Link href={{ pathname: '/blogg/[slug]', params: { slug: 'nettbutikk-bergen-ehandel' } }} className="link-flow">Les om nettbutikk i Bergen</Link>}
        </div>
      </Section>
    </>
  )
}
