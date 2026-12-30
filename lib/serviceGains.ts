import type { ServiceHref } from '@/lib/serviceNames'

export type Gain = { title: string; text: string }

/** What the customer gets out of it, in their words. Tools and platforms belong in the first call, not here. */
export const serviceGains: Partial<Record<ServiceHref, Record<'no' | 'en', Gain[]>>> = {
  '/tjenester/webdesign': {
    no: [
      { title: 'Folk finner deg', text: 'Siden bygges rundt det kundene dine søker etter i Bergen. Det er med fra starten og koster ikke ekstra.' },
      { title: 'De skjønner hva du gjør', text: 'Tydelige tekster og et design som ligner på deg. Den som er innom, ser raskt om du er riktig for dem.' },
      { title: 'De tar kontakt', text: 'Knapper og skjema ligger der man leter etter dem, også på mobilen. Så er veien til deg kort.' },
    ],
    en: [
      { title: 'People find you', text: 'The site is built around what your customers search for. That is included from the start and costs nothing extra.' },
      { title: 'They see what you do', text: 'Clear words and a design that looks like you. Visitors quickly see whether you are right for them.' },
      { title: 'They get in touch', text: 'Buttons and forms are where people look for them, on the phone too. The way to you is short.' },
    ],
  },
  '/tjenester/webflow': {
    no: [
      { title: 'Du endrer den selv', text: 'Bytt tekst, bilder og priser rett på siden. Du trenger ikke vente på noen.' },
      { title: 'Designet er ditt', text: 'Siden tegnes for bedriften din, ikke rundt en ferdig mal som mange andre også har.' },
      { title: 'Du slipper vedlikeholdet', text: 'Ingen tillegg som må oppdateres. Og vil du ha hjelp videre, er jeg der.' },
    ],
    en: [
      { title: 'You edit it yourself', text: 'Change text, photos and prices right on the page. No waiting for anyone.' },
      { title: 'The design is yours', text: 'The site is drawn for your business, not around a template many others use too.' },
      { title: 'No upkeep to worry about', text: 'No add-ons that need updating. And if you want help later, I am here.' },
    ],
  },
  '/tjenester/shopify': {
    no: [
      { title: 'Lett å handle', text: 'Kundene finner varen, betaler med Vipps eller kort og er ferdige. Også på mobilen.' },
      { title: 'Lett å drive', text: 'Du legger inn varer, endrer priser og sender bestillinger selv. Jeg viser deg hvordan.' },
      { title: 'Lett å finne', text: 'Varene settes opp så Google forstår hva du selger.' },
    ],
    en: [
      { title: 'Easy to buy from', text: 'Customers find the product, pay with Vipps or card and are done. On the phone too.' },
      { title: 'Easy to run', text: 'You add products, change prices and send orders yourself. I show you how.' },
      { title: 'Easy to find', text: 'Products are set up so Google understands what you sell.' },
    ],
  },
  '/tjenester/seo': {
    no: [
      { title: 'Synlig når det teller', text: 'Du dukker opp når noen i nærheten søker etter det du tilbyr, ikke bare når de kan navnet ditt.' },
      { title: 'Riktige besøk', text: 'Jeg velger søkene som kan gi deg kunder. Mange besøk fra feil folk hjelper ingen.' },
      { title: 'Du ser hva du betaler for', text: 'Hver måned får du en rapport i vanlig språk: hva som er gjort, og hva det har gitt.' },
    ],
    en: [
      { title: 'Visible when it counts', text: 'You show up when someone nearby searches for what you offer, not only when they know your name.' },
      { title: 'The right visitors', text: 'I pick the searches that can bring you customers. Lots of visits from the wrong people help no one.' },
      { title: 'You see what you pay for', text: 'Every month you get a report in plain language: what was done, and what it led to.' },
    ],
  },
  '/tjenester/foto-og-videografi': {
    no: [
      { title: 'Folk ser hvem du er', text: 'Ekte bilder av deg, stedet og det du lager. Det gir et bedre førsteinntrykk enn innkjøpte bilder.' },
      { title: 'Nok til flere måneder', text: 'Vi planlegger opptaket sammen, så du får bilder til nettsiden, annonser og sosiale medier på én gang.' },
      { title: 'Klart til bruk', text: 'Du får alt ferdig redigert i riktige formater, som regel innen 5–7 virkedager.' },
    ],
    en: [
      { title: 'People see who you are', text: 'Real photos of you, the place and what you make. A better first impression than stock photos.' },
      { title: 'Enough for months', text: 'We plan the shoot together, so you get images for your website, ads and social media in one go.' },
      { title: 'Ready to use', text: 'You get everything edited and in the right formats, usually within 5–7 working days.' },
    ],
  },
  '/tjenester/branding': {
    no: [
      { title: 'Folk kjenner deg igjen', text: 'Samme uttrykk på nettsiden, bilen og visittkortet. Da husker folk hvem du er.' },
      { title: 'Du ser ut som det du er', text: 'Uttrykket bygges på bedriften din og kundene dine, ikke på en mal.' },
      { title: 'Lett å bruke videre', text: 'Du får alle filene og en enkel guide. Trykkeriet, kolleger og andre vet hva de skal gjøre.' },
    ],
    en: [
      { title: 'People recognise you', text: 'The same look on your website, your van and your business card. That way people remember you.' },
      { title: 'You look like what you are', text: 'The look is built on your business and your customers, not on a template.' },
      { title: 'Easy to use later', text: 'You get all the files and a simple guide, so printers, colleagues and others know what to do.' },
    ],
  },
  '/tjenester/sosiale-medier': {
    no: [
      { title: 'Det skjer noe jevnlig', text: 'Kanalene dine holdes i gang, også når du har det travelt.' },
      { title: 'Du slipper å finne på', text: 'Jeg kommer med ideene, lager innholdet og publiserer det.' },
      { title: 'Du bestemmer', text: 'Du ser alt på forhånd. Ingenting går ut før du har sagt ja.' },
    ],
    en: [
      { title: 'Something happens regularly', text: 'Your channels keep going, even when you are busy.' },
      { title: 'No more thinking up posts', text: 'I come up with the ideas, make the content and publish it.' },
      { title: 'You decide', text: 'You see everything beforehand. Nothing goes out until you have said yes.' },
    ],
  },
  '/tjenester/markedsforing': {
    no: [
      { title: 'Én å ringe til', text: 'Nettside, Google, sosiale medier og bilder hos samme person. Du slipper å forklare alt på nytt.' },
      { title: 'Alt henger sammen', text: 'Annonsen, nettsiden og bildene sier det samme. Da virker de bedre sammen.' },
      { title: 'Du begynner der det lønner seg', text: 'Vi tar det viktigste først. Trenger du ikke noe, sier jeg det.' },
    ],
    en: [
      { title: 'One person to call', text: 'Website, Google, social media and photos with the same person. No explaining everything again.' },
      { title: 'It all fits together', text: 'The ad, the website and the photos say the same thing. That makes each of them work better.' },
      { title: 'Start where it pays off', text: 'We do the most important thing first. If you do not need something, I will say so.' },
    ],
  },
  '/tjenester/app-utvikling': {
    no: [
      { title: 'Prøv før du satser stort', text: 'Du får en enkel første versjon på 2–4 uker, så du kan teste ideen på ekte brukere.' },
      { title: 'Virker på alle telefoner', text: 'Den samme appen kjører på iPhone og Android. Du betaler ikke for å lage den to ganger.' },
      { title: 'Vokser når du trenger det', text: 'Vi legger til mer når du vet hva folk faktisk bruker.' },
    ],
    en: [
      { title: 'Try before you go big', text: 'You get a simple first version in 2–4 weeks, so you can test the idea on real users.' },
      { title: 'Works on every phone', text: 'The same app runs on iPhone and Android. You do not pay to have it made twice.' },
      { title: 'Grows when you need it', text: 'We add more once you know what people actually use.' },
    ],
  },
  '/tjenester/ai-automasjon': {
    no: [
      { title: 'Færre kjedelige oppgaver', text: 'Det du gjør likt hver uke, kan ofte gå av seg selv.' },
      { title: 'Kundene får svar', text: 'Vanlige spørsmål blir besvart også om kvelden. Resten går rett til deg.' },
      { title: 'Du har kontrollen', text: 'Du ser hva som skjer, og kan alltid ta over selv.' },
    ],
    en: [
      { title: 'Fewer dull tasks', text: 'What you do the same way every week can often run by itself.' },
      { title: 'Customers get answers', text: 'Common questions are answered in the evening too. The rest goes straight to you.' },
      { title: 'You stay in control', text: 'You see what is happening and can always step in yourself.' },
    ],
  },
  '/tjenester/ai-seo': {
    no: [
      { title: 'Lettere å anbefale', text: 'Nettsiden forklarer tydelig hvem du er og hva du gjør, så AI-tjenester kan gjengi det riktig.' },
      { title: 'Riktig informasjon om deg', text: 'Jeg rydder i det som står om bedriften din på nett, så svarene bygger på det som stemmer.' },
      { title: 'Du ser utviklingen', text: 'Jeg følger med på om og hvordan du blir nevnt, og viser deg det i en rapport.' },
    ],
    en: [
      { title: 'Easier to recommend', text: 'Your website explains clearly who you are and what you do, so AI services can repeat it correctly.' },
      { title: 'Correct information about you', text: 'I tidy up what is written about your business online, so the answers build on facts.' },
      { title: 'You see the progress', text: 'I track whether and how you are mentioned, and show you in a report.' },
    ],
  },
}

type Pricing = { unit?: string; factors: { title: string; body: string }[] }

/** What moves the price of each service. Services that are missing here use the general ones about websites. */
export const servicePricing: Partial<Record<ServiceHref, Record<'no' | 'en', Pricing>>> = {
  '/tjenester/foto-og-videografi': {
    no: { unit: 'for en halv dag, eks. mva', factors: [
      { title: 'Hvor lang tid vi bruker', body: 'En halv dag holder til mye. Flere steder eller mange varer tar lengre tid.' },
      { title: 'Bilder, video eller begge deler', body: 'Video tar mer tid, både å filme og å klippe.' },
      { title: 'Hvor mye som skal redigeres', body: 'Prisen avhenger av hvor mange ferdige bilder og klipp du trenger.' },
    ] },
    en: { unit: 'for half a day, excl. VAT', factors: [
      { title: 'How long we need', body: 'Half a day goes a long way. Several places or many products take longer.' },
      { title: 'Photos, video or both', body: 'Video takes more time, both to film and to edit.' },
      { title: 'How much needs editing', body: 'The price depends on how many finished photos and clips you need.' },
    ] },
  },
  '/tjenester/branding': {
    no: { factors: [
      { title: 'Bare logo eller hele uttrykket', body: 'Noen trenger en logo. Andre trenger farger, skrifter, maler og en guide i tillegg.' },
      { title: 'Nytt eller justert', body: 'Å friske opp det du har, er ofte mindre arbeid enn å begynne på nytt.' },
      { title: 'Hvor det skal brukes', body: 'Visittkort, skilt og bil trenger egne filer og egne utgaver.' },
    ] },
    en: { factors: [
      { title: 'Just a logo or the whole look', body: 'Some need a logo. Others need colours, typefaces, templates and a guide as well.' },
      { title: 'New or refreshed', body: 'Freshening up what you have is often less work than starting over.' },
      { title: 'Where it will be used', body: 'Business cards, signs and vehicles need their own files and versions.' },
    ] },
  },
  '/tjenester/sosiale-medier': {
    no: { unit: 'per måned, eks. mva', factors: [
      { title: 'Hvor mange kanaler', body: 'Én kanal som holdes godt i gang, er ofte bedre enn fire som står stille.' },
      { title: 'Hvor ofte vi publiserer', body: 'Flere innlegg i måneden betyr mer å lage.' },
      { title: 'Hvem som lager bildene', body: 'Har du bilder selv, bruker jeg dem. Skal jeg ta dem, koster det litt mer.' },
    ] },
    en: { unit: 'per month, excl. VAT', factors: [
      { title: 'How many channels', body: 'One channel kept going well is often better than four that stand still.' },
      { title: 'How often we publish', body: 'More posts a month means more to make.' },
      { title: 'Who makes the photos', body: 'If you have photos, I use them. If I take them, it costs a little more.' },
    ] },
  },
  '/tjenester/markedsforing': {
    no: { unit: 'per måned for én tjeneste, eks. mva', factors: [
      { title: 'Hvor mange tjenester', body: 'Du kan begynne med én og legge til flere når du ser at det virker.' },
      { title: 'Hvor du står i dag', body: 'Er nettsiden og Google-profilen i orden, kommer vi raskere i gang.' },
      { title: 'Annonser', body: 'Vil du annonsere, betaler du annonsene direkte til Google eller Meta i tillegg.' },
    ] },
    en: { unit: 'per month for one service, excl. VAT', factors: [
      { title: 'How many services', body: 'You can start with one and add more when you see it works.' },
      { title: 'Where you are today', body: 'If your website and Google profile are in order, we get going faster.' },
      { title: 'Ads', body: 'If you want to advertise, you pay for the ads directly to Google or Meta on top.' },
    ] },
  },
  '/tjenester/app-utvikling': {
    no: { factors: [
      { title: 'Hvor mye appen skal kunne', body: 'En ting som gjøres godt, er rimeligere enn ti. Vi begynner med det viktigste.' },
      { title: 'Innlogging og betaling', body: 'Brukerkontoer, betaling og varsler tar mer tid å lage trygt.' },
      { title: 'Kobling til andre systemer', body: 'Skal appen hente data fra noe du allerede bruker, kommer det litt i tillegg.' },
    ] },
    en: { factors: [
      { title: 'How much the app should do', body: 'One thing done well costs less than ten. We start with what matters most.' },
      { title: 'Log-in and payment', body: 'User accounts, payment and notifications take more time to make safely.' },
      { title: 'Connections to other systems', body: 'If the app needs data from something you already use, that adds a little.' },
    ] },
  },
  '/tjenester/ai-automasjon': {
    no: { factors: [
      { title: 'Hvor mange steg oppgaven har', body: 'Å sende en påminnelse er enkelt. Å lese, sortere og svare på e-post er mer arbeid.' },
      { title: 'Hvor mange systemer som skal snakke sammen', body: 'To programmer er raskt. Fem tar lengre tid å koble og teste.' },
      { title: 'Om den skal svare kunder', body: 'En chatbot må lære bedriften din å kjenne og testes godt før den møter kundene.' },
    ] },
    en: { factors: [
      { title: 'How many steps the task has', body: 'Sending a reminder is simple. Reading, sorting and answering email is more work.' },
      { title: 'How many systems need to talk', body: 'Two programs are quick. Five take longer to connect and test.' },
      { title: 'Whether it answers customers', body: 'A chatbot has to get to know your business and be tested well before it meets customers.' },
    ] },
  },
  '/tjenester/ai-seo': {
    no: { unit: 'per måned, eks. mva', factors: [
      { title: 'Utgangspunktet', body: 'En ryddig nettside med gode tekster kommer raskere i gang.' },
      { title: 'Hvor mye innhold som trengs', body: 'Flere tjenester gir flere spørsmål å svare på.' },
      { title: 'Konkurransen', body: 'Er det mange som vil bli anbefalt i din bransje, kreves det mer.' },
    ] },
    en: { unit: 'per month, excl. VAT', factors: [
      { title: 'Your starting point', body: 'A tidy website with good texts gets going faster.' },
      { title: 'How much content is needed', body: 'More services mean more questions to answer.' },
      { title: 'The competition', body: 'If many want to be recommended in your industry, it takes more.' },
    ] },
  },
}
