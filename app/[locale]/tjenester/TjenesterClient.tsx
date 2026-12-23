import { useTranslations, useLocale } from 'next-intl'
import { Link } from '@/i18n/navigation'
import Deck from '@/components/ui/Deck'
import ObjectStage from '@/components/ui/ObjectStage'
import { CtaPanel, h2Class, ObjectFigure, objectTone, PageHero, primaryButton, Ticks, tones } from '@/components/ui/kit'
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
      title: 'Nettsider som rangerer og konverterer',
      description: 'Profesjonell webdesign i Bergen. Rene, raske nettsider som formidler budskapet ditt tydelig med SEO innebygd fra dag én – fordi en nettside ingen finner ikke er verdt noe.',
      includes: ['Responsivt design', 'SEO-optimalisering', 'Core Web Vitals', 'CMS-integrasjon', 'Analytics-oppsett'],
    },
    {
      number: '02', visual: 'butikk',
      href: '/tjenester/shopify',
      pricingFrom: 'Fra 20 000 kr',
      title: 'Nettbutikker du kan drive selv',
      description: 'Nettbutikk i Shopify for bedrifter i Bergen og resten av landet. Jeg designer butikken rundt varene dine og setter opp betaling, frakt og SEO, så du kan bruke tiden på å selge.',
      includes: ['Design og oppsett i Shopify', 'Vipps og kort', 'Frakt og levering', 'SEO for produkter', 'Opplæring'],
    },
    {
      number: '03', visual: 'app',
      href: '/tjenester/app-utvikling',
      pricingFrom: 'Fra 45 000 kr',
      title: 'Apper som løser reelle problemer',
      description: 'Skreddersydde webapper og mobilapper for Bergen-bedrifter. Fra MVP til fullskala løsninger – jeg bygger apper som jobber for deg, ikke mot deg.',
      includes: ['Full-stack utvikling', 'API design og integrasjon', 'Database design', 'Responsiv design', 'Testing og kvalitetssikring', 'Deployment og hosting'],
    },
    {
      number: '04', visual: 'foto',
      href: '/tjenester/foto-og-videografi',
      pricingFrom: 'Fra 4 500 kr',
      title: 'Innhold som stopper scrollingen og selger',
      description: 'Foto og video produksjon i Bergen. Autentisk visuelt innhold som ser profesjonelt ut og forteller din historie – for sosiale medier, nettsider og alt imellom.',
      includes: ['Produktfotografering', 'Video for sosiale medier', 'Reels og TikTok', 'Redigering', 'Alle formater'],
    },
    {
      number: '05', visual: 'markedsforing',
      href: '/tjenester/markedsforing',
      pricingFrom: 'Fra 4 500 kr/mnd',
      title: 'Markedsføringsbyrå Bergen – ett byrå, alle kanaler',
      description: 'Helhetlig digital markedsføring for Bergen-bedrifter under ett tak. SEO, webdesign, sosiale medier og branding – levert av én person uten mellommenn. Du snakker alltid direkte med Ivan.',
      includes: ['Webdesign og SEO', 'Sosiale medier', 'Branding og logo', 'Foto og video', 'Google Ads', 'Månedlig rapportering'],
    },
    {
      number: '06', visual: 'sosiale',
      href: '/tjenester/sosiale-medier',
      pricingFrom: 'Fra 3 500 kr/mnd',
      title: 'Sosiale medier som vokser, engasjerer og konverterer',
      description: 'Sosiale medier-håndtering for Bergen-bedrifter. Fra innholdsproduksjon til strategi og community management – konsekvent, autentisk og alltid på merkevaren din.',
      includes: ['Innholdskalender', 'Instagram, TikTok, LinkedIn', 'Hashtag-strategi', 'Community management', 'Månedlig rapportering'],
    },
    {
      number: '07', visual: 'branding',
      href: '/tjenester/branding',
      pricingFrom: 'Fra 8 000 kr',
      title: 'En merkevare som skiller seg ut og huskes',
      description: 'Profesjonell branding for bedrifter i Bergen. Jeg former utseendet, stemmen og følelsen av merkevaren din – fra logo til komplette brand guidelines. Konsekvent og umiskjennelig.',
      includes: ['Logo og identitet', 'Fargepalett og typografi', 'Brand guidelines', 'Visittkort', 'Digitale maler'],
    },
    {
      number: '08', visual: 'seo',
      href: '/tjenester/seo',
      pricingFrom: 'Fra 4 500 kr/mnd',
      title: 'SEO som gir deg kunder fra Google',
      description: 'Søkemotoroptimalisering for Bergen-bedrifter. Jeg hjelper deg til side 1 på Google med lokal SEO, teknisk optimalisering og innhold som rangerer – og bli funnet av folk som aktivt søker etter det du tilbyr.',
      includes: ['Teknisk SEO-revisjon', 'Lokal SEO Bergen', 'Søkeordsanalyse', 'Innholdsoptimalisering', 'Google Search Console'],
    },
    {
      number: '09', visual: 'ai',
      href: '/tjenester/ai-automasjon',
      pricingFrom: 'Fra 8 000 kr',
      title: 'Automasjon som jobber mens du sover',
      description: 'AI-automasjon for Bergen-bedrifter. Jeg bygger systemer som håndterer henvendelser, kvalifiserer leads og oppdaterer CRM automatisk – uten manuell innsats. Du fokuserer på det som faktisk vokser bedriften.',
      includes: ['Automatisk henvendelseshåndtering', 'AI-chatbot 24/7', 'Lead-kvalifisering', 'CRM-integrasjon', 'E-postsekvenser', 'Make / n8n / Zapier'],
    },
    {
      number: '10', visual: 'aiseo',
      href: '/tjenester/ai-seo',
      pricingFrom: 'Fra 6 500 kr/mnd',
      title: 'Bli merkevaren AI-søkemotorene anbefaler',
      description: 'AI SEO og Generative Engine Optimization for Bergen-bedrifter. Jeg bygger entitets-SEO, strukturert data og innhold som gjør at ChatGPT, Perplexity og Google AI Overviews finner og siterer deg.',
      includes: ['Entitets-SEO', 'Schema.org og strukturert data', 'Semantisk innholdsstrategi', 'Optimalisering for AI Overviews', 'AI-synlighetsrapportering'],
    },
  ],
  en: [
    {
      number: '01', visual: 'webdesign',
      href: '/tjenester/webdesign',
      pricingFrom: 'From 15,000 kr',
      title: 'Websites that rank and convert',
      description: 'Professional web design in Bergen. Clean, fast websites that communicate your message clearly with SEO built in from day one – because a website no one finds is worth nothing.',
      includes: ['Responsive design', 'SEO optimisation', 'Core Web Vitals', 'CMS integration', 'Analytics setup'],
    },
    {
      number: '02', visual: 'butikk',
      href: '/tjenester/shopify',
      pricingFrom: 'From 20,000 kr',
      title: 'Online stores you can run yourself',
      description: 'Shopify stores for businesses in Bergen and the rest of Norway. I design the store around your products and set up payment, shipping and SEO, so you can spend your time selling.',
      includes: ['Design and setup in Shopify', 'Vipps and cards', 'Shipping and delivery', 'SEO for products', 'Training'],
    },
    {
      number: '03', visual: 'app',
      href: '/tjenester/app-utvikling',
      pricingFrom: 'From 45,000 kr',
      title: 'Apps that solve real problems',
      description: 'Custom web apps and mobile apps for Bergen businesses. From MVP to full-scale solutions – I build apps that work for you, not against you.',
      includes: ['Full-stack development', 'API design and integration', 'Database design', 'Responsive design', 'Testing and QA', 'Deployment and hosting'],
    },
    {
      number: '04', visual: 'foto',
      href: '/tjenester/foto-og-videografi',
      pricingFrom: 'From 4,500 kr',
      title: 'Content that stops the scroll and sells',
      description: 'Photo and video production in Bergen. Authentic visual content that looks professional and tells your story – for social media, websites and everything in between.',
      includes: ['Product photography', 'Video for social media', 'Reels and TikTok', 'Editing', 'All formats'],
    },
    {
      number: '05', visual: 'markedsforing',
      href: '/tjenester/markedsforing',
      pricingFrom: 'From 4,500 kr/mo',
      title: 'Marketing agency Bergen – one agency, all channels',
      description: 'Full-service digital marketing for Bergen businesses under one roof. SEO, web design, social media and branding – delivered by one person with no middlemen. You always speak directly with Ivan.',
      includes: ['Web design and SEO', 'Social media', 'Branding and logo', 'Photo and video', 'Google Ads', 'Monthly reporting'],
    },
    {
      number: '06', visual: 'sosiale',
      href: '/tjenester/sosiale-medier',
      pricingFrom: 'From 3,500 kr/mo',
      title: 'Social media that grows, engages and converts',
      description: 'Social media management for Bergen businesses. From content production to strategy and community management – consistent, authentic and always on brand.',
      includes: ['Content calendar', 'Instagram, TikTok, LinkedIn', 'Hashtag strategy', 'Community management', 'Monthly reporting'],
    },
    {
      number: '07', visual: 'branding',
      href: '/tjenester/branding',
      pricingFrom: 'From 8,000 kr',
      title: 'A brand that stands out and is remembered',
      description: 'Professional branding for businesses in Bergen. I shape the look, voice and feel of your brand – from logo to complete brand guidelines. Consistent and unmistakable.',
      includes: ['Logo and identity', 'Colour palette and typography', 'Brand guidelines', 'Business cards', 'Digital templates'],
    },
    {
      number: '08', visual: 'seo',
      href: '/tjenester/seo',
      pricingFrom: 'From 4,500 kr/mo',
      title: 'SEO that brings you customers from Google',
      description: 'Search engine optimisation for Bergen businesses. I help you reach page 1 on Google with local SEO, technical optimisation and content that ranks – so you get found by people actively searching for what you offer.',
      includes: ['Technical SEO audit', 'Local SEO Bergen', 'Keyword analysis', 'Content optimisation', 'Google Search Console'],
    },
    {
      number: '09', visual: 'ai',
      href: '/tjenester/ai-automasjon',
      pricingFrom: 'From 8,000 kr',
      title: 'Automation that works while you sleep',
      description: 'AI automation for Bergen businesses. I build systems that handle enquiries, qualify leads and update CRM automatically – without manual effort. You focus on what actually grows your business.',
      includes: ['Automatic enquiry handling', 'AI chatbot 24/7', 'Lead qualification', 'CRM integration', 'Email sequences', 'Make / n8n / Zapier'],
    },
    {
      number: '10', visual: 'aiseo',
      href: '/tjenester/ai-seo',
      pricingFrom: 'From NOK 6,500/mo',
      title: 'Become the brand AI search engines recommend',
      description: 'AI SEO and Generative Engine Optimization for growing businesses. I build the entity SEO, structured data and content that make ChatGPT, Perplexity and Google AI Overviews find and cite you.',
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
        <ul className="mt-10 flex flex-wrap gap-x-10 gap-y-2 text-lg font-semibold">
          {[t('stat1'), t('stat2'), t('stat3'), t('stat4')].map((s) => <li key={s}>{s}</li>)}
        </ul>
      </PageHero>
      </ObjectStage>

      <div data-nav="light" className="bg-bg px-3 py-section md:px-10">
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
              className={`${tones[tone].field} deck-card mx-auto mb-4 grid max-w-[95rem] items-center gap-x-16 gap-y-6 rounded-[2rem] p-7 last:mb-0 md:mb-6 md:p-14 lg:py-9 lg:grid-cols-[1.35fr_1fr]`}
            >
              <div className={i % 2 ? 'lg:order-2' : ''}>
                <p className="flex flex-wrap justify-between gap-x-8 text-lg font-semibold md:text-xl">
                  <span>{serviceName(service.href, locale)}</span>
                  <span className="tabular-nums">{service.pricingFrom}</span>
                </p>
                <h2 className={`${h2Class} mt-5 !text-[clamp(2rem,4vw,4rem)] lg:!text-[clamp(2.25rem,min(4vw,6vh),4rem)] hyphens-auto`}>{service.title}</h2>
                <p className="mt-5 max-w-[56ch] text-lg leading-relaxed md:text-xl md:leading-relaxed">{service.description}</p>
                <Ticks items={service.includes} className="mt-7 lg:mt-5 sm:grid-cols-2" />
                <Link href={service.href} className={`${primaryButton(tone)} mt-9 lg:mt-6`}>
                  {t('readMore')} {serviceNameInText(service.href, locale)}
                </Link>
              </div>
              <ObjectFigure name={service.visual} className="mx-auto w-[80%] max-w-[34rem] lg:w-full lg:max-w-[min(34rem,62vh)] max-lg:row-start-1" />
            </section>
          )
        })}
        </Deck>
      </ObjectStage>
      </div>

      <CtaPanel tone="flow" title={t('ctaH2')} text={t('ctaDesc')}>
        <Link href="/tilbud" className={primaryButton('flow')}>{t('ctaQuote')}</Link>
        <Link href="/kontakt" className="link-flow">{t('ctaContact')}</Link>
      </CtaPanel>
    </>
  )
}
