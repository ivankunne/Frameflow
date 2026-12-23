import Image from 'next/image'
import { h2Class, Section, Ticks } from '@/components/ui/kit'
import { getProject } from '@/lib/data'

export function HoOrbitCaseStudy() {
  const project = getProject('h-orbit')

  return (
    <Section tone="lavender">
      <p className="text-lg font-semibold">Case Study</p>
      <h2 className={`${h2Class} mt-2`}>h-orbit</h2>
      <p className="mt-4 max-w-[46ch] text-xl leading-snug md:text-2xl md:leading-snug">Musikk-plattform som kobler artister, muliggjør samarbeid og åpner dører til nye muligheter</p>
      {project?.image && (
        <Image src={project.image.src} alt={project.image.alt} width={2720} height={1616} sizes="(min-width: 1600px) 95rem, 95vw" className="h-auto w-full" />
      )}
      <div className="grid gap-x-12 gap-y-10 md:grid-cols-3">
        <div>
          <p className="text-xl font-semibold">Utfordring</p>
          <p className="mt-3 text-lg leading-relaxed">Unge artister manglet en plass for å dele musikk, finne andre artister å samarbeide med og oppdage relevante events. De spredte seg over SoundCloud, Instagram og Discord – og mistet ofte muligheter.</p>
        </div>
        <div>
          <p className="text-xl font-semibold">Løsning</p>
          <p className="mt-3 text-lg leading-relaxed">Vi bygde h-orbit – en musikk-plattform som lar artister dele musikk, finne samarbeidsmuligheter, følge andre artister og oppdage events. Alt på ett sted, designet for musikeres arbeidsflyt.</p>
        </div>
        <div>
          <p className="mb-3 text-xl font-semibold">Resultat</p>
          <Ticks items={['2000+ artister på plattformen', '500+ samarbeidsprosjekter startet', '98% app uptime og stabilitet', '1000+ events oppdaget per måned']} />
        </div>
      </div>
    </Section>
  )
}
