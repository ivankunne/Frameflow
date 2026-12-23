import { Link } from '@/i18n/navigation'
import { chipClass, h2Class, Section } from '@/components/ui/kit'
import { industryList } from '@/lib/industryContent'

export default function IndustriesShowcase({ locale }: { locale: string }) {
  const isEn = locale === 'en'

  return (
    <Section tone="soft">
        <p className="mb-5 text-xl font-semibold">
          {isEn ? 'Built for your industry' : 'Bygget for din bransje'}
        </p>
        <h2 className={`${h2Class} mb-10 max-w-[22ch]`}>
          {isEn
            ? 'We also build websites tailored to specific industries'
            : 'Vi bygger også nettsider skreddersydd for spesifikke bransjer'}
        </h2>
        <div className="flex flex-wrap gap-3">
          {industryList.map((i) => (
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
