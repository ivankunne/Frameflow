import { useTranslations, useLocale } from 'next-intl'
import { Link } from '@/i18n/navigation'
import ObjectStage from '@/components/ui/ObjectStage'
import { CtaPanel, PageHero, primaryButton, rowStyle, type Tone } from '@/components/ui/kit'
import { industryList, industries } from '@/lib/industryContent'

const rowTones: Tone[] = ['flow', 'butter', 'coral', 'mint', 'lavender', 'sky']

export default function BransjerClient() {
  const t = useTranslations('industries.index')
  const lang = useLocale() === 'en' ? 'en' : 'no'

  return (
    <>
      <ObjectStage>
        <PageHero tone="butter" label={t('label')} title={`${t('h1Part1')} ${t('h1Part2')}`} lead={t('description')} object="butikk">
          <ul className="mt-10 flex flex-wrap gap-x-10 gap-y-2 text-lg font-semibold">
            {[t('stat1'), t('stat2'), t('stat3'), t('stat4')].map((s) => <li key={s}>{s}</li>)}
          </ul>
        </PageHero>
      </ObjectStage>

      <section data-nav="light" className="overflow-clip bg-bg py-section text-ink">
        <ul className="border-t border-ink/15">
          {industryList.map((item, i) => {
            const content = industries[item.slug][lang]
            const label = lang === 'en' ? item.labelEn : item.labelNo
            return (
              <li key={item.slug} className="border-b border-ink/15">
                <Link href={item.href as any} style={rowStyle(rowTones[i % rowTones.length])} className="row-flow group relative block overflow-hidden focus-visible:outline-offset-[-4px]">
                  <span className="rise relative mx-auto grid max-w-[100rem] gap-x-12 gap-y-3 px-6 py-7 md:px-10 lg:grid-cols-[1fr_1fr] lg:py-10">
                    <span className="block">
                      <span className="flex gap-x-6 text-lg font-semibold"><span>{label}</span><span className="tabular-nums">{content.pricingFrom}</span></span>
                      <h2 className="display-text mt-2 text-fluid-row !font-semibold hyphens-auto transition-transform duration-500 ease-out motion-safe:lg:group-hover:translate-x-5">{content.title}</h2>
                    </span>
                    <span className="block">
                      <span className="block max-w-[58ch] text-lg leading-relaxed">{content.description}</span>
                      <span className="mt-3 block font-semibold underline underline-offset-4">{t('ctaLabel')} {label.toLowerCase()}</span>
                    </span>
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
      </section>

      <CtaPanel tone="ink" title={t('ctaH2')} text={t('ctaDesc')}>
        <Link href="/tilbud" className={primaryButton('ink')}>{t('ctaQuote')}</Link>
        <Link href="/kontakt" className="link-flow">{t('ctaContact')}</Link>
      </CtaPanel>
    </>
  )
}
