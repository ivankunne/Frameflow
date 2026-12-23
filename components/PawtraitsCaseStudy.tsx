import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import CaseChoices from '@/components/CaseChoices'
import GoogleStars from '@/components/ui/GoogleStars'
import { h2Class, Section, shell } from '@/components/ui/kit'
import { GOOGLE_PROFILE } from '@/lib/constants'

/** Project body text is Norwegian only, like the other case studies. The review follows the language. */

const choices = [
  {
    title: 'Fire måter å ta vare på bildet', src: 'paw-butikk', w: 1800, h: 1150, alt: 'Nettbutikken til Pawtraits med digitale filer, bilder på plast, innrammede bilder og løse bilder',
    text: 'Digitalt, på plast, i ramme eller som løse bilder. Hvert valg har sin egen farge og et bilde av hvordan det blir, så man ser forskjellen før man har lest et ord.',
  },
  {
    title: 'Et nummer er alt kunden trenger', src: 'paw-produkt', w: 1800, h: 1125, alt: 'Produktside hos Pawtraits med pris, format og felt for fotonummer',
    text: 'Kunden får et fotonummer når dyret blir fotografert. I nettbutikken skriver de det inn, velger størrelse og bestiller. Slik kan et portrett bestilles igjen lenge etterpå.',
  },
  {
    title: 'Hvor er fotografen neste gang?', src: 'paw-agenda', w: 1800, h: 1125, alt: 'Agendaen til Pawtraits med kalender og liste over butikker som får besøk',
    text: 'Agendaen viser fotodagene i en kalender og stedene i en liste ved siden av, med klokkeslett og veibeskrivelse til butikken.',
  },
]

const phone = 'overflow-hidden rounded-[clamp(1.25rem,2.6vw,2.5rem)] border-[clamp(0.25rem,0.5vw,0.5rem)] border-ink shadow-[0_2rem_5rem_-1rem_rgb(var(--color-ink)/0.6)]'

export default function PawtraitsCaseStudy() {
  const t = useTranslations('home.testimonials')
  return (
    <>
      <Section>
        <div className="grid gap-x-16 gap-y-8 lg:grid-cols-[1fr_1.4fr]">
          <h2 className={h2Class}>Før og etter at bildet blir tatt</h2>
          <div className="max-w-[58ch] space-y-5 text-xl leading-relaxed">
            <p>Pawtraits tar portretter av kjæledyr. Ikke i et studio, men i dyrebutikker og hagesentre over hele Nederland, der hunder, papegøyer og slanger får sin tur foran kameraet.</p>
            <p>Selve fotograferingen klarer de fint selv. Nettsiden tar seg av resten: den viser hvor de kommer neste gang, og lar folk bestille bildet sitt etterpå. Jeg har laget nettside og nettbutikk i Shopify.</p>
            <a href="https://www.paw-traits.nl" target="_blank" rel="noopener" className="link-flow">Besøk paw-traits.nl</a>
          </div>
        </div>
      </Section>

      <section data-nav="light" className="overflow-clip bg-client-pawtraits py-section text-ink">
        <div className={shell}>
          <h2 className={h2Class}>Tre ting nettsiden gjør enkelt</h2>
          <CaseChoices items={choices} />
        </div>
      </section>

      <section data-nav="dark" className="overflow-clip bg-client-pawtraits-deep py-section text-white">
        <div className={`${shell} grid items-center gap-x-16 gap-y-16 lg:grid-cols-[1.35fr_1fr]`}>
          <figure>
            <GoogleStars label={t('t3Stars')} />
            <blockquote className="display-text mt-8 max-w-[32ch] text-fluid-lead !font-medium !leading-[1.15]">«{t('t3')}»</blockquote>
            <figcaption className="mt-10 text-lg">
              <span className="font-semibold">{t('t3Author')}</span><br />{t('t3Role')}
              <span className="mt-3 flex flex-wrap items-baseline gap-x-6">
                <a href={GOOGLE_PROFILE} target="_blank" rel="noopener" className="link-flow">{t('t3Link')}</a>
                {t('t3Note') && <span className="text-white/80">{t('t3Note')}</span>}
              </span>
            </figcaption>
          </figure>
          <div className="mx-auto grid w-full max-w-[34rem] grid-cols-2 items-start gap-4 md:gap-6">
            <div className="rise" style={{ '--tilt': '-5deg' } as React.CSSProperties}><div className={phone}><Image src="/frames/paw-m.webp" alt="Forsiden til Pawtraits på mobil, med portretter av en papegøye, en slange og hunder" width={640} height={1385} sizes="(min-width: 1024px) 18vw, 44vw" className="block h-auto w-full" /></div></div>
            <div className="rise mt-16 md:mt-28" style={{ '--tilt': '5deg' } as React.CSSProperties}><div className={phone}><Image src="/frames/paw-c.webp" alt="Agendaen til Pawtraits på mobil, med fotodagene i januar" width={640} height={1385} sizes="(min-width: 1024px) 18vw, 44vw" className="block h-auto w-full" /></div></div>
          </div>
        </div>
      </section>

      <Section>
        <h2 className={h2Class}>Skal du selge på nett?</h2>
        <p className="mt-6 max-w-[54ch] text-xl leading-relaxed">Fortell hva du selger og hvordan kundene bestiller i dag, så ser vi på hva nettbutikken må kunne.</p>
        <div className="mt-8 flex flex-wrap gap-x-8">
          <Link href="/tjenester/webdesign" className="link-flow">Mer om webdesign</Link>
          <Link href={{ pathname: '/blogg/[slug]', params: { slug: 'nettbutikk-bergen-ehandel' } }} className="link-flow">Les om nettbutikk i Bergen</Link>
        </div>
      </Section>
    </>
  )
}
