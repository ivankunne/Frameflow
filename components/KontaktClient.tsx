'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import ObjectStage from '@/components/ui/ObjectStage'
import { fieldClass, labelClass, PageHero } from '@/components/ui/kit'
import { PHONE, PHONE_HREF, EMAIL, EMAIL_HREF, ADDRESS, ADDRESS_MAPS_HREF, INSTAGRAM_URL } from '@/lib/constants'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function KontaktClient() {
  const t = useTranslations('contact')

  const [formData, setFormData] = useState({ navn: '', epost: '', melding: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [serverError, setServerError] = useState('')
  const [epostError, setEpostError] = useState('')
  const [consent, setConsent] = useState(false)

  const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!EMAIL_RE.test(formData.epost)) {
      setEpostError(t('emailError'))
      document.getElementById('epost')?.focus()
      return
    }
    setEpostError('')
    setServerError('')
    setLoading(true)

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      if (!res.ok) throw new Error('server')
      setSubmitted(true)
    } catch {
      setServerError(t('serverError'))
    } finally {
      setLoading(false)
    }
  }

  const contactItems = [
    { label: t('labelPhone'), value: PHONE, href: PHONE_HREF },
    { label: t('labelEmail'), value: EMAIL, href: EMAIL_HREF },
    { label: t('labelAddress'), value: ADDRESS, href: ADDRESS_MAPS_HREF },
    { label: t('labelInstagram'), value: '@frameflow.no', href: INSTAGRAM_URL },
    { label: t('labelHours'), value: t('hoursValue'), href: undefined },
  ]

  return (
    <>
      <ObjectStage>
        <PageHero tone="coral" label={t('label')} title={t('h1')} lead={t('desc')} object="brev">
          <p className="mt-6 text-lg">
            {t('quotePrompt')}{' '}
            <Link href="/tilbud" className="font-semibold underline underline-offset-4 hover:no-underline">{t('quoteCta')}</Link>
          </p>
          <p className="mt-6 text-lg font-semibold">{t('replyBadge')} <span className="font-normal">{t('replyFree')}</span></p>
        </PageHero>
      </ObjectStage>

      <section data-nav="light" className="overflow-clip bg-bg py-section text-ink">
        <div className="mx-auto grid max-w-[100rem] gap-x-16 gap-y-16 px-6 md:px-10 lg:grid-cols-[1.25fr_1fr]">
          <div className="self-start rounded-[2rem] bg-bg-2 p-6 md:p-12">
            {submitted ? (
              <div role="status">
                <h2 className="display-text text-fluid-title !font-semibold">{t('formSuccess')}</h2>
                <p className="mt-5 text-xl leading-relaxed">{t('formSuccessDesc')}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="navn" className={labelClass}>{t('fieldName')}</label>
                    <input
                      id="navn" type="text" required autoComplete="name"
                      value={formData.navn}
                      onChange={(e) => setFormData({ ...formData, navn: e.target.value })}
                      className={fieldClass}
                      placeholder={t('namePlaceholder')}
                    />
                  </div>
                  <div>
                    <label htmlFor="epost" className={labelClass}>{t('fieldEmail')}</label>
                    <input
                      id="epost" type="email" required autoComplete="email"
                      value={formData.epost}
                      onChange={(e) => { setFormData({ ...formData, epost: e.target.value }); if (epostError) setEpostError('') }}
                      aria-invalid={!!epostError}
                      aria-describedby={epostError ? 'epost-error' : undefined}
                      className={fieldClass}
                      placeholder={t('emailPlaceholder')}
                    />
                    {epostError && <p id="epost-error" role="alert" className="mt-2 font-medium text-red-700">{epostError}</p>}
                  </div>
                </div>
                <div>
                  <label htmlFor="melding" className={labelClass}>{t('fieldMessage')}</label>
                  <textarea
                    id="melding" rows={6}
                    value={formData.melding}
                    onChange={(e) => setFormData({ ...formData, melding: e.target.value })}
                    className={`${fieldClass} resize-y`}
                    placeholder={t('messagePlaceholder')}
                  />
                </div>
                <div className="flex items-start gap-3">
                  <input type="checkbox" id="consent" required checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-1 h-5 w-5 shrink-0 cursor-pointer accent-ink" />
                  <label htmlFor="consent" className="cursor-pointer leading-relaxed">
                    {t('consentText')}{' '}
                    <Link href="/personvern" className="font-semibold underline underline-offset-4">{t('consentPrivacy')}</Link>.
                  </label>
                </div>
                {serverError && <p role="alert" className="rounded-2xl bg-red-50 px-5 py-4 font-medium text-red-700">{serverError}</p>}
                <button type="submit" disabled={!consent || loading} className="btn-flow w-full bg-flow text-white disabled:cursor-not-allowed disabled:opacity-50">
                  {loading ? t('submitting') : t('submitBtn')}
                </button>
                <p className="text-center">{t('guarantee')}</p>
              </form>
            )}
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
                        className="inline-flex min-h-[44px] items-center underline-offset-4 hover:underline"
                      >
                        {item.value}
                      </a>
                    ) : item.value}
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
