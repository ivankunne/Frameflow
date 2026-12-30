import type { Metadata } from 'next'
import { Link } from '@/i18n/navigation'
import ObjectStage from '@/components/ui/ObjectStage'
import { Arrow, CtaPanel, Faq, h2Class, PageHero, primaryButton, Section, tones, type Tone } from '@/components/ui/kit'
import { JsonLd } from '@/components/JsonLd'
import { vestlandContent } from '@/lib/vestlandContent'
import { buildAlternates, buildBreadcrumbSchema, HOME_CRUMB, ogLocale, schemaLanguage } from '@/lib/seo'
import { setRequestLocale } from 'next-intl/server'

type Props = { params: Promise<{ locale: string }> }

const NO_URL = 'https://www.frameflow.no/vestland'
const EN_URL = 'https://www.frameflow.no/en/vestland'

const serviceTones: Tone[] = ['flow', 'butter', 'sky', 'coral']

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const lang = locale === 'en' ? 'en' : 'no'
  const c = vestlandContent[lang]
  const canonical = locale === 'en' ? EN_URL : NO_URL
  return {
    title: c.metaTitle,
    description: c.metaDescription,
    keywords: [...c.keywords],
    alternates: buildAlternates('/vestland', '/vestland', locale),
    openGraph: {
      type: 'website',
      locale: ogLocale(locale),
      siteName: 'Frameflow',
      title: c.metaTitle,
      description: c.metaDescription,
      url: canonical,
      images: [{ url: '/og-image.png', width: 1200, height: 630, alt: c.metaTitle }],
    },
    twitter: { card: 'summary_large_image', title: c.metaTitle, description: c.metaDescription },
  }
}

export default async function VestlandPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  const lang = locale === 'en' ? 'en' : 'no'
  const c = vestlandContent[lang]

  const breadcrumbSchema = buildBreadcrumbSchema(locale, [
    HOME_CRUMB,
    { name: 'Vestland', nameEn: 'Vestland', noPath: '/vestland', enPath: '/vestland' },
  ])

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: lang === 'en' ? 'Marketing and web design in Vestland' : 'Markedsføring og webdesign i Vestland',
    provider: { '@id': 'https://www.frameflow.no/#organization' },
    description: c.metaDescription,
    url: locale === 'en' ? EN_URL : NO_URL,
    areaServed: [
      { '@type': 'AdministrativeArea', name: 'Vestland' },
      { '@type': 'City', name: 'Bergen' },
    ],
    offers: {
      '@type': 'Offer',
      priceCurrency: 'NOK',
      priceSpecification: { '@type': 'PriceSpecification', priceCurrency: 'NOK', minPrice: 15000 },
    },
  }

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: schemaLanguage(locale),
    mainEntity: c.faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={serviceSchema} />
      <JsonLd data={faqSchema} />

      <ObjectStage>
        <PageHero tone="mint" label={c.label} title={c.h1} lead={c.lead} object="fjell">
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
            <Link href="/tilbud" className={primaryButton('mint')}>{c.ctaPrimary}<Arrow /></Link>
            <Link href="/kontakt" className="link-flow">{c.ctaSecondary}</Link>
          </div>
        </PageHero>
      </ObjectStage>

      <Section>
        <div className="grid gap-x-16 gap-y-12 lg:grid-cols-2">
          <div className="max-w-[60ch] space-y-6 text-xl leading-relaxed">
            {c.intro.map((p) => <p key={p.slice(0, 40)}>{p}</p>)}
          </div>
          <div className="rise self-start rounded-[2rem] bg-butter p-7 md:p-12">
            <h2 className="display-text text-fluid-row !font-semibold hyphens-auto">{c.honestyTitle}</h2>
            <p className="mt-5 text-lg leading-relaxed">{c.honestyBody}</p>
          </div>
        </div>
      </Section>

      <Section className="!pt-0">
        <h2 className={h2Class}>{c.servicesTitle}</h2>
        <ul className="mt-10 grid gap-5 md:grid-cols-2">
          {c.services.map((s, i) => (
            <li key={s.title}>
              <Link href={s.href} className={`${tones[serviceTones[i % serviceTones.length]].field} rise group block h-full rounded-[2rem] p-7 md:p-10`}>
                <h3 className="display-text text-2xl !font-semibold underline-offset-4 hyphens-auto group-hover:underline md:text-4xl">{s.title}</h3>
                <p className="mt-4 max-w-[46ch] text-lg leading-relaxed">{s.text}</p>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="soft">
        <div className="grid gap-x-16 gap-y-14 md:grid-cols-2">
          <div>
            <h2 className="display-text text-fluid-row !font-semibold">{c.proofTitle}</h2>
            <p className="mt-5 text-xl font-semibold">{c.proofName}</p>
            <p className="mt-3 max-w-[56ch] text-lg leading-relaxed">{c.proofText}</p>
            <Link href={{ pathname: '/prosjekter/[slug]', params: { slug: c.proofSlug } }} className="link-flow mt-4">{c.proofCta}</Link>
          </div>
          <div>
            <h2 className="display-text text-fluid-row !font-semibold">{c.blogTitle}</h2>
            <p className="mt-5 text-xl font-semibold">{c.blogName}</p>
            <p className="mt-3 max-w-[56ch] text-lg leading-relaxed">{c.blogText}</p>
            <Link href={{ pathname: '/blogg/[slug]', params: { slug: c.blogSlug } }} className="link-flow mt-4">{c.blogCta}</Link>
          </div>
        </div>
      </Section>

      <Section tone="flow">
        <h2 className={h2Class}>{c.howTitle}</h2>
        <ol className="mt-12 grid gap-5 md:grid-cols-3">
          {c.howItems.map((item, i) => (
            <li key={item.title} className="rise rounded-[1.75rem] bg-white p-7 text-ink md:p-9">
              <span aria-hidden="true" className="display-text text-6xl !font-semibold text-flow">{i + 1}</span>
              <h3 className="display-text mt-6 text-2xl !font-semibold hyphens-auto">{item.title}</h3>
              <p className="mt-3 text-lg leading-relaxed">{item.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section><Faq title={lang === 'en' ? 'Frequently asked questions' : 'Vanlige spørsmål'} items={c.faqs} /></Section>

      <CtaPanel tone="ink" title={c.ctaTitle} text={c.ctaText}>
        <Link href="/tilbud" className={primaryButton('ink')}>{c.ctaPrimary}<Arrow /></Link>
        <Link href="/kontakt" className="link-flow">{c.ctaSecondary}</Link>
      </CtaPanel>
    </>
  )
}
