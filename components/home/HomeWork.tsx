import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import TextLink from './TextLink'

const project = (slug: string) => ({ pathname: '/prosjekter/[slug]' as const, params: { slug } })
const viewLink = 'inline-block mt-6 font-semibold underline decoration-2 underline-offset-[6px] group-hover:decoration-4'

export default function HomeWork() {
  const t = useTranslations('homeV2.work')

  return (
    <section className="bg-bg pt-section">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-10 lg:mb-14 flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
        <h2 className="display-text text-fluid-title text-fg max-w-[12ch]">{t('title')}</h2>
        <TextLink href="/prosjekter">{t('all')}</TextLink>
      </div>

      {/* Sportsbytte: full-bleed in the client's own green */}
      <Link href={project('sportsbytte')} className="group block bg-client-sportsbytte text-white overflow-hidden focus-visible:outline-offset-[-6px]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid md:grid-cols-12 gap-10 md:gap-8">
          <div className="md:col-span-6 pt-14 md:py-24 lg:py-32 self-center">
            <h3 className="display-text text-fluid-title">Sportsbytte</h3>
            <p className="mt-3 text-lg text-white/80">{t('sportsbytteKind')}</p>
            <p className="mt-8 text-xl leading-snug max-w-[32ch]">{t('sportsbytteDesc')}</p>
            <span className={viewLink}>{t('view')}</span>
          </div>
          <div className="md:col-start-8 md:col-span-5 md:pt-16 h-[26rem] md:h-[40rem]">
            {/* Crops the presentation sheet to its first screen */}
            <div className="relative aspect-[1057/1484] rounded-t-[1.4rem] overflow-hidden">
              <Image src="/sportsbytte-bento-norsk-fullbleed.png" alt={t('sportsbytteAlt')} fill sizes="(min-width: 768px) 1100px, 230vw" className="object-cover object-left" />
            </div>
          </div>
        </div>
      </Link>

      <div className="grid md:grid-cols-12">
        {/* h-orbit */}
        <Link href={project('h-orbit')} className="group md:col-span-5 bg-client-horbit text-fg px-6 lg:px-12 pt-14 lg:pt-20 overflow-hidden flex flex-col focus-visible:outline-offset-[-6px]">
          <h3 className="display-text text-4xl lg:text-5xl">h-orbit</h3>
          <p className="mt-2 text-lg">{t('horbitKind')}</p>
          <p className="mt-6 text-lg leading-snug max-w-[34ch]">{t('horbitDesc')}</p>
          <span className={viewLink}>{t('view')}</span>
          <div className="mt-12 h-80 lg:h-[26rem] w-full max-w-sm self-center">
            <div className="relative aspect-[1057/1484] rounded-t-[1.2rem] overflow-hidden">
              <Image src="/h-orbit-bento-english-fullbleed.png" alt={t('horbitAlt')} fill sizes="910px" className="object-cover object-left" />
            </div>
          </div>
        </Link>

        {/* Betlehem */}
        <Link href={project('betlehem')} className="group md:col-span-7 bg-bg-3 text-fg flex flex-col overflow-hidden focus-visible:outline-offset-[-6px]">
          <div className="relative aspect-[5/3] md:aspect-auto md:flex-1 md:min-h-[24rem]">
            <Image src="/betlehem-forside.png" alt={t('betlehemAlt')} fill sizes="(min-width: 768px) 1000px, 100vw" className="object-cover object-left-top" />
          </div>
          <div className="px-6 lg:px-12 py-12 lg:py-16">
            <h3 className="display-text text-4xl lg:text-5xl">Betlehem</h3>
            <p className="mt-2 text-lg">{t('betlehemKind')}</p>
            <p className="mt-6 text-lg leading-snug max-w-[42ch]">{t('betlehemDesc')}</p>
            <span className={viewLink}>{t('view')}</span>
          </div>
        </Link>
      </div>
    </section>
  )
}
