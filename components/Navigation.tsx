'use client'

import { useState, useEffect, useRef } from 'react'
import { usePathname, useRouter, Link } from '@/i18n/navigation'
import { useParams } from 'next/navigation'
import { useLocale, useTranslations } from 'next-intl'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'

function Wordmark() {
  const t = useTranslations('nav')
  return (
    <Image
      src="/Wordmark.png"
      alt={t('wordmarkAlt')}
      width={140}
      height={32}
      priority
      className="h-7 w-auto max-[359px]:h-[1.4rem]"
    />
  )
}

const LANGUAGES = [
  { code: 'no', flag: '/norway.png', label: 'Norsk' },
  { code: 'en', flag: '/united-kingdom.png', label: 'English' },
] as const

function LangDropdown({ locale, onSwitch, up = false }: { locale: string; onSwitch: (code: string) => void; up?: boolean }) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const current = LANGUAGES.find(l => l.code === locale) ?? LANGUAGES[0]

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(v => !v)}
        className="flex min-h-[44px] items-center gap-1.5 rounded-xl px-2.5 text-sm font-semibold text-ink transition-colors hover:bg-ink/5"
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <Image src={current.flag} alt={current.label} width={18} height={18} className="rounded-sm object-cover" />
        <span className={up ? '' : 'sr-only'}>{current.label}</span>
        <svg
          className={`w-3 h-3 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.15 }}
            role="listbox"
            className={`absolute ${up ? 'left-0 bottom-full mb-1.5' : 'right-0 mt-3'} w-36 bg-bg border border-border rounded-xl shadow-card-hover overflow-hidden z-50`}
          >
            {LANGUAGES.map(lang => (
              <li key={lang.code}>
                <button
                  role="option"
                  aria-selected={locale === lang.code}
                  onClick={() => { onSwitch(lang.code); setOpen(false) }}
                  className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 text-sm transition-colors ${
                    locale === lang.code
                      ? 'bg-accent/10 text-accent font-semibold'
                      : 'text-fg hover:bg-bg-2 font-medium'
                  }`}
                >
                  <Image src={lang.flag} alt={lang.label} width={18} height={18} className="rounded-sm object-cover shrink-0" />
                  <span>{lang.label}</span>
                  {locale === lang.code && (
                    <svg className="ml-auto w-3.5 h-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()
  const params = useParams()
  const router = useRouter()
  const locale = useLocale()
  const t = useTranslations('nav')
  const links = [
    { href: '/om-oss' as const, label: t('about') },
    { href: '/tjenester' as const, label: t('services') },
    { href: '/prosjekter' as const, label: t('projects') },
    { href: '/blogg' as const, label: t('blog') },
  ]

  const switchLocale = (code: string) => {
    // Pass the internal pathname together with the current route params so
    // next-intl can re-localize dynamic routes (e.g. /prosjekter/[slug]).
    // Passing the bare pathname string would navigate to a literal "[slug]" → 404.
    router.replace({ pathname, params } as any, { locale: code })
  }

  useEffect(() => { setMenuOpen(false) }, [pathname])

  // Phones: the quote button joins the menu once the one in the hero is out of sight
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.5)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [pathname])
  const quote = scrolled && !menuOpen && pathname !== '/tilbud'

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    window.dispatchEvent(new Event(menuOpen ? 'navmenuopen' : 'navmenuclose'))
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  return (
    <>
      {/* Always on screen: solid, so it reads the same over every section */}
      <header className="site-nav fixed inset-x-3 top-3 z-50 mx-auto max-w-[95rem] rounded-2xl bg-bg text-ink shadow-[0_0_0_1px_rgb(var(--color-ink)/0.08),0_0.75rem_2rem_-0.75rem_rgb(var(--color-ink)/0.35)] md:inset-x-10">
        <nav className="flex h-14 items-center justify-between gap-2 pl-5 pr-1.5 max-[359px]:pl-3.5 md:gap-4">
          <Link href="/" className="flex min-h-[44px] shrink-0 items-center" aria-label={t('backToHome')}>
            <Wordmark />
          </Link>

          <div className="hidden items-center md:flex">
            {links.map((link) => {
              const isActive = pathname === link.href || pathname.startsWith(link.href + '/')
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex min-h-[44px] items-center whitespace-nowrap rounded-xl px-2 text-[0.95rem] font-semibold transition-colors lg:px-4 ${isActive ? 'bg-flow/10 text-flow' : 'hover:bg-ink/5'}`}
                >
                  {link.label}
                </Link>
              )
            })}
          </div>

          <div className="hidden items-center gap-1 md:flex">
            <LangDropdown locale={locale} onSwitch={switchLocale} />
            <Link href="/kontakt" className="hidden min-h-[44px] items-center rounded-xl px-4 text-[0.95rem] font-semibold transition-colors hover:bg-ink/5 lg:flex">
              {t('bookCall')}
            </Link>
            <Link href="/tilbud" className="flex min-h-[44px] items-center whitespace-nowrap rounded-xl bg-flow px-4 text-[0.95rem] font-semibold text-white transition-colors hover:bg-ink lg:px-5">
              {t('getQuote')}
            </Link>
          </div>

          <div className="flex items-center md:hidden">
          <div className={`grid overflow-hidden transition-[grid-template-columns,opacity,visibility] duration-300 ease-out motion-reduce:transition-none ${quote ? 'visible grid-cols-[1fr] opacity-100' : 'invisible grid-cols-[0fr] opacity-0'}`}>
            <div className="min-w-0 overflow-hidden">
              <Link href="/tilbud" className="mr-1.5 flex min-h-[44px] items-center whitespace-nowrap rounded-xl bg-flow px-3.5 text-[0.95rem] font-semibold text-white max-[359px]:px-2.5 max-[359px]:text-[0.85rem]">
                {t('getQuote')}
              </Link>
            </div>
          </div>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex min-h-[44px] items-center rounded-xl bg-ink px-[0.8rem] text-[0.95rem] font-semibold text-white"
            aria-label={menuOpen ? t('closeMenu') : t('openMenu')}
            aria-expanded={menuOpen}
          >
            <span className={`grid transition-[grid-template-columns] duration-300 ease-out motion-reduce:transition-none ${quote ? 'grid-cols-[0fr]' : 'grid-cols-[1fr]'}`}>
              <span className="min-w-0 overflow-hidden"><span className="block pl-0.5 pr-2.5">{t('menu')}</span></span>
            </span>
            <span aria-hidden="true" className="flex flex-col gap-[5px]">
              <span className={`block h-0.5 w-[18px] rounded-full bg-current transition-transform duration-300 ${menuOpen ? 'translate-y-[3.5px] rotate-45' : ''}`} />
              <span className={`block h-0.5 w-[18px] rounded-full bg-current transition-transform duration-300 ${menuOpen ? '-translate-y-[3.5px] -rotate-45' : ''}`} />
            </span>
          </button>
          </div>
        </nav>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-bg flex flex-col pt-24 px-8 overflow-y-auto"
          >
            <nav className="flex flex-col gap-2">
              {links.map((link, i) => {
                const isActive = pathname === link.href || pathname.startsWith(link.href + '/')
                return (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06 + 0.05 }}
                  >
                    <Link
                      href={link.href}
                      className={`display-text text-3xl flex items-center gap-3 py-3 border-b border-border ${
                        isActive ? 'text-accent' : 'text-fg'
                      }`}
                    >
                      {isActive && <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0 mb-1" />}
                      {link.label}
                    </Link>
                  </motion.div>
                )
              })}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: links.length * 0.06 + 0.1 }}
                className="mt-8 flex flex-col gap-3"
              >
                <Link
                  href="/tilbud"
                  className="text-sm font-semibold bg-accent hover:bg-accent-hover text-white px-6 py-3.5 rounded-lg text-center shadow-blue-sm transition-colors"
                >
                  {t('getQuoteFree')}
                </Link>
                <Link
                  href="/kontakt"
                  className="text-sm font-semibold text-fg border border-border hover:border-accent hover:text-accent bg-white px-6 py-3.5 rounded-lg text-center shadow-card transition-all"
                >
                  {t('bookCall')}
                </Link>
                <LangDropdown locale={locale} onSwitch={switchLocale} up />
              </motion.div>
            </nav>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: links.length * 0.06 + 0.25 }}
              className="mt-auto pb-8 pt-6 border-t border-border flex items-center justify-between"
            >
              <a href="tel:+4799853781" className="text-fg-muted text-sm hover:text-fg transition-colors">
                +47 99 85 37 81
              </a>
              <a href="mailto:ivan@frameflow.no" className="text-fg-muted text-sm hover:text-fg transition-colors">
                ivan@frameflow.no
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
