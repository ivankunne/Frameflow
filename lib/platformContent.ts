// Platform-choice section on /tjenester/shopify (via ServicePageTemplate's children slot).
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

export const shopifyPlatforms: Record<'no' | 'en', PlatformContent> = {
  no: {
    label: 'Hva trenger du?',
    title: 'Trenger du en nettbutikk, eller holder det med en nettside?',
    intro: 'Selger du varer, trenger du som regel en nettbutikk. Selger du tjenester, er en vanlig nettside ofte nok. Slik skiller de seg:',
    columns: ['Område', 'Nettbutikk', 'Nettside'],
    rows: [
      ['Passer best for', 'Bedrifter som selger varer på nett og vil ha lager, bestillinger og kasse på ett sted', 'Bedrifter som vil vise fram tjenester, prosjekter og få henvendelser'],
      ['Det du gjør selv', 'Legger inn produkter, endrer priser og sender bestillinger', 'Endrer tekst og bilder, og skriver artikler'],
      ['Betaling', 'Kasse med kort og Vipps', 'Som regel ikke nødvendig, kundene tar kontakt'],
    ],
    notes: [
      { text: 'Skal du ikke selge varer? Les mer om ', link: 'webdesign i Bergen', href: '/tjenester/webdesign' },
    ],
  },
  en: {
    label: 'What do you need?',
    title: 'Do you need an online store, or is a website enough?',
    intro: 'If you sell products, you usually need an online store. If you sell services, an ordinary website is often enough. This is how they differ:',
    columns: ['Area', 'Online store', 'Website'],
    rows: [
      ['Best for', 'Businesses that sell products online and want stock, orders and checkout in one place', 'Businesses that want to show services and projects, and get enquiries'],
      ['What you do yourself', 'Add products, change prices and ship orders', 'Edit text and images, and write articles'],
      ['Payment', 'Checkout with cards and Vipps', 'Usually not needed, customers get in touch'],
    ],
    notes: [
      { text: 'Not selling products? Read more about ', link: 'web design in Bergen', href: '/tjenester/webdesign' },
    ],
  },
}
