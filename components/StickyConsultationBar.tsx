'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'

export default function StickyConsultationBar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const t = useTranslations('sticky')

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.5)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const onOpen = () => setMenuOpen(true)
    const onClose = () => setMenuOpen(false)
    window.addEventListener('navmenuopen', onOpen)
    window.addEventListener('navmenuclose', onClose)
    return () => {
      window.removeEventListener('navmenuopen', onOpen)
      window.removeEventListener('navmenuclose', onClose)
    }
  }, [])

  const visible = scrolled && !menuOpen

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="bottom-bar fixed bottom-0 left-0 right-0 z-50 md:hidden bg-ink text-white px-3 py-3 grid grid-cols-[2fr_3fr] gap-2"
        >
          <Link href="/tilbud" className="flex min-h-[48px] items-center justify-center rounded-xl bg-flow px-3 text-[0.95rem] font-semibold">
            {t('quote')}
          </Link>
          <Link href="/kontakt" className="flex min-h-[48px] items-center justify-center rounded-xl bg-white px-3 text-[0.95rem] font-semibold text-ink">
            {t('btn')}
          </Link>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
