import { useTranslations, useLocale } from 'next-intl'
import { Link } from '@/i18n/navigation'
import Deck from '@/components/ui/Deck'
import ObjectStage from '@/components/ui/ObjectStage'
import { Arrow, CtaPanel, h2Class, ObjectFigure, objectTone, PageHero, primaryButton, Ticks, tones } from '@/components/ui/kit'
import { serviceName, serviceNameInText, type ServiceHref } from '@/lib/serviceNames'

type ServiceEntry = {
  number: string
  title: string
  pricingFrom: string
  href: ServiceHref
  description: string
  includes: readonly string[]
  visual: keyof typeof objectTone
}

const servicesData: Record<'no' | 'en', ServiceEntry[]> = {
  no: [
    {
      number: '01', visual: 'webdesign',
      href: '/tjenester/webdesign',
      pricingFrom: 'Fra 15 000 kr',
      title: 'Nettsider som blir funnet og valgt',
      description: 'Webdesign for bedrifter i Bergen. Du får en side som er lett å finne, lett å forstå og lett å ta kontakt gjennom.',
      includes: ['Laget for mobil', 'Klar for Google', 'Rask å laste', 'Du kan endre den selv', 'Hjelp etter lansering'],
    },
    {
      number: '02', visual: 'foto',
      href: '/tjenester/foto-og-videografi',
      pricingFrom: 'Fra 4 500 kr',
      title: 'Bilder og video som viser hvem du er',
      description: 'Foto og video i Bergen til nettsiden, annonser og sosiale medier. Ferdig redigert og klart til bruk.',
      includes: ['Produktfotografering', 'Video for sosiale medier', 'Reels og TikTok', 'Redigering', 'Alle formater'],
    },
    {
      number: '03', visual: 'seo',
      href: '/tjenester/seo',
      pricingFrom: 'Fra 4 500 kr/mnd',
      title: 'SEO som gir deg kunder fra Google',
      description: 'Jeg hjelper deg å bli funnet av folk i Bergen som allerede søker etter det du tilbyr.',
      includes: ['Teknisk SEO-revisjon', 'Lokal SEO Bergen', 'Søkeordsanalyse', 'Innholdsoptimalisering', 'Google Search Console'],
    },
    {
      number: '04', visual: 'butikk',
      href: '/tjenester/shopify',
      pricingFrom: 'Fra 20 000 kr',
      title: 'Nettbutikker du kan drive selv',
      description: 'En nettbutikk laget rundt varene dine. Betaling, frakt og Google er på plass når du åpner.',
      includes: ['Design og oppsett i Shopify', 'Vipps og kort', 'Frakt og levering', 'SEO for produkter', 'Opplæring'],
    },
    {
      number: '05', visual: 'branding',
      href: '/tjenester/branding',
      pricingFrom: 'Fra 8 000 kr',
      title: 'En merkevare som skiller seg ut og huskes',
      description: 'Logo, farger og uttrykk som passer bedriften din og er likt overalt du viser deg.',
      includes: ['Logo og identitet', 'Fargepalett og typografi', 'Brand guidelines', 'Visittkort', 'Digitale maler'],
    },
    {
      number: '06', visual: 'sosiale',
      href: '/tjenester/sosiale-medier',
      pricingFrom: 'Fra 3 500 kr/mnd',
      title: 'Sosiale medier som holdes i gang',
      description: 'Jeg finner på, lager og publiserer. Du ser alt på forhånd og sier ja først.',
      includes: ['Innholdskalender', 'Instagram, TikTok, LinkedIn', 'Hashtag-strategi', 'Community management', 'Månedlig rapportering'],
    },
    {
      number: '07', visual: 'markedsforing',
      href: '/tjenester/markedsforing',
      pricingFrom: 'Fra 4 500 kr/mnd',
      title: 'Markedsføringsbyrå Bergen – ett byrå, alle kanaler',
      description: 'Nettside, Google, sosiale medier og bilder hos samme person. Du snakker alltid med meg.',
      includes: ['Webdesign og SEO', 'Sosiale medier', 'Branding og logo', 'Foto og video', 'Google Ads', 'Månedlig rapportering'],
    },
    {
      number: '08', visual: 'app',
      href: '/tjenester/app-utvikling',
      pricingFrom: 'Fra 45 000 kr',
      title: 'Apper som løser reelle problemer',
      description: 'Apper til telefon og nett. Du får en enkel første versjon tidlig, så vi kan teste ideen.',
      includes: ['iPhone, Android og nett', 'Første versjon på 2–4 uker', 'Kobles til systemene dine', 'Oppfølging etter lansering'],
    },
    {
      number: '09', visual: 'ai',
      href: '/tjenester/ai-automasjon',
      pricingFrom: 'Fra 8 000 kr',
      title: 'Automasjon som jobber mens du sover',
      description: 'Oppgavene du gjør likt hver uke, kan ofte gå av seg selv. Du får tid til kundene.',
      includes: ['Automatisk henvendelseshåndtering', 'AI-chatbot 24/7', 'Lead-kvalifisering', 'CRM-integrasjon', 'E-postsekvenser', 'Make / n8n / Zapier'],
    },
    {
      number: '10', visual: 'aiseo',
      href: '/tjenester/ai-seo',
      pricingFrom: 'Fra 6 500 kr/mnd',
      title: 'Bli nevnt når folk spør AI',
      description: 'Jeg gjør det lettere for ChatGPT og Google å forstå og anbefale bedriften din.',
      includes: ['Entitets-SEO', 'Schema.org og strukturert data', 'Semantisk innholdsstrategi', 'Optimalisering for AI Overviews', 'AI-synlighetsrapportering'],
    },
  ],
  en: [
    {
      number: '01', visual: 'webdesign',
      href: '/tjenester/webdesign',
      pricingFrom: 'From 15,000 kr',
      title: 'Websites that get found and chosen',
      description: 'Web design for businesses in Bergen. You get a site that is easy to find, easy to understand and easy to get in touch through.',
      includes: ['Made for phones', 'Ready for Google', 'Fast to load', 'You can edit it yourself', 'Help after launch'],
    },
    {
      number: '02', visual: 'foto',
      href: '/tjenester/foto-og-videografi',
      pricingFrom: 'From 4,500 kr',
      title: 'Photos and video that show who you are',
      description: 'Photo and video in Bergen for your website, ads and social media. Edited and ready to use.',
      includes: ['Product photography', 'Video for social media', 'Reels and TikTok', 'Editing', 'All formats'],
    },
    {
      number: '03', visual: 'seo',
      href: '/tjenester/seo',
      pricingFrom: 'From 4,500 kr/mo',
      title: 'SEO that brings you customers from Google',
      description: 'I help you get found by people in Bergen who are already searching for what you offer.',
      includes: ['Technical SEO audit', 'Local SEO Bergen', 'Keyword analysis', 'Content optimisation', 'Google Search Console'],
    },
    {
      number: '04', visual: 'butikk',
      href: '/tjenester/shopify',
      pricingFrom: 'From 20,000 kr',
      title: 'Online stores you can run yourself',
      description: 'An online store made around your products. Payment, shipping and Google are ready when you open.',
      includes: ['Design and setup in Shopify', 'Vipps and cards', 'Shipping and delivery', 'SEO for products', 'Training'],
    },
    {
      number: '05', visual: 'branding',
      href: '/tjenester/branding',
      pricingFrom: 'From 8,000 kr',
      title: 'A brand that stands out and is remembered',
      description: 'Logo, colours and a look that fits your business and is the same everywhere you show up.',
      includes: ['Logo and identity', 'Colour palette and typography', 'Brand guidelines', 'Business cards', 'Digital templates'],
    },
    {
      number: '06', visual: 'sosiale',
      href: '/tjenester/sosiale-medier',
      pricingFrom: 'From 3,500 kr/mo',
      title: 'Social media that keeps going',
      description: 'I come up with it, make it and publish it. You see everything first and say yes.',
      includes: ['Content calendar', 'Instagram, TikTok, LinkedIn', 'Hashtag strategy', 'Community management', 'Monthly reporting'],
    },
    {
      number: '07', visual: 'markedsforing',
      href: '/tjenester/markedsforing',
      pricingFrom: 'From 4,500 kr/mo',
      title: 'Marketing agency Bergen – one agency, all channels',
      description: 'Website, Google, social media and photos with the same person. You always talk to me.',
      includes: ['Web design and SEO', 'Social media', 'Branding and logo', 'Photo and video', 'Google Ads', 'Monthly reporting'],
    },
    {
      number: '08', visual: 'app',
      href: '/tjenester/app-utvikling',
      pricingFrom: 'From 45,000 kr',
      title: 'Apps that solve real problems',
      description: 'Apps for phone and web. You get a simple first version early, so we can test the idea.',
      includes: ['iPhone, Android and web', 'First version in 2–4 weeks', 'Connects to your systems', 'Follow-up after launch'],
    },
    {
      number: '09', visual: 'ai',
      href: '/tjenester/ai-automasjon',
      pricingFrom: 'From 8,000 kr',
      title: 'Automation that works while you sleep',
      description: 'Tasks you do the same way every week can often run by themselves. You get time for customers.',
      includes: ['Automatic enquiry handling', 'AI chatbot 24/7', 'Lead qualification', 'CRM integration', 'Email sequences', 'Make / n8n / Zapier'],
    },
    {
      number: '10', visual: 'aiseo',
      href: '/tjenester/ai-seo',
      pricingFrom: 'From NOK 6,500/mo',
      title: 'Get mentioned when people ask AI',
      description: 'I make it easier for ChatGPT and Google to understand and recommend your business.',
      includes: ['Entity SEO', 'Schema.org and structured data', 'Semantic content strategy', 'Optimisation for AI Overviews', 'AI visibility reporting'],
    },
  ],
}

export default function TjenesterClient() {
  const t = useTranslations('services.index')
  const locale = useLocale()
  const services = servicesData[locale === 'en' ? 'en' : 'no']

  return (
    <>
      <ObjectStage>
      <PageHero tone="ink" object="markedsforing" label={t('label')} title={`${t('h1Part1')} ${t('h1Part2')}`} lead={t('description')}>
        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
          <a href="#tjenester" className={primaryButton('ink')}>{t('see')}<Arrow down /></a>
          <Link href="/tilbud" className="link-flow">{t('ctaQuote')}</Link>
        </div>
        <ul className="mt-10 max-md:hidden flex flex-wrap gap-x-10 gap-y-2 text-lg font-semibold">
          {[t('stat1'), t('stat2'), t('stat3'), t('stat4')].map((s) => <li key={s}>{s}</li>)}
        </ul>
      </PageHero>
      </ObjectStage>

      <div id="tjenester" data-nav="light" className="jump bg-bg px-3 py-section md:px-10">
      <ObjectStage>
        <Deck>
        {services.map((service, i) => {
          const tone = objectTone[service.visual]
          return (
            <section
              key={service.number}
              data-tile
              data-nav={tones[tone].nav}
              style={{ '--i': i } as React.CSSProperties}
              className={`${tones[tone].field} deck-card relative mx-auto mb-4 grid max-w-[95rem] items-center gap-x-16 gap-y-6 rounded-[2rem] p-7 last:mb-0 md:mb-6 md:p-14 lg:py-9 lg:grid-cols-[1.35fr_1fr]`}
            >
              <div className={i % 2 ? 'lg:order-2' : ''}>
                <p className="flex flex-wrap justify-between gap-x-8 text-lg font-semibold md:text-xl">
                  <span>{serviceName(service.href, locale)}</span>
                  <span className="tabular-nums">{service.pricingFrom}</span>
                </p>
                <h2 className={`${h2Class} mt-5 max-md:mt-2 !text-[clamp(2rem,4vw,4rem)] lg:!text-[clamp(2.25rem,min(4vw,6vh),4rem)] hyphens-auto`}>{service.title}</h2>
                <p className="mt-5 max-w-[56ch] text-lg leading-relaxed max-md:mt-3 max-md:line-clamp-3 max-md:leading-normal md:text-xl md:leading-relaxed">{service.description}</p>
                <Ticks items={service.includes} className="mt-7 max-md:hidden lg:mt-5 sm:grid-cols-2" />
                <Link href={service.href} className={`${primaryButton(tone)} card-link mt-9 max-md:mt-5 max-md:w-full lg:mt-6`}>
                  {t('readMore')} {serviceNameInText(service.href, locale)}<Arrow />
                </Link>
              </div>
              <ObjectFigure name={service.visual} className="mx-auto w-[80%] max-w-[34rem] max-md:-my-4 max-md:w-[min(56%,24svh)] lg:w-full lg:max-w-[min(34rem,62vh)] max-lg:row-start-1" />
            </section>
          )
        })}
        </Deck>
      </ObjectStage>
      </div>

      <CtaPanel tone="flow" title={t('ctaH2')} text={t('ctaDesc')}>
        <Link href="/tilbud" className={primaryButton('flow')}>{t('ctaQuote')}<Arrow /></Link>
        <Link href="/kontakt" className="link-flow">{t('ctaContact')}</Link>
      </CtaPanel>
    </>
  )
}
