'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import ObjectStage from '@/components/ui/ObjectStage'
import { fieldClass, h2Class, labelClass, PageHero, Section, Ticks } from '@/components/ui/kit'
import type { Check, CheckGroup, CheckId, CheckStatus, SiteCheckError, SiteReport } from '@/lib/siteCheck'

/** What each check is called when it passes, what was found when it does not, and what to do about it */
type Words = { good: string; found: (value: number, status: CheckStatus) => string; fix: string }
const seconds = (ms: number, mark: string) => (ms / 1000).toFixed(1).replace('.', mark)

const copy = {
  no: {
    label: 'Gratis nettsidesjekk', title: 'Hvordan står det til med nettsiden din?',
    lead: 'Skriv inn adressen, så får du svar med en gang: hva som er på plass, og hva du bør begynne med.',
    field: 'Adressen til nettsiden', placeholder: 'dinbedrift.no', button: 'Sjekk nettsiden', busy: 'Sjekker …',
    privacy: 'Sjekken ser bare på den siden alle kan se. Adressen blir ikke lagret.', working: 'Henter siden og går gjennom den. Det tar noen sekunder.',
    errors: {
      invalid: 'Det ser ikke ut som en nettadresse. Prøv for eksempel dinbedrift.no.',
      unreachable: 'Fikk ikke kontakt med nettsiden. Sjekk at adressen er skrevet riktig.',
      blocked: 'Denne nettsiden slipper ikke inn automatiske sjekker, så her må den ses på for hånd.',
      nothtml: 'Adressen går til en fil, ikke en nettside. Prøv forsiden.',
      rate: 'Du har sjekket mange nettsider på kort tid. Prøv igjen om en time.',
      failed: 'Noe gikk galt hos oss. Prøv igjen om litt.',
    },
    score: (ok: number, all: number) => `${ok} av ${all} på plass`,
    allGood: 'Alt sjekken ser etter, er på plass. Det er det ikke mange som får til.',
    startHere: 'Begynn her', startLead: 'Det viktigste står først.', fail: 'Bør fikses', warn: 'Kan bli bedre', inPlace: 'Dette er på plass',
    groups: { speed: 'Fart', mobile: 'Mobil og tilgjengelighet', google: 'Synlighet på Google' },
    askTitle: 'Vil du ha hjelp med det?', askText: 'Send meg resultatet, så ser jeg på nettsiden og svarer innen 24 timer. Det er gratis og uforpliktende.',
    send: 'Send resultatet til Ivan', quote: 'Eller be om tilbud med en gang',
    message: (r: SiteReport, ok: number, rest: string) => `Nettsidesjekk av ${r.url}: ${ok} av ${r.checks.length} på plass.${rest ? `\nBør ses på: ${rest}.` : ''}`,
    checks: {
      indexable: { good: 'Google har lov til å vise siden', found: () => 'Siden ber Google om ikke å vise den i søk.', fix: 'Fjern «noindex» hvis siden skal kunne finnes. Dette er det første du bør gjøre.' },
      https: { good: 'Sikker tilkobling', found: () => 'Siden åpnes uten sikker tilkobling, og nettleseren advarer besøkende.', fix: 'Få et sikkerhetssertifikat hos den som drifter siden. Det er ofte gratis.' },
      viewport: { good: 'Tilpasset mobil', found: (_, s) => (s === 'fail' ? 'Siden sier ikke fra at den skal tilpasses mobil, så teksten kan bli bitte liten.' : 'Besøkende får ikke forstørre siden på mobilen.'), fix: 'La siden følge skjermbredden, og la folk forstørre den selv.' },
      title: { good: 'God tittel til Google', found: (v) => (v === 0 ? 'Siden mangler tittel.' : v < 15 ? `Tittelen er bare ${v} tegn, og sier lite om hva du tilbyr.` : `Tittelen er ${v} tegn, så Google kutter den sannsynligvis.`), fix: 'Skriv hva du gjør og hvor, på omtrent 50 til 60 tegn.' },
      response: { good: 'Serveren svarer raskt', found: (v) => `Det tok ${seconds(v, ',')} sekunder før serveren svarte.`, fix: 'Under 0,8 sekunder er bra. Bedre webhotell eller mellomlagring hjelper som regel mest.' },
      images: { good: 'Bildene er lette', found: (v) => `Det tyngste bildet vi målte er ${v} kB.`, fix: 'Lagre bilder som WebP eller AVIF, i den størrelsen de faktisk vises. Prøv å komme under 300 kB.' },
      text: { good: 'Nok tekst for Google', found: (v) => `Vi fant bare ${v} ord på siden.`, fix: 'Svar på det kundene spør om: hva du gjør, hvor, hva det koster og hvordan de kommer i gang.' },
      h1: { good: 'Én tydelig hovedoverskrift', found: (v) => (v === 0 ? 'Siden mangler hovedoverskrift.' : `Siden har ${v} hovedoverskrifter.`), fix: 'Ha én overskrift på øverste nivå (H1) som sier hva siden handler om.' },
      description: { good: 'God beskrivelse til Google', found: (v) => (v === 0 ? 'Siden mangler beskrivelsen som kan vises under tittelen på Google.' : v < 70 ? `Beskrivelsen er bare ${v} tegn.` : `Beskrivelsen er ${v} tegn, så slutten kan bli kuttet.`), fix: 'Skriv to korte setninger som gir folk lyst til å klikke, på 120 til 155 tegn.' },
      phone: { good: 'Kan ringes med ett trykk', found: () => 'Vi fant ikke noe telefonnummer man kan trykke på.', fix: 'Gjør nummeret til en lenke, så kan folk på mobil ringe med en gang.' },
      sitemap: { good: 'Kart for søkemotorer', found: () => 'Vi fant ikke noe sidekart (sitemap).', fix: 'Et sidekart forteller Google hvilke sider som finnes. De fleste systemer kan lage det for deg.' },
      alt: { good: 'Bildene er beskrevet', found: (v) => (v === 1 ? 'Ett bilde mangler beskrivelse.' : `${v} bilder mangler beskrivelse.`), fix: 'Skriv kort hva bildet viser. Det hjelper både blinde og Google.' },
      compression: { good: 'Siden sendes komprimert', found: () => 'Siden sendes ukomprimert, og blir tyngre enn den trenger.', fix: 'Slå på gzip eller Brotli hos den som drifter siden.' },
      blocking: { good: 'Få skript som bremser', found: (v) => `${v} skript må lastes før siden kan vises.`, fix: 'La skriptene vente til innholdet er på plass, og fjern dem du ikke bruker.' },
      schema: { good: 'Strukturerte data', found: () => 'Siden forteller ikke Google hva slags bedrift du er på en måte maskiner forstår.', fix: 'Legg inn strukturerte data med navn, adresse og åpningstider.' },
      lang: { good: 'Språket er oppgitt', found: () => 'Siden sier ikke hvilket språk den er skrevet på.', fix: 'Oppgi språket i koden, så leser skjermlesere teksten riktig.' },
      share: { good: 'Bilde når siden deles', found: () => 'Siden har ikke noe eget bilde når noen deler den.', fix: 'Legg inn et delingsbilde. Da ser lenken bedre ut på Facebook, LinkedIn og i meldinger.' },
    } satisfies Record<CheckId, Words>,
  },
  en: {
    label: 'Free website check', title: 'How is your website doing?',
    lead: 'Type in the address and get an answer right away: what is in place, and what to start with.',
    field: 'Your website address', placeholder: 'yourbusiness.no', button: 'Check the website', busy: 'Checking …',
    privacy: 'The check only looks at the page everyone can see. The address is not stored.', working: 'Fetching the page and going through it. This takes a few seconds.',
    errors: {
      invalid: 'That does not look like a web address. Try something like yourbusiness.no.',
      unreachable: 'Could not reach the website. Check that the address is spelled correctly.',
      blocked: 'This website does not let automatic checks in, so it has to be looked at by hand.',
      nothtml: 'The address leads to a file, not a web page. Try the front page.',
      rate: 'You have checked many websites in a short time. Try again in an hour.',
      failed: 'Something went wrong on our side. Try again in a moment.',
    },
    score: (ok: number, all: number) => `${ok} of ${all} in place`,
    allGood: 'Everything the check looks for is in place. Not many manage that.',
    startHere: 'Start here', startLead: 'The most important comes first.', fail: 'Should be fixed', warn: 'Could be better', inPlace: 'This is in place',
    groups: { speed: 'Speed', mobile: 'Mobile and accessibility', google: 'Visibility on Google' },
    askTitle: 'Would you like help with it?', askText: 'Send me the result, and I will look at the website and reply within 24 hours. It is free, with no strings attached.',
    send: 'Send the result to Ivan', quote: 'Or get a quote right away',
    message: (r: SiteReport, ok: number, rest: string) => `Website check of ${r.url}: ${ok} of ${r.checks.length} in place.${rest ? `\nWorth a look: ${rest}.` : ''}`,
    checks: {
      indexable: { good: 'Google is allowed to show the page', found: () => 'The page asks Google not to show it in search.', fix: 'Remove “noindex” if people should be able to find the page. Do this first.' },
      https: { good: 'Secure connection', found: () => 'The page opens without a secure connection, and browsers warn visitors about it.', fix: 'Get a security certificate from your hosting provider. It is often free.' },
      viewport: { good: 'Adapted to phones', found: (_, s) => (s === 'fail' ? 'The page does not say it should adapt to phones, so the text can become tiny.' : 'Visitors are not allowed to zoom in on their phone.'), fix: 'Let the page follow the screen width, and let people zoom.' },
      title: { good: 'A good title for Google', found: (v) => (v === 0 ? 'The page has no title.' : v < 15 ? `The title is only ${v} characters and says little about what you offer.` : `The title is ${v} characters, so Google will probably cut it off.`), fix: 'Say what you do and where, in roughly 50 to 60 characters.' },
      response: { good: 'The server answers quickly', found: (v) => `It took ${seconds(v, '.')} seconds before the server answered.`, fix: 'Under 0.8 seconds is good. Better hosting or caching usually helps the most.' },
      images: { good: 'The images are light', found: (v) => `The heaviest image we measured is ${v} kB.`, fix: 'Save images as WebP or AVIF, at the size they are actually shown. Aim for under 300 kB.' },
      text: { good: 'Enough text for Google', found: (v) => `We only found ${v} words on the page.`, fix: 'Answer what customers ask: what you do, where, what it costs and how they get started.' },
      h1: { good: 'One clear main heading', found: (v) => (v === 0 ? 'The page has no main heading.' : `The page has ${v} main headings.`), fix: 'Use one top-level heading (H1) that says what the page is about.' },
      description: { good: 'A good description for Google', found: (v) => (v === 0 ? 'The page has no description to show below the title on Google.' : v < 70 ? `The description is only ${v} characters.` : `The description is ${v} characters, so the end may be cut off.`), fix: 'Write two short sentences that make people want to click, in 120 to 155 characters.' },
      phone: { good: 'One tap to call', found: () => 'We found no phone number people can tap.', fix: 'Turn the number into a link, so people on a phone can call right away.' },
      sitemap: { good: 'A map for search engines', found: () => 'We found no sitemap.', fix: 'A sitemap tells Google which pages exist. Most systems can make one for you.' },
      alt: { good: 'The images are described', found: (v) => (v === 1 ? 'One image has no description.' : `${v} images have no description.`), fix: 'Write briefly what the image shows. It helps both blind visitors and Google.' },
      compression: { good: 'The page is sent compressed', found: () => 'The page is sent uncompressed and is heavier than it needs to be.', fix: 'Turn on gzip or Brotli with your hosting provider.' },
      blocking: { good: 'Few scripts slowing it down', found: (v) => `${v} scripts have to load before the page can be shown.`, fix: 'Let the scripts wait until the content is in place, and remove the ones you do not use.' },
      schema: { good: 'Structured data', found: () => 'The page does not tell Google what kind of business you are in a way machines understand.', fix: 'Add structured data with your name, address and opening hours.' },
      lang: { good: 'The language is stated', found: () => 'The page does not say which language it is written in.', fix: 'State the language in the code, so screen readers pronounce the text correctly.' },
      share: { good: 'An image when the page is shared', found: () => 'The page has no image of its own when someone shares it.', fix: 'Add a sharing image. The link will look better on Facebook, LinkedIn and in messages.' },
    } satisfies Record<CheckId, Words>,
  },
}

type ErrorKey = SiteCheckError | 'rate' | 'failed'
const importance = Object.keys(copy.no.checks) as CheckId[]
const groups: CheckGroup[] = ['google', 'speed', 'mobile']
const statusTone: Record<CheckStatus, string> = { ok: 'bg-mint', warn: 'bg-butter', fail: 'bg-coral' }

export default function SiteCheck({ lang }: { lang: 'no' | 'en' }) {
  const t = copy[lang]
  const [url, setUrl] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<ErrorKey | null>(null)
  const [report, setReport] = useState<SiteReport | null>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const field = useRef<HTMLInputElement>(null)

  const run = useCallback(async (address: string) => {
    setBusy(true)
    setError(null)
    setReport(null)
    try {
      const response = await fetch('/api/nettsidesjekk', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ url: address }) })
      const result = await response.json()
      if (response.ok) setReport(result)
      else setError(result.error in copy.no.errors ? result.error : 'failed')
    } catch {
      setError('failed')
    } finally {
      setBusy(false)
    }
  }, [])

  // The field on the homepage sends people here with ?url=
  const started = useRef(false)
  useEffect(() => {
    const address = new URLSearchParams(window.location.search).get('url')
    if (!address || started.current) return
    started.current = true
    setUrl(address)
    run(address)
  }, [run])

  useEffect(() => { if (report) heading.current?.focus() }, [report])
  useEffect(() => { if (error) field.current?.focus() }, [error])

  return (
    <>
      <ObjectStage>
        <PageHero tone="butter" label={t.label} title={t.title} lead={t.lead} object="seo">
          <form onSubmit={(e) => { e.preventDefault(); if (!busy) run(url) }} className="mt-9 max-w-[42rem]">
            <label htmlFor="site-url" className={labelClass}>{t.field}</label>
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                ref={field} id="site-url" name="url" type="text" inputMode="url" autoComplete="url" autoCapitalize="none" autoCorrect="off" spellCheck={false} required maxLength={300}
                value={url} onChange={(e) => setUrl(e.target.value)} placeholder={t.placeholder}
                aria-invalid={!!error} aria-describedby={error ? 'site-error' : 'site-note'} className={fieldClass}
              />
              <button type="submit" aria-disabled={busy} className="btn-flow shrink-0 bg-ink text-white aria-disabled:opacity-70">{busy ? t.busy : t.button}</button>
            </div>
            {error && <p id="site-error" role="alert" className="mt-3 rounded-2xl bg-white px-5 py-4 text-lg font-semibold text-red-700">{t.errors[error]}</p>}
            <p id="site-note" role="status" className="mt-3 text-base">{busy ? t.working : t.privacy}</p>
          </form>
        </PageHero>
      </ObjectStage>
      {report && <Report key={report.url} report={report} lang={lang} heading={heading} />}
    </>
  )
}

function Report({ report, lang, heading }: { report: SiteReport; lang: 'no' | 'en'; heading: React.RefObject<HTMLHeadingElement | null> }) {
  const t = copy[lang]
  const passed = report.checks.filter((c) => c.status === 'ok')
  const weight = (c: Check) => (c.status === 'fail' ? 0 : 100) + importance.indexOf(c.id)
  const todo = report.checks.filter((c) => c.status !== 'ok').sort((a, b) => weight(a) - weight(b))
  const sorted = [...passed, ...todo.filter((c) => c.status === 'warn'), ...todo.filter((c) => c.status === 'fail')]

  return (
    <Section className="!pb-0">
      <div data-nav="dark" className="rounded-[2rem] bg-ink p-7 text-white md:p-14">
        <p className="text-lg [overflow-wrap:anywhere] md:text-xl">{report.host}</p>
        <h2 ref={heading} tabIndex={-1} className="display-text mt-2 scroll-mt-32 text-fluid-world !font-semibold !leading-[0.98] outline-none">{t.score(passed.length, report.checks.length)}</h2>
        <div aria-hidden="true" className="mt-9 flex gap-1.5 md:gap-2">
          {sorted.map((c, i) => <span key={c.id} style={{ animationDelay: `${i * 45}ms` }} className={`check-bar h-10 flex-1 rounded-lg md:h-16 md:rounded-xl ${statusTone[c.status]}`} />)}
        </div>
        {todo.length === 0 && <p className="mt-8 max-w-[44ch] text-xl leading-snug">{t.allGood}</p>}
      </div>

      {todo.length > 0 && (
        <div className="mt-16 md:mt-24">
          <h2 className={h2Class}>{t.startHere}</h2>
          <p className="mt-3 text-xl">{t.startLead}</p>
          <ol className="mt-9 grid gap-4 md:grid-cols-2 md:gap-6">
            {todo.map((c) => (
              <li key={c.id} className={`${statusTone[c.status]} rounded-[2rem] p-7 md:p-9`}>
                <p className="font-semibold">{t[c.status as 'warn' | 'fail']}</p>
                <h3 className="display-text mt-2 text-2xl !font-semibold !leading-tight md:text-3xl">{t.checks[c.id].found(c.value, c.status)}</h3>
                <p className="mt-4 max-w-[48ch] text-lg leading-relaxed">{t.checks[c.id].fix}</p>
              </li>
            ))}
          </ol>
        </div>
      )}

      {passed.length > 0 && (
        <div className="mt-16 md:mt-24">
          <h2 className="display-text text-fluid-row !font-semibold">{t.inPlace}</h2>
          <div className="mt-8 grid gap-x-10 gap-y-9 md:grid-cols-3">
            {groups.map((group) => {
              const items = passed.filter((c) => c.group === group).map((c) => t.checks[c.id].good)
              return items.length > 0 && <div key={group}><h3 className="mb-4 text-xl font-semibold">{t.groups[group]}</h3><Ticks items={items} /></div>
            })}
          </div>
        </div>
      )}

      <SendReport lang={lang} message={t.message(report, passed.length, todo.map((c) => t.checks[c.id].found(c.value, c.status).replace(/\.$/, '')).join('; '))} />
    </Section>
  )
}

/** Goes to the same inbox as the contact form */
function SendReport({ lang, message }: { lang: 'no' | 'en'; message: string }) {
  const t = copy[lang]
  const c = useTranslations('contact')
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [emailError, setEmailError] = useState(false)

  const submit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const epost = String(data.get('epost') ?? '')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(epost)) {
      setEmailError(true)
      form.querySelector<HTMLInputElement>('#check-email')?.focus()
      return
    }
    setEmailError(false)
    setState('sending')
    try {
      const response = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ navn: data.get('navn'), epost, melding: message.slice(0, 4000) }) })
      setState(response.ok ? 'sent' : 'error')
    } catch {
      setState('error')
    }
  }

  return (
    <div data-nav="dark" className="mt-16 grid gap-x-16 gap-y-9 rounded-[2rem] bg-flow p-7 text-white md:mt-24 md:p-14 lg:grid-cols-2">
      <div>
        <h2 className={h2Class}>{t.askTitle}</h2>
        <p className="mt-4 max-w-[42ch] text-xl leading-snug">{t.askText}</p>
        <Link href="/tilbud" className="link-flow mt-5">{t.quote}</Link>
      </div>
      {state === 'sent' ? (
        <div role="status" className="self-center">
          <p className="display-text text-fluid-row !font-semibold">{c('formSuccess')}</p>
          <p className="mt-3 text-xl leading-snug">{c('formSuccessDesc')}</p>
        </div>
      ) : (
        <form onSubmit={submit} className="grid gap-5">
          <div>
            <label htmlFor="check-name" className={labelClass}>{c('fieldName')}</label>
            <input id="check-name" name="navn" type="text" required maxLength={120} autoComplete="name" className={fieldClass} />
          </div>
          <div>
            <label htmlFor="check-email" className={labelClass}>{c('fieldEmail')}</label>
            <input id="check-email" name="epost" type="email" required maxLength={254} autoComplete="email" aria-invalid={emailError} aria-describedby={emailError ? 'check-email-error' : undefined} className={fieldClass} />
            {emailError && <p id="check-email-error" role="alert" className="mt-2 font-semibold">{c('emailError')}</p>}
          </div>
          <div className="flex items-start gap-3">
            <input type="checkbox" id="check-consent" required className="mt-1 h-5 w-5 shrink-0 cursor-pointer accent-ink" />
            <label htmlFor="check-consent" className="cursor-pointer leading-relaxed">{c('consentText')}{' '}<Link href="/personvern" className="font-semibold underline underline-offset-4">{c('consentPrivacy')}</Link>.</label>
          </div>
          {state === 'error' && <p role="alert" className="rounded-2xl bg-white px-5 py-4 font-medium text-red-700">{c('serverError')}</p>}
          <button type="submit" disabled={state === 'sending'} className="btn-flow bg-white text-ink disabled:opacity-60">{state === 'sending' ? c('submitting') : t.send}</button>
        </form>
      )}
    </div>
  )
}
