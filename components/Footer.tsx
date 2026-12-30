'use client'

import Image from 'next/image'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useLocale, useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import { Arrow } from '@/components/ui/kit'
import CookieSettings from '@/components/CookieSettings'
import { PHONE, PHONE_HREF, EMAIL, EMAIL_HREF, INSTAGRAM_URL, TIKTOK_URL } from '@/lib/constants'
import { serviceHrefs, serviceName } from '@/lib/serviceNames'

export default function Footer() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })
  const t = useTranslations('footer')
  const tNav = useTranslations('nav')

  const navLinks = [
    { href: '/om-oss' as const, label: tNav('about') },
    { href: '/tjenester' as const, label: tNav('services') },
    { href: '/bransjer' as const, label: tNav('industries') },
    { href: '/vestland' as const, label: tNav('vestland') },
    { href: '/prosjekter' as const, label: tNav('projects') },
    { href: '/nettsidesjekk' as const, label: tNav('siteCheck') },
    { href: '/blogg' as const, label: tNav('blog') },
    { href: '/kontakt' as const, label: tNav('contact') },
  ]

  const locale = useLocale()

  return (
    <footer ref={ref} className="relative overflow-hidden bg-ink">
      {/* CTA strip */}
      <div className="relative border-b border-white/10" data-nosnippet>
        <div className="max-w-[100rem] mx-auto px-6 md:px-10 py-section">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ type: 'spring', damping: 22, stiffness: 150, delay: 0.05 }}
              className="display-text text-fluid-hero !font-semibold !leading-[0.95] !tracking-[-0.045em] text-white"
            >
              {t('cta').split('\n').map((line, i, arr) => (
                <span key={i}>
                  {line}{i < arr.length - 1 && <br />}
                </span>
              ))}
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-col gap-4 shrink-0"
            >
              <div className="flex flex-col sm:flex-row gap-3">
                <Link href="/tilbud" className="btn-flow justify-center bg-flow text-white">
                  {t('getQuote')}<Arrow />
                </Link>
                <Link
                  href="/kontakt"
                  className="btn-flow justify-center bg-white text-ink"
                >
                  {t('bookCall')}
                </Link>
              </div>
              <a href={EMAIL_HREF} className="link-flow self-center text-white lg:self-end">{EMAIL}</a>
              <p className="text-sm text-white/70 text-balance text-center lg:text-right">{t('orgNote')}</p>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Links grid */}
      <div className="relative max-w-[100rem] mx-auto px-6 md:px-10 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12">

          {/* Brand col */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="lg:col-span-1"
          >
            <Link href="/" className="inline-flex min-h-[2.75rem] items-center md:min-h-0" aria-label={t('wordmarkAlt')}>
              <Image
                src="/Wordmark-white.png"
                alt={t('wordmarkAlt')}
                width={952}
                height={204}
                className="h-6 w-auto object-contain"
                sizes="(max-width: 768px) 120px, 160px"
              />
            </Link>
            <p className="mt-4 text-white/70 text-base leading-relaxed">
              {t('description')}
            </p>
            <div className="mt-6 flex gap-2">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t('followInstagram')}
                className="text-sm text-white/70 hover:text-white border border-white/15 hover:border-white/35 hover:bg-white/10 inline-flex min-h-[2.75rem] items-center rounded-xl px-4 md:min-h-[2.25rem] transition-all font-medium"
              >
                Instagram
              </a>
              <a
                href={TIKTOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t('followTikTok')}
                className="text-sm text-white/70 hover:text-white border border-white/15 hover:border-white/35 hover:bg-white/10 inline-flex min-h-[2.75rem] items-center rounded-xl px-4 md:min-h-[2.25rem] transition-all font-medium"
              >
                TikTok
              </a>
            </div>
          </motion.div>

          {/* Nav */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.22 }}
          >
            <p className="font-semibold text-white mb-5">{t('navTitle')}</p>
            <ul className="flex flex-col md:gap-1.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="inline-flex min-h-[2.75rem] items-center text-base text-white/70 hover:text-white transition-colors md:min-h-[1.75rem]">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.29 }}
          >
            <p className="font-semibold text-white mb-5">{t('servicesTitle')}</p>
            <ul className="flex flex-col md:gap-1.5">
              {serviceHrefs.map((href) => (
                <li key={href}>
                  <Link href={href} className="inline-flex min-h-[2.75rem] items-center text-base text-white/70 hover:text-white transition-colors md:min-h-[1.75rem]">
                    {serviceName(href, locale)}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.36 }}
          >
            <p className="font-semibold text-white mb-5">{t('contactTitle')}</p>
            <ul className="flex flex-col gap-3" data-nosnippet>
              <li>
                <a href={PHONE_HREF} className="inline-flex min-h-[2.75rem] items-center text-base text-white/70 hover:text-white transition-colors md:min-h-[1.75rem]">
                  {PHONE}
                </a>
              </li>
              <li>
                <a href={EMAIL_HREF} className="inline-flex min-h-[2.75rem] items-center text-base text-white/70 hover:text-white transition-colors md:min-h-[1.75rem]">
                  {EMAIL}
                </a>
              </li>
              <li className="text-base text-white/70 leading-relaxed">
                {t('address')}<br />{t('city')}
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col gap-5">
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-white/70">
            <span className="flex items-center gap-1.5">
              {t('trust1')}
            </span>
            <span className="flex items-center gap-1.5">
              {t('trust2')}
            </span>
            <span className="flex items-center gap-1.5">
              {t('trust3')}
            </span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-white/10">
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6">
              <p className="text-sm text-white/70">{t('copyright', { year: new Date().getFullYear() })}</p>
            </div>
            <div className="flex items-center gap-4 flex-wrap">
              <Link href="/personvern" className="inline-flex min-h-[2.75rem] items-center text-sm text-white/70 hover:text-white transition-colors md:min-h-0">{t('privacy')}</Link>
              <CookieSettings className="inline-flex min-h-[2.75rem] items-center text-sm text-white/70 hover:text-white transition-colors md:min-h-0">{t('cookies')}</CookieSettings>
              <span className="text-sm text-white/20">·</span>
              <p className="text-sm text-white/70">{t('location')}</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
