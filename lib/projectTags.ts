const english: Record<string, string> = {
  Webdesign: 'Web design',
  Apputvikling: 'App development',
  Nettbutikk: 'Online store',
  Vedlikehold: 'Maintenance',
}

/** Project tags are stored in Norwegian */
export const tagLabel = (tag: string, locale: string) => (locale === 'en' ? english[tag] ?? tag : tag)
