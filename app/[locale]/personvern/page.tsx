import type { Metadata } from 'next'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { Link } from '@/i18n/navigation'
import { Arrow, Crumbs, PageHero } from '@/components/ui/kit'
import CookieSettings from '@/components/CookieSettings'
import { EMAIL, EMAIL_HREF, PHONE, PHONE_HREF } from '@/lib/constants'
import { JsonLd } from '@/components/JsonLd'
import { buildBreadcrumbSchema, HOME_CRUMB } from '@/lib/seo'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'privacy' })
  const canonical = locale === 'en' ? 'https://www.frameflow.no/en/privacy' : 'https://www.frameflow.no/personvern'
  return {
    title: t('metaTitle'),
    description: t('metaDesc'),
    alternates: { canonical },
    openGraph: { title: t('metaTitle'), description: t('metaDesc'), url: canonical, images: [{ url: '/og-image.png', width: 1200, height: 630 }] },
    robots: { index: false, follow: true },
    twitter: { card: 'summary_large_image', title: t('metaTitle'), description: t('metaDesc') },
  }
}

export default async function PersonvernPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  const breadcrumbSchema = buildBreadcrumbSchema(locale, [
    HOME_CRUMB,
    { name: 'Personvern', nameEn: 'Privacy', noPath: '/personvern', enPath: '/privacy' },
  ])
  const t = await getTranslations({ locale, namespace: 'privacy' })
  const facts = [
    [t('orgLabel'), t('orgName')],
    [t('orgNrLabel'), t('orgNr')],
    [t('addressLabel'), t('address')],
    [t('emailLabel'), <a key="email" href={EMAIL_HREF} className={linkClass}>{EMAIL}</a>],
    [t('phoneLabel'), <a key="phone" href={PHONE_HREF} className={linkClass}>{PHONE}</a>],
  ]
  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <PageHero
        tone="sage"
        label={t('sublabel')}
        title={t('title')}
        lead={t('updated')}
        crumbs={<Crumbs label={t('crumbLabel')} items={[{ name: t('crumbHome'), href: '/' }, { name: t('label') }]} />}
      />
      <section data-nav="light" className="overflow-clip bg-bg px-6 py-section text-ink">
        <div className="mx-auto max-w-[46rem]">
          <div className="space-y-14 text-lg leading-relaxed">
            <Part title={t('s1Title')}>
              <p>{t('s1Body')}</p>
              <div className="mt-4 space-y-1 rounded-3xl bg-bg-2 p-7">
                {facts.map(([label, value]) => <p key={String(label)}><span className="font-semibold">{label}</span> {value}</p>)}
              </div>
            </Part>

            <Part title={t('s2Title')}>
              <p className="mb-4">{t('s2Intro')}</p>
              <Bullets items={[t('s2Item1'), t('s2Item2'), t('s2Item3'), t('s2Item4'), t('s2Item5')]} />
              <p className="mt-4">{t('s2Check')}</p>
              <p className="mt-4">{t('s2Outro')}</p>
              <p className="mt-4">{t('s2Providers')}</p>
            </Part>

            <Part title={t('s3Title')}>
              <p className="mb-4">{t('s3Body')}</p>
              <table className="w-full table-fixed overflow-hidden rounded-3xl bg-bg-2 text-left">
                <thead className="bg-ink text-white">
                  <tr>{[t('s3ColPurpose'), t('s3ColBasis')].map((c) => <th key={c} scope="col" className="px-4 py-4 font-semibold hyphens-auto [overflow-wrap:anywhere] md:px-6">{c}</th>)}</tr>
                </thead>
                <tbody>
                  {([1, 2, 3, 4, 5] as const).map((n) => (
                    <tr key={n} className="border-b border-ink/10 align-top last:border-0">
                      <td className="px-4 py-4 hyphens-auto md:px-6">{t(`s3Row${n}Purpose`)}</td>
                      <td className="px-4 py-4 hyphens-auto md:px-6">{t(`s3Row${n}Basis`)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Part>

            <Part title={t('s4Title')}><p>{t('s4Body')}</p></Part>

            <Part title={t('s5Title')}>
              <p>{t('s5Body')}</p>
              <CookieSettings className="btn-flow mt-6 bg-ink text-white">{t('s5Button')}</CookieSettings>
            </Part>

            <Part title={t('s6Title')}>
              <p className="mb-4">{t('s6Intro')}</p>
              <Bullets items={([1, 2, 3, 4, 5, 6] as const).map((n) => <span key={n}><span className="font-semibold">{t(`r${n}Title`)}: </span>{t(`r${n}Desc`)}</span>)} />
              <p className="mt-4">{t.rich('s6Outro', { mail: (text) => <a href={EMAIL_HREF} className={linkClass}>{text}</a> })}</p>
            </Part>

            <Part title={t('s7Title')}>
              <p>{t.rich('s7Body', { authority: (text) => <a href="https://www.datatilsynet.no" target="_blank" rel="noopener noreferrer" className={linkClass}>{text}</a> })}</p>
            </Part>

            <Part title={t('s8Title')}><p>{t('s8Body')}</p></Part>
          </div>

          <div data-nav="dark" className="rise mt-16 rounded-[2rem] bg-flow p-7 text-white md:p-10">
            <h2 className="display-text text-3xl !font-semibold">{t('ctaTitle')}</h2>
            <p className="mt-3 text-lg">{t('ctaDesc')}</p>
            <Link href="/kontakt" className="btn-flow mt-7 bg-white text-ink">{t('ctaButton')}<Arrow /></Link>
          </div>
        </div>
      </section>
    </>
  )
}

const linkClass = 'font-semibold text-flow underline underline-offset-4'

function Part({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="display-text mb-4 text-[clamp(1.75rem,3vw,2.6rem)] !font-semibold">{title}</h2>
      {children}
    </div>
  )
}

function Bullets({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="flex flex-col gap-3">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-4">
          <span aria-hidden="true" className="mt-[0.6em] h-2 w-2 shrink-0 rounded-full bg-flow" />
          {item}
        </li>
      ))}
    </ul>
  )
}
