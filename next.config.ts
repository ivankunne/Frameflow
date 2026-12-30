import type { NextConfig } from 'next'
import createNextIntlPlugin from 'next-intl/plugin'

const withNextIntl = createNextIntlPlugin('./i18n/request.ts')

const isProd = process.env.NODE_ENV === 'production'

const securityHeaders = [
  // Prevent DNS prefetching leaking visited subresources
  { key: 'X-DNS-Prefetch-Control', value: 'on' },

  // Clickjacking protection
  { key: 'X-Frame-Options', value: 'DENY' },

  // Prevent MIME-type sniffing
  { key: 'X-Content-Type-Options', value: 'nosniff' },

  // Referrer sent only to same-origin and HTTPS cross-origin
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },

  // Disable unnecessary browser features
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=()' },

  // Force HTTPS for 2 years — production only (would break HTTP dev server)
  ...(isProd ? [{
    key: 'Strict-Transport-Security',
    value: 'max-age=63072000; includeSubDomains; preload',
  }] : []),

  // Content Security Policy
  // Notes:
  //   - 'unsafe-inline' in script-src is required for Next.js hydration scripts.
  //     Prefer nonce-based CSP in future when Next.js nonce support matures.
  //   - 'unsafe-inline' in style-src is required for Framer Motion inline styles.
  //   - img-src includes data: for base64 placeholders and blob: for canvas exports.
  {
    key: 'Content-Security-Policy',
    value: [
      "default-src 'self'",
      `script-src 'self' 'unsafe-inline' https://www.googletagmanager.com${isProd ? '' : " 'unsafe-eval'"}`,
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "font-src 'self' data: https://fonts.gstatic.com",
      "img-src 'self' data: blob: https://www.googletagmanager.com",
      "media-src 'none'",
      "object-src 'none'",
      // Google Tag Manager + GA4 hits (region-sharded google-analytics.com subdomains)
      "connect-src 'self' https://api.resend.com https://www.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com",
      // Only Google's own domain, for the <noscript> GTM fallback iframe below
      "frame-src https://www.googletagmanager.com",
      "frame-ancestors 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      // upgrade-insecure-requests only in production — breaks HTTP dev server
      ...(isProd ? ["upgrade-insecure-requests"] : []),
    ].join('; '),
  },
]

const nextConfig: NextConfig = {
  // Read from disk when a share image is drawn (lib/ogCard.tsx)
  outputFileTracingIncludes: {
    '/og': ['./assets/og/**', './public/Wordmark*.png'],
    '/opengraph-image': ['./assets/og/**', './public/Wordmark*.png'],
    '/\\[locale\\]/blogg/\\[slug\\]/opengraph-image': ['./assets/og/**', './public/Wordmark*.png'],
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: securityHeaders,
      },
    ]
  },
  async redirects() {
    return [
      {
        source: '/prosjeketer',
        destination: '/prosjekter',
        permanent: true,
      },
      {
        source: '/prosjeketer/:slug',
        destination: '/prosjekter/:slug',
        permanent: true,
      },
      { source: '/services', destination: '/tjenester', permanent: true },
      { source: '/services/web-design', destination: '/tjenester/webdesign', permanent: true },
      { source: '/services/webdesign', destination: '/tjenester/webdesign', permanent: true },
      { source: '/services/social-media-marketing', destination: '/tjenester/sosiale-medier', permanent: true },
      { source: '/services/branding', destination: '/tjenester/branding', permanent: true },
      { source: '/services/:path*', destination: '/tjenester', permanent: true },
      { source: '/case-studies', destination: '/prosjekter', permanent: true },
      { source: '/case-studies/sportsbytte', destination: '/prosjekter/sportsbytte', permanent: true },
      // The negative lookahead excludes removed projects with no equivalent content
      // (artadent, bergen-bakeri, nordic-fit, marbesa-project-94/marbesa-94, gv-rentals)
      // so those requests fall through to middleware.ts, which returns a real 410 Gone
      // instead of this catch-all's soft-404 redirect to the listing page. next.config
      // redirects are matched before middleware runs, so they must be excluded here too.
      { source: '/case-studies/:slug((?!artadent|bergen-bakeri|nordic-fit|marbesa-project-94|marbesa-94|gv-rentals).*)', destination: '/prosjekter', permanent: true },
      // 'ho-orbit' was a typo for the h-orbit brand — slug corrected 2026-07-23
      { source: '/prosjekter/ho-orbit', destination: '/prosjekter/h-orbit', permanent: true },
      { source: '/en/projects/ho-orbit', destination: '/en/projects/h-orbit', permanent: true },
      // Evergreen pricing guide's slug had a baked-in year — dropped 2026-07-23 so it
      // doesn't look stale every January; the year now only lives in the page title.
      { source: '/blogg/nettside-pris-bergen-2025', destination: '/blogg/nettside-pris-bergen', permanent: true },
      { source: '/blogg/nettside-pris-bergen-2026', destination: '/blogg/nettside-pris-bergen', permanent: true },
      { source: '/en/blog/nettside-pris-bergen-2025', destination: '/en/blog/nettside-pris-bergen', permanent: true },
      { source: '/en/blog/nettside-pris-bergen-2026', destination: '/en/blog/nettside-pris-bergen', permanent: true },
      // SEO buyer's guide merged into the SEO service page (2026-11-26) to end the
      // "SEO Bergen" cannibalization — the blog post outranked /tjenester/seo.
      { source: '/blogg/seo-byraa-bergen', destination: '/tjenester/seo', permanent: true },
      { source: '/en/blog/seo-byraa-bergen', destination: '/en/services/seo', permanent: true },
      // 2026-12-30: overlapping articles merged, and years taken out of the addresses
      { source: '/blogg/hva-koster-webdesign-bergen-prisguide-2025', destination: '/blogg/nettside-pris-bergen', permanent: true },
      { source: '/en/blog/hva-koster-webdesign-bergen-prisguide-2025', destination: '/en/blog/nettside-pris-bergen', permanent: true },
      { source: '/blogg/lokal-seo-bergen-guide-2025', destination: '/blogg/lokal-seo-bergen-guide', permanent: true },
      { source: '/en/blog/lokal-seo-bergen-guide-2025', destination: '/en/blog/lokal-seo-bergen-guide', permanent: true },
      { source: '/blogg/digital-markedsforing-bergen-5-kanaler-2025', destination: '/blogg/digital-markedsforing-bergen-5-kanaler', permanent: true },
      { source: '/en/blog/digital-markedsforing-bergen-5-kanaler-2025', destination: '/en/blog/digital-markedsforing-bergen-5-kanaler', permanent: true },
      { source: '/blogg/lage-nettside-steg-for-steg-guide-2026', destination: '/blogg/lage-nettside-steg-for-steg-guide', permanent: true },
      { source: '/en/blog/lage-nettside-steg-for-steg-guide-2026', destination: '/en/blog/lage-nettside-steg-for-steg-guide', permanent: true },
      { source: '/blogg/app-utvikling-pris-bergen-2026', destination: '/blogg/app-utvikling-pris-bergen', permanent: true },
      { source: '/en/blog/app-utvikling-pris-bergen-2026', destination: '/en/blog/app-utvikling-pris-bergen', permanent: true },
      { source: '/blogg/beste-markedsforingsbyraa-bergen-2025', destination: '/tjenester/markedsforing', permanent: true },
      { source: '/en/blog/beste-markedsforingsbyraa-bergen-2025', destination: '/en/services/marketing', permanent: true },
      { source: '/contact', destination: '/kontakt', permanent: true },
      { source: '/about-us', destination: '/om-oss', permanent: true },
      { source: '/privacy-policy', destination: '/personvern', permanent: true },
      { source: '/blog', destination: '/blogg', permanent: true },
      // Legacy/internal EN path leak: folder is /blogg under [locale], so /en/blogg
      // was crawlable. Canonical Norwegian URLs live at /blogg (posts are NO-only).
      { source: '/en/blogg', destination: '/blogg', permanent: true },
      { source: '/en/blogg/:slug*', destination: '/blogg/:slug*', permanent: true },
      { source: '/project-configurator', destination: '/tilbud', permanent: true },
      { source: '/meeting-scheduler', destination: '/kontakt', permanent: true },
      { source: '/frameflow-advisor', destination: '/tilbud', permanent: true },
    ]
  },
}

export default withNextIntl(nextConfig)
