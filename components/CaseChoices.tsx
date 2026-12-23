import Image from 'next/image'

export type CaseChoice = { title: string; text: string; src: string; w: number; h: number; alt: string }

/** Choices behind a project, each beside the screen that shows it */
export default function CaseChoices({ items }: { items: CaseChoice[] }) {
  return (
    <div className="mt-14 grid gap-20 md:mt-20 md:gap-32">
      {items.map((c, i) => (
        <div key={c.src} className={`grid items-center gap-x-14 gap-y-7 ${i % 2 ? 'lg:grid-cols-[1.7fr_1fr]' : 'lg:grid-cols-[1fr_1.7fr]'}`}>
          <div className={i % 2 ? 'lg:order-2' : undefined}>
            <h3 className="display-text text-fluid-row !font-semibold">{c.title}</h3>
            <p className="mt-5 max-w-[44ch] text-lg leading-relaxed md:text-xl md:leading-relaxed">{c.text}</p>
          </div>
          <div style={{ '--tilt': i % 2 ? '3deg' : '-3deg' } as React.CSSProperties} className="rise overflow-hidden rounded-[1.25rem] shadow-[0_2rem_5rem_-1.5rem_rgb(var(--color-ink)/0.5)] md:rounded-[1.75rem]">
            <Image src={`/frames/${c.src}.webp`} alt={c.alt} width={c.w} height={c.h} sizes="(min-width: 1024px) 60vw, 92vw" className="block h-auto w-full" />
          </div>
        </div>
      ))}
    </div>
  )
}
