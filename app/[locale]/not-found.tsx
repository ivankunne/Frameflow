import { Link } from '@/i18n/navigation'
import { PageHero, primaryButton, Section } from '@/components/ui/kit'

const QUICK_LINKS = [
  { href: '/tjenester',  label: 'Tjenester',     desc: 'Webdesign, branding & mer' },
  { href: '/prosjekter', label: 'Prosjekter',    desc: 'Se hva jeg har laget' },
  { href: '/blogg',      label: 'Blogg',          desc: 'Tips, innsikt og tanker' },
  { href: '/om-oss',     label: 'Om meg',         desc: 'Hvem er Frameflow?' },
  { href: '/tilbud',     label: 'Be om tilbud',   desc: 'Gratis og uforpliktende' },
  { href: '/kontakt',    label: 'Kontakt',        desc: 'Jeg svarer innen 24 timer' },
] as const

export default function NotFound() {
  return (
    <>
      <PageHero tone="lavender" label="Side ikke funnet" title="Denne siden eksisterer ikke." lead="Siden er kanskje flyttet, slettet, eller adressen er feil. La oss hjelpe deg videre.">
        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
          <Link href="/" className={primaryButton('lavender')}>Til forsiden</Link>
          <Link href="/kontakt" className="link-flow">Ta kontakt</Link>
        </div>
      </PageHero>
      <Section>
        <p className="mb-6 text-lg font-semibold text-flow">Populære sider</p>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {QUICK_LINKS.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="block rounded-3xl bg-bg-2 p-7 transition-colors hover:bg-ink hover:text-white">
                <span className="display-text block text-2xl !font-semibold">{link.label}</span>
                <span className="mt-1 block text-lg">{link.desc}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </>
  )
}
