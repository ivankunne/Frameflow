import { useTranslations, useLocale } from 'next-intl'
import { Link } from '@/i18n/navigation'
import ObjectStage from '@/components/ui/ObjectStage'
import PeekList from '@/components/ui/PeekList'
import { Arrow, CtaPanel, industryTone, ObjectFigure, PageHero, primaryButton, rowStyle } from '@/components/ui/kit'
import { industryList, industries } from '@/lib/industryContent'

export default function BransjerClient() {
  const t = useTranslations('industries.index')
  const lang = useLocale() === 'en' ? 'en' : 'no'

  return (
    <>
      <ObjectStage>
        <PageHero tone="butter" label={t('label')} title={`${t('h1Part1')} ${t('h1Part2')}`} lead={t('description')} object="butikk">
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
            <a href="#bransjer" className={primaryButton('butter')}>{t('see')}<Arrow down /></a>
            <Link href="/tilbud" className="link-flow">{t('ctaQuote')}</Link>
          </div>
          <ul className="mt-10 max-md:hidden flex flex-wrap gap-x-10 gap-y-2 text-lg font-semibold">
            {[t('stat1'), t('stat2'), t('stat3'), t('stat4')].map((s) => <li key={s}>{s}</li>)}
          </ul>
        </PageHero>
      </ObjectStage>

      <section id="bransjer" data-nav="light" className="jump overflow-clip bg-bg py-section text-ink">
        <PeekList objects={industryList.map((i) => `butikk-${i.slug}` as const)}>
        <ul data-list className="border-t border-ink/15">
          {industryList.map((item, i) => {
            const content = industries[item.slug][lang]
            const label = lang === 'en' ? item.labelEn : item.labelNo
            return (
              <li key={item.slug} data-row={i} className="border-b border-ink/15">
                <Link href={item.href as any} data-tile style={rowStyle(industryTone[item.slug])} className="row-flow group relative block overflow-hidden focus-visible:outline-offset-[-4px]">
                  <span className="relative mx-auto grid max-w-[100rem] grid-cols-[1fr_7rem] items-center gap-x-5 gap-y-3 px-6 py-7 md:grid-cols-[1fr_11rem] md:px-10 lg:grid-cols-[1.15fr_14vw_1fr] lg:gap-x-8 lg:py-9 min-[1600px]:grid-cols-[1.15fr_15rem_1fr]">
                    <span className="block">
                      <span className="flex flex-wrap gap-x-6 text-lg font-semibold"><span>{label}</span><span className="whitespace-nowrap tabular-nums">{content.pricingFrom}</span></span>
                      <h2 className="display-text mt-2 text-fluid-row !font-semibold hyphens-auto transition-transform duration-500 ease-out motion-safe:lg:group-hover:translate-x-5">{content.title}</h2>
                    </span>
                    <ObjectFigure name={`butikk-${item.slug}`} className="w-full lg:hidden" />
                    <span data-text className="block max-lg:col-span-2 lg:col-start-3">
                      <span className="block max-w-[58ch] text-lg leading-relaxed max-md:line-clamp-2">{content.description}</span>
                      <span className="mt-3 flex items-center text-lg font-semibold"><span className="underline underline-offset-4">{t('ctaLabel')} {label.toLowerCase()}</span><Arrow /></span>
                    </span>
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
        </PeekList>
      </section>

      <CtaPanel tone="ink" title={t('ctaH2')} text={t('ctaDesc')}>
        <Link href="/tilbud" className={primaryButton('ink')}>{t('ctaQuote')}<Arrow /></Link>
        <Link href="/kontakt" className="link-flow">{t('ctaContact')}</Link>
      </CtaPanel>
    </>
  )
}
