import { Link } from '@/i18n/navigation'
import { DataTable, h2Class, Section } from '@/components/ui/kit'
import type { SeoGuideContent } from '@/lib/seoGuideContent'

const inline = 'font-semibold text-flow underline underline-offset-4 hover:no-underline'

export default function SeoGuideSections({ content: { pricing, choose, local } }: { content: SeoGuideContent }) {
  return (
    <>
      <Section>
        <p className="text-lg font-semibold text-flow">{pricing.label}</p>
        <h2 className={`${h2Class} mt-2 max-w-[20ch]`}>{pricing.title}</h2>
        <p className="mt-6 max-w-[62ch] text-xl leading-relaxed">{pricing.intro}</p>
        <DataTable label={pricing.title} columns={pricing.columns} rows={pricing.rows.map((r) => [r.level, r.price, r.includes])} />
        <p className="max-w-[62ch] text-lg leading-relaxed">{pricing.note}</p>
      </Section>

      <Section tone="soft">
        <p className="text-lg font-semibold text-flow">{choose.label}</p>
        <h2 className={`${h2Class} mt-2 max-w-[20ch]`}>{choose.title}</h2>
        <p className="mt-6 max-w-[62ch] text-xl leading-relaxed">{choose.intro}</p>
        <div className="mt-12 grid items-start gap-5 md:grid-cols-2">
          {[
            { title: choose.goodTitle, items: choose.good, mark: '✓', tone: 'bg-mint' },
            { title: choose.badTitle, items: choose.bad, mark: '✕', tone: 'bg-blush' },
          ].map((col) => (
            <div key={col.title} className={`${col.tone} rise rounded-[2rem] p-7 md:p-12`}>
              <h3 className="display-text text-2xl !font-semibold md:text-3xl">{col.title}</h3>
              <ul className="mt-6 grid gap-4">
                {col.items.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-lg leading-relaxed">
                    <span aria-hidden="true" className="shrink-0 font-bold">{col.mark}</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <p className="text-lg font-semibold text-flow">{local.label}</p>
        <h2 className={`${h2Class} mt-2 max-w-[20ch]`}>{local.title}</h2>
        <p className="mt-6 max-w-[62ch] text-xl leading-relaxed">{local.body}</p>
        <p className="mt-10 text-lg font-semibold">{local.examplesLabel}</p>
        <div className="mt-4 flex flex-wrap gap-3">
          {local.examples.map((q) => <span key={q} className="rounded-2xl bg-butter px-5 py-3 text-lg font-semibold">{q}</span>)}
        </div>
        <p className="mt-10 max-w-[62ch] text-lg leading-relaxed">
          {local.guidePrefix}
          <Link href={{ pathname: '/blogg/[slug]', params: { slug: 'lokal-seo-bergen-guide-2025' } }} className={inline}>{local.guideLink}</Link>
          {local.gbpPrefix}
          <Link href={{ pathname: '/blogg/[slug]', params: { slug: 'google-my-business-bergen-guide' } }} className={inline}>{local.gbpLink}</Link>
          {local.suffix}
        </p>
      </Section>
    </>
  )
}
