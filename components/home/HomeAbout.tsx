import { useTranslations } from 'next-intl'
import TextLink from './TextLink'

export default function HomeAbout() {
  const t = useTranslations('home.about')
  const v2 = useTranslations('homeV2.about')

  return (
    <section className="bg-bg-3 py-section">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <p className="display-text text-[clamp(2.4rem,7vw,6.25rem)] !leading-[1.02] !tracking-[-0.04em] text-fg">
          {v2('before')}{' '}
          <del className="relative inline-block no-underline text-fg-muted">
            {v2('struck')}
            <svg className="absolute -left-[2%] top-[42%] w-[104%] h-[0.22em] overflow-visible" viewBox="0 0 600 24" preserveAspectRatio="none" aria-hidden="true">
              <path className="pen-mark pen-mark-scroll" d="M3 16C150 4 340 22 597 6" />
            </svg>
          </del>{' '}
          <ins className="no-underline text-accent">{v2('after')}</ins>
        </p>

        <div className="mt-14 lg:mt-20 grid lg:grid-cols-12 gap-x-8 gap-y-6">
          <h2 className="display-text text-3xl lg:text-4xl text-fg lg:col-span-4">{t('title')}</h2>
          <div className="lg:col-start-6 lg:col-span-7 text-lg leading-relaxed text-fg max-w-[62ch]">
            <p>{t('intro')}</p>
            <p className="mt-5">{t('origin')}</p>
            <div className="mt-6 flex flex-wrap gap-x-8 gap-y-2">
              <TextLink href="/om-oss">{v2('more')}</TextLink>
              <TextLink href="/vestland">{v2('vestland')}</TextLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
