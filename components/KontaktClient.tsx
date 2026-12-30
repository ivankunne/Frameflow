import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import ObjectStage from '@/components/ui/ObjectStage'
import ContactForm from '@/components/ContactForm'
import { Arrow, PageHero, primaryButton } from '@/components/ui/kit'
import { PHONE, PHONE_HREF, EMAIL, EMAIL_HREF, ADDRESS, ADDRESS_MAPS_HREF } from '@/lib/constants'

export default function KontaktClient() {
  const t = useTranslations('contact')

  const contactItems = [
    { label: t('labelPhone'), value: PHONE, href: PHONE_HREF },
    { label: t('labelEmail'), value: EMAIL, href: EMAIL_HREF },
    { label: t('labelAddress'), value: ADDRESS, href: ADDRESS_MAPS_HREF },
    { label: t('labelHours'), value: t('hoursValue'), href: undefined },
  ]

  return (
    <>
      <ObjectStage>
        <PageHero tone="coral" label={t('label')} title={t('h1')} lead={t('desc')} object="brev">
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
            <a href="#skjema" className={primaryButton('coral')}>{t('write')}<Arrow down /></a>
            <a href={PHONE_HREF} className="link-flow">{t('call')} {PHONE}</a>
          </div>
          <p className="mt-6 text-lg">
            {t('quotePrompt')}{' '}
            <Link href="/tilbud" className="font-semibold underline underline-offset-4 hover:no-underline">{t('quoteCta')}</Link>
          </p>
          <p className="mt-6 text-lg font-semibold">{t('replyBadge')} <span className="font-normal">{t('replyFree')}</span></p>
        </PageHero>
      </ObjectStage>

      <section data-nav="light" className="overflow-clip bg-bg py-section text-ink">
        <div className="mx-auto grid max-w-[100rem] gap-x-16 gap-y-16 px-6 md:px-10 lg:grid-cols-[1.25fr_1fr]">
          <div id="skjema" className="self-start rounded-[2rem] bg-bg-2 p-6 md:p-12">
            <ContactForm />
          </div>

          <div>
            <p className="text-lg font-semibold text-flow">{t('infoTitle')}</p>
            <dl className="mt-4">
              {contactItems.map((item) => (
                <div key={item.label} className="border-b border-ink/15 py-4">
                  <dt>{item.label}</dt>
                  <dd className="text-xl font-semibold [overflow-wrap:anywhere] md:text-2xl">
                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.href.startsWith('http') ? '_blank' : undefined}
                        rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="flex min-h-[44px] items-center justify-between gap-4 underline-offset-4 hover:underline"
                      >
                        <span className="flex flex-wrap gap-x-[0.25em]">{item.value.split(/(?<=,) /).map((part) => <span key={part} className="whitespace-nowrap">{part}</span>)}</span><Arrow />
                      </a>
                    ) : (
                      <span className="flex min-h-[44px] flex-wrap items-center gap-x-5">
                        {item.value.split(' · ').map((part) => <span key={part} className="whitespace-nowrap">{part}</span>)}
                      </span>
                    )}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="rise mt-10 rounded-[2rem] bg-mint p-7 md:p-9">
              <p className="text-xl font-semibold">{t('availableTitle')}</p>
              <p className="mt-2 text-lg leading-relaxed">{t('availableDesc')}</p>
            </div>

            <p className="mt-12 text-lg font-semibold text-flow">{t('nextTitle')}</p>
            <ol className="mt-4 grid gap-6">
              {[1, 2, 3].map((n) => (
                <li key={n} className="flex items-start gap-5">
                  <span aria-hidden="true" className="display-text w-8 shrink-0 text-4xl !font-semibold !leading-none text-flow">{n}</span>
                  <div>
                    <p className="text-lg font-semibold">{t(`next${n}Title`)}</p>
                    <p className="text-lg leading-relaxed">{t(`next${n}Desc`)}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </>
  )
}
