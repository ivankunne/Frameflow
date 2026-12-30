import { useLocale, useTranslations } from 'next-intl'
import Image from 'next/image'
import { Link } from '@/i18n/navigation'
import { Arrow, clientTone, Crumbs, CtaPanel, Faq, h2Class, isDark, primaryButton, Section, shell, Ticks, tones } from '@/components/ui/kit'
import BaraCaseStudy from '@/components/BaraCaseStudy'
import PawtraitsCaseStudy from '@/components/PawtraitsCaseStudy'
import type { Project } from '@/lib/data'
import { tagLabel } from '@/lib/projectTags'

/** Projects with a story of their own; the rest get the short version */
const stories: Record<string, () => React.JSX.Element> = { 'bara-eiendom': BaraCaseStudy, pawtraits: PawtraitsCaseStudy }

export default function ProjectPageTemplate({ project }: { project: Project }) {
  const t = useTranslations('projectTemplate')
  const locale = useLocale()
  const tone = clientTone(project.slug)
  const Story = stories[project.slug]
  const facts = [
    { label: t('labelClient'), value: project.client },
    { label: t('labelLocation'), value: project.location },
    { label: t('labelYear'), value: project.year },
  ]

  return (
    <>
      <section data-nav={tones[tone].nav} className={`${tones[tone].field} flex min-h-svh flex-col justify-between overflow-clip pt-28 md:pt-36`}>
        <div className={`${shell} w-full`}>
          <Crumbs label={locale === 'en' ? 'Breadcrumbs' : 'Brødsmuler'} items={[{ name: t('breadcrumbHome'), href: '/' }, { name: t('breadcrumbProjects'), href: '/prosjekter' }, { name: project.title }]} />
          <div className="grid items-end gap-x-16 gap-y-10 lg:grid-cols-[1.7fr_1fr]">
            <div>
              <p className="text-lg font-semibold md:text-xl">{project.tags.map((tag) => tagLabel(tag, locale)).join(', ')}</p>
              <h1 className="display-text mt-2 overflow-hidden pb-[0.12em] text-fluid-world !font-semibold !leading-[0.98] !tracking-[-0.04em] [overflow-wrap:anywhere]">
                <span className="line-in block">{project.title}</span>
              </h1>
              <p className="mt-4 max-w-[44ch] text-xl leading-snug md:text-2xl md:leading-snug">{project.description}</p>
            </div>
            <div>
              {project.clientLogo && (
                <div className={`relative mb-8 h-10 w-full max-w-[180px] ${isDark(tone) ? 'brightness-0 invert' : ''}`}>
                  <Image src={project.clientLogo.src} alt={project.clientLogo.alt} fill sizes="180px" className="object-contain object-left" />
                </div>
              )}
              <dl className="grid gap-4 text-lg sm:grid-cols-3 lg:grid-cols-1">
                {facts.map((f) => (
                  <div key={f.label} className="flex flex-col border-t border-current/30 pt-3 lg:flex-row lg:justify-between lg:gap-6">
                    <dt>{f.label}</dt>
                    <dd className="font-semibold lg:text-right">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
        {project.image && (
          <Image data-morph-to="" src={project.image.src} alt={project.image.alt} width={2720} height={1616} sizes="100vw" priority className="melt-edge mx-auto mt-6 h-auto w-full max-w-[120rem] md:mt-10" />
        )}
      </section>

      {Story ? <Story /> : <Section>
        <div className="grid gap-x-16 gap-y-14 lg:grid-cols-2">
          {project.challenge && (
            <div>
              <h2 className="display-text text-fluid-row !font-semibold">{t('labelChallenge')}</h2>
              <p className="mt-5 max-w-[56ch] text-xl leading-relaxed">{project.challenge}</p>
            </div>
          )}
          <div>
            <h2 className="display-text text-fluid-row !font-semibold">{t('labelSolution')}</h2>
            <p className="mt-5 max-w-[56ch] text-xl leading-relaxed">{project.fullDescription}</p>
          </div>
        </div>
        {project.results && (
          <div data-nav={tones[tone].nav} className={`${tones[tone].field} rise mt-16 rounded-[2rem] p-7 md:p-14`}>
            <h2 className={h2Class}>{t('labelResults')}</h2>
            <Ticks items={project.results} className="mt-8 md:grid-cols-2" />
          </div>
        )}
      </Section>}

      {project.faqs && project.faqs.length > 0 && (
        <Section className="!pt-0"><Faq title={t('faqLabel')} items={project.faqs} /></Section>
      )}

      <CtaPanel tone="flow" title={t('ctaH2')} text={t('ctaDesc')}>
        <Link href="/tilbud" className={primaryButton('flow')}>{t('ctaQuote')}<Arrow /></Link>
        <Link href="/prosjekter" className="link-flow">{t('ctaAllProjects')}</Link>
      </CtaPanel>
    </>
  )
}
