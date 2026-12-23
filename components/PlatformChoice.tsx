import { Link } from '@/i18n/navigation'
import { DataTable, h2Class, Section } from '@/components/ui/kit'
import type { PlatformContent } from '@/lib/platformContent'

const inline = 'font-semibold text-flow underline underline-offset-4 hover:no-underline'

export default function PlatformChoice({ content }: { content: PlatformContent }) {
  return (
    <Section>
      <p className="text-lg font-semibold text-flow">{content.label}</p>
      <h2 className={`${h2Class} mt-2 max-w-[20ch]`}>{content.title}</h2>
      <p className="mt-6 max-w-[62ch] text-xl leading-relaxed">{content.intro}</p>
      <DataTable label={content.title} columns={content.columns} rows={content.rows} />
      {content.notes.map((n) => (
        <p key={n.href} className="mb-3 max-w-[62ch] text-lg leading-relaxed">
          {n.text}<Link href={n.href} className={inline}>{n.link}</Link>.
        </p>
      ))}
    </Section>
  )
}
