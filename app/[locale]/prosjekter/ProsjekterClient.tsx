'use client'

import { useState } from 'react'
import { useTranslations, useLocale } from 'next-intl'
import Image from 'next/image'
import { Link } from '@/i18n/navigation'
import ObjectStage from '@/components/ui/ObjectStage'
import Deck from '@/components/ui/Deck'
import { Arrow, clientTone, CtaPanel, PageHero, primaryButton, tones } from '@/components/ui/kit'
import type { Project } from '@/lib/data'
import { tagLabel } from '@/lib/projectTags'

/** What a card needs; the page passes only this, so the full articles stay on the server */
export type ProjectCardData = Pick<Project, 'slug' | 'title' | 'tags' | 'description' | 'image' | 'location'> & { result?: string }

export default function ProsjekterClient({ projects }: { projects: ProjectCardData[] }) {
  const t = useTranslations('projects')
  const isEn = useLocale() === 'en'
  const [active, setActive] = useState<string | null>(null)
  const label = (tag: string) => tagLabel(tag, isEn ? 'en' : 'no')
  const tags = Array.from(new Set(projects.flatMap((p) => p.tags)))
  const shown = projects.filter((p) => !active || p.tags.includes(active))

  return (
    <>
      <ObjectStage>
        <PageHero tone="blush" label={t('label')} title={`${t('h1Part1')} ${t('h1Part2')}`} lead={t('description')} object="prosjekter">
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
            <a href="#prosjekter" className={primaryButton('blush')}>{t('see')}<Arrow down /></a>
            <Link href="/tilbud" className="link-flow">{t('ctaBtn')}</Link>
          </div>
          <ul className="mt-10 max-md:hidden flex flex-wrap gap-x-10 gap-y-2 text-lg font-semibold">
            {[`${projects.length} ${isEn ? 'projects' : 'prosjekter'}`, t('statLocation'), t('statTypes')].map((s) => <li key={s}>{s}</li>)}
          </ul>
        </PageHero>
      </ObjectStage>

      <section id="prosjekter" data-nav="light" className="jump overflow-clip bg-bg py-section text-ink">
        <div className="mx-auto max-w-[120rem] px-3 md:px-6">
          <div className="edge-fade mb-8 flex gap-2 overflow-x-auto px-3 py-1 [scrollbar-width:none] md:flex-wrap md:px-4">
            {[null, ...tags].map((tag) => (
              <button
                key={tag ?? 'all'}
                type="button"
                onClick={() => setActive(tag)}
                aria-pressed={active === tag}
                className={`min-h-[44px] shrink-0 rounded-2xl px-5 text-lg font-semibold transition-colors ${active === tag ? 'bg-ink text-white' : 'bg-bg-2 hover:bg-ink/10'}`}
              >
                {tag ? label(tag) : isEn ? 'All' : 'Alle'}
              </button>
            ))}
          </div>

          <Deck phones>
            {shown.map((project, i) => {
              const tone = clientTone(project.slug)
              return (
                <Link
                  key={project.slug}
                  href={{ pathname: '/prosjekter/[slug]', params: { slug: project.slug } }}
                  data-nav={tones[tone].nav}
                  style={{ '--i': i } as React.CSSProperties}
                  className={`${tones[tone].field} deck-card group relative mb-4 grid overflow-hidden last:mb-0 md:mb-6 rounded-[2rem] lg:min-h-[min(44rem,82vh)] ${i % 2 ? 'lg:grid-cols-[1.75fr_1fr]' : 'lg:grid-cols-[1fr_1.75fr]'}`}
                >
                  <span className={`relative z-10 flex flex-col gap-4 p-7 max-md:gap-1.5 max-md:pb-5 md:p-12 lg:justify-between lg:pr-0 ${i % 2 ? 'lg:order-2 lg:pl-4 lg:pr-12' : ''}`}>
                    <span className="text-lg font-semibold">{project.tags.map(label).join(', ')}</span>
                    <span className="block">
                      <h2 className="display-text text-[clamp(2.25rem,4.4vw,4.75rem)] !font-semibold !leading-[1]">{project.title}</h2>
                      <span className="mt-4 block max-w-[40ch] max-md:mt-2 max-md:line-clamp-3 max-md:leading-normal text-lg leading-relaxed md:text-xl md:leading-relaxed">{project.description}</span>
                      {project.result && <span className="mt-4 block text-lg font-semibold max-md:hidden">{project.result}</span>}
                      <span className="btn-flow mt-6 bg-white text-ink max-md:mt-4">{t('open')}<Arrow /></span>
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
          </Deck>
          <p className="mt-14 max-w-[70ch] px-3 text-lg leading-relaxed md:mt-20 md:px-4 md:text-xl md:leading-relaxed">{t('intro')}</p>
        </div>
      </section>

      <CtaPanel tone="flow" title={t('ctaH2')} text={t('ctaDesc')}>
        <Link href="/tilbud" className={primaryButton('flow')}>{t('ctaBtn')}<Arrow /></Link>
      </CtaPanel>
    </>
  )
}
