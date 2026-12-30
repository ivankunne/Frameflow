'use client'

import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { useLocale, useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import { OTHER_SERVICE, quoteServiceHrefs, serviceId, serviceName } from '@/lib/serviceNames'
import ObjectStage from '@/components/ui/ObjectStage'
import { Arrow, fieldClass, labelClass, ObjectFigure, objectTone, rowStyle, Ticks } from '@/components/ui/kit'

type Step = 1 | 2 | 3

const optionClass = (on: boolean) =>
  `min-h-[44px] rounded-2xl p-5 text-left transition-colors duration-200 ${on ? 'bg-flow text-white' : 'bg-white ring-1 ring-inset ring-ink/20 hover:bg-butter'}`
/** A service in its own colour. A chosen one keeps it and gets a tick, so it never looks the same as one you only point at. */
const serviceClass = (on: boolean) =>
  `relative flex min-h-[44px] flex-col rounded-2xl p-5 text-left ring-inset transition-colors duration-200 ${on ? 'bg-[rgb(var(--row))] text-[rgb(var(--row-ink))] ring-2 ring-ink' : 'bg-white ring-1 ring-ink/20 [@media(hover:hover)]:hover:bg-[rgb(var(--row))] [@media(hover:hover)]:hover:text-[rgb(var(--row-ink))]'}`
const serviceTones: Record<(typeof quoteServiceHrefs)[number], (typeof objectTone)[keyof typeof objectTone]> = {
  '/tjenester/webdesign': objectTone.webdesign, '/tjenester/seo': objectTone.seo, '/tjenester/markedsforing': objectTone.markedsforing,
  '/tjenester/foto-og-videografi': objectTone.foto, '/tjenester/branding': objectTone.branding,
}
const nextClass = 'btn-flow bg-flow text-white disabled:cursor-not-allowed disabled:opacity-50'
const backClass = 'btn-flow bg-white text-ink ring-1 ring-inset ring-ink/20'
const questionClass = 'display-text mb-8 text-fluid-row !font-semibold outline-none'

export default function TilbudClient() {
  const t = useTranslations('quote')
  const locale = useLocale()

  const [step, setStep] = useState<Step>(1)
  const [selectedServices, setSelectedServices] = useState<string[]>([])
  const [selectedBudget, setSelectedBudget] = useState('')
  const [selectedTimeline, setSelectedTimeline] = useState('')
  const [formData, setFormData] = useState({ navn: '', epost: '', telefon: '', bedrift: '', beskrivelse: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [serverError, setServerError] = useState('')
  const [epostError, setEpostError] = useState('')
  const [consent, setConsent] = useState(false)

  const services = [
    ...quoteServiceHrefs.map((href) => ({ id: serviceId(href), label: serviceName(href, locale), description: t(`services.${serviceId(href)}`), tone: serviceTones[href] })),
    { id: OTHER_SERVICE, label: t('otherService'), description: t(`services.${OTHER_SERVICE}`), tone: objectTone.app },
  ]

  const budgets = [
    { id: 'under-10k', label: t('budget1') },
    { id: '10-25k', label: t('budget2') },
    { id: '25-50k', label: t('budget3') },
    { id: 'over-50k', label: t('budget4') },
  ]

  const timelines = [
    { id: 'asap', label: t('timeline1') },
    { id: '1-2mnd', label: t('timeline2') },
    { id: '3-6mnd', label: t('timeline3') },
    { id: 'fleksibel', label: t('timeline4') },
  ]

  // The button that was pressed disappears with its step, so focus follows to the next question
  const question = useRef<HTMLHeadingElement>(null)
  const goTo = (next: Step) => {
    flushSync(() => setStep(next))
    question.current?.focus()
  }

  const toggleService = (id: string) => {
    setSelectedServices((prev) => prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id])
  }

  const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.epost)) {
      setEpostError(t('emailError'))
      document.getElementById('t-epost')?.focus()
      return
    }
    setEpostError('')
    setServerError('')
    setLoading(true)

    try {
      const res = await fetch('/api/tilbud', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          services: selectedServices,
          budget: selectedBudget,
          timeline: selectedTimeline,
        }),
      })
      if (!res.ok) throw new Error('server')
      setSubmitted(true)
    } catch {
      setServerError(t('serverError'))
    } finally {
      setLoading(false)
    }
  }

  const stepLabels: Record<Step, string> = { 1: t('stepServices'), 2: t('stepBudget'), 3: t('stepContact') }
  const activeLabels: Record<Step, string> = { 1: t('step1Active'), 2: t('step2Active'), 3: t('step3Active') }

  return (
    <section data-nav="light" className="overflow-clip bg-sky pb-section pt-28 text-ink md:pt-36">
      <div className="mx-auto grid max-w-[100rem] items-start gap-x-16 gap-y-12 px-6 md:px-10 lg:grid-cols-[1fr_1.15fr]">
        <div className="max-lg:contents">
          <div>
          <p className="mb-4 text-lg font-semibold">{t('label')}</p>
          <h1 className="display-text overflow-hidden pb-[0.12em] text-[clamp(2.75rem,5.6vw,5.75rem)] !font-semibold !leading-[1] !tracking-[-0.04em] hyphens-auto [overflow-wrap:anywhere]">
            <span className="line-in block">{t('title')}</span>
          </h1>
          <p className="mt-5 max-w-[44ch] text-xl leading-snug md:text-2xl md:leading-snug">{t('desc')}</p>
          </div>
          <div className="max-lg:order-2">
          <p className="max-w-[58ch] text-lg leading-relaxed lg:mt-5">{t('intro')}</p>
          <p className="mt-5 text-lg">
            {t('contactPrompt')}{' '}
            <Link href="/kontakt" className="font-semibold underline underline-offset-4 hover:no-underline">{t('contactCta')}</Link>
          </p>
          <Ticks items={[t('guarantee1'), t('guarantee2'), t('guarantee3')]} className="mt-8" />
          </div>
        </div>

        <div className="rounded-[2rem] bg-bg-2 p-6 max-lg:order-1 max-md:-mx-3 max-lg:-mt-4 md:p-12 lg:row-span-2">
          {submitted ? (
            <div role="status">
              <h2 className="display-text text-fluid-title !font-semibold">{t('successTitle')}</h2>
              <p className="mb-8 mt-5 text-xl leading-relaxed">{t('successDesc')}</p>
              <Link href="/" className="btn-flow bg-ink text-white">{t('backHome')}</Link>
            </div>
          ) : (
            <>
              <div className="mb-10">
                <p className="mb-4 flex flex-wrap justify-between gap-x-4 font-semibold">
                  <span>{t('stepOf', { step })}</span>
                  <span className="text-flow">{activeLabels[step]}</span>
                </p>
                <ol className="grid grid-cols-3 gap-2">
                  {([1, 2, 3] as Step[]).map((s) => (
                    <li key={s} aria-current={step === s ? 'step' : undefined} className={step >= s ? 'font-semibold' : ''}>
                      <span className="mb-2 block h-2 overflow-hidden rounded-full bg-ink/15">
                        <span className={`block h-full origin-left rounded-full bg-flow transition-transform duration-500 ease-out ${step >= s ? '' : 'scale-x-0'}`} />
                      </span>
                      {stepLabels[s]}
                    </li>
                  ))}
                </ol>
              </div>

              {step === 1 && (
                <>
                  <h2 ref={question} tabIndex={-1} className={questionClass}>{t('step1Question')}</h2>
                  <div className="mb-10 grid gap-3 sm:grid-cols-2">
                    {services.map((service) => {
                      const on = selectedServices.includes(service.id)
                      return (
                        <button key={service.id} type="button" aria-pressed={on} onClick={() => toggleService(service.id)} style={rowStyle(service.tone)} className={serviceClass(on)}>
                          <span className="block pr-9 text-xl font-semibold">{service.label}</span>
                          <span className="mt-1 block leading-relaxed">{service.description}</span>
                          <span aria-hidden="true" className={`absolute right-4 top-4 grid h-7 w-7 place-items-center rounded-lg ring-2 ring-inset ${on ? 'bg-white text-ink ring-ink' : 'ring-current opacity-60'}`}>
                            {on && <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>}
                          </span>
                        </button>
                      )
                    })}
                  </div>
                  <button type="button" onClick={() => goTo(2)} disabled={selectedServices.length === 0} className={`${nextClass} max-md:w-full disabled:!opacity-100 disabled:!bg-ink/10 disabled:!text-ink`}>{selectedServices.length ? <>{t('nextBtn').replace(' →', '')}<Arrow /></> : t('pickFirst')}</button>
                </>
              )}

              {step === 2 && (
                <>
                  <h2 ref={question} tabIndex={-1} className={questionClass}>{t('step2Question')}</h2>
                  {[
                    { label: t('budgetLabel'), options: budgets, value: selectedBudget, set: setSelectedBudget },
                    { label: t('timelineLabel'), options: timelines, value: selectedTimeline, set: setSelectedTimeline },
                  ].map((group) => (
                    <div key={group.label} role="group" aria-label={group.label} className="mb-9">
                      <p className="mb-4 text-lg font-semibold">{group.label}</p>
                      <div className="grid gap-3 sm:grid-cols-2">
                        {group.options.map((o) => (
                          <button key={o.id} type="button" aria-pressed={group.value === o.id} onClick={() => group.set(o.id)} className={`${optionClass(group.value === o.id)} text-lg font-semibold`}>{o.label}</button>
                        ))}
                      </div>
                    </div>
                  ))}
                  <div className="flex flex-wrap gap-3">
                    <button type="button" onClick={() => goTo(1)} className={backClass}>{t('backBtn')}</button>
                    <button type="button" onClick={() => goTo(3)} disabled={!selectedBudget || !selectedTimeline} className={nextClass}>{t('nextBtn')}</button>
                  </div>
                </>
              )}

              {step === 3 && (
                <>
                  <h2 ref={question} tabIndex={-1} className={questionClass}>{t('step3Question')}</h2>
                  <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                    <div className="grid gap-6 sm:grid-cols-2">
                      <div>
                        <label htmlFor="t-navn" className={labelClass}>{t('fieldName')}</label>
                        <input id="t-navn" type="text" required autoComplete="name" value={formData.navn} onChange={(e) => setFormData({ ...formData, navn: e.target.value })} className={fieldClass} placeholder={t('namePlaceholder')} />
                      </div>
                      <div>
                        <label htmlFor="t-epost" className={labelClass}>{t('fieldEmail')}</label>
                        <input
                          id="t-epost" type="email" required autoComplete="email"
                          value={formData.epost}
                          onChange={(e) => { setFormData({ ...formData, epost: e.target.value }); if (epostError) setEpostError('') }}
                          aria-invalid={!!epostError}
                          aria-describedby={epostError ? 't-epost-error' : undefined}
                          className={fieldClass}
                          placeholder={t('emailPlaceholder')}
                        />
                        {epostError && <p id="t-epost-error" role="alert" className="mt-2 font-medium text-red-700">{epostError}</p>}
                      </div>
                    </div>
                    <div className="grid gap-6 sm:grid-cols-2">
                      <div>
                        <label htmlFor="t-telefon" className={labelClass}>{t('fieldPhone')}</label>
                        <input id="t-telefon" type="tel" autoComplete="tel" maxLength={30} value={formData.telefon} onChange={(e) => setFormData({ ...formData, telefon: e.target.value })} aria-describedby="t-telefon-hint" className={fieldClass} placeholder={t('phonePlaceholder')} />
                        <p id="t-telefon-hint" className="mt-2 leading-snug">{t('phoneHint')}</p>
                      </div>
                      <div>
                        <label htmlFor="t-bedrift" className={labelClass}>{t('fieldCompany')}</label>
                        <input id="t-bedrift" type="text" autoComplete="organization" value={formData.bedrift} onChange={(e) => setFormData({ ...formData, bedrift: e.target.value })} className={fieldClass} placeholder={t('companyPlaceholder')} />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="t-beskrivelse" className={labelClass}>{t('fieldDesc')}</label>
                      <textarea id="t-beskrivelse" value={formData.beskrivelse} onChange={(e) => setFormData({ ...formData, beskrivelse: e.target.value })} rows={5} className={`${fieldClass} resize-y`} placeholder={t(selectedServices.includes(OTHER_SERVICE) ? 'descPlaceholderOther' : 'descPlaceholder')} />
                    </div>
                    <div className="flex items-start gap-3">
                      <input type="checkbox" id="t-consent" required checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-1 h-5 w-5 shrink-0 cursor-pointer accent-ink" />
                      <label htmlFor="t-consent" className="cursor-pointer leading-relaxed">
                        {t('consentText')}{' '}
                        <Link href="/personvern" className="font-semibold underline underline-offset-4">{t('consentPrivacy')}</Link>.
                      </label>
                    </div>
                    {serverError && <p role="alert" className="rounded-2xl bg-red-50 px-5 py-4 font-medium text-red-700">{serverError}</p>}
                    <div className="flex flex-wrap gap-3">
                      <button type="button" onClick={() => goTo(2)} className={backClass}>{t('backBtn')}</button>
                      <button type="submit" disabled={loading} className={nextClass}>{loading ? t('submitting') : t('submitBtn')}</button>
                    </div>
                  </form>
                </>
              )}
            </>
          )}
        </div>

        <div className="grid items-center gap-x-8 gap-y-6 max-lg:order-3 sm:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="text-lg font-semibold">{t('nextTitle')}</p>
            <ol className="mt-5 grid gap-5">
              {[1, 2, 3].map((n) => (
                <li key={n} className="flex items-start gap-4">
                  <span aria-hidden="true" className="display-text w-7 shrink-0 text-3xl !font-semibold !leading-none">{n}</span>
                  <div>
                    <p className="text-lg font-semibold leading-tight">{t(`next${n}Label`)}</p>
                    <p className="mt-1 text-lg leading-snug">{t(`next${n}Desc`)}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <ObjectStage><div data-tile><ObjectFigure name="tilbud" className="mx-auto w-[70%] sm:w-full" /></div></ObjectStage>
        </div>
      </div>
    </section>
  )
}
