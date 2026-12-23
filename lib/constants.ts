// ── Contact ──────────────────────────────────────────────────────────────────
export const SITE_URL = 'https://www.frameflow.no'
export const PHONE = '+47 99 85 37 81'
export const PHONE_HREF = 'tel:+4799853781'
export const EMAIL = 'ivan@frameflow.no'
export const EMAIL_HREF = 'mailto:ivan@frameflow.no'
export const ADDRESS = 'Damsgårdsveien 83a, 5058 Bergen'
export const ADDRESS_MAPS_HREF = 'https://maps.google.com/?q=Damsgårdsveien+83a+5058+Bergen'

// ── Social ────────────────────────────────────────────────────────────────────
export const INSTAGRAM_URL = 'https://www.instagram.com/frameflow_no/'
export const TIKTOK_URL = 'https://tiktok.com/@frameflow.no'

// ── Consent ───────────────────────────────────────────────────────────────────
// Gates analytics (GTM) loading — see CookieBanner.tsx and GoogleTagManager.tsx.
export const COOKIE_CONSENT_KEY = 'ff_cookie_consent'
export const CONSENT_ACCEPTED_EVENT = 'ff-consent-accepted'

// ── Navigation ────────────────────────────────────────────────────────────────
export const NAV_LINKS = [
  { href: '/om-oss', label: 'Om oss' },
  { href: '/tjenester', label: 'Tjenester' },
  { href: '/prosjekter', label: 'Prosjekter' },
  { href: '/blogg', label: 'Blogg' },
] as const

export const FOOTER_NAV_LINKS = [
  { href: '/om-oss', label: 'Om oss' },
  { href: '/tjenester', label: 'Tjenester' },
  { href: '/prosjekter', label: 'Prosjekter' },
  { href: '/blogg', label: 'Blogg' },
  { href: '/kontakt', label: 'Kontakt' },
] as const

export const SERVICE_LINKS = [
  { href: '/tjenester/webdesign', label: 'Web design' },
  { href: '/tjenester/seo', label: 'SEO' },
  { href: '/tjenester/app-utvikling', label: 'App utvikling' },
  { href: '/tjenester/foto-og-videografi', label: 'Foto og videografi' },
  { href: '/tjenester/sosiale-medier', label: 'Sosiale medier' },
  { href: '/tjenester/branding', label: 'Branding' },
] as const

/** Frameflow on Google, where the reviews are */
export const GOOGLE_PROFILE = 'https://www.google.com/maps?cid=14184770104176190311'
