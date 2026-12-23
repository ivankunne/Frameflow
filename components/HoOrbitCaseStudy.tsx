import Image from 'next/image'
import { useLocale, useTranslations } from 'next-intl'
import { h2Class, Section, Ticks } from '@/components/ui/kit'
import { getProject } from '@/lib/data'
import { localizeProject } from '@/lib/projectsEn'

export function HoOrbitCaseStudy() {
  const locale = useLocale()
  const t = useTranslations('projectTemplate')
  const project = localizeProject(getProject('h-orbit')!, locale)

  return (
    <Section tone="lavender">
      <p className="text-lg font-semibold">{locale === 'en' ? 'Case study' : 'Kundehistorie'}</p>
      <h2 className={`${h2Class} mt-2`}>h-orbit</h2>
      <p className="mt-4 max-w-[46ch] text-xl leading-snug md:text-2xl md:leading-snug">{project.description}</p>
      {project.image && (
        <Image src={project.image.src} alt={project.image.alt} width={2720} height={1616} sizes="(min-width: 1600px) 95rem, 95vw" className="melt-edge h-auto w-full" />
      )}
      <div className="grid gap-x-12 gap-y-10 md:grid-cols-3">
        <div>
          <p className="text-xl font-semibold">{t('labelChallenge')}</p>
          <p className="mt-3 text-lg leading-relaxed">{project.challenge}</p>
        </div>
        <div>
          <p className="text-xl font-semibold">{t('labelSolution')}</p>
          <p className="mt-3 text-lg leading-relaxed">{project.fullDescription}</p>
        </div>
        <div>
          <p className="mb-3 text-xl font-semibold">{t('labelResults')}</p>
          <Ticks items={project.results ?? []} />
        </div>
      </div>
    </Section>
  )
}
