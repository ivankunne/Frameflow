import type { Metadata } from 'next'
import { shopify } from '@/lib/serviceContent'
import ServicePageTemplate from '@/components/ServicePageTemplate'
import PlatformChoice from '@/components/PlatformChoice'
import { shopifyPlatforms } from '@/lib/platformContent'
import { JsonLd } from '@/components/JsonLd'
import { buildAlternates, buildBreadcrumbSchema, HOME_CRUMB, SERVICES_CRUMB, ogLocale, schemaLanguage } from '@/lib/seo'
import { setRequestLocale } from 'next-intl/server'

type Props = { params: Promise<{ locale: string }> }

const NO_URL = 'https://www.frameflow.no/tjenester/shopify'
const EN_URL = 'https://www.frameflow.no/en/services/shopify'

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const lang = locale === 'en' ? 'en' : 'no'
  const m = shopify[lang].meta
  return {
    title: m.title,
    description: m.description,
    keywords: lang === 'en'
      ? ['Shopify Bergen', 'Shopify agency Bergen', 'Shopify developer Bergen', 'online store Bergen', 'Frameflow']
      : ['Shopify Bergen', 'Shopify-byrå Bergen', 'Shopify utvikler Bergen', 'nettbutikk Shopify', 'Frameflow'],
    alternates: buildAlternates('/tjenester/shopify', '/services/shopify', locale),
    openGraph: {
      type: 'website',
      locale: ogLocale(locale),
      siteName: 'Frameflow',
      title: m.ogTitle,
      description: m.description,
      url: locale === 'en' ? EN_URL : NO_URL,
      images: [{ url: `https://www.frameflow.no/og?title=${encodeURIComponent(m.ogImageTitle)}&label=${encodeURIComponent(m.ogImageLabel)}`, width: 1200, height: 630, alt: m.ogAlt }],
    },
    twitter: { card: 'summary_large_image', title: m.ogTitle, description: m.description },
  }
}

export default async function ShopifyPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  const lang = locale === 'en' ? 'en' : 'no'
  const c = shopify[lang]

  const breadcrumbSchema = buildBreadcrumbSchema(locale, [
    HOME_CRUMB,
    SERVICES_CRUMB,
    { name: 'Shopify', nameEn: 'Shopify', noPath: '/tjenester/shopify', enPath: '/services/shopify' },
  ])

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: c.title,
    serviceType: 'Nettbutikk i Shopify',
    provider: { '@id': 'https://www.frameflow.no/#organization' },
    description: c.longDescription,
    areaServed: { '@type': 'City', name: 'Bergen' },
    offers: {
      '@type': 'Offer',
      priceCurrency: 'NOK',
      priceSpecification: { '@type': 'PriceSpecification', priceCurrency: 'NOK', minPrice: 20000 },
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
      <ServicePageTemplate
        service="/tjenester/shopify"
        label={c.label}
        title={c.title}
        description={c.description}
        longDescription={c.longDescription}
        includes={c.includes}
        process={c.process}
        relatedServices={c.relatedServices}
        relatedProjectSlug={c.relatedProjectSlug}
        relatedBlogSlug={c.relatedBlogSlug}
        mockupType="shop"
        pricingFrom={c.pricingFrom}
        pricingFactors={c.pricingFactors}
        faqs={c.faqs}
      >
        <PlatformChoice content={shopifyPlatforms[lang]} />
      </ServicePageTemplate>
    </>
  )
}
