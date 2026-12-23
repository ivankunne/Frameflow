import { useLocale, useTranslations } from 'next-intl'
import Image from 'next/image'
import { Link } from '@/i18n/navigation'
import ObjectStage from '@/components/ui/ObjectStage'
import { Accordion, chipClass, clientTone, Crumbs, Faq, h2Class, industryTone, objectTone, PageHero, primaryButton, Section, Ticks, tones, type Tone } from '@/components/ui/kit'
import type { ObjectKey } from '@/components/home/serviceObjects'
import type { IndustrySlug } from '@/lib/industryContent'
import { getProject, getBlogPost } from '@/lib/data'
import { localizeProject } from '@/lib/projectsEn'
import { serviceName, type ServiceHref } from '@/lib/serviceNames'

interface ServicePageProps {
  label: string
  title: string
  description: string
  longDescription: string
  includes: string[]
  process: { step: string; title: string; description: string }[]
  relatedServices: { href: ServiceHref }[]
  /** Slug of a lib/data.ts project to feature as proof ("see it in action"). */
  relatedProjectSlug?: string
  /** Slug of a blog post to cross-link from this service page. */
  relatedBlogSlug?: string
  mockupType: 'web' | 'photo' | 'social' | 'brand' | 'app' | 'seo' | 'marketing' | 'ai' | 'aiseo' | 'shop' | 'industry'
  pricingFrom?: string
  /** Overrides the "per prosjekt, eks. mva" label under the price (e.g. for monthly retainers). */
  pricingUnit?: string
  /** Overrides the generic price-factor accordion items with service-specific ones. */
  pricingFactors?: { title: string; body: string }[]
  faqs?: { q: string; a: string }[]
  /** Industry pages: picks the shop with that sign, and its colour */
  industry?: IndustrySlug
  /** Colour of the page's opening field; defaults to the object's own */
  tone?: Tone
  children?: React.ReactNode
  /** Overrides the breadcrumb's middle crumb — defaults to "Tjenester"/Services. */
  breadcrumbLabel?: string
  breadcrumbHref?: string
}

const objects = {
  web: 'webdesign', photo: 'foto', social: 'sosiale', brand: 'branding', app: 'app', seo: 'seo', marketing: 'markedsforing', ai: 'ai', aiseo: 'aiseo', shop: 'butikk', industry: 'butikk',
} as const satisfies Record<ServicePageProps['mockupType'], ObjectKey>

export default function ServicePageTemplate({
  label,
  title,
  description,
  longDescription,
  includes,
  process,
  relatedServices,
  relatedProjectSlug,
  relatedBlogSlug,
  mockupType,
  pricingFrom,
  pricingUnit,
  pricingFactors,
  faqs,
  tone,
  industry,
  children,
  breadcrumbLabel,
  breadcrumbHref,
}: ServicePageProps) {
  const locale = useLocale()
  const relatedProject = relatedProjectSlug ? localizeProject(getProject(relatedProjectSlug)!, locale) : undefined
  const relatedBlog = relatedBlogSlug ? getBlogPost(relatedBlogSlug) : undefined
  const t = useTranslations('serviceTemplate')
  const object: ObjectKey = industry ? `butikk-${industry}` : objects[mockupType]
  const field = tone ?? (industry ? industryTone[industry] : objectTone[objects[mockupType]])

  const related = [
    relatedProject && { label: t('caseStudy'), title: relatedProject.title, text: relatedProject.description, image: relatedProject.image, field: tones[clientTone(relatedProject.slug)].field, href: { pathname: '/prosjekter/[slug]' as const, params: { slug: relatedProject.slug } } },
    relatedBlog && { label: t('relatedGuide'), title: relatedBlog.title, text: relatedBlog.excerpt, image: relatedBlog.image, field: '', href: { pathname: '/blogg/[slug]' as const, params: { slug: relatedBlog.slug } } },
  ].filter((r) => !!r)

  return (
    <>
      <ObjectStage>
        <PageHero
          tone={field}
          label={label}
          title={title}
          lead={description}
          object={object}
          crumbs={<Crumbs label="Breadcrumbs" items={[{ name: t('home'), href: '/' }, { name: breadcrumbLabel ?? t('services'), href: breadcrumbHref ?? '/tjenester' }, { name: title }]} />}
        >
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
            <Link href="/tilbud" className={primaryButton(field)}>{t('getQuote')}</Link>
            <Link href="/kontakt" className="link-flow">{t('contact')}</Link>
          </div>
        </PageHero>
      </ObjectStage>

      {/* Quick answer: reuses the pricing FAQ verbatim as a self-contained answer near
          the top of the page, for engines that extract text without opening the FAQ. */}
      {faqs && faqs[0] && (
        <section data-nav="light" className="overflow-clip bg-bg px-6 py-section text-ink md:px-10">
          <div className="mx-auto max-w-[95rem]">
            <p className="text-lg font-semibold text-flow">{t('quickAnswerLabel')}</p>
            <h2 className="display-text mt-3 text-fluid-row !font-semibold">{faqs[0].q}</h2>
            <p className="display-text mt-5 max-w-[42ch] text-[clamp(1.35rem,2.4vw,2.25rem)] !font-medium !leading-[1.3]">{faqs[0].a}</p>
          </div>
        </section>
      )}

      {children}

      <Section>
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-2">
          <div>
            <h2 className={h2Class}>{t('includes')}</h2>
            <p className="mt-6 max-w-[56ch] text-xl leading-relaxed">{longDescription}</p>
          </div>
          <div className="rise self-start rounded-[2rem] bg-bg-2 p-7 md:p-12">
            <p className="mb-6 text-lg font-semibold text-flow">{t('includesLabel')}</p>
            <Ticks items={includes} />
          </div>
        </div>
      </Section>

      <Section tone={field}>
        <p className="text-lg font-semibold">{t('process')}</p>
        <h2 className={`${h2Class} mt-2`}>{t('processLabel')}</h2>
        <ol className={`mt-12 grid gap-5 md:grid-cols-2 ${process.length === 4 ? 'xl:grid-cols-4' : 'lg:grid-cols-3'}`}>
          {process.map((step, i) => (
            <li key={step.step} style={{ '--tilt': i % 2 ? '3deg' : '-3deg' } as React.CSSProperties} className="rise rounded-[1.75rem] bg-white p-7 text-ink md:p-9">
              <p className="display-text text-6xl !font-semibold text-flow" aria-hidden="true">{step.step.replace(/^0/, '')}</p>
              <h3 className="display-text mt-6 text-2xl !font-semibold hyphens-auto">{step.title}</h3>
              <p className="mt-3 text-lg leading-relaxed">{step.description}</p>
            </li>
          ))}
        </ol>
      </Section>

      {pricingFrom && (
        <Section>
          <p className="text-lg font-semibold text-flow">{t('pricing')}</p>
          <h2 className={`${h2Class} mt-2`}>{t('pricingLabel')}</h2>
          <div className="mt-12 grid items-start gap-5 lg:grid-cols-2">
            <div className="rise rounded-[2rem] bg-ink p-7 text-white md:p-12" data-nav="dark">
              <p className="text-xl font-semibold">{t('from')}</p>
              <p className="display-text mt-2 text-[clamp(3rem,6.5vw,6.5rem)] !font-semibold !leading-none tabular-nums">{pricingFrom}</p>
              <p className="mt-4 text-lg">{pricingUnit ?? t('perProject')}</p>
              <Link href="/kontakt" className="btn-flow mt-10 bg-white text-ink">{t('bookCall')}</Link>
            </div>
            <div>
              <p className="mb-5 text-xl font-semibold">{t('priceFactors')}</p>
              <Accordion
                name="pris"
                items={(pricingFactors ?? [1, 2, 3].map((n) => ({ title: t(`factor${n}Title`), body: t(`factor${n}Desc`) }))).map(({ title: q, body: a }) => ({ q, a }))}
              />
            </div>
          </div>
        </Section>
      )}

      {faqs && faqs.length > 0 && (
        <Section className="!pt-0"><Faq title={t('faq')} items={faqs} /></Section>
      )}

      <Section tone="soft">
        {related.length > 0 && (
          <div className="mb-16 grid gap-x-6 gap-y-12 md:grid-cols-2">
            {related.map((r) => (
              <Link key={r.title} href={r.href} className="rise group block">
                <p className="mb-4 text-lg font-semibold text-flow">{r.label}</p>
                {r.image && (
                  <span className={`${r.field} relative block aspect-[16/9.5] overflow-hidden rounded-[1.75rem]`}>
                    <Image src={r.image.src} alt={r.image.alt} fill sizes="(min-width: 768px) 46vw, 92vw" className="object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.04]" />
                  </span>
                )}
                <span className="display-text mt-5 block text-2xl !font-semibold underline-offset-4 group-hover:underline md:text-3xl">{r.title}</span>
                <span className="mt-2 block text-lg leading-relaxed">{r.text}</span>
              </Link>
            ))}
          </div>
        )}
        <p className="mb-5 text-xl font-semibold">{t('related')}</p>
        <div className="flex flex-wrap gap-3">
          {relatedServices.map((s) => <Link key={s.href} href={s.href} className={chipClass}>{serviceName(s.href, locale)}</Link>)}
          <Link href="/tilbud" className={`${chipClass} !bg-flow !text-white !ring-0 hover:!bg-ink`}>{t('getQuote')}</Link>
          <Link href="/kontakt" className={chipClass}>{t('bookCall')}</Link>
        </div>
        <p className="mt-6 text-lg">{t('response')}</p>
      </Section>
    </>
  )
}
