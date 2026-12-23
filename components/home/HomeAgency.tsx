import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import ObjectStage from '@/components/ui/ObjectStage'
import { h2Class, ObjectFigure } from '@/components/ui/kit'

/** Who Frameflow is and where, in plain text: the part search engines read for "byrå i Bergen" */
export default function HomeAgency() {
  const t = useTranslations('homeV2.agency')
  return (
    <section data-mood data-nav="light" className="overflow-clip bg-mint py-section text-ink">
      <ObjectStage>
        <div data-tile className="mx-auto grid max-w-[100rem] items-center gap-x-16 gap-y-8 px-6 md:px-10 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <h2 className={h2Class}>{t('title')}</h2>
            <div className="mt-8 grid max-w-[62rem] gap-x-10 gap-y-5 text-lg leading-relaxed md:grid-cols-2 md:text-xl md:leading-relaxed">
              <p>{t('p1')}</p>
              <p>{t('p2')}</p>
            </div>
            <div className="mt-7 flex flex-wrap gap-x-8">
              <Link href="/om-oss" className="link-flow">{t('about')}</Link>
              <Link href="/vestland" className="link-flow">{t('vestland')}</Link>
              <Link href="/prosjekter" className="link-flow">{t('projects')}</Link>
            </div>
          </div>
          <ObjectFigure name="fjell" className="mx-auto w-[75%] max-w-[32rem] lg:w-full" />
        </div>
      </ObjectStage>
    </section>
  )
}
