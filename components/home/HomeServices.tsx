import { useLocale, useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import {
  webdesign, seo, branding, fotoOgVideografi, sosialeMedier, appUtvikling, markedsforing, aiAutomasjon,
} from '@/lib/serviceContent'
import TextLink from './TextLink'

// Prices come from the service pages, so the homepage can't drift from them.
const services = [
  { key: 'webdesign', href: '/tjenester/webdesign', content: webdesign },
  { key: 'seo', href: '/tjenester/seo', content: seo },
  { key: 'branding', href: '/tjenester/branding', content: branding },
  { key: 'foto', href: '/tjenester/foto-og-videografi', content: fotoOgVideografi },
  { key: 'sosiale', href: '/tjenester/sosiale-medier', content: sosialeMedier },
  { key: 'markedsforing', href: '/tjenester/markedsforing', content: markedsforing },
  { key: 'app', href: '/tjenester/app-utvikling', content: appUtvikling },
  { key: 'ai', href: '/tjenester/ai-automasjon', content: aiAutomasjon },
] as const

export default function HomeServices() {
  const t = useTranslations('homeV2.services')
  const lang = useLocale() === 'en' ? 'en' : 'no'

  return (
    <section className="bg-bg py-section">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-x-8 gap-y-4 items-end mb-10 lg:mb-14">
          <h2 className="display-text text-fluid-title text-fg lg:col-span-7">{t('title')}</h2>
          <p className="lg:col-span-5 text-lg text-fg-muted max-w-[42ch]">{t('intro')}</p>
        </div>

        <ul className="border-t-2 border-fg">
          {services.map(({ key, href, content }) => (
            <li key={key} className="border-b border-fg/20">
              <Link href={href} className="group grid grid-cols-1 sm:grid-cols-[1fr_auto] lg:grid-cols-12 gap-x-8 gap-y-1 items-baseline py-5 lg:py-6">
                <h3 className="display-text text-fluid-row text-fg lg:col-span-5 group-hover:text-accent transition-colors">{t(key)}</h3>
                <p className="text-fg-muted lg:col-span-5 sm:row-start-2 lg:row-start-auto">{t(`${key}Desc`)}</p>
                <p className="lg:col-span-2 sm:text-right text-fg font-semibold tabular-nums whitespace-nowrap">
                  {t('from')} {content[lang].pricingFrom.replace(' / ', '/')}
                </p>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap gap-x-8 gap-y-2">
          <TextLink href="/tjenester">{t('all')}</TextLink>
          <TextLink href="/bransjer">{t('industries')}</TextLink>
        </div>
      </div>
    </section>
  )
}
