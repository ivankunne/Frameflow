'use client'

import { useState } from 'react'
import { useTranslations, useLocale } from 'next-intl'
import Image from 'next/image'
import { Link } from '@/i18n/navigation'
import ObjectStage from '@/components/ui/ObjectStage'
import { CtaPanel, PageHero, primaryButton } from '@/components/ui/kit'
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
        <div className="mx-auto max-w-[100rem] px-6 md:px-10">
          <div className="mb-12 flex flex-wrap gap-2">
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

          <div className="grid gap-x-6 gap-y-16 md:grid-cols-2">
            {shown.map((project, i) => (
              <Link
                key={project.slug}
                href={{ pathname: '/prosjekter/[slug]', params: { slug: project.slug } }}
                style={{ '--tilt': i % 2 ? '2deg' : '-2deg' } as React.CSSProperties}
                className={`rise group block ${i % 2 ? 'md:mt-24' : ''}`}
              >
                {project.image && (
                  <span className="relative block aspect-[2720/1616] overflow-hidden rounded-[1.75rem]">
                    <Image src={project.image.src} alt={project.image.alt} fill priority={i === 0} sizes="(min-width: 768px) 47vw, 92vw" className="object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.04]" />
                  </span>
                )}
                <span className="mt-6 block text-lg font-semibold">{project.tags.join(', ')}</span>
                <h2 className="display-text mt-1 text-fluid-row !font-semibold underline-offset-[0.15em] group-hover:underline">{project.title}</h2>
                <span className="mt-3 block max-w-[52ch] text-lg leading-relaxed">{project.description}</span>
                {project.result && <span className="mt-3 block text-lg font-semibold text-flow">{project.result}</span>}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaPanel tone="flow" title={t('ctaH2')} text={t('ctaDesc')}>
        <Link href="/tilbud" className={primaryButton('flow')}>{t('ctaBtn')}</Link>
      </CtaPanel>
    </>
  )
}
