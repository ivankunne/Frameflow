'use client'

import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import { COOKIE_CONSENT_KEY, CONSENT_ACCEPTED_EVENT, OPEN_CONSENT_EVENT } from '@/lib/constants'

/** Google's own cookies go when the consent does. They sit on the domain or the host, so both are cleared. */
function removeAnalyticsCookies() {
  const root = location.hostname.split('.').slice(-2).join('.')
  for (const name of document.cookie.split('; ').map((c) => c.split('=')[0])) {
    if (!/^_g(a|id|at|cl)/.test(name)) continue
    for (const domain of ['', `; domain=${location.hostname}`, `; domain=.${root}`]) document.cookie = `${name}=; path=/; max-age=0${domain}`
  }
}

export default function CookieBanner() {
  const t = useTranslations('cookies')
  const [visible, setVisible] = useState(false)
  const panel = useRef<HTMLDivElement>(null)
  const opener = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (!localStorage.getItem(COOKIE_CONSENT_KEY)) setVisible(true)
    const open = () => {
      opener.current = document.activeElement as HTMLElement | null
      flushSync(() => setVisible(true))
      panel.current?.focus()
    }
    window.addEventListener(OPEN_CONSENT_EVENT, open)
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, open)
  }, [])

  function close() {
    setVisible(false)
    opener.current?.focus({ preventScroll: true })
    opener.current = null
  }

  function accept() {
    localStorage.setItem(COOKIE_CONSENT_KEY, 'accepted')
    window.dispatchEvent(new Event(CONSENT_ACCEPTED_EVENT))
    close()
  }

  function reject() {
    const withdrawn = localStorage.getItem(COOKIE_CONSENT_KEY) === 'accepted'
    localStorage.setItem(COOKIE_CONSENT_KEY, 'rejected')
    close()
    if (withdrawn) {
      removeAnalyticsCookies()
      // A script that is already running can only be stopped by loading the page without it
      location.reload()
    }
  }

  if (!visible) return null

  return (
    <div ref={panel} role="dialog" aria-label={t('title')} tabIndex={-1} className="fixed inset-x-0 bottom-0 z-[60] p-3 outline-none sm:p-6">
      <div className="mx-auto flex max-w-[56rem] flex-col gap-4 rounded-[1.75rem] bg-white p-5 text-ink shadow-card-hover ring-1 ring-ink/10 sm:flex-row sm:items-center sm:gap-8 sm:p-6">
        <p className="flex-1 text-base leading-snug">
          {t('description')}{' '}
          <Link href="/personvern" className="font-semibold underline underline-offset-4 hover:no-underline">{t('readMore')}</Link>.
        </p>
        <div className="flex shrink-0 gap-2.5">
          <button type="button" onClick={reject} className="btn-flow flex-1 bg-white text-ink ring-1 ring-inset ring-ink/50">{t('decline')}</button>
          <button type="button" onClick={accept} className="btn-flow flex-1 bg-ink text-white">{t('accept')}</button>
        </div>
      </div>
    </div>
  )
}
