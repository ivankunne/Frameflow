'use client'

import { OPEN_CONSENT_EVENT } from '@/lib/constants'

/** Opens the cookie question again, so a yes is as easy to take back as it was to give */
export default function CookieSettings({ className, children }: { className?: string; children: React.ReactNode }) {
  return <button type="button" onClick={() => window.dispatchEvent(new Event(OPEN_CONSENT_EVENT))} className={className}>{children}</button>
}
