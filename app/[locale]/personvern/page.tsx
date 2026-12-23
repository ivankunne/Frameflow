import type { Metadata } from 'next'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { Link } from '@/i18n/navigation'
import { Crumbs, PageHero } from '@/components/ui/kit'
import { JsonLd } from '@/components/JsonLd'
import { buildBreadcrumbSchema, HOME_CRUMB } from '@/lib/seo'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'privacy' })
  const canonical = locale === 'en' ? 'https://www.frameflow.no/en/privacy' : 'https://www.frameflow.no/personvern'
  return {
    title: t('metaTitle'),
    description: t('metaDesc'),
    alternates: { canonical },
    openGraph: { title: t('metaTitle'), description: t('metaDesc'), url: canonical, images: [{ url: '/og-image.png', width: 1200, height: 630 }] },
    robots: { index: false, follow: true },
    twitter: { card: 'summary_large_image', title: t('metaTitle'), description: t('metaDesc') },
  }
}

export default async function PersonvernPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  const breadcrumbSchema = buildBreadcrumbSchema(locale, [
    HOME_CRUMB,
    { name: 'Personvern', nameEn: 'Privacy', noPath: '/personvern', enPath: '/privacy' },
  ])
  return (
    <>
    <JsonLd data={breadcrumbSchema} />
    <PageHero
      tone="sage"
      label="GDPR-informasjon"
      title="Personvernserklæring"
      lead="Sist oppdatert: mars 2026"
      crumbs={<Crumbs label="Brødsmuler" items={[{ name: 'Hjem', href: '/' }, { name: 'Personvern' }]} />}
    />
    <section data-nav="light" className="overflow-clip bg-bg px-6 py-section text-ink">
      <div className="mx-auto max-w-[46rem]">
        <div className="space-y-14 text-lg leading-relaxed">

          <div>
            <h2 className="display-text mb-4 text-[clamp(1.75rem,3vw,2.6rem)] !font-semibold">1. Behandlingsansvarlig</h2>
            <p>
              Frameflow v/ Ivan Kunne er behandlingsansvarlig for personopplysninger som samles inn via denne nettsiden.
            </p>
            <div className="mt-4 space-y-1 rounded-3xl bg-bg-2 p-7">
              <p><span className="font-semibold">Organisasjon:</span> Frameflow</p>
              <p><span className="font-semibold">Org.nr:</span> 936 600 018</p>
              <p><span className="font-semibold">Adresse:</span> Damsgårdsveien 83a, 5058 Bergen</p>
              <p><span className="font-semibold">E-post:</span>{' '}
                <a href="mailto:ivan@frameflow.no" className="font-semibold text-flow underline underline-offset-4">ivan@frameflow.no</a>
              </p>
              <p><span className="font-semibold">Telefon:</span>{' '}
                <a href="tel:+4799853781" className="font-semibold text-flow underline underline-offset-4">+47 99 85 37 81</a>
              </p>
            </div>
          </div>

          <div>
            <h2 className="display-text mb-4 text-[clamp(1.75rem,3vw,2.6rem)] !font-semibold">2. Hvilke opplysninger samler jeg inn?</h2>
            <p className="mb-4">
              Jeg samler kun inn opplysninger du selv oppgir når du tar kontakt med meg via nettsiden:
            </p>
            <ul className="flex flex-col gap-2">
              {[
                'Navn',
                'E-postadresse',
                'Telefonnummer (valgfritt)',
                'Bedriftsnavn (valgfritt)',
                'Innholdet i meldingen eller tilbudsforespørselen din',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 ">
                  <span aria-hidden="true" className="mt-[0.6em] h-2 w-2 shrink-0 rounded-full bg-flow" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-4">
              Jeg samler ikke inn personopplysninger automatisk ved vanlig besøk på nettsiden, og jeg bruker ikke tredjeparts sporingsverktøy som Google Analytics uten ditt samtykke.
            </p>
          </div>

          <div>
            <h2 className="display-text mb-4 text-[clamp(1.75rem,3vw,2.6rem)] !font-semibold">3. Formål og behandlingsgrunnlag</h2>
            <p className="mb-4">
              Opplysningene du oppgir brukes utelukkende til å besvare din henvendelse og eventuelt inngå et samarbeidsforhold.
            </p>
            <div className="overflow-hidden rounded-3xl bg-bg-2">
              <div className="grid grid-cols-2 gap-4 bg-ink px-6 py-4 font-semibold text-white">
                <span>Formål</span>
                <span>Behandlingsgrunnlag</span>
              </div>
              {[
                ['Besvare henvendelser via kontaktskjema', 'Berettiget interesse (GDPR art. 6(1)(f))'],
                ['Sende tilbud og prisinformasjon', 'Berettiget interesse / forhåndssamtykke'],
                ['Oppfylle avtaler med kunder', 'Avtalens gjennomføring (GDPR art. 6(1)(b))'],
              ].map(([formål, grunnlag]) => (
                <div key={formål} className="grid grid-cols-2 gap-4 border-b border-ink/10 px-6 py-4 last:border-0">
                  <span>{formål}</span>
                  <span>{grunnlag}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="display-text mb-4 text-[clamp(1.75rem,3vw,2.6rem)] !font-semibold">4. Lagring og sletting</h2>
            <p>
              Jeg lagrer dine opplysninger kun så lenge det er nødvendig for det formålet de ble samlet inn. Henvendelser der det ikke inngås avtale slettes normalt innen 12 måneder. Opplysninger knyttet til aktive kundeforhold oppbevares i henhold til regnskapslovens krav (5 år).
            </p>
          </div>

          <div>
            <h2 className="display-text mb-4 text-[clamp(1.75rem,3vw,2.6rem)] !font-semibold">5. Informasjonskapsler (cookies)</h2>
            <p>
              Nettsiden bruker funksjonelle informasjonskapsler som er nødvendige for at skjemaer og navigasjon skal fungere. Jeg bruker ikke tredjeparts markedsføringscookies uten eksplisitt samtykke. Samtykket ditt lagres i nettleseren din og kan når som helst trekkes tilbake ved å slette nettleserens lagringsdata.
            </p>
          </div>

          <div>
            <h2 className="display-text mb-4 text-[clamp(1.75rem,3vw,2.6rem)] !font-semibold">6. Dine rettigheter</h2>
            <p className="mb-4">
              Under GDPR har du følgende rettigheter knyttet til dine personopplysninger:
            </p>
            <ul className="flex flex-col gap-3">
              {[
                ['Rett til innsyn', 'Du kan be om å se hvilke opplysninger jeg har om deg.'],
                ['Rett til retting', 'Du kan be om å korrigere uriktige opplysninger.'],
                ['Rett til sletting', 'Du kan be om at opplysningene dine slettes («retten til å bli glemt»).'],
                ['Rett til begrensning', 'Du kan be meg om å begrense behandlingen av dine opplysninger.'],
                ['Rett til å protestere', 'Du kan protestere mot behandling basert på berettiget interesse.'],
                ['Rett til dataportabilitet', 'Du kan be om å motta dine opplysninger i et maskinlesbart format.'],
              ].map(([tittel, beskrivelse]) => (
                <li key={tittel} className="flex items-start gap-4">
                  <span aria-hidden="true" className="mt-[0.6em] h-2 w-2 shrink-0 rounded-full bg-flow" />
                  <span>
                    <span className="font-semibold">{tittel}: </span>
                    <span>{beskrivelse}</span>
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-4">
              For å utøve dine rettigheter, kontakt meg på{' '}
              <a href="mailto:ivan@frameflow.no" className="font-semibold text-flow underline underline-offset-4">ivan@frameflow.no</a>.
              Jeg svarer innen 30 dager.
            </p>
          </div>

          <div>
            <h2 className="display-text mb-4 text-[clamp(1.75rem,3vw,2.6rem)] !font-semibold">7. Klagerett</h2>
            <p>
              Dersom du mener jeg behandler dine personopplysninger i strid med GDPR, har du rett til å klage til{' '}
              <a
                href="https://www.datatilsynet.no"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-flow underline underline-offset-4"
              >
                Datatilsynet
              </a>
              {' '}(datatilsynet.no).
            </p>
          </div>

          <div>
            <h2 className="display-text mb-4 text-[clamp(1.75rem,3vw,2.6rem)] !font-semibold">8. Endringer</h2>
            <p>
              Jeg kan oppdatere denne personvernserklæringen ved behov. Datoen øverst på siden viser når den sist ble oppdatert. Jeg oppfordrer deg til å lese erklæringen regelmessig.
            </p>
          </div>

        </div>

        <div data-nav="dark" className="rise mt-16 rounded-[2rem] bg-flow p-7 text-white md:p-10">
          <h3 className="display-text text-3xl !font-semibold">Spørsmål om personvern?</h3>
          <p className="mt-3 text-lg">Ta kontakt med Ivan direkte – jeg svarer raskt.</p>
          <Link href="/kontakt" className="btn-flow mt-7 bg-white text-ink">Ta kontakt</Link>
        </div>
      </div>
    </section>
    </>
  )
}
