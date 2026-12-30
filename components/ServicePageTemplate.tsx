import { useLocale, useTranslations } from 'next-intl'
import Image from 'next/image'
import { Link } from '@/i18n/navigation'
import ObjectStage from '@/components/ui/ObjectStage'
import ContactForm from '@/components/ContactForm'
import GoogleStars from '@/components/ui/GoogleStars'
import { Accordion, Arrow, chipClass, clientTone, Crumbs, Faq, h2Class, industryTone, objectTone, PageHero, primaryButton, Section, shell, Ticks, tones, type Tone } from '@/components/ui/kit'
import type { ObjectKey } from '@/components/home/serviceObjects'
import type { IndustrySlug } from '@/lib/industryContent'
import { getProject, getBlogPost } from '@/lib/data'
import { localizeProject } from '@/lib/projectsEn'
import { serviceName, serviceNameInText, type ServiceHref } from '@/lib/serviceNames'
import { serviceGains, servicePricing } from '@/lib/serviceGains'
import { EMAIL, EMAIL_HREF, GOOGLE_PROFILE, PHONE, PHONE_HREF } from '@/lib/constants'

interface ServicePageProps {
  /** Which service this is: picks its gains and names it in the contact form. Not set on industry pages. */
  service?: ServiceHref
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
  /** Below the contact form: links onwards */
  more?: React.ReactNode
  /** Overrides the breadcrumb's middle crumb — defaults to "Tjenester"/Services. */
  breadcrumbLabel?: string
  breadcrumbHref?: string
}

const objects = {
  web: 'webdesign', photo: 'foto', social: 'sosiale', brand: 'branding', app: 'app', seo: 'seo', marketing: 'markedsforing', ai: 'ai', aiseo: 'aiseo', shop: 'butikk', industry: 'butikk',
} as const satisfies Record<ServicePageProps['mockupType'], ObjectKey>

/** Reviews, shown on the services that client bought */
const reviews: Partial<Record<ServiceHref, 't1' | 't3'>> = { '/tjenester/webdesign': 't3', '/tjenester/shopify': 't3', '/tjenester/seo': 't3', '/tjenester/branding': 't1' }
const gainTones: Tone[] = ['butter', 'mint', 'sky']

export default function ServicePageTemplate({
  service,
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
  more,
  breadcrumbLabel,
  breadcrumbHref,
}: ServicePageProps) {
  const locale = useLocale()
  const relatedProject = relatedProjectSlug ? localizeProject(getProject(relatedProjectSlug)!, locale) : undefined
  const relatedBlog = relatedBlogSlug ? getBlogPost(relatedBlogSlug) : undefined
  const t = useTranslations('serviceTemplate')
  const object: ObjectKey = industry ? `butikk-${industry}` : objects[mockupType]
  const field = tone ?? (industry ? industryTone[industry] : objectTone[objects[mockupType]])

  const lang = locale === 'en' ? 'en' : 'no'
  const c = useTranslations('contact')
  const q = useTranslations('home.testimonials')
  // The question about the price is answered in the price section, the rest further down
  const priceFaq = pricingFrom ? faqs?.find((f) => /koster|cost/i.test(f.q)) : undefined
  const otherFaqs = faqs?.filter((f) => f !== priceFaq)
  const gains = service && serviceGains[service]?.[lang]
  const pricing = service && servicePricing[service]?.[lang]
  const review = service && reviews[service]
  const [open, close] = lang === 'en' ? ['“', '”'] : ['«', '»']

  return (
    <>
      <ObjectStage>
        <PageHero
          tone={field}
          label={label}
          title={title}
          lead={description}
          object={object}
          crumbs={<Crumbs label="Breadcrumbs" items={[{ name: t('home'), href: '/' }, { name: breadcrumbLabel ?? t('services'), href: breadcrumbHref ?? '/tjenester' }, { name: service ? serviceName(service, locale) : title }]} />}
        >
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
            <a href="#prat" className={primaryButton(field)}>{t('contact')}<Arrow down /></a>
            <Link href="/tilbud" className="link-flow">{t('getQuote')}</Link>
          </div>
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-1 text-lg font-semibold">
            {pricingFrom && <li className="tabular-nums">{t('from')} {pricingFrom}</li>}
            <li>{t('response24')}</li>
          </ul>
        </PageHero>
      </ObjectStage>

      {gains && (
        <Section>
          <h2 className={h2Class}>{t('gainsTitle')}</h2>
          <ul className="mt-8 grid grid-cols-1 gap-4 md:mt-12 md:grid-cols-3 md:gap-6">
            {gains.map((g, i) => (
              <li key={g.title} style={{ '--tilt': i % 2 ? '4deg' : '-4deg' } as React.CSSProperties} className={`${tones[gainTones[i]].field} rise rounded-[2rem] p-7 md:p-9`}>
                <h3 className="display-text text-3xl !font-semibold hyphens-auto">{g.title}</h3>
                <p className="mt-3 text-lg leading-relaxed">{g.text}</p>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {(relatedProject || review) && (
        <Section className="!pt-0">
          <h2 className={h2Class}>{t('caseStudy')}</h2>
          <div className={`mt-8 grid grid-cols-1 gap-4 md:mt-12 md:gap-6 ${relatedProject && review ? 'lg:grid-cols-[1.35fr_1fr]' : ''}`}>
            {relatedProject && (
              <Link href={{ pathname: '/prosjekter/[slug]', params: { slug: relatedProject.slug } }} data-nav={tones[clientTone(relatedProject.slug)].nav} className={`${tones[clientTone(relatedProject.slug)].field} rise group flex flex-col justify-between overflow-hidden rounded-[2rem]`}>
                <span className="block p-7 pb-5 md:p-10 md:pb-6">
                  <h3 className="display-text text-fluid-row !font-semibold">{relatedProject.title}</h3>
                  <span className="mt-3 block max-w-[44ch] text-lg leading-relaxed">{relatedProject.description}</span>
                  <span className="btn-flow mt-6 bg-white text-ink">{t('openProject')}<Arrow /></span>
                </span>
                {relatedProject.image && <Image data-morph="" src={relatedProject.image.src} alt={relatedProject.image.alt} width={2720} height={1616} sizes="(min-width: 1024px) 55vw, 92vw" className="h-auto w-full transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.04]" />}
              </Link>
            )}
            {review && (
              <figure className="rise flex flex-col justify-between gap-8 rounded-[2rem] bg-bg-2 p-7 md:p-10">
                <div>
                  {review === 't3' && <div className="mb-6"><GoogleStars label={q('t3Stars')} /></div>}
                  <blockquote className="display-text text-fluid-quote !font-medium !leading-[1.2] lg:!text-[1.75rem]">{open}{q(review)}{close}</blockquote>
                </div>
                <figcaption className="text-lg">
                  <span className="font-semibold">{q(`${review}Author`)}</span>, {q(`${review}Role`)}
                  {review === 't3' && (
                    <span className="flex flex-wrap items-baseline gap-x-6">
                      <a href={GOOGLE_PROFILE} target="_blank" rel="noopener" className="link-flow">{q('t3Link')}</a>
                      {q('t3Note') && <span>{q('t3Note')}</span>}
                    </span>
                  )}
                </figcaption>
              </figure>
            )}
          </div>
        </Section>
      )}

      <Section>
        <div className="grid grid-cols-1 gap-x-16 gap-y-10 lg:grid-cols-2">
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

      {children}

      <Section tone={field}>
        <p className="text-lg font-semibold">{t('process')}</p>
        <h2 className={`${h2Class} mt-2`}>{t('processLabel')}</h2>
        <ol className={`mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 ${process.length === 4 ? 'xl:grid-cols-4' : 'lg:grid-cols-3'}`}>
          {process.map((step, i) => (
            <li key={step.step} style={{ '--tilt': i % 2 ? '3deg' : '-3deg' } as React.CSSProperties} className="rise rounded-[1.75rem] bg-white p-7 text-ink max-md:grid max-md:grid-cols-[3.25rem_1fr] max-md:p-6 md:p-9">
              <p className="display-text text-6xl !font-semibold text-flow" aria-hidden="true">{step.step.replace(/^0/, '')}</p>
              <h3 className="display-text mt-6 text-2xl !font-semibold hyphens-auto max-md:mt-0 max-md:self-center">{step.title}</h3>
              <p className="mt-3 text-lg leading-relaxed max-md:col-start-2">{step.description}</p>
            </li>
          ))}
        </ol>
      </Section>

      {pricingFrom && (
        <Section>
          <p className="text-lg font-semibold text-flow">{t('pricing')}</p>
          <h2 className={`${h2Class} mt-2 max-w-[20ch]`}>{priceFaq?.q ?? t('pricingLabel')}</h2>
          {priceFaq && <p className="mt-6 max-w-[56ch] text-xl leading-relaxed">{priceFaq.a}</p>}
          <div className="mt-12 grid grid-cols-1 items-start gap-5 lg:grid-cols-2">
            <div className="rise rounded-[2rem] bg-ink p-7 text-white md:p-12" data-nav="dark">
              <p className="text-xl font-semibold">{t('from')}</p>
              <p className="display-text mt-2 text-[clamp(3rem,6.5vw,6.5rem)] !font-semibold !leading-none tabular-nums">{pricingFrom}</p>
              <p className="mt-4 text-lg">{pricingUnit ?? pricing?.unit ?? t('perProject')}</p>
              <a href="#prat" className="btn-flow mt-10 bg-white text-ink">{t('bookCall')}<Arrow down /></a>
            </div>
            <div>
              <p className="mb-5 text-xl font-semibold">{t('priceFactors')}</p>
              <Accordion
                name="pris"
                items={(pricingFactors ?? pricing?.factors ?? [1, 2, 3].map((n) => ({ title: t(`factor${n}Title`), body: t(`factor${n}Desc`) }))).map(({ title: q, body: a }) => ({ q, a }))}
              />
            </div>
          </div>
        </Section>
      )}

      {otherFaqs && otherFaqs.length > 0 && (
        <Section className="!pt-0"><Faq title={t('faq')} items={otherFaqs} /></Section>
      )}

      {/* The page ends in a conversation: write here, send an email or call */}
      <section id="prat" data-nav="dark" className="jump overflow-clip bg-flow py-section text-white">
        <div className={`${shell} grid grid-cols-1 gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.1fr]`}>
          <div>
            <h2 className={h2Class}>{service ? t('talkTitle', { service: serviceNameInText(service, locale) }) : t('talkTitleShort')}</h2>
            <p className="mt-5 max-w-[42ch] text-xl leading-relaxed">{t('talkText')}</p>
            <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:max-w-[34rem]">
              <a href={`${EMAIL_HREF}?subject=${encodeURIComponent(service ? serviceName(service, locale) : title)}`} className="btn-flow bg-white text-ink">{EMAIL}</a>
              <a href={PHONE_HREF} className="btn-flow ring-2 ring-inset ring-white">{PHONE}</a>
            </div>
            <ol className="mt-10 grid gap-5 max-lg:hidden">
              {([1, 2, 3] as const).map((n) => (
                <li key={n} className="flex items-start gap-5">
                  <span aria-hidden="true" className="display-text w-8 shrink-0 text-4xl !font-semibold !leading-none">{n}</span>
                  <span className="text-lg"><span className="block font-semibold">{c(`next${n}Title`)}</span>{c(`next${n}Desc`)}</span>
                </li>
              ))}
            </ol>
          </div>
          <div data-nav="light" className="self-start rounded-[2rem] bg-white p-6 text-ink max-md:-mx-3 md:p-10">
            <ContactForm service={service ? serviceName(service, 'no') : title} />
          </div>
        </div>
      </section>

      {more}

      <Section tone="soft">
        {relatedBlog && (
          <Link href={{ pathname: '/blogg/[slug]', params: { slug: relatedBlog.slug } }} className="rise group mb-14 grid items-center gap-x-12 gap-y-5 md:grid-cols-2">
            {relatedBlog.image && (
              <span data-morph="" className="relative block aspect-[16/9.5] overflow-hidden rounded-[1.75rem]">
                <Image src={relatedBlog.image.src} alt={relatedBlog.image.alt} fill sizes="(min-width: 768px) 46vw, 92vw" className="object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.04]" />
              </span>
            )}
            <span className="block">
              <span className="block text-lg font-semibold text-flow">{t('relatedGuide')}</span>
              <span className="display-text mt-2 block text-2xl !font-semibold md:text-3xl">{relatedBlog.title}</span>
              <span className="mt-3 block text-lg leading-relaxed">{relatedBlog.excerpt}</span>
              <span className="btn-flow mt-5 bg-ink text-white">{t('openArticle')}<Arrow /></span>
            </span>
          </Link>
        )}
        <p className="mb-5 text-xl font-semibold">{t('related')}</p>
        <div className="flex flex-wrap gap-3">
          {relatedServices.map((s) => <Link key={s.href} href={s.href} className={chipClass}>{serviceName(s.href, locale)}</Link>)}
        </div>
      </Section>
    </>
  )
}
