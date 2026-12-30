'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import { fieldClass, labelClass } from '@/components/ui/kit'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/** The short form. On a service page the name of the service goes along with the message. */
export default function ContactForm({ service }: { service?: string }) {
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
        body: JSON.stringify(service ? { ...formData, melding: `Tjeneste: ${service}\n\n${formData.melding}` } : formData),
      })
      if (!res.ok) throw new Error('server')
      setSubmitted(true)
    } catch {
      setServerError(t('serverError'))
    } finally {
      setLoading(false)
    }
  }

  return submitted ? (
    <div role="status">
      <h2 className="display-text text-fluid-row !font-semibold">{t('formSuccess')}</h2>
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
          id="melding" rows={service ? 4 : 6} maxLength={3800}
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
      <button type="submit" disabled={loading} className="btn-flow w-full bg-flow text-white disabled:cursor-not-allowed disabled:opacity-50">
        {loading ? t('submitting') : t('submitBtn')}
      </button>
      <p className="flex flex-wrap justify-center gap-x-5 text-center">{t('guarantee').split(' · ').map((part) => <span key={part}>{part}</span>)}</p>
    </form>
  )
}
