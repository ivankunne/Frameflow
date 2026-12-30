import { useLocale } from 'next-intl'
import { Link } from '@/i18n/navigation'
import { Arrow, PageHero, primaryButton, Section } from '@/components/ui/kit'

const hrefs = ['/tjenester', '/prosjekter', '/blogg', '/om-oss', '/tilbud', '/kontakt'] as const

const copy = {
  no: {
    label: 'Side ikke funnet', title: 'Denne siden finnes ikke.', lead: 'Den er kanskje flyttet, eller så er adressen feil. Her er veien videre.',
    home: 'Til forsiden', contact: 'Ta kontakt', popular: 'Populære sider',
    links: [['Tjenester', 'Nettsider, SEO, foto og mer'], ['Prosjekter', 'Se hva jeg har laget'], ['Blogg', 'Tips du kan bruke selv'], ['Om meg', 'Hvem står bak Frameflow?'], ['Be om tilbud', 'Gratis og uforpliktende'], ['Kontakt', 'Jeg svarer innen 24 timer']],
  },
  en: {
    label: 'Page not found', title: 'This page does not exist.', lead: 'It may have moved, or the address is wrong. Here is the way on.',
    home: 'To the homepage', contact: 'Get in touch', popular: 'Popular pages',
    links: [['Services', 'Websites, SEO, photo and more'], ['Projects', 'See what I have made'], ['Blog', 'Tips you can use yourself (in Norwegian)'], ['About me', 'Who is behind Frameflow?'], ['Get a quote', 'Free, with no obligation'], ['Contact', 'I reply within 24 hours']],
  },
}

export default function NotFound() {
  const c = copy[useLocale() === 'en' ? 'en' : 'no']
  return (
    <>
      <PageHero tone="lavender" label={c.label} title={c.title} lead={c.lead}>
        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
          <Link href="/" className={primaryButton('lavender')}>{c.home}<Arrow /></Link>
          <Link href="/kontakt" className="link-flow">{c.contact}</Link>
        </div>
      </PageHero>
      <Section>
        <p className="mb-6 text-lg font-semibold text-flow">{c.popular}</p>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {hrefs.map((href, i) => (
            <li key={href}>
              <Link href={href} className="block rounded-3xl bg-bg-2 p-7 transition-colors hover:bg-ink hover:text-white">
                <span className="display-text flex items-center justify-between text-2xl !font-semibold">{c.links[i][0]}<Arrow /></span>
                <span className="mt-1 block text-lg">{c.links[i][1]}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </>
  )
}
