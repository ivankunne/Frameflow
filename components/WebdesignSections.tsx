import { Link } from '@/i18n/navigation'
import { DataTable, h2Class, Section } from '@/components/ui/kit'
import type { WebdesignGuideContent } from '@/lib/webdesignGuideContent'

const inline = 'font-semibold text-flow underline underline-offset-4 hover:no-underline'

export default function WebdesignSections({ content: { platforms } }: { content: WebdesignGuideContent }) {
  return (
    <Section>
      <p className="text-lg font-semibold text-flow">{platforms.label}</p>
      <h2 className={`${h2Class} mt-2 max-w-[20ch]`}>{platforms.title}</h2>
      <p className="mt-6 max-w-[62ch] text-xl leading-relaxed">{platforms.intro}</p>
      <DataTable label={platforms.title} columns={platforms.columns} rows={platforms.rows.map((r) => [r.dimension, r.webflow, r.nextjs])} />
      <p className="max-w-[62ch] text-lg leading-relaxed">
        {platforms.notePrefix}
        <Link href="/tjenester/webflow" className={inline}>{platforms.noteLink}</Link>
        {platforms.noteSuffix}
      </p>
    </Section>
  )
}
