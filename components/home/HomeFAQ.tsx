import { useTranslations } from 'next-intl'
import TextLink from './TextLink'

const keys = ['1', '2', '3', '4', '5', '6', '7'] as const

/** Native <details>: every answer is in the server HTML, matching the FAQPage schema. */
export default function HomeFAQ() {
  const t = useTranslations('home.faq')
  const v2 = useTranslations('homeV2.faq')

  return (
    <section className="bg-bg py-section">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-12 gap-x-8 gap-y-10">
        <div className="lg:col-span-4">
          <h2 className="display-text text-4xl lg:text-5xl text-fg">{v2('title')}</h2>
          <TextLink href="/kontakt" className="mt-5">{v2('contact')}</TextLink>
        </div>
        <div className="lg:col-start-6 lg:col-span-7 border-t-2 border-fg">
          {keys.map((n) => (
            <details key={n} className="group border-b border-fg/20" open={n === '1'}>
              <summary className="flex items-baseline justify-between gap-6 py-5 cursor-pointer list-none [&::-webkit-details-marker]:hidden hover:text-accent transition-colors">
                <h3 className="text-xl font-semibold">{t(`q${n}`)}</h3>
                <span aria-hidden="true" className="text-2xl leading-none text-accent transition-transform group-open:rotate-45">+</span>
              </summary>
              <div className="pb-6 text-lg leading-relaxed text-fg-muted max-w-[60ch]">
                <p>{t(`a${n}`)}</p>
                {n === '5' && <TextLink href="/vestland">{t('a5Link').replace(' →', '')}</TextLink>}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
