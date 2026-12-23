import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import TextLink from './TextLink'

export default function HomeHero() {
  const t = useTranslations('home.hero')
  const v2 = useTranslations('homeV2.hero')

  return (
    <section className="bg-bg-3 pt-28 lg:pt-32 pb-section overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <h1 className="display-text text-fluid-hero !leading-[0.94] !tracking-[-0.045em] text-fg">
          <span className="block">{t('h1Line1')}</span>
          <span className="block">{t('h1Line2')}</span>
          <span className="relative inline-block">
            {t('h1Line3')}
            <svg className="absolute left-0 -bottom-[0.16em] w-full h-[0.2em] overflow-visible" viewBox="0 0 600 24" preserveAspectRatio="none" aria-hidden="true">
              <path className="pen-mark" d="M4 17C130 5 330 21 596 7" />
            </svg>
          </span>
        </h1>

        <div className="mt-14 lg:mt-0 grid lg:grid-cols-12 gap-10 lg:gap-8 items-end">
          <div className="lg:col-span-7 lg:pt-16">
            <p className="text-fg text-xl lg:text-2xl leading-snug max-w-[34ch]">{t('description')}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
              <Link href="/tilbud" className="inline-flex items-center min-h-[52px] px-7 bg-fg text-white font-semibold hover:bg-accent transition-colors">
                {v2('quote')}
              </Link>
              <TextLink href="/kontakt">{v2('call')}</TextLink>
            </div>
            <p className="mt-6 text-fg-muted">{v2('terms')}</p>
          </div>

          {/* On desktop the portrait climbs up beside the two short headline lines */}
          <figure className="relative lg:col-start-9 lg:col-span-4 lg:-mt-[17vw] xl:-mt-56 max-w-md lg:max-w-none">
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src="/ivan-about.jpg"
                alt={v2('photoAlt')}
                fill
                priority
                sizes="(min-width: 1280px) 400px, (min-width: 1024px) 32vw, (min-width: 500px) 448px, 90vw"
                className="object-cover object-[50%_30%]"
              />
            </div>
            <figcaption className="font-pen text-accent-hover text-3xl lg:text-4xl leading-none mt-4 -rotate-2 origin-left">
              {v2('photoNote')}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}
