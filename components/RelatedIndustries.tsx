import { Link } from '@/i18n/navigation'
import { chipClass, Section } from '@/components/ui/kit'
import { industryList, type IndustrySlug } from '@/lib/industryContent'

export default function RelatedIndustries({ current, locale }: { current: IndustrySlug; locale: string }) {
  const isEn = locale === 'en'
  const others = industryList.filter((i) => i.slug !== current)

  return (
    <Section tone="soft">
        <p className="mb-5 text-xl font-semibold">
          {isEn ? 'I also build for' : 'Jeg bygger også for'}
        </p>
        <div className="flex flex-wrap gap-3">
          {others.map((i) => (
            <Link
              key={i.slug}
              href={i.href as any}
              className={chipClass}
            >
              {isEn ? i.labelEn : i.labelNo}
            </Link>
          ))}
          <Link
            href={'/bransjer' as any}
            className="link-flow ml-3"
          >
            {isEn ? 'See all industries' : 'Se alle bransjer'}
          </Link>
        </div>
    </Section>
  )
}
