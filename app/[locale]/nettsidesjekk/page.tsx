import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import { JsonLd } from '@/components/JsonLd'
import SiteCheck from '@/components/play/SiteCheck'
import { Faq, h2Class, Section, Ticks } from '@/components/ui/kit'
import { Link } from '@/i18n/navigation'
import { buildAlternates, buildBreadcrumbSchema, HOME_CRUMB, ogLocale, schemaLanguage, schemaUrl } from '@/lib/seo'

type Props = { params: Promise<{ locale: string }> }

const content = {
  no: {
    metaTitle: 'Gratis nettsidesjekk – test nettsiden din | Frameflow',
    metaDesc: 'Test nettsiden din gratis. Få svar med en gang på fart, mobil og synlighet på Google, og hva du bør begynne med. Laget av Frameflow i Bergen.',
    keywords: ['nettsidesjekk', 'test nettside', 'gratis SEO-sjekk', 'sjekk nettside', 'SEO Bergen'],
    title: 'Hva sjekken ser etter',
    lead: 'Sjekken åpner nettsiden på samme måte som en besøkende, og går gjennom det som oftest skiller en side folk finner fra en de ikke finner.',
    groups: [
      { title: 'Synlighet på Google', items: ['Om Google har lov til å vise siden', 'Tittel og beskrivelse i søket', 'Hovedoverskrift og nok tekst', 'Strukturerte data og sidekart'] },
      { title: 'Fart', items: ['Hvor raskt serveren svarer', 'Hvor tunge bildene er', 'Om siden sendes komprimert', 'Skript som holder siden igjen'] },
      { title: 'Mobil og tilgjengelighet', items: ['Om siden tilpasser seg mobil', 'Om man kan ringe med ett trykk', 'Beskrivelser av bildene', 'Om språket er oppgitt'] },
    ],
    faqTitle: 'Greit å vite',
    faqs: [
      { q: 'Er nettsidesjekken gratis?', a: 'Ja. Du trenger ikke å oppgi e-post eller opprette bruker for å se resultatet.' },
      { q: 'Hva ser ikke sjekken?', a: 'Den sier ikke om designet er bra, om teksten overbeviser, eller hvilken plass du har på Google. Den ser bare på én side om gangen. Slike ting må et menneske vurdere.' },
      { q: 'Betyr full pott at jeg havner øverst på Google?', a: 'Nei. Full pott betyr at grunnlaget er i orden. Plasseringen avhenger også av innhold, konkurranse, omtaler og lenker fra andre, og ingen kan garantere deg førsteplassen.' },
      { q: 'Lagrer dere adressen jeg skriver inn?', a: 'Nei. Adressen brukes bare til å hente siden mens du venter. Velger du å sende resultatet til oss, får vi det på e-post sammen med navnet og e-postadressen din.' },
    ],
    more: 'Les mer om SEO', web: 'Se hva en ny nettside koster',
  },
  en: {
    metaTitle: 'Free website check – test your website | Frameflow',
    metaDesc: 'Test your website for free. Get instant answers on speed, mobile and visibility on Google, and what to start with. Made by Frameflow in Bergen.',
    keywords: ['website check', 'test website', 'free SEO check', 'website audit', 'SEO Bergen'],
    title: 'What the check looks for',
    lead: 'The check opens the website the way a visitor does, and goes through what most often separates a page people find from one they do not.',
    groups: [
      { title: 'Visibility on Google', items: ['Whether Google is allowed to show the page', 'Title and description in search', 'Main heading and enough text', 'Structured data and sitemap'] },
      { title: 'Speed', items: ['How quickly the server answers', 'How heavy the images are', 'Whether the page is sent compressed', 'Scripts that hold the page back'] },
      { title: 'Mobile and accessibility', items: ['Whether the page adapts to phones', 'Whether people can call with one tap', 'Descriptions of the images', 'Whether the language is stated'] },
    ],
    faqTitle: 'Good to know',
    faqs: [
      { q: 'Is the website check free?', a: 'Yes. You do not need to give an email address or create an account to see the result.' },
      { q: 'What does the check not see?', a: 'It does not say whether the design is good, whether the text convinces, or where you rank on Google. It only looks at one page at a time. Things like that need a person.' },
      { q: 'Does a full score mean I will be at the top of Google?', a: 'No. A full score means the foundation is in order. Your ranking also depends on content, competition, reviews and links from others, and nobody can guarantee you first place.' },
      { q: 'Do you store the address I type in?', a: 'No. The address is only used to fetch the page while you wait. If you choose to send us the result, we receive it by email together with your name and email address.' },
    ],
    more: 'Read more about SEO', web: 'See what a new website costs',
  },
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const c = content[locale === 'en' ? 'en' : 'no']
  return {
    title: c.metaTitle,
    description: c.metaDesc,
    keywords: c.keywords,
    alternates: buildAlternates('/nettsidesjekk', '/website-check', locale),
    openGraph: {
      type: 'website', locale: ogLocale(locale), siteName: 'Frameflow', title: c.metaTitle, description: c.metaDesc,
      url: schemaUrl(locale, '/nettsidesjekk', '/website-check'),
      images: [{ url: '/og-image.png', width: 1200, height: 630, alt: c.metaTitle }],
    },
    twitter: { card: 'summary_large_image', title: c.metaTitle, description: c.metaDesc },
  }
}

export default async function SiteCheckPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  const lang = locale === 'en' ? 'en' : 'no'
  const c = content[lang]
  const url = schemaUrl(locale, '/nettsidesjekk', '/website-check')

  return (
    <>
      <JsonLd data={buildBreadcrumbSchema(locale, [HOME_CRUMB, { name: 'Nettsidesjekk', nameEn: 'Website check', noPath: '/nettsidesjekk', enPath: '/website-check' }])} />
      <JsonLd data={{
        '@context': 'https://schema.org', '@type': 'WebApplication', '@id': `${url}#app`, name: lang === 'en' ? 'Website check' : 'Nettsidesjekk', url,
        description: c.metaDesc, applicationCategory: 'BusinessApplication', operatingSystem: 'Web', inLanguage: schemaLanguage(locale),
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'NOK' }, provider: { '@id': 'https://www.frameflow.no/#organization' },
      }} />
      <JsonLd data={{
        '@context': 'https://schema.org', '@type': 'FAQPage', inLanguage: schemaLanguage(locale),
        mainEntity: c.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      }} />
      <SiteCheck lang={lang} />
      <Section>
        <h2 className={h2Class}>{c.title}</h2>
        <p className="mt-5 max-w-[52ch] text-xl leading-relaxed">{c.lead}</p>
        <div className="mt-12 grid gap-4 md:grid-cols-3 md:gap-6">
          {c.groups.map((g, i) => (
            <div key={g.title} className={`${['bg-sky', 'bg-mint', 'bg-blush'][i]} rise rounded-[2rem] p-7 md:p-9`}>
              <h3 className="display-text mb-6 text-2xl !font-semibold md:text-3xl">{g.title}</h3>
              <Ticks items={g.items} />
            </div>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap gap-x-8">
          <Link href="/tjenester/seo" className="link-flow">{c.more}</Link>
          <Link href="/tjenester/webdesign" className="link-flow">{c.web}</Link>
        </div>
      </Section>
      <Section className="!pt-0"><Faq title={c.faqTitle} items={c.faqs} /></Section>
    </>
  )
}
