/** The one name each service goes by, in menus, cards, lists and links */
export const serviceNames = {
  '/tjenester/webdesign': { no: 'Webdesign', en: 'Web design' },
  '/tjenester/webflow': { no: 'Webflow', en: 'Webflow' },
  '/tjenester/shopify': { no: 'Shopify', en: 'Shopify' },
  '/tjenester/seo': { no: 'SEO', en: 'SEO' },
  '/tjenester/markedsforing': { no: 'Markedsføring', en: 'Marketing' },
  '/tjenester/app-utvikling': { no: 'Apputvikling', en: 'App development' },
  '/tjenester/foto-og-videografi': { no: 'Foto og video', en: 'Photo and video' },
  '/tjenester/sosiale-medier': { no: 'Sosiale medier', en: 'Social media' },
  '/tjenester/branding': { no: 'Branding', en: 'Branding' },
  '/tjenester/ai-automasjon': { no: 'AI-automasjon', en: 'AI automation' },
  '/tjenester/ai-seo': { no: 'AI SEO', en: 'AI SEO' },
} as const

export type ServiceHref = keyof typeof serviceNames
export const serviceHrefs = Object.keys(serviceNames) as ServiceHref[]

/** What the quote form offers. The other services go under "annet", which names them in its description */
export const quoteServiceHrefs = ['/tjenester/webdesign', '/tjenester/seo', '/tjenester/markedsforing', '/tjenester/foto-og-videografi', '/tjenester/branding'] as const satisfies readonly ServiceHref[]
export const OTHER_SERVICE = 'annet'

/** The short id the quote form sends: "/tjenester/seo" is "seo" */
export const serviceId = (href: ServiceHref) => href.slice('/tjenester/'.length)

export const serviceName = (href: ServiceHref, locale: string) => serviceNames[href][locale === 'en' ? 'en' : 'no']

/** The name inside a sentence: "webdesign", but still "SEO" and "AI-automasjon" */
export const serviceNameInText = (href: ServiceHref, locale: string) => {
  const name = serviceName(href, locale)
  return /^([A-Z]{2}|Webflow|Shopify)/.test(name) ? name : name[0].toLowerCase() + name.slice(1)
}
