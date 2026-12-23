'use client'

import { useState } from 'react'
import { useTranslations, useLocale } from 'next-intl'
import Image from 'next/image'
import { Link } from '@/i18n/navigation'
import ObjectStage from '@/components/ui/ObjectStage'
import { clientTone, CtaPanel, PageHero, primaryButton, tones } from '@/components/ui/kit'
import type { Project } from '@/lib/data'

/** What a card needs; the page passes only this, so the full articles stay on the server */
export type ProjectCardData = Pick<Project, 'slug' | 'title' | 'tags' | 'description' | 'image' | 'location'> & { result?: string }

// English labels for tags actually used in lib/data.ts — filters are derived from
// the live project list so a tag with zero remaining projects never shows up.
const TAG_LABEL_EN: Record<string, string> = {
  'Web design': 'Web design',
  'App utvikling': 'App development',
  Branding: 'Branding',
  'Sosiale medier': 'Social media',
  SEO: 'SEO',
  'Full-stack': 'Full-stack',
  React: 'React',
  Nettbutikk: 'Online store',
  Vedlikehold: 'Maintenance',
}

export default function ProsjekterClient({ projects }: { projects: ProjectCardData[] }) {
  const t = useTranslations('projects')
  const isEn = useLocale() === 'en'
  const [active, setActive] = useState<string | null>(null)
  const label = (tag: string) => (isEn ? TAG_LABEL_EN[tag] ?? tag : tag)
  const tags = Array.from(new Set(projects.flatMap((p) => p.tags)))
  const shown = projects.filter((p) => !active || p.tags.includes(active))

  return (
    <>
      <ObjectStage>
        <PageHero tone="blush" label={t('label')} title={`${t('h1Part1')} ${t('h1Part2')}`} lead={t('description')} object="prosjekter">
          <p className="mt-6 max-w-[62ch] text-lg leading-relaxed">{t('intro')}</p>
          <ul className="mt-8 flex flex-wrap gap-x-10 gap-y-2 text-lg font-semibold">
            {[`${projects.length} ${isEn ? 'projects' : 'prosjekter'}`, t('statLocation'), t('statTypes')].map((s) => <li key={s}>{s}</li>)}
          </ul>
        </PageHero>
      </ObjectStage>

      <section data-nav="light" className="overflow-clip bg-bg py-section text-ink">
        <div className="mx-auto max-w-[120rem] px-3 md:px-6">
          <div className="mb-8 px-3 md:px-4 flex flex-wrap gap-2">
            {[null, ...tags].map((tag) => (
              <button
                key={tag ?? 'all'}
                type="button"
                onClick={() => setActive(tag)}
                aria-pressed={active === tag}
                className={`min-h-[44px] rounded-2xl px-5 text-lg font-semibold transition-colors ${active === tag ? 'bg-ink text-white' : 'bg-bg-2 hover:bg-ink/10'}`}
              >
                {tag ? label(tag) : isEn ? 'All' : 'Alle'}
              </button>
            ))}
          </div>

          <div className="grid gap-4 md:gap-6">
            {shown.map((project, i) => {
              const tone = clientTone(project.slug)
              return (
                <Link
                  key={project.slug}
                  href={{ pathname: '/prosjekter/[slug]', params: { slug: project.slug } }}
                  data-nav={tones[tone].nav}
                  className={`${tones[tone].field} group relative grid overflow-hidden rounded-[2rem] lg:min-h-[min(44rem,82vh)] ${i % 2 ? 'lg:grid-cols-[1.75fr_1fr]' : 'lg:grid-cols-[1fr_1.75fr]'}`}
                >
                  <span className={`relative z-10 flex flex-col gap-4 p-7 md:p-12 lg:justify-between lg:pr-0 ${i % 2 ? 'lg:order-2 lg:pl-4 lg:pr-12' : ''}`}>
                    <span className="text-lg font-semibold">{project.tags.join(', ')}</span>
                    <span className="block">
                      <h2 className="display-text text-[clamp(2.25rem,4.4vw,4.75rem)] !font-semibold !leading-[1]">{project.title}</h2>
                      <span className="mt-4 block max-w-[40ch] text-lg leading-relaxed md:text-xl md:leading-relaxed">{project.description}</span>
                      {project.result && <span className="mt-4 block text-lg font-semibold">{project.result}</span>}
                      <span aria-hidden="true" className="mt-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-ink transition-[width] duration-500 ease-out motion-safe:group-hover:w-28">
                        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12h16M13 5l7 7-7 7" /></svg>
                      </span>
                    </span>
                  </span>
                  {project.image && (
                    <span className="flex items-end overflow-clip">
                      <Image data-morph="" src={project.image.src} alt={project.image.alt} width={2720} height={1616} priority={i === 0} sizes="(min-width: 1024px) 62vw, 95vw" className="h-auto w-full transition-transform duration-1000 ease-out motion-safe:group-hover:scale-[1.05]" />
                    </span>
                  )}
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      <CtaPanel tone="flow" title={t('ctaH2')} text={t('ctaDesc')}>
        <Link href="/tilbud" className={primaryButton('flow')}>{t('ctaBtn')}</Link>
      </CtaPanel>
    </>
  )
}
