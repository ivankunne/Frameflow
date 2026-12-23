import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'

/** The picture shown when someone shares a link: the page's own colour and object, held in the viewfinder from the logo. */

export const ogSize = { width: 1200, height: 630 }

// Share images are drawn outside the browser, where CSS variables do not exist. Same values as app/globals.css.
const INK = '#081228'
const fields = {
  flow: ['#1b5cd6', '#ffffff'], ink: [INK, '#ffffff'], butter: ['#ffd466', INK], lavender: ['#ddd2fa', INK],
  sky: ['#b2d6ff', INK], coral: ['#ff7a59', INK], mint: ['#b2e4c8', INK], blush: ['#ffd0d6', INK],
} as const

type Look = { object: string; field: keyof typeof fields }
const looks: Record<string, Look> = {
  webdesign: { object: 'webdesign', field: 'flow' },
  seo: { object: 'seo', field: 'butter' },
  branding: { object: 'branding', field: 'lavender' },
  foto: { object: 'foto', field: 'sky' },
  sosiale: { object: 'sosiale', field: 'coral' },
  markedsforing: { object: 'markedsforing', field: 'ink' },
  app: { object: 'app', field: 'mint' },
  ai: { object: 'ai', field: 'blush' },
  aiseo: { object: 'aiseo', field: 'lavender' },
  nettbutikk: { object: 'butikk', field: 'sky' },
  tannlege: { object: 'butikk-tannlege', field: 'lavender' },
  eiendomsmegler: { object: 'butikk-eiendomsmegler', field: 'coral' },
  advokat: { object: 'butikk-advokat', field: 'sky' },
  restaurant: { object: 'butikk-restaurant', field: 'butter' },
  frisor: { object: 'butikk-frisor', field: 'mint' },
  fysioterapeut: { object: 'butikk-fysioterapeut', field: 'blush' },
  handverker: { object: 'butikk-handverker', field: 'sky' },
  regnskapsforer: { object: 'butikk-regnskapsforer', field: 'lavender' },
  treningssenter: { object: 'butikk-treningssenter', field: 'coral' },
  bilverksted: { object: 'butikk-bilverksted', field: 'butter' },
  veterinaer: { object: 'butikk-veterinaer', field: 'mint' },
  optiker: { object: 'butikk-optiker', field: 'blush' },
  blogg: { object: 'bok', field: 'butter' },
}

/** The labels the pages send, in both languages */
const byLabel: Record<string, keyof typeof looks> = {
  Webdesign: 'webdesign', 'Web design': 'webdesign', Webflow: 'webdesign', SEO: 'seo', Branding: 'branding',
  'Foto & Video': 'foto', 'Photo & Video': 'foto', 'Foto og video': 'foto', 'Sosiale medier': 'sosiale', 'Social media': 'sosiale',
  'Digital markedsføring': 'markedsforing', 'Digital marketing': 'markedsforing', Markedsføring: 'markedsforing',
  Apputvikling: 'app', 'App development': 'app', 'AI-automasjon': 'ai', 'AI Automation': 'ai', 'AI SEO': 'aiseo', Nettbutikk: 'nettbutikk', Shopify: 'nettbutikk',
  Tannlege: 'tannlege', Dentist: 'tannlege', Eiendomsmegler: 'eiendomsmegler', 'Real estate': 'eiendomsmegler', Advokat: 'advokat', 'Law firm': 'advokat',
  Restaurant: 'restaurant', Frisør: 'frisor', Hairdresser: 'frisor', Fysioterapeut: 'fysioterapeut', Physiotherapist: 'fysioterapeut',
  Håndverker: 'handverker', Tradesperson: 'handverker', Regnskapsfører: 'regnskapsforer', Accountant: 'regnskapsforer',
  Treningssenter: 'treningssenter', Gym: 'treningssenter', Bilverksted: 'bilverksted', 'Auto repair': 'bilverksted',
  Veterinær: 'veterinaer', Veterinarian: 'veterinaer', Optiker: 'optiker', Optician: 'optiker',
}

const png = async (...path: string[]) => `data:image/png;base64,${(await readFile(join(process.cwd(), ...path))).toString('base64')}`

const corners = [
  { top: 0, left: 0, borderTopWidth: 12, borderLeftWidth: 12 },
  { top: 0, right: 0, borderTopWidth: 12, borderRightWidth: 12 },
  { bottom: 0, left: 0, borderBottomWidth: 12, borderLeftWidth: 12 },
  { bottom: 0, right: 0, borderBottomWidth: 12, borderRightWidth: 12 },
]

export async function ogCard({ title, label, fallback = 'webdesign' }: { title: string; label: string; fallback?: keyof typeof looks }) {
  const { object, field } = looks[byLabel[label] ?? fallback]
  const [background, color] = fields[field]
  const [font, picture, wordmark] = await Promise.all([
    readFile(join(process.cwd(), 'assets', 'og', 'bricolage-600.ttf')),
    png('assets', 'og', `${object}.png`),
    png('public', color === INK ? 'Wordmark.png' : 'Wordmark-white.png'),
  ])
  const text = title.length > 110 ? `${title.slice(0, 107).trimEnd()}…` : title
  const longest = Math.max(...text.split(/[\s–-]+/).map((w) => w.length))
  const fontSize = Math.min(text.length > 80 ? 46 : text.length > 55 ? 54 : text.length > 34 ? 64 : 78, 1240 / longest)

  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: 64, background, color, fontFamily: 'Bricolage' }}>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: 670, height: '100%' }}>
          <img src={wordmark} width={224} height={48} alt="" />
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', fontSize: 30, marginBottom: 16 }}>{label}</div>
            <div style={{ display: 'flex', fontSize, lineHeight: 1.04, letterSpacing: '-0.035em' }}>{text}</div>
          </div>
        </div>
        <div style={{ display: 'flex', position: 'relative', width: 350, height: 350, alignItems: 'center', justifyContent: 'center' }}>
          {corners.map((c, i) => <div key={i} style={{ position: 'absolute', width: 92, height: 92, borderWidth: 0, borderStyle: 'solid', borderColor: color, ...c }} />)}
          <img src={picture} width={300} height={300} alt="" />
        </div>
      </div>
    ),
    { ...ogSize, fonts: [{ name: 'Bricolage', data: font, weight: 600, style: 'normal' }] },
  )
}
