import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'

const keys = ['1', '2', '3', '4', '5', '6', '7'] as const

/** Native <details>: every answer is in the server HTML, matching the FAQPage schema. */
export default function HomeFAQ() {
  const t = useTranslations('home.faq')
  const v2 = useTranslations('homeV2.faq')

  return (
    <section data-mood data-nav="light" className="bg-bg text-ink pb-section">
      <div className="mx-auto grid max-w-[100rem] gap-x-8 gap-y-10 px-6 md:px-10 lg:grid-cols-[1fr_1.6fr]">
        <div className="self-start lg:sticky lg:top-28">
          <h2 className="display-text text-fluid-title !font-semibold">{v2('title')}</h2>
          <Link href="/kontakt" className="link-flow mt-4">{v2('contact')}</Link>
        </div>
        <div>
          {keys.map((n) => (
            <details key={n} name="faq" className="faq-flow group mb-3 rounded-3xl bg-bg-2 transition-colors duration-300 open:bg-flow open:text-white" open={n === '1'}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 px-6 py-6 md:px-8 [&::-webkit-details-marker]:hidden">
                <h3 className="text-xl font-semibold md:text-2xl">{t(`q${n}`)}</h3>
                <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6 shrink-0 transition-transform duration-500 group-open:rotate-[135deg]" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M12 4v16M4 12h16" /></svg>
              </summary>
              <div className="max-w-[60ch] px-6 pb-7 text-lg leading-relaxed md:px-8">
                <p>{t(`a${n}`)}</p>
                {n === '5' && <Link href="/vestland" className="link-flow mt-2">{t('a5Link').replace(' →', '')}</Link>}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
