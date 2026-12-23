// Platform-choice section on /tjenester/webdesign and /tjenester/shopify (via ServicePageTemplate's children slot).
// Deliberately not about pricing: price levels live in the blog, and repeating them here would
// recreate the service-page vs blog overlap we removed for SEO.

import type { ServiceHref } from '@/lib/serviceNames'

export type PlatformContent = {
  label: string
  title: string
  intro: string
  columns: [string, string, string]
  rows: [string, string, string][]
  notes: { text: string; link: string; href: ServiceHref }[]
}

export const webdesignPlatforms: Record<'no' | 'en', PlatformContent> = {
  no: {
    label: 'Plattform',
    title: 'Webflow eller Next.js – hva passer for din bedrift?',
    intro: 'Jeg bygger nettsider i to plattformer, og valget avhenger av hva nettsiden skal gjøre og hvem som skal oppdatere den. Slik skiller de seg:',
    columns: ['Område', 'Webflow', 'Next.js'],
    rows: [
      ['Passer best for', 'Bedrifter som vil oppdatere innhold selv i et visuelt CMS', 'Bedrifter som trenger skreddersydde funksjoner, integrasjoner eller maksimal hastighet'],
      ['Oppdatere innhold', 'Du endrer tekst og bilder direkte på siden', 'Via et tilkoblet CMS, eller så gjør jeg endringene for deg'],
      ['Funksjoner', 'Godt egnet for nettsider, blogg og skjemaer – avansert logikk krever tredjepartsverktøy', 'Ingen begrensninger – booking, innlogging, API-er og egne verktøy'],
      ['Drift', 'Hosting hos Webflow med fast månedlig abonnement', 'Hosting på en moderne skyplattform – kostnaden avhenger av trafikk og funksjoner'],
    ],
    notes: [
      { text: 'Usikker? Jeg anbefaler plattform i den første samtalen ut fra hva du faktisk trenger – ikke hva jeg helst vil bygge. Les mer om ', link: 'Webflow-utvikling i Bergen', href: '/tjenester/webflow' },
      { text: 'Skal du selge på nett? Da bygger jeg i Shopify. Les mer om ', link: 'Shopify i Bergen', href: '/tjenester/shopify' },
    ],
  },
  en: {
    label: 'Platform',
    title: 'Webflow or Next.js — which suits your business?',
    intro: 'I build websites on two platforms, and the choice depends on what the site needs to do and who will update it. This is how they differ:',
    columns: ['Area', 'Webflow', 'Next.js'],
    rows: [
      ['Best for', 'Businesses that want to update content themselves in a visual CMS', 'Businesses that need custom features, integrations or maximum speed'],
      ['Updating content', 'You edit text and images directly on the page', 'Through a connected CMS, or I make the changes for you'],
      ['Features', 'Well suited to websites, blogs and forms — advanced logic needs third-party tools', 'No limits — booking, log-in, APIs and custom tools'],
      ['Hosting', 'Hosted by Webflow on a fixed monthly plan', 'Hosted on a modern cloud platform — cost depends on traffic and features'],
    ],
    notes: [
      { text: 'Not sure? I recommend a platform in the first call based on what you actually need — not what I would rather build. Read more about ', link: 'Webflow development in Bergen', href: '/tjenester/webflow' },
      { text: 'Selling online? Then I build in Shopify. Read more about ', link: 'Shopify in Bergen', href: '/tjenester/shopify' },
    ],
  },
}

export const shopifyPlatforms: Record<'no' | 'en', PlatformContent> = {
  no: {
    label: 'Plattform',
    title: 'Trenger du en nettbutikk, eller holder det med en nettside?',
    intro: 'Selger du varer, er Shopify som regel riktig. Selger du tjenester, er en nettside i Webflow ofte enklere. Slik skiller de seg:',
    columns: ['Område', 'Shopify', 'Webflow'],
    rows: [
      ['Passer best for', 'Bedrifter som selger varer på nett og vil ha lager, bestillinger og kasse på ett sted', 'Bedrifter som vil vise fram tjenester, prosjekter og få henvendelser'],
      ['Det du gjør selv', 'Legger inn produkter, endrer priser og sender bestillinger', 'Endrer tekst og bilder, og skriver artikler'],
      ['Betaling', 'Kasse med kort og Vipps', 'Som regel ikke nødvendig, kundene tar kontakt'],
      ['Drift', 'Shopify tar seg av drift og sikkerhet mot et månedlig abonnement', 'Webflow tar seg av drift og sikkerhet mot et månedlig abonnement'],
    ],
    notes: [
      { text: 'Skal du ikke selge varer? Les mer om ', link: 'Webflow i Bergen', href: '/tjenester/webflow' },
    ],
  },
  en: {
    label: 'Platform',
    title: 'Do you need an online store, or is a website enough?',
    intro: 'If you sell products, Shopify is usually right. If you sell services, a website in Webflow is often simpler. This is how they differ:',
    columns: ['Area', 'Shopify', 'Webflow'],
    rows: [
      ['Best for', 'Businesses that sell products online and want stock, orders and checkout in one place', 'Businesses that want to show services and projects, and get enquiries'],
      ['What you do yourself', 'Add products, change prices and ship orders', 'Edit text and images, and write articles'],
      ['Payment', 'Checkout with cards and Vipps', 'Usually not needed, customers get in touch'],
      ['Hosting', 'Shopify handles hosting and security for a monthly subscription', 'Webflow handles hosting and security for a monthly subscription'],
    ],
    notes: [
      { text: 'Not selling products? Read more about ', link: 'Webflow in Bergen', href: '/tjenester/webflow' },
    ],
  },
}
