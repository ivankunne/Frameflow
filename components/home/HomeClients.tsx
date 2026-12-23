import { useTranslations } from 'next-intl'

export default function HomeClients() {
  const t = useTranslations('home.testimonials')
  const v2 = useTranslations('homeV2.clients')

  return (
    <section className="bg-accent-hover text-white py-section">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <h2 className="text-lg font-semibold mb-10">{v2('title')}</h2>
        <figure>
          <blockquote className="display-text !font-semibold text-[clamp(1.6rem,3.7vw,3.25rem)] !leading-[1.14] max-w-[30ch] lg:max-w-[34ch]">
            «{t('t2')}»
          </blockquote>
          <figcaption className="mt-8 text-lg">{t('t2Author')}, {t('t2JobTitle')}, {t('t2Role')}</figcaption>
        </figure>
        <figure className="mt-16 lg:mt-24 lg:ml-[41.666%] max-w-[52ch]">
          <blockquote className="text-xl lg:text-2xl leading-snug">«{t('t1')}»</blockquote>
          <figcaption className="mt-6 text-lg">{t('t1Author')}, {t('t1JobTitle')}, {t('t1Role')}</figcaption>
        </figure>
      </div>
    </section>
  )
}
