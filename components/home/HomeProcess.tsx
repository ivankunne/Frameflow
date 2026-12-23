import { useTranslations } from 'next-intl'

const steps = ['1', '2', '3', '4'] as const

export default function HomeProcess() {
  const t = useTranslations('home.process')
  const v2 = useTranslations('homeV2.process')

  return (
    <section className="bg-bg py-section">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-12 gap-x-8 gap-y-10">
        <h2 className="display-text text-fluid-title text-fg lg:col-span-5 lg:sticky lg:top-28 self-start">{v2('title')}</h2>
        <ol className="lg:col-start-6 lg:col-span-7">
          {steps.map((n) => (
            <li key={n} className="grid grid-cols-[3rem_1fr] lg:grid-cols-[5rem_1fr] pb-10 lg:pb-14 last:pb-0">
              <span className="display-text text-3xl lg:text-4xl text-accent" aria-hidden="true">{n}</span>
              <div>
                <h3 className="display-text text-2xl lg:text-3xl text-fg">{t(`step${n}Title`)}</h3>
                <p className="mt-3 text-lg leading-relaxed text-fg-muted max-w-[54ch]">{t(`step${n}Desc`)}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
