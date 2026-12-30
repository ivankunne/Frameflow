import type { ServiceHref } from '@/lib/serviceNames'
export interface BlogPost {
  slug: string
  title: string
  excerpt: string
  category: string
  date: string
  updatedAt?: string
  readTime: string
  metaTitle?: string
  content: string
  relatedService?: { href: ServiceHref }
  image?: { src: string; alt: string }
}

export interface ProjectSeo {
  titleNo: string
  titleEn: string
  descNo: string
  descEn: string
  keywordsNo: string[]
  keywordsEn: string[]
  ogImage: string
  schemaName: string
  schemaDescription: string
  dateCreated: string
  schemaKeywords: string
  schemaLocation: string
}

export interface Project {
  slug: string
  title: string
  client: string
  clientLogo?: { src: string; alt: string }
  description: string
  fullDescription: string
  challenge?: string
  tags: string[]
  location: string
  year: string
  results?: string[]
  image?: { src: string; alt: string }
  seo?: ProjectSeo
  faqs?: { q: string; a: string }[]
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'ny-nettside-uten-a-miste-google',
    title: 'Ny nettside? Slik beholder du plassen din på Google',
    excerpt: 'En ny nettside kan koste deg besøk fra Google hvis de gamle adressene forsvinner. Her er det du må gjøre før, under og etter byttet.',
    metaTitle: 'Ny nettside uten å miste plassen på Google | Frameflow',
    category: 'Webdesign',
    date: '30. desember 2026',
    updatedAt: '2026-12-30',
    readTime: '6 min',
    relatedService: { href: '/tjenester/webdesign' },
    image: { src: '/blog/ny-nettside-uten-a-miste-google.png', alt: 'En gammel nettadresse er strøket over, og en pil viser videre til den nye adressen' },
    content: `
Kort svar: **behold adressene du kan, og send resten videre til riktig ny side med en 301-videresending.** Ta også med deg innholdet som folk faktisk finner deg gjennom. Gjør du det, kan du bytte både design og plattform uten å begynne på nytt hos Google.

Det er lett å glemme dette når alle er opptatt av hvordan den nye siden skal se ut. Så går den ut, den er fin, og noen uker senere ringer telefonen litt sjeldnere.

## Hvorfor kan en ny nettside gi færre besøk?

Google kjenner nettsiden din side for side. Hver adresse har bygget seg opp over tid, med innhold, lenker og søk den vises for.

Når du bytter nettside, får sidene ofte nye adresser. «/tjenester/taktekking» blir til «/tak». For deg er det samme side. For Google er den gamle borte og den nye ukjent, med mindre du forteller at de hører sammen.

De vanligste grunnene til at det går galt:

- Gamle adresser gir feilmelding i stedet for å sende folk videre.
- Alt sendes til forsiden, også sider som har en tydelig erstatning.
- Tekster som folk fant deg gjennom, ble kuttet fordi designet skulle være «rent».
- Den nye siden er fortsatt skjult for Google, fordi noen glemte å skru av sperren fra testperioden.

## Før du bytter: finn sidene som betyr noe

Åpne [Google Search Console](https://search.google.com/search-console) og se på resultatene for de siste tolv månedene. Der ser du hvilke sider som får klikk og visninger, og hva folk søkte etter. Har du ikke Search Console, sett det opp nå. Da rekker du å samle tall før byttet.

Lag en liste over alle adressene på den gamle siden, og skriv hvor hver av dem skal:

| Gammel side | Hva du gjør |
|---|---|
| Får besøk og skal være med videre | Behold adressen hvis du kan |
| Får ny adresse | Send den til den nye siden |
| To sider om det samme | Slå dem sammen, og send den ene til den andre |
| Finnes ikke lenger, og har ingen erstatning | La den gi «ikke funnet» |

Den tredje linjen har jeg brukt på min egen nettside. Jeg hadde en artikkel og en tjenesteside som begge handlet om SEO i Bergen, og de konkurrerte med hverandre på Google. Jeg samlet innholdet på tjenestesiden og sendte artikkelen dit.

## Når du bygger: ta med det som virker

Du kan endre designet så mye du vil. Vær mer forsiktig med dette på sidene som får besøk:

- **Overskriften og sidetittelen.** De forteller Google hva siden handler om.
- **Selve teksten.** Skriv den gjerne bedre, men ikke fjern svarene folk kom for å finne.
- **Bilder med beskrivelser.** Ta med alt-tekstene.
- **Lenkene mellom sidene.** Pass på at de viktigste sidene fortsatt er lette å finne.

Du trenger ikke beholde alt. En side som ingen har besøkt på et år, og som ingen trenger, kan du trygt kutte.

## Dagen du lanserer

1. Slå på videresendingene. De skal være permanente, altså 301 eller 308.
2. Test de viktigste gamle adressene. Kommer du rett til riktig side, uten omveier?
3. Sjekk at nettsiden ikke er sperret for Google. Se etter «noindex» og innstillinger fra testperioden.
4. Send inn det nye sidekartet i Search Console.
5. Send skjemaene en ekte test. En nettside som ligger øverst på Google, hjelper lite hvis henvendelsene ikke kommer frem.

Ikke lanser fredag ettermiddag. Du vil ha tid til å rette det du finner.

## Hva er normalt etterpå?

Litt opp og ned de første ukene er vanlig. Google må besøke sidene på nytt og forstå hva som har flyttet. For en vanlig bedriftsnettside tar det gjerne noen uker.

Se på Search Console et par ganger i uken den første måneden. Faller én bestemt side mye, er det som regel en videresending som mangler, eller tekst som ble borte.

La videresendingene stå. Google anbefaler [minst ett år](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes), og jeg ville aldri tatt dem bort. Folk har lagret lenkene dine, og andre nettsider peker til dem.

## Spør den som skal lage nettsiden

Bruker du et byrå, kan du stille disse spørsmålene før du skriver under:

- Hvem lager listen over gamle og nye adresser?
- Er videresendingene med i prisen?
- Hvilke sider får vi besøk fra Google på i dag?
- Hvem følger med de første ukene?

Får du et uklart svar på det første, ville jeg spurt en gang til. Flere spørsmål finner du i [guiden til å velge webbyrå i Bergen](/blogg/webbyraa-bergen-guide).

## Vanlige spørsmål om å bytte nettside

### Mister jeg plassen på Google når jeg får ny nettside?

Ikke hvis du beholder innholdet som virker og sender gamle adresser til riktig ny side. Regn likevel med små svingninger de første ukene.

### Hva er en 301-videresending?

Det er en permanent beskjed om at en side har flyttet. Den som åpner den gamle adressen, kommer rett til den nye, og Google forstår at de hører sammen.

### Kan jeg sende alle gamle sider til forsiden?

Helst ikke. Google kan behandle det som om siden ikke finnes. Send hver side til den som ligner mest, og la resten gi «ikke funnet».

### Må jeg bytte domene når jeg får ny nettside?

Nei. Behold domenet hvis du kan. Da er det mindre som endrer seg for både kundene dine og Google.

## Skal du bytte nettside?

Er du usikker på om det er på tide, kan du lese om [de 7 tegnene på at du trenger ny nettside](/blogg/trenger-ny-nettside-bergen) eller [sjekke siden din gratis](/nettsidesjekk).

Når jeg lager en ny [nettside for bedrifter i Bergen](/tjenester/webdesign), er SEO med fra starten. [Ta kontakt](/kontakt), så ser vi sammen på hvilke sider du bør ta vare på.
    `.trim(),
  },
  {
    slug: 'lage-nettside-med-ai',
    title: 'Lage nettside med AI: Når holder det, og når trenger du et byrå?',
    excerpt: 'Du kan lage en nettside med AI på en kveld. Her er hva du får, hva som mangler, og fem ting du må sjekke før du publiserer.',
    metaTitle: 'Lage nettside med AI: Når holder det for bedriften?',
    category: 'Webdesign',
    date: '23. desember 2026',
    updatedAt: '2026-12-23',
    readTime: '5 min',
    relatedService: { href: '/tjenester/webdesign' },
    image: {
      src: '/blog/lage-nettside-med-ai.png',
      alt: 'Den generelle setningen «Vi leverer skreddersydde løsninger» er strøket over og erstattet med «Vi legger nytt tak på fire dager»',
    },
    content: `
Kort svar: **ja, du kan lage en helt brukbar nettside med AI.** Trenger du en enkel side som viser hvem du er, hva du gjør og hvordan folk når deg, kan det være nok. Skal nettsiden skaffe deg kunder i konkurranse med andre, er det arbeidet AI ikke gjør for deg som avgjør.

Frameflow er et [webbyrå i Bergen](/tjenester/webdesign), så jeg har en åpenbar interesse i svaret. Derfor begynner jeg med når du ikke trenger meg.

## Når holder det å lage nettsiden selv med AI?

Gjør det selv hvis det meste av dette stemmer:

- Du har nettopp startet og vil teste om noen vil kjøpe det du selger
- Kundene kommer gjennom anbefalinger, og nettsiden skal bare bekrefte at du finnes
- Du trenger én til fem sider, uten booking, betaling eller kobling til andre systemer
- Du har tid til å skrive om tekstene og holde siden oppdatert

Da er det bedre å bruke en kveld på en AI-bygger enn å bruke penger på et byrå. Når bedriften vokser, og nettsiden må begynne å hente inn kunder selv, er det på tide å bygge noe skikkelig.

## Hva er AI dårlig på?

### Den vet ikke hva som er spesielt med deg

Be en AI skrive forsiden til et takfirma, og du får gjerne noe som «Vi leverer skreddersydde løsninger med kvalitet i fokus». Det kunne stått hos hvem som helst. «Vi legger nytt tak på fire dager, og rydder hagen før vi drar» kan bare stå hos den som faktisk gjør det.

Den setningen finnes ikke i verktøyet. Den finnes i hodet ditt, eller hos kunden som anbefalte deg videre.

### Den velger det trygge

AI-verktøy har en tendens til å lande på det samme oppsettet: stor overskrift, to knapper, tre kort med ikoner og en rad med tall. Det ser ryddig ut, men det ser også ut som naboen. Ekte bilder av folkene, lokalet og arbeidet gjør ofte mer for inntrykket enn et nytt fargevalg.

### Den kan finne på ting

Sjekk alt som ligner fakta. AI kan fylle tomrom med kundesitater, tall og garantier som ikke stemmer. Når det står på nettsiden din, er det du som har lovet det.

## Straffer Google nettsider laget med AI?

Nei, ikke fordi de er laget med AI. Google skriver at [bruk av AI ikke gir noen spesiell fordel i søk](https://developers.google.com/search/blog/2023/02/google-search-and-ai-content), og at det avgjørende er om innholdet er nyttig for den som leser.

Det Google derimot slår ned på, er [masseproduserte sider som er laget for å påvirke rangeringen](https://developers.google.com/search/docs/essentials/spam-policies), uansett om de er skrevet av folk eller maskiner. Femti nesten like sider med hvert sitt stedsnavn er altså en dårlig idé. Fem sider som svarer skikkelig på det kundene lurer på, er en god en. Mer om det lokale arbeidet finner du i [guiden til lokal SEO i Bergen](/blogg/lokal-seo-bergen-guide).

## Fem ting du må sjekke før du publiserer

1. **Les alt høyt.** Stryk setninger en konkurrent kunne brukt uten å endre et ord.
2. **Kontroller hvert tall, sitat og løfte.** Kan du ikke dokumentere det, skal det bort.
3. **Send en test gjennom kontaktskjemaet.** Sjekk at meldingen kommer fram, og at den ikke havner i søppelposten.
4. **Se på informasjonskapslene.** Ny ekomlov har vært i kraft [siden 1. januar 2025](https://www.regjeringen.no/no/aktuelt/endringer-i-lover-og-forskrifter-fra-1.-januar-2025-fra-digitaliserings-og-forvaltningsdepartementet/id3079637/). Bruker du analyse eller annonsesporing, må besøkende si ja først, og det skal være like lett å si nei.
5. **Bruk siden uten mus.** Kom deg gjennom menyen og skjemaet med bare tastaturet. Krav til universell utforming gjelder også private bedrifter, og AI-generert kode oppfyller dem ikke automatisk.

## Når lønner det seg å bruke et byrå?

Så snart nettsiden skal skaffe kunder, og ikke bare finnes. Det gjelder særlig når:

- Folk finner konkurrentene dine på Google, men ikke deg
- Du har besøk på siden, men få henvendelser
- Du trenger booking, nettbutikk eller kobling til systemer du allerede bruker
- Du har brukt flere kvelder på siden og fortsatt ikke er fornøyd

Det du betaler et byrå for, er ikke å få en side på nett. Det klarer du selv. Du betaler for noen som finner ut hva kundene dine lurer på, skriver det som skiller deg fra de andre, sørger for at Google forstår det, og tar ansvar når noe slutter å virke.

Regn også med din egen tid. Kveldene du bruker på skjemaer, bildestørrelser og informasjonskapsler, er kvelder du ikke bruker på kundene dine. For mange bedrifter er det den dyreste delen av å gjøre det selv.

Hos Frameflow starter en nettside fra 15 000 kr, med fast pris før jeg begynner. Hva du får på ulike prisnivåer, står i [prisoversikten for nettsider i Bergen](/blogg/nettside-pris-bergen). Vil du sammenligne flere, har jeg skrevet om [hvordan du velger riktig webbyrå](/blogg/webbyraa-bergen-guide).

## Har du allerede laget et utkast?

Da er det ikke bortkastet. Et utkast du er halvveis fornøyd med, er en bedre brief enn et tomt ark, fordi det viser hvilke sider du trenger og hva du prøver å si.

[Send det til meg](/kontakt), så sier jeg hva jeg ville beholdt, hva jeg ville endret og hva det koster å gjøre det ferdig. Vil du heller begynne på nytt, kan du [be om et tilbud](/tilbud). Du får svar innen 24 timer.

## Ofte stilte spørsmål

### Kan jeg lage en nettside gratis med AI?

Du kan ofte lage et utkast gratis. Skal siden ligge på ditt eget domene, må du regne med å betale for domenet og som regel et månedlig abonnement. Sjekk også om du kan flytte siden hvis du vil bytte leverandør.

### Kan en AI-laget nettside rangere på Google?

Ja. Google vurderer om innholdet er nyttig, ikke hvilket verktøy som laget det. Generell tekst som ligner på alle andres, gir likevel få grunner til å vise akkurat din side.

### Kan et byrå bygge videre på en nettside jeg har laget med AI?

Ja, som regel. Noen ganger kan siden forbedres der den er. Andre ganger er det raskere å beholde teksten og strukturen og bygge resten på nytt.
    `.trim(),
  },
  {
    slug: 'markedsforing-vestland-bergen',
    title: 'Markedsføring i Vestland: Hva du trenger når byrået sitter i Bergen',
    excerpt: 'Driver du bedrift i Vestland – i Bergen eller utenfor? Slik henger nettside, SEO, branding og markedsføring sammen når du jobber med et lokalt byrå.',
    metaTitle: 'Markedsføring i Vestland | Nettside, SEO og branding',
    category: 'Markedsføring',
    date: '23. september 2026',
    updatedAt: '2026-09-23',
    readTime: '8 min',
    relatedService: { href: '/tjenester/markedsforing' },
    image: {
      src: '/blog/markedsforing-vestland-bergen.png',
      alt: 'Abstrakt illustrasjon av Vestlandskysten i myke blåtoner – markedsføring for bedrifter i Vestland',
    },
    content: `
Kort svar: **de fleste bedrifter i Vestland trenger det samme digitale fundamentet** – en rask [nettside](/tjenester/webdesign), synlighet på Google, tydelig merkevare og innhold som faktisk gir henvendelser. Forskjellen er hvor du er, og hvor byrået ditt er.

Frameflow er et [markedsføringsbyrå i Bergen](/tjenester/markedsforing). Jeg hjelper bedrifter i Bergen og resten av Vestland – ærlig om at de fleste kundene mine er i Bergen-regionen, og at mye av det digitale arbeidet fungerer like godt på avstand. Mer om hvordan jeg jobber regionalt finner du på siden min om [markedsføring og webdesign i Vestland](/vestland).

## Bergen først – Vestland deretter

Søkeordene folk bruker er lokale. «Webdesign Bergen», «SEO Bergen», «branding Bergen» og «Webflow Bergen» er typiske søk når noen leter etter hjelp her. Det er også der konkurransen er skarpest – og der et lokalt byrå har størst sjanse til å levere raskt, både digitalt og fysisk.

Utenfor Bergen (Askøy, Øygarden, Sotra, Voss, Stord, Sogn og Fjordane-området) er søkemengden ofte lavere, men intensjonen er den samme: **folk vil finne en leverandør som forstår Vestland-markedet**, ikke bare et generisk nettsidefirma i Oslo.

## Hva bør være på plass?

### 1. Nettside og webdesign

En [nettside i Bergen](/tjenester/webdesign) – eller hvor som helst i Vestland – er fortsatt salgsflaten din. Den må laste raskt på mobil, være enkel å oppdatere, og være bygget for søk fra dag én. Leser du mer om tegnene på at det er på tide å fornye, har jeg en egen guide: [Trenger du ny nettside?](/blogg/trenger-ny-nettside-bergen).

Mange bedrifter velger [Webflow i Bergen](/tjenester/webflow) fordi de får profesjonelt design uten å miste kontrollen over innholdet. Jeg vedlikeholder også eksisterende Webflow-sider – for eksempel for [Betlehem / Bergens Indremisjon](/prosjekter/betlehem).

### 2. SEO som treffer lokalt

[SEO i Bergen](/tjenester/seo) handler om å bli funnet når noen søker etter det du tilbyr *her*. For Vestland-bedrifter utenfor byen betyr det ofte: Google Business Profile, tydelig adresse/NAP, og innhold som speiler hvor du faktisk holder til – ikke bare «vi er landsdekkende».

Har du allerede en side, er lokal SEO ofte raskere å forbedre enn å bygge merkevare fra null. Se også [guiden til lokal SEO i Bergen](/blogg/lokal-seo-bergen-guide).

### 3. Branding som folk husker

[Branding i Bergen](/tjenester/branding) er ikke logo for logoens skyld. Det er navn, tone, farger og budskap som gjør at du skilles fra neste bedrift i samme bransje – enten kunden sitter i Åsane eller på Sotra. Mer om hvordan jeg tenker merkevare: [Branding som folk husker](/blogg/branding-bergen-bygg-merkevare-som-skiller-seg-ut).

### 4. Foto, video og sosiale medier

[Foto og videografi](/tjenester/foto-og-videografi) er det som får nettsiden og profilene dine til å føles ekte. For oppdrag utenfor Bergen avtaler jeg det per prosjekt – det er ærligere enn å love «vi er overalt hver uke». Sosiale medier fungerer godt på avstand når strategien er klar.

### 5. App-utvikling og AI-automasjon (når det faktisk trengs)

Ikke alle Vestland-bedrifter trenger en app. Men hvis du har et produkt eller en intern prosess som krever det, finnes [app-utvikling](/tjenester/app-utvikling) som eget spor. Det samme gjelder [AI-automasjon](/tjenester/ai-automasjon): start med konkrete oppgaver (tilbud, oppfølging, rapporter) – ikke «AI fordi alle snakker om det». Jeg har listet praktiske eksempler i [5 oppgaver Bergen-bedrifter kan automatisere](/blogg/ai-automasjon-oppgaver-bergen).

## Markedsføringsbyrå i Bergen – hva kan du forvente?

Et godt [markedsføringsbyrå i Bergen](/tjenester/markedsforing) bør kunne:

- Bygge eller forbedre [webdesign](/tjenester/webdesign) og teknisk fundament
- Kjøre [SEO](/tjenester/seo) mot lokale søk
- Holde merkevare og innhold konsistent ([branding](/tjenester/branding), sosiale medier)
- Si nei til ting som ikke passer – eller være ærlige om at foto/video utenfor byen koster tid og reise

Det er også det jeg beskriver på [Vestland-siden](/vestland): basert i Bergen, åpne for Vestland, ingen oppdiktede kundelister.

## Hva bør du gjøre nå?

1. Sjekk om du dukker opp på Google for tjenesten din + sted (Bergen eller kommunen din).
2. Test nettsiden på mobil med PageSpeed Insights – LCP under ca. 2,5 sekunder er et sunt mål.
3. Velg én prioritet: synlighet (SEO), konvertering (nettside) eller troverdighet (branding/foto).
4. Snakk med noen som faktisk sitter i Vestland – ikke bare et fjernleverandør-skjema.

Vil du ha en konkret vurdering? [Be om tilbud](/tilbud) eller [ta kontakt](/kontakt). Du snakker direkte med Ivan.

## Ofte stilte spørsmål

### Kan et Bergen-byrå hjelpe bedrifter andre steder i Vestland?

Ja – særlig på nettside, Webflow, SEO, branding og digital markedsføring. Foto- og videooppdrag utenfor Bergen avtaler jeg etter prosjekt. Les mer på [Frameflow for Vestland](/vestland).

### Hva er viktigst først: nettside, SEO eller branding?

Har du ingen brukbar nettside, start der. Har du en side ingen finner, prioriter SEO. Har du trafikk men lav tillit, sats på branding og bedre innhold.

### Rangerer dere på «webdesign Bergen» og lignende søk?

Jeg jobber kontinuerlig med synlighet på søk som webdesign, nettside, SEO, Webflow, branding og markedsføringsbyrå i Bergen. Rangeringer svinger – det som varer er innhold, teknikk og ekte lokale signaler.
    `.trim(),
  },
  {
    slug: 'trenger-ny-nettside-bergen',
    title: 'Trenger Bergen-bedriften din en ny nettside? 7 tegn på at det er på tide',
    excerpt: 'Er nettsiden din utdatert, treg eller usynlig på Google? Her er 7 tegn på at Bergen-bedriften din trenger en ny nettside – og hva du bør gjøre med det.',
    metaTitle: 'Trenger du ny nettside? 7 tegn for Bergen-bedrifter',
    category: 'Webdesign',
    date: '18. juli 2026',
    updatedAt: '2026-07-18',
    readTime: '7 min',
    relatedService: { href: '/tjenester/webdesign' },
    image: { src: '/blog/trenger-ny-nettside-bergen.png', alt: 'Illustrasjon av en sjekkliste med syv tegn på at en bedrift bør fornye nettsiden sin' },
    content: `
Kort svar: **hvis nettsiden din er treg, vanskelig å bruke på mobil, umulig å finne på Google eller aldri gir deg henvendelser – er det på tide med en ny.** De fleste bedriftsnettsider bør fornyes hvert tredje til femte år. Her er de syv tydeligste tegnene på at Bergen-bedriften din har vokst fra nettsiden sin – og hva du bør gjøre med hvert enkelt.

## 1. Den fungerer dårlig på mobil

Over 60 % av trafikken til lokale bedriftsnettsteder kommer fra mobil. Må besøkende zoome, dra sidelengs eller sikte på knapper som er for små, mister du dem – og Google rangerer mobilvennlige sider høyere. Test din egen side på telefonen akkurat nå: er det en behagelig opplevelse, eller en frustrerende en?

## 2. Den laster for tregt

53 % av mobilbrukere forlater en side som bruker mer enn tre sekunder på å laste. Sidehastighet er både en konverterings- og [rangeringsfaktor på Google](/tjenester/seo). Kjør siden din gjennom Google PageSpeed Insights – er mobilscoren under 50, taper du sannsynligvis kunder hver eneste dag.

## 3. Du finner den ikke på Google

Søker du på tjenesten din pluss «Bergen» og ikke dukker opp på første side, jobber ikke nettsiden for deg. Eldre nettsider mangler ofte det tekniske fundamentet – ren kode, riktig struktur og metadata – som skal til for å rangere lokalt. En ny, [SEO-optimalisert nettside i Bergen](/tjenester/webdesign) bygges med synlighet innebygd fra dag én.

## 4. Den gir deg ingen henvendelser

Har du trafikk, men telefonen ringer ikke og skjemaet står tomt? Da er problemet konvertering, ikke design. En nettside som selger har tydelig verditilbud, klare handlingsknapper og sosialt bevis. Jeg har brutt ned nøyaktig hva som skiller en side som konverterer fra en som bare ser fin ut, i min guide til [nettsiden som salgsmaskin](/blogg/webdesign-bergen-nettside-som-konverterer).

## 5. Du kan ikke oppdatere den selv

Må du ringe en utvikler for å endre en telefonnummer eller legge ut en nyhet, er nettsiden bygget på utdatert teknologi. Moderne nettsider har et brukervennlig redigeringssystem der du trygt endrer tekst og bilder selv – uten teknisk kunnskap og uten å risikere å ødelegge designet.

## 6. Designet ser utdatert ut

85 % av forbrukere sjekker en bedrifts nettside før de kjøper. Ser siden ut som den er fra 2015, overfører besøkende det inntrykket til bedriften din – uansett hvor god du faktisk er. Et moderne, profesjonelt design bygger tillit i løpet av de første sekundene.

## 7. Den speiler ikke bedriften din lenger

Har du fått nye tjenester, ny profil eller flyttet posisjon i markedet siden nettsiden ble laget? Da forteller den feil historie om hvem du er i dag. En nettside som er «uvokst» koster deg troverdighet hos akkurat de kundene du vil ha.

## Ny nettside eller oppgradering av den gamle?

Kjenner du deg igjen i **ett eller to** av punktene, er det ofte nok å fikse akkurat de tingene. Kjenner du deg igjen i **tre eller flere** – særlig tregt, ikke mobilvennlig og usynlig på Google samtidig – lønner det seg som regel å bygge nytt fra bunnen. Å lappe på et gammelt fundament blir fort dyrere enn å gjøre det riktig én gang.

Skal du bygge nytt, bør du vite hvordan du [beholder plassen på Google](/blogg/ny-nettside-uten-a-miste-google). Min [steg-for-steg-guide til å lage en nettside](/blogg/lage-nettside-steg-for-steg-guide) tar deg gjennom prosessen, og [prisoversikten for nettsider i Bergen](/blogg/nettside-pris-bergen) viser hva du kan forvente å betale. Er du usikker på hvem som skal gjøre jobben, hjelper [guiden til å velge riktig webbyrå](/blogg/webbyraa-bergen-guide) deg å stille de riktige spørsmålene.

## Hva nå?

Er du i tvil, start med en ærlig test: åpne nettsiden på mobil, ta tiden på hvor raskt den laster, og søk deg selv opp på Google. Svarene forteller deg som regel alt du trenger å vite.

Vil du ha en gratis, uforpliktende vurdering av din nåværende nettside? [Ta kontakt](/kontakt), så ser vi på den sammen og gir deg konkrete råd – enten det er en oppussing eller en helt [ny nettside i Bergen](/tjenester/webdesign) som skal til.

## Ofte stilte spørsmål

### Hvor ofte bør en bedrift bytte nettside?

Som en tommelfingerregel bør en bedriftsnettside fornyes hvert tredje til femte år. Teknologi, designtrender og Googles krav endrer seg raskt, og en side som var god for fem år siden er ofte utdatert i dag – både teknisk og visuelt.

### Bør jeg lage ny nettside eller oppgradere den gamle?

Kjenner du deg igjen i ett eller to av tegnene, holder det ofte å utbedre akkurat de tingene. Er det tre eller flere – for eksempel treg, ikke mobilvennlig og usynlig på Google samtidig – lønner det seg som regel å bygge nytt, fordi det å lappe på et gammelt fundament fort blir dyrere over tid.

### Hva koster en ny nettside i Bergen?

Prisen varierer mye med omfang og hvem som bygger den – fra enklere løsninger fra 15 000 kr til store skreddersydde prosjekter. Jeg har brutt ned hele [prisbildet for nettsider i Bergen](/blogg/nettside-pris-bergen) i en egen guide, med konkrete priser for hvert nivå.

### Hvor lang tid tar det å lage en ny nettside?

En standard bedriftsnettside tar typisk tre til seks uker fra oppstart til lansering, avhengig av omfang og hvor raskt innholdet er på plass. Større nettsteder med nettbutikk eller mange sider tar lengre tid.
    `.trim(),
  },
  {
    slug: 'ai-automasjon-oppgaver-bergen',
    title: '5 oppgaver Bergen-bedrifter kan automatisere med AI',
    excerpt: 'Bruker du timer på e-post, oppfølging og manuell registrering? Her er 5 oppgaver Bergen-bedrifter kan automatisere med AI – og hva du faktisk sparer på det.',
    metaTitle: '5 oppgaver Bergen-bedrifter kan automatisere med AI',
    category: 'AI-automasjon',
    date: '30. juni 2026',
    updatedAt: '2026-06-30',
    readTime: '7 min',
    relatedService: { href: '/tjenester/ai-automasjon' },
    image: { src: '/blog/ai-automasjon-oppgaver-bergen.png', alt: 'Illustrasjon av automatiserte arbeidsflyter og AI-drevne prosesser for bedrifter' },
    content: `
Kort svar: de fleste små og mellomstore bedrifter i Bergen kan spare **5–10 timer i uken** ved å automatisere fem rutineoppgaver – e-posthåndtering, kundechat, lead-registrering, booking og oppfølging. Du trenger ikke bytte ut folk; du frigjør dem fra arbeidet en maskin gjør raskere og mer konsekvent. Her er de fem, i den rekkefølgen jeg anbefaler å ta dem.

## 1. Håndtering av innkommende henvendelser

De fleste bedrifter får de samme spørsmålene om og om igjen: åpningstider, pris, tilgjengelighet, «kan dere hjelpe med X?». Hver enkelt e-post er kjapp å svare på – men til sammen spiser de en hel arbeidsdag i uken.

**Det AI kan gjøre:** sortere innkommende e-post automatisk, svare på standardspørsmål med riktig informasjon, og videresende det som krever et menneske til rett person. Du svarer fortsatt personlig på det som betyr noe – maskinen tar resten.

**Hva du sparer:** typisk 3–5 timer i uken, og kundene får svar med en gang i stedet for neste dag.

## 2. AI-chatbot på nettsiden

En kunde som besøker nettsiden din klokka 21 og ikke får svar, er ofte en kunde du mister. En velbygd chatbot fanger opp spørsmålet, svarer på det den kan, og samler inn kontaktinfo til resten.

**Det AI kan gjøre:** svare på vanlige spørsmål døgnet rundt, kvalifisere besøkende, og booke møter eller sende leads rett inn i innboksen din – uten at du er pålogget.

**Hva du sparer:** færre tapte henvendelser utenom arbeidstid, og en lavere terskel for at folk tar kontakt i det hele tatt. En [profesjonell nettside i Bergen](/tjenester/webdesign) med en chatbot på toppen jobber for deg mens du sover.

## 3. Lead-kvalifisering og CRM-logging

Den manuelle jobben med å føre nye kontakter inn i et regneark eller CRM blir nesten alltid nedprioritert – og da forsvinner leads i sprekkene.

**Det AI kan gjøre:** automatisk logge hver henvendelse i CRM-et ditt (HubSpot, Pipedrive, Notion), berike den med tilgjengelig informasjon, og prioritere de heteste leadsene slik at du ringer riktig kunde først.

**Hva du sparer:** ingen tapte leads, og et CRM som faktisk er oppdatert uten at noen må vedlikeholde det.

## 4. Booking og avtalebehandling

Frem-og-tilbake-e-poster for å finne et møtetidspunkt er en klassisk tidstyv – og virker lite profesjonelt.

**Det AI kan gjøre:** la kunden booke direkte i kalenderen din (Calendly, Cal.com), sende automatiske bekreftelser og påminnelser, og håndtere ombooking uten at du løfter en finger.

**Hva du sparer:** færre no-shows, og slutt på e-postpingpongen rundt hvert eneste møte.

## 5. Oppfølging og e-postsekvenser

De fleste salg skjer i oppfølgingen – men oppfølging er nettopp det travle bedrifter glemmer. En kunde som ba om tilbud for to uker siden, blir aldri kontaktet igjen.

**Det AI kan gjøre:** sende automatiske, men personlige oppfølginger til riktig tid – etter et tilbud, etter et kjøp, eller for å vekke en kald lead til live igjen.

**Hva du sparer:** flere lukkede salg fra leads du allerede har betalt for å skaffe.

## Hvor bør du begynne?

Ikke automatiser alt på én gang. Start med oppgaven som stjeler mest tid og er enklest å beskrive som en serie trinn – ofte er det e-posthåndtering (punkt 1). En god tommelfingerregel: **kan du forklare oppgaven steg for steg til en ny ansatt, kan den automatiseres.**

## Hva koster det?

En enkel automasjon starter typisk fra 8 000 kr eks. mva som en engangskostnad. Mer komplekse flyter med AI-behandling, chatbot og flere systemintegrasjoner koster mer – men regnestykket er ofte enkelt: sparer du 5 timer i uken, er investeringen nedbetalt i løpet av få måneder. Se hvordan jeg jobber med [AI-automasjon for Bergen-bedrifter](/tjenester/ai-automasjon), eller [ta en uforpliktende prat](/kontakt) om hvor du taper mest tid i dag.

## Ofte stilte spørsmål

### Hva er AI-automasjon for en bedrift?

AI-automasjon er systemer som utfører repetitive, regelbaserte oppgaver automatisk – som å svare på henvendelser, logge leads i CRM eller sende oppfølginger. Målet er ikke å erstatte ansatte, men å frigjøre tiden deres fra rutinearbeid.

### Hvilke oppgaver bør jeg automatisere først?

Begynn med oppgaven som tar mest tid og er enklest å beskrive steg for steg – for de fleste Bergen-bedrifter er det håndtering av innkommende e-post og henvendelser.

### Hva koster det å automatisere med AI?

En enkel automasjon starter fra rundt 8 000 kr eks. mva som engangskostnad. Prisen øker med kompleksiteten, men sparer du noen timer i uken, betaler løsningen seg selv raskt.

### Mister jeg den personlige kontakten med kundene?

Nei. Godt bygde automasjoner håndterer det rutinepregede og sender alt som krever en menneskelig vurdering videre til deg. Du får mer tid til de samtalene som faktisk betyr noe.
    `.trim(),
  },
  {
    slug: 'seo-eller-google-ads-bergen',
    title: 'SEO eller Google Ads: Hva lønner seg for Bergen-bedrifter?',
    excerpt: 'SEO gir varige resultater, Google Ads gir raske. Men hva passer din Bergen-bedrift? Jeg sammenligner kostnad, tid og avkastning – og når du bør kombinere dem.',
    metaTitle: 'SEO eller Google Ads i Bergen? Slik velger du riktig',
    category: 'Markedsføring',
    date: '30. juni 2026',
    updatedAt: '2026-06-30',
    readTime: '8 min',
    relatedService: { href: '/tjenester/markedsforing' },
    image: { src: '/blog/seo-eller-google-ads-bergen.png', alt: 'Illustrasjon som sammenligner organisk søk og betalt annonsering' },
    content: `
Kort svar: **Google Ads gir deg trafikk fra dag én, mens SEO bygger varig synlighet som koster mindre over tid.** For de fleste Bergen-bedrifter er ikke spørsmålet enten–eller, men *når* du bruker hva. Under går jeg gjennom kostnad, tid til resultater og avkastning – og hvorfor de to ofte fungerer best sammen.

## SEO vs. Google Ads: den korte oversikten

| | SEO | Google Ads |
|---|---|---|
| Tid til første resultat | 3–6 måneder | Samme dag |
| Kostnadsmodell | Jevn investering i innhold og teknikk | Betaler per klikk, så lenge du annonserer |
| Effekt over tid | Vokser og varer | Stopper når budsjettet stopper |
| Tillit hos brukeren | Organiske treff får flest klikk | Mange hopper bevisst over annonser |
| Best egnet til | Langsiktig synlighet og lavere kostnad per kunde | Raske resultater, kampanjer og testing |

## Når SEO er det riktige valget

SEO – søkemotoroptimalisering – handler om å rangere organisk på Google uten å betale for hvert klikk. Det tar tid å bygge, men når du først rangerer, fortsetter trafikken å komme uten at du betaler per besøk.

SEO lønner seg best når:

- Du tenker langsiktig og vil bygge en synlighet som varer
- Bedriften din løser problemer folk aktivt googler («tannlege Bergen», «regnskapsfører Bergenhus»)
- Du vil ha lavere kostnad per kunde over tid
- Du har tålmodighet til å vente 3–6 måneder på full effekt

For lokale bedrifter er det som regel **lokal SEO** som gir mest igjen. Vil du forstå hvordan det fungerer i praksis, tar min [komplette guide til lokal SEO i Bergen](/blogg/lokal-seo-bergen-guide) deg gjennom stegene – eller les mer om hvordan jeg jobber med [SEO for Bergen-bedrifter](/tjenester/seo).

## Når Google Ads gir mest

Google Ads (tidligere AdWords) er betalt annonsering der du byr på søkeord og betaler per klikk. Du kan være øverst på Google i løpet av en time – men kun så lenge du betaler.

Google Ads lønner seg best når:

- Du trenger resultater raskt – en lansering, en kampanje eller en sesong
- Du vil teste hvilke søkeord og budskap som konverterer før du satser på SEO
- Du selger noe med høy margin der ett salg dekker mange klikk
- Du vil dominere søk der SEO er tøff konkurranse på kort sikt

Jeg har skrevet mer om [Google Ads for Bergen-bedrifter](/blogg/google-ads-bergen) – inkludert hva du realistisk kan forvente av avkastning.

## Hvorfor de fleste bør kombinere de to

I praksis er ikke SEO og Google Ads konkurrenter – de utfyller hverandre. Google Ads gir deg data og trafikk mens SEO-en modnes, og SEO senker den langsiktige kostnaden når annonsekronene blir dyre.

En typisk smart rekkefølge for en Bergen-bedrift:

1. **Start med Google Ads** for å få kunder inn med en gang og lære hvilke søkeord som faktisk konverterer.
2. **Bygg SEO parallelt** på de søkeordene som viser seg å være verdifulle.
3. **Trapp ned annonsebudsjettet** etter hvert som de organiske rangeringene tar over – og behold Ads kun der det fortsatt lønner seg.

## Hva koster det i Bergen?

Realistiske prisnivåer for det lokale markedet:

| Kanal | Typisk kostnad | Merk |
|---|---|---|
| Google Ads | 5 000 – 20 000 kr/mnd i mediebudsjett + byråhonorar | Du betaler så lenge annonsene kjører |
| SEO | Fra 4 500 kr/mnd | Effekten bygger seg opp og varer |

Det billigste alternativet er sjelden det beste. Både SEO og Ads krever kompetanse for å gi reell avkastning – men pengene jobber ulikt: med Ads leier du synlighet, med SEO eier du den.

## Mitt råd til Bergen-bedrifter

For de fleste små og mellomstore bedrifter i Bergen anbefaler jeg å **anker på SEO for den langsiktige økonomien, og bruke Google Ads taktisk** der du trenger fart. Har du et stramt budsjett og må velge én ting først, vinner som regel SEO – fordi du bygger en eiendel i stedet for å leie trafikk.

Usikker på hva som passer din situasjon? Se hvordan jeg tenker rundt [digital markedsføring i Bergen](/tjenester/markedsforing), eller [ta en uforpliktende prat](/kontakt) – jeg gir deg et ærlig råd basert på målene dine, ikke hva som gir meg mest å gjøre.

## Ofte stilte spørsmål

### Hva er forskjellen på SEO og Google Ads?

SEO gir organisk synlighet på Google uten å betale per klikk, men tar tid å bygge. Google Ads er betalt annonsering som gir trafikk umiddelbart, men slutter å virke når du stopper å betale.

### Er SEO eller Google Ads billigst?

Google Ads har lavest startkostnad, men du betaler for hvert klikk så lenge annonsene kjører. SEO koster mer i starten, men gir lavere kostnad per kunde over tid fordi trafikken fortsetter uten løpende klikkbetaling.

### Hvor raskt ser jeg resultater?

Med Google Ads kan du få besøk og henvendelser samme dag annonsene går live. Med SEO ser de fleste Bergen-bedrifter synlig forbedring innen 3–6 måneder, og etablert lokal autoritet innen et år.

### Bør en liten Bergen-bedrift velge SEO eller Google Ads?

Har du begrenset budsjett, anbefaler jeg som regel å prioritere lokal SEO for den langsiktige økonomien, og bruke Google Ads i korte perioder når du trenger raske resultater eller vil teste nye søkeord.
    `.trim(),
  },
  {
    slug: 'lage-nettside-steg-for-steg-guide',
    title: 'Slik lager du en profesjonell nettside: en komplett steg-for-steg guide',
    excerpt: 'Skal du lage ny nettside? Slik går prosessen steg for steg – fra planlegging og innhold til webdesign, SEO og lansering. En praktisk guide for bedrifter.',
    metaTitle: 'Lage nettside: steg-for-steg guide | Frameflow',
    category: 'Webdesign',
    date: '19. juni 2026',
    updatedAt: '2026-06-19',
    readTime: '9 min',
    relatedService: { href: '/tjenester/webdesign' },
    image: { src: '/blog/lage-nettside-steg-for-steg-guide-2026.png', alt: 'Illustrasjon av stegene i å bygge en ny nettside, fra wireframe til ferdig design' },
    content: `
Å lage en nettside handler om langt mer enn å velge farger og skrive litt tekst. En profesjonell nettside bygges i en tydelig prosess: planlegging, innhold, webdesign, utvikling, SEO og lansering. Følger du de sju stegene under, ender du opp med en nettside som ser bra ut, laster raskt og faktisk gir bedriften din kunder – ikke bare en pen brosjyre ingen finner. Her er hele prosessen forklart steg for steg.

Usikker på om du i det hele tatt trenger en ny nettside? Se først [de 7 tegnene på at Bergen-bedriften din bør fornye nettsiden](/blogg/trenger-ny-nettside-bergen) – så vet du om du skal bygge nytt eller pusse opp det du har.

## Hva en nettside egentlig skal gjøre

Før du tegner en eneste knapp: en nettside er et verktøy, ikke et utstillingsvindu. Den skal hjelpe en besøkende med å forstå hva du tilbyr, stole på deg, og ta neste steg – ringe, sende skjema eller bestille. Godt webdesign er derfor balansen mellom form og funksjon: det skal se profesjonelt ut *og* lede besøkende mot en handling.

Det betyr at de viktigste avgjørelsene tas før designfasen. Hopper du rett til «hvordan skal den se ut», bygger du på løs grunn.

## Steg 1: Sett mål og kartlegg målgruppen

Start med ett spørsmål: hva skal nettsiden oppnå? Flere henvendelser, salg i nettbutikk, booking av timer, eller å bygge tillit til merkevaren? Målet styrer alt annet.

Kartlegg deretter hvem du snakker til. Hva googler de? Hvilke innvendinger har de før de kjøper? Jo bedre du kjenner målgruppen, jo lettere er det å skrive innhold og designe en nettside som treffer.

## Steg 2: Planlegg struktur og sidekart

Tegn opp hvilke sider nettsiden skal ha før du tenker på design. En typisk bedriftsnettside har en forside, en eller flere tjenestesider, en om-oss-side, referanser eller prosjekter, en blogg og en kontaktside.

God struktur er også god SEO: hver side bør ha ett tydelig tema og én søkeintensjon. Tjenestesider som er delt opp etter hva folk faktisk søker på – for eksempel egne sider for [webdesign](/tjenester/webdesign), [Webflow](/tjenester/webflow) og [SEO](/tjenester/seo) – rangerer bedre enn én rotete side som prøver å dekke alt.

## Steg 3: Skaff innhold før design

Innhold før design – ikke omvendt. Tekst, bilder og video bør være klart (eller i det minste skissert) før designet låses, slik at designet bygges rundt det faktiske innholdet.

- **Tekst:** Skriv for mennesker først, søkemotorer like etter. Svar på spørsmålene målgruppen faktisk har.
- **Bilder og video:** Profesjonelle, egne bilder bygger langt mer tillit enn generiske arkivbilder. Gode [foto- og videoproduksjoner](/tjenester/foto-og-videografi) løfter hele nettsiden.
- **Bevis:** Kundeomtaler, konkrete resultater og logoer du kan vise frem.

## Steg 4: Design som bygger tillit og konverterer

Nå – og først nå – kommer det visuelle. Godt webdesign følger merkevaren din, ikke en mal alle andre bruker. De viktigste prinsippene:

- Tydelig verditilbud øverst på siden, forståelig innen fem sekunder
- Én klar call-to-action som gjentas strategisk
- Mobil først – de fleste besøkende kommer fra telefonen sin, ikke en datamaskin
- Nok luft, lesbar typografi og en visuell hierarki som leder øyet

Vil du gå dypere i hva som skiller en nettside som selger fra en som bare ser fin ut, har jeg skrevet om de [seks elementene i en nettside som konverterer](/blogg/webdesign-bergen-nettside-som-konverterer).

## Steg 5: Velg riktig plattform

Plattformen avgjør hvor rask, sikker og enkel nettsiden blir å eie. WordPress er fleksibelt, men krever løpende vedlikehold. Wix og Squarespace er enkle, men begrenser deg til maler og gir mindre kontroll på SEO. For de fleste bedrifter treffer [Webflow](/tjenester/webflow) midt i blinken: designfrihet og profesjonell kvalitet, uten plugins som ruster. Vurderer du å bygge siden selv, har jeg skrevet om [når det holder å lage nettside med AI](/blogg/lage-nettside-med-ai).

Usikker på valget? Min [komplette guide til Webflow](/blogg/webflow-bergen) sammenligner alternativene grundig.

## Steg 6: Bygg inn SEO fra dag én

SEO er ikke noe du legger på til slutt – det er en del av selve fundamentet. Sørg for ren kode, rask lastetid, gjennomtenkt sidestruktur, unike metatitler og metabeskrivelser, alt-tekst på bilder og strukturert data.

For lokale bedrifter er lokal SEO ofte det som gir flest henvendelser. Min [steg-for-steg-guide til lokal SEO](/blogg/lokal-seo-bergen-guide) viser hvordan du kommer øverst på Google i ditt område uten å betale for annonser. En nettside som er [bygget for SEO fra starten](/tjenester/seo) er alltid billigere enn å reparere en som ikke er det.

## Steg 7: Test, lanser og følg opp

Før lansering: test nettsiden på mobil, nettbrett og desktop, sjekk at alle skjemaer og lenker fungerer, og kjør en hastighetstest i Google PageSpeed Insights – sikt mot en score over 80 på mobil.

Etter lansering er jobben ikke ferdig. Følg med på trafikk, juster innhold som ikke fungerer, og oppdater jevnlig. En nettside er et levende verktøy, ikke et engangsprosjekt. Se hvordan jeg har jobbet med dette i [mine prosjekter](/prosjekter).

## Hva koster det å lage en nettside?

Prisen avhenger av omfang og hvem som bygger den – fra noen tusen for en ferdigmal til godt over 100 000 kr for en skreddersydd løsning fra et byrå. Jeg har brutt ned alle prisnivåene i en egen [prisoversikt for nettsider](/blogg/nettside-pris-bergen).

## Bør du lage nettsiden selv eller bruke et byrå?

Å lage nettsiden selv kan fungere for en helt enkel side med lite på spill. Men skal nettsiden være en kilde til kunder, lønner det seg nesten alltid å bruke fagfolk – både for design, teknisk kvalitet og SEO. Velger du å hyre noen, gir min [guide til å velge riktig webbyrå](/blogg/webbyraa-bergen-guide) deg spørsmålene du bør stille før du bestemmer deg.

## Vanlige spørsmål om å lage nettside

### Hvor lang tid tar det å lage en nettside?

En standard bedriftsnettside tar typisk 3–6 uker fra oppstart til lansering, avhengig av omfang og hvor raskt innhold er på plass. Større nettsider med nettbutikk eller mange sider tar lengre tid.

### Hva trenger jeg før jeg starter?

Et tydelig mål, en idé om hvilke sider du trenger, og innhold – tekst, bilder og logo. Har du ikke alt klart, hjelper et godt byrå deg med å få det på plass underveis.

### Kan jeg oppdatere nettsiden selv etterpå?

Ja. Alle nettsider jeg bygger leveres med et CMS du logger deg inn i selv, slik at du kan oppdatere tekst og bytte ut bilder når som helst – uten å måtte kontakte en utvikler for små endringer.

### Hva koster det å lage en profesjonell nettside?

Prisen starter fra 15 000 kr hos et byrå og øker med antall sider, funksjonalitet og innholdsarbeid. Se den fullstendige [prisoversikten for nettsider i Bergen](/blogg/nettside-pris-bergen) for et konkret bilde av hva ulike prosjektstørrelser koster.

## Klar for å lage en ny nettside?

Nå kjenner du hele prosessen – fra mål og innhold til design, SEO og lansering. Vil du ha en nettside som er bygget riktig fra første steg, hjelper jeg deg gjerne.

Les mer om hvordan jeg jobber med [webdesign i Bergen](/tjenester/webdesign), eller [ta kontakt](/kontakt) for en uforpliktende prat om prosjektet ditt.
    `.trim(),
  },
  {
    slug: 'webflow-bergen',
    title: 'Webflow i Bergen: Komplett guide til fordeler, pris og prosess',
    excerpt: 'Vurderer du Webflow i Bergen? Her er hva Webflow er, fordelene for bedrifter, hva det koster – og hvordan jeg bygger nettsider som rangerer i Google.',
    metaTitle: 'Webflow Bergen: guide, fordeler og pris | Frameflow',
    category: 'Webdesign',
    date: '8. juni 2026',
    updatedAt: '2026-06-08',
    readTime: '8 min',
    relatedService: { href: '/tjenester/webflow' },
    image: { src: '/blog/webflow-bergen.png', alt: 'Illustrasjon av nettsidedesign bygget i Webflow med wireframe-elementer' },
    content: `
Webflow er en moderne plattform for å bygge raske, designfrie og SEO-vennlige nettsider uten å gå på akkord med kvalitet. For en Bergen-bedrift gir Webflow en nettside som ser profesjonell ut, laster lynraskt og er enkel å oppdatere selv – uten sårbare plugins eller dyre lisenser. Her er alt du trenger å vite før du velger Webflow.

## Hva er Webflow?

Webflow er et visuelt verktøy for webutvikling som kombinerer designfrihet med ren, profesjonell kode. I motsetning til maler på Wix eller Squarespace bygges hver Webflow-nettside fritt – men uten at en utvikler må skrive HTML og CSS for hånd. Resultatet er en nettside med samme kvalitet som en skreddersydd løsning, levert raskere og rimeligere.

Plattformen inkluderer hosting på et globalt CDN, et innebygd CMS for blogg og innhold, og automatisk responsivt design for mobil, nettbrett og desktop. For deg som eier nettsiden betyr det færre bevegelige deler og mindre vedlikehold.

## Hvorfor velge Webflow for en Bergen-bedrift?

Webflow løser flere av problemene Bergen-bedrifter ofte møter med eldre WordPress-sider eller billige malløsninger:

- Lynrask lastetid – avgjørende for både brukeropplevelse og Google-rangering
- Ingen plugins som ruster, krasjer eller utgjør en sikkerhetsrisiko
- Du kan redigere tekst og bilder selv, uten å være redd for å ødelegge noe
- Ren kode og full kontroll på SEO-innstillinger fra dag én
- Designfrihet – nettsiden følger merkevaren din, ikke en mal alle andre bruker
- Sikker hosting inkludert, med automatisk SSL og backup

For en lokal bedrift som vil skille seg ut i et konkurranseutsatt marked, er kombinasjonen av profesjonelt design og teknisk ytelse vanskelig å matche.

## Webflow vs. WordPress vs. Wix

Valg av plattform avhenger av hva du prioriterer. Her er de viktigste forskjellene.

### WordPress

WordPress er fleksibelt og utbredt, men krever løpende vedlikehold: oppdateringer, plugin-konflikter og sikkerhetshull. Det fungerer godt for store, innholdstunge nettsteder med spesielle behov – men for de fleste Bergen-bedrifter blir det mer komplisert enn nødvendig.

### Wix og Squarespace

Disse er enkle å komme i gang med, men begrenser deg til maler og gir mindre kontroll på SEO og ytelse. Du eier i praksis ikke koden, og det blir vanskelig å vokse ut av plattformen senere.

### Webflow

Webflow treffer midt i blinken for de fleste bedrifter: designfrihet og profesjonell kvalitet som WordPress, men med enkelheten og vedlikeholdsfriheten til en lukket plattform. For en typisk bedriftsnettside i Bergen er det ofte det beste valget.

## Hva koster en Webflow-nettside i Bergen?

Prisen avhenger av omfang, antall sider og hvor skreddersydd designet skal være. Som en realistisk pekepinn på prisnivåene du møter:

- Enkel landingsside (én side): 15 000 – 30 000 kr
- Bedriftsnettside (5–8 sider): 30 000 – 70 000 kr
- Større nettside med CMS og blogg: 70 000 – 150 000 kr
- Webflow-lisens og hosting: ca. 200 – 500 kr/mnd avhengig av plan

Vil du ha et fullstendig bilde av hva en nettside koster i Bergen generelt, har jeg skrevet en egen [prisguide for nettsider i Bergen](/blogg/nettside-pris-bergen) som går dypere inn i hva som påvirker prisen.

## Webflow og SEO – en sterk kombinasjon

Webflow er bygget med SEO i tankene. Du får full kontroll på metatitler, metabeskrivelser, alt-tekst, canonical-tagger og strukturert data – uten ekstra plugins. Kombinert med plattformens raske lastetid gir det et solid utgangspunkt for å rangere på søk som «webdesign Bergen» eller bransjespesifikke lokale søk.

Men plattformen alene rangerer ikke nettsiden din. Teknisk SEO må settes opp riktig, og innholdet må treffe hva folk faktisk søker etter. Det henger tett sammen med en gjennomtenkt [SEO-strategi for Bergen-bedrifter](/tjenester/seo) – og en [nettside som er bygget for å konvertere](/tjenester/webdesign) fra starten.

## Slik bygger jeg Webflow-nettsider

Hos Frameflow følger jeg en strukturert prosess som gir forutsigbarhet og resultater:

- Strategi og kartlegging av mål, målgruppe og søkeord
- Design tilpasset merkevaren din – ikke en mal
- Utvikling i Webflow med ren struktur og SEO innebygd
- Innhold, testing og kvalitetssikring på alle skjermstørrelser
- Lansering, opplæring og oppfølging så du kan drifte siden selv

Jeg har bygget moderne, konverteringsfokuserte nettsider for kunder i både Norge og utlandet – se noen av dem blant [mine prosjekter](/prosjekter).

## Vanlige spørsmål om Webflow i Bergen

### Er Webflow bra for SEO?

Ja. Webflow gir ren kode, rask lastetid og full kontroll på metadata og strukturert data – alt som skal til for et godt SEO-fundament. Resultatene avhenger likevel av riktig oppsett og innhold.

### Kan jeg oppdatere Webflow-nettsiden selv?

Ja. Webflow har et brukervennlig CMS og en redaktørmodus der du trygt kan endre tekst og bilder uten teknisk kunnskap, og uten å risikere å ødelegge designet.

### Hva koster Webflow i måneden?

Selve plattformen koster typisk 200 – 500 kr/mnd avhengig av plan, inkludert hosting og SSL. Utviklingen av selve nettsiden er en separat engangskostnad.

### Bør jeg velge Webflow eller WordPress?

For de fleste Bergen-bedrifter er Webflow det enkleste valget: profesjonelt resultat uten løpende vedlikehold. WordPress passer best for store, komplekse nettsteder med spesielle integrasjoner.

## Klar for en Webflow-nettside i Bergen?

Webflow gir bedrifter i Bergen en nettside som er rask, sikker og enkel å eie – uten kompromiss på design eller synlighet i søk. Vil du vite om det passer for ditt prosjekt?

Les mer om min [Webflow-utvikling i Bergen](/tjenester/webflow), eller [ta kontakt](/kontakt) for en uforpliktende prat. Skal du lage nettside fra bunnen, går min [steg-for-steg guide til å lage en nettside](/blogg/lage-nettside-steg-for-steg-guide) gjennom hele prosessen – og lurer du fortsatt på hvilken plattform som passer best, gir [min guide til å velge webbyrå i Bergen](/blogg/webbyraa-bergen-guide) deg spørsmålene du bør stille før du bestemmer deg.
    `.trim(),
  },
  {
    slug: 'nettbutikk-bergen-ehandel',
    title: 'Nettbutikk i Bergen: Hva koster det å lage nettshop, og hvilken plattform bør du velge?',
    excerpt: 'E-handel vokser – men en nettbutikk som faktisk selger krever mer enn fin design. Hva Bergen-bedrifter bør vite om kostnader, plattformer og konvertering.',
    metaTitle: 'Nettbutikk i Bergen: Kostnader og plattformer for nettshop',
    category: 'Webdesign',
    date: '8. mai 2026',
    updatedAt: '2026-05-08',
    readTime: '8 min',
    relatedService: { href: '/tjenester/shopify' },
    image: { src: '/blog/nettbutikk-bergen-ehandel.png', alt: 'Illustrasjon av en nettbutikk med produktkort og handlevogn-elementer' },
    content: `
## Nettbutikk i Bergen: muligheter og utfordringer

E-handel vokser i Norge – men mange Bergen-bedrifter undervurderer kompleksiteten. En nettbutikk er ikke bare en vanlig nettside med «Kjøp»-knapp. Det er logistikk, betaling, retur, skatt, lagerstyring og kundeservice – pluss selve nettstedet.

Likevel er mulighetene store. En Bergen-bedrift kan selge til hele landet – og verden – med riktig oppsett.

## Hva koster det å lage nettbutikk i Bergen?

Prisen avhenger av hvilken plattform du velger og hvor kompleks løsningen er:

| Type | Plattform | Pris |
|---|---|---|
| Enkel nettbutikk | Shopify / WooCommerce | 20 000–60 000 kr |
| Mellomskala | WooCommerce / Next.js | 60 000–150 000 kr |
| Fullskala e-handelsplattform | Skreddersydd | 150 000–500 000+ kr |

I tillegg kommer månedlige kostnader:
- Shopify: fra 299 kr/mnd
- WooCommerce-hosting: 500–3 000 kr/mnd
- Betalingsgebyr: 1,5–3 % per transaksjon (Vipps, Stripe, Klarna)

## De tre vanligste plattformene

### Shopify

**Beste for:** Enkel oppstart, ikke-tekniske eiere, produkter under 500 SKUs

Fordeler: Enkelt å bruke, rask oppsett, mange integrasjoner
Ulemper: Månedlig kostnad, transaksjonskostnader, begrenset tilpassing

Jeg har laget nettbutikk i Shopify for [Pawtraits](/prosjekter/pawtraits). Se hva som inngår når jeg bygger [nettbutikk i Shopify](/tjenester/shopify).

### WooCommerce (WordPress)

**Beste for:** Bedrifter som allerede bruker WordPress, fleksibilitetsbehov

Fordeler: Svært fleksibelt, ingen transaksjonsgebyr til plattformen, store mengder plugins
Ulemper: Krever mer teknisk vedlikehold og sikkerhetsoppdateringer

### Skreddersydd (Next.js + headless)

**Beste for:** Unik funksjonalitet, høy ytelse, skalering

Fordeler: Full kontroll, beste ytelse, unik brukeropplevelse
Ulemper: Høyest initialkostnad, krever erfarne utviklere

## Hva Bergen-bedrifter glemmer å ta høyde for

**Moms og regnskapssystem**
25 % moms på de fleste varer. Sørg for at nettbutikken er koblet til et regnskapssystem som håndterer dette korrekt.

**Frakt og retur**
Norske netthandlere forventer rask levering og enkel retur. Kalkuler fraktkostnader i prisen – de fleste undervurderer dette kraftig.

**Mobiloptimalisering**
Over 65 % av norsk netthandel skjer på mobil. En nettbutikk som ikke er mobiloptimalisert, mister mer enn halvparten av kundene sine.

**Produktfoto**
Dårlige produktbilder er den viktigste enkeltårsaken til at folk ikke kjøper på nett. Invester i profesjonell produktfotografering – det betaler seg raskt.

**Betalingsalternativer**
Vipps er et must i Norge. I tillegg: Klarna (kjøp nå, betal senere), Stripe (kredittkort) og faktura for B2B.

## Lokal strategi for Bergen-nettbutikker

Mange Bergen-bedrifter gjør feilen å konkurrere nasjonalt fra dag én. En smartere strategi:

1. **Start lokalt** – Dominer «[produkt] Bergen» i Google med [lokal SEO](/tjenester/seo) og bygg opp anmeldelser
2. **Ekspander regionalt** – Vestland, Hordaland, Sogndal
3. **Gå nasjonalt** – Når lokal merkevare og anmeldelser er på plass

Lokalt salg er lettere å vinne, marginen er høyere (ingen nasjonal konkurranse), og du kan tilby gratis levering i Bergen som differensiator.

## Er nettbutikk riktig for din Bergen-bedrift?

Det lønner seg hvis:

✅ Du har produkter med god margin (over 40 %)
✅ Produktene er enkle å pakke og sende
✅ Du har ressurser til å håndtere kundeservice
✅ Det finnes et beviselig digitalt marked for produktene dine

Det lønner seg sjelden hvis:
❌ Marginene er under 20 % (frakt og betalingsgebyr spiser dem)
❌ Produktene er tunge, skjøre eller krever spesiell emballasje
❌ Du ikke har kapasitet til å håndtere returer og klager

Lurer du på hva en vanlig nettside koster til sammenligning? Se min [prisoversikt for nettsider i Bergen](/blogg/nettside-pris-bergen). Vil du diskutere om nettbutikk er riktig for din bedrift? Se min [webdesign-tjeneste i Bergen](/tjenester/webdesign) eller [ta kontakt](/kontakt) – jeg hjelper Bergen-bedrifter med å ta de riktige digitale valgene.
`,
  },
  {
    slug: 'google-ads-bergen',
    title: 'Google Ads i Bergen: Er betalt annonsering verdt investeringen for lokale bedrifter?',
    excerpt: 'Google Ads gir Bergen-bedriften umiddelbar synlighet – men krever riktig strategi for å ikke brenne pengene. Hva du må vite om betalt annonsering lokalt.',
    metaTitle: 'Google Ads Bergen: Er betalt annonsering verdt det?',
    category: 'Markedsføring',
    date: '10. mai 2026',
    updatedAt: '2026-05-10',
    readTime: '7 min',
    relatedService: { href: '/tjenester/seo' },
    image: { src: '/blog/google-ads-bergen.png', alt: 'Illustrasjon av annonsekampanjer og betalt søk i Google Ads' },
    content: `
## Hva er Google Ads – og hvorfor bruker Bergen-bedrifter det?

Google Ads er Googles annonseringssystem der du betaler for å vises øverst i søkeresultatene for utvalgte søkeord. Når noen i Bergen søker «elektriker Bergen», kan din bedrift dukke opp på toppen – over alle organiske resultater.

Fordelen er umiddelbar synlighet. Mens SEO tar 3–6 måneder å bygge opp, kan Google Ads gi deg trafikk fra dag én.

## Hva koster Google Ads i Bergen?

Du betaler per klikk (Cost Per Click, CPC). Prisen varierer basert på konkurranse:

| Bransje | Estimert CPC |
|---|---|
| Tannlege, advokat | 40–150 kr |
| Rørlegger, elektriker | 20–80 kr |
| Restaurant, butikk | 5–25 kr |
| IT, webbyrå | 15–60 kr |

Med et budsjett på 5 000 kr/mnd og en CPC på 30 kr, får du omtrent 165 klikk. Er konverteringsraten din 10 %, gir det 16 leads. Er Google Ads lønnsomt? Det avhenger av hva en kunde er verdt for deg.

## Når er Google Ads smart for Bergen-bedrifter?

### ✅ Det gir god avkastning når:

- Du selger høyverdi-tjenester (tannlege, advokat, kjøkken, bad)
- Du trenger leads raskt – lansering, sesong, kampanje
- Du har spesifikke geografiske målgrupper i Bergen
- Organisk SEO er for konkurranseutsatt på kort sikt

### ❌ Det er dårlig investering når:

- Budsjettet er under 3 000 kr/mnd (for lite til å lære og optimalisere)
- Du selger lavmargiprodukter med lav CPC-toleranse
- Annonsene er ikke koblet til dedikerte landingssider
- Du mangler konverteringssporing

## De vanligste feilene Bergen-bedrifter gjør

**1. De sender trafikk til forsiden**
Forsiden din er ikke en landingsside. Kjøper du klikk for «rørlegger Bergenhus», skal besøkende landes på en side som handler om akkurat det – med tydelig kontaktskjema eller telefonnummer.

**2. De glemmer negative søkeord**
Uten negativliste betaler du for klikk fra folk som søker «rørlegger jobb Bergen» eller «gratis rørlegger Bergen». Negative søkeord er ren pengesparing.

**3. De måler klikk, ikke konverteringer**
«Vi fikk mange klikk» er ikke et resultat. Sett opp konverteringssporing i Google Ads og Google Analytics. Mål leads, samtaler og salg.

**4. For bredt geografisk målgruppe**
«Bergen» er ikke alltid presist nok. Vurder om du skal målrette mot spesifikke bydeler: Bergenhus, Fana, Åsane, Arna.

## Google Ads vs. SEO for Bergen-bedrifter

| | Google Ads | SEO |
|---|---|---|
| Synlighet | Umiddelbar | 3–6 måneder |
| Kostnad | Betaler per klikk | Tid og ressurser |
| Stopper du | Trafikk stopper | Trafikk fortsetter |
| Troverdighet | Merket «Annonse» | Organisk tillit |
| Beste for | Kortsiktig / lansering | Langsiktig vekst |

Den ideelle strategien for Bergen-bedrifter: bruk Google Ads for umiddelbar synlighet mens du bygger [SEO](/tjenester/seo) parallelt for langsiktig organisk vekst. Sørg for at annonseklikk lander på en [konverteringsoptimalisert nettside](/tjenester/webdesign) – ikke bare forsiden. Vil du ha en grundigere sammenligning av kostnad, tid og avkastning, har jeg skrevet om [SEO eller Google Ads – hva som lønner seg](/blogg/seo-eller-google-ads-bergen).

## Hva bør du betale for Google Ads-hjelp?

- Kampanjeoppsett: 5 000–15 000 kr (engangspris)
- Månedlig administrasjon: 10–20 % av annonsjebudsjettet
- Minimumsbudsjett for å lære: 3 000–5 000 kr/mnd til Google

Vil du vite om Google Ads er riktig for din Bergen-bedrift? [Ta kontakt med Frameflow](/kontakt) – jeg hjelper deg å se om tallene går opp.
`,
  },
  {
    slug: 'webbyraa-bergen-guide',
    title: 'Webbyrå i Bergen: Slik velger du riktig webbyrå for din bedrift',
    excerpt: 'Ikke alle webbyrå i Bergen er like. Her er spørsmålene du må stille – og hva som skiller et godt byrå fra et som bare leverer en pen nettside ingen finner.',
    metaTitle: 'Webbyrå i Bergen: Slik velger du riktig byrå',
    category: 'Webdesign',
    date: '12. mai 2026',
    updatedAt: '2026-09-23',
    readTime: '7 min',
    relatedService: { href: '/tjenester/webdesign' },
    image: { src: '/blog/webbyraa-bergen-guide.png', alt: 'Illustrasjon av søk og sammenligning av webbyråer basert på vurderinger, med ett verifisert valg fremhevet' },
    content: `
Kort svar: **velg webbyrå i Bergen etter hvem som faktisk gjør jobben, om SEO er innebygd, og om du får fast pris – ikke bare etter peneste mockup.** Under er typene aktører, syv spørsmål du bør stille, og hva som skiller et byrå som leverer synlighet fra ett som bare leverer design.

## Hva er egentlig forskjellen på webbyrå i Bergen?

Begrepet «webbyrå» dekker alt fra en frilanser som jobber deltid fra hybelen til et byrå med 50 ansatte og ti millioner i omsetning. Prisen kan variere fra 5 000 kr til 500 000 kr for det som tilsynelatende er samme produkt: en nettside.

Det finnes tre typer aktører i Bergen-markedet:

**Frilansere og enkeltpersonforetak** – Lavest pris, men begrenset kapasitet og ofte smalere kompetanse. Fungerer godt for enkle løsninger.

**Mellomstore byråer** – Typisk 2–10 ansatte med kompetanse innen design, utvikling og markedsføring. God balanse mellom pris og kvalitet.

**Store reklamebyrå** – Full pakke, men til en pris som sjelden forsvares av en SMB i Bergen.

## 7 spørsmål du MÅ stille et webbyrå

### 1. Hvem gjør faktisk jobben?

Noen byrå selger deg prosjektet og outsourcer deretter arbeidet. Be om å møte den personen som faktisk koder og designer siden din.

### 2. Har dere erfaring med Bergen-markedet?

Et byrå som forstår lokale søkeord («tannlege Bergenhus», «rørlegger Fana»), lokale konkurrenter og kundereiser i Bergen, leverer bedre resultater enn et byrå uten lokal kunnskap.

### 3. Er SEO inkludert, eller er det ekstrautstyr?

Mange byrå leverer en fin nettside som ingen finner på Google. Sørg for at teknisk [SEO](/tjenester/seo), sidetitler, metabeskrivelser og schema markup er inkludert – ikke solgt som tillegg etterpå.

### 4. Hva skjer etter lansering?

Hvem oppdaterer nettsiden? Hvem fikser sikkerhetsoppdateringer? Er det en supportavtale, eller er du på egenhånd?

### 5. Kan jeg se eksempler på resultater?

Det er lett å vise fine mockups i Figma. Be om faktiske prosjekter med målbare resultater – økt trafikk, økt omsetning, flere leads.

### 6. Hva er betalingsstrukturen?

Advarsel: et byrå som krever 80–100 % betaling i forkant, har lite incitament til å jobbe raskt. Standard er 30–50 % ved start, resten ved godkjent leveranse.

### 7. Hva eier jeg etter prosjektet?

Du bør eie domenet, hostingkontoen og kildekoden til nettsiden. Noen byrå låser deg inn på sin plattform – sjekk dette i kontrakten.

## Hva koster et webbyrå i Bergen i 2026?

| Løsning | Pris |
|---|---|
| Malbasert nettside (Wix/Squarespace) | 5 000–15 000 kr |
| WordPress-nettside med tilpassing | 18 000–50 000 kr |
| Skreddersydd nettside med SEO | 45 000–150 000 kr |
| Webapplikasjon / kompleks løsning | 100 000–500 000 kr |

Husk: billigst er sjelden billigst over tid. En nettside som ikke gir kunder, koster penger uansett hva du betalte for den.

## Lokalt vs. nasjonalt webbyrå

Det er fristende å velge et stort oslobyrå med imponerende referanser. Men for en Bergen-bedrift er det ofte bedre å jobbe med noen som:

- Kjenner Bergen-markedet og lokale søk
- Er tilgjengelig for et møte uten å fakturere reisekostnader
- Forstår bedriftskultur og kundereiser i Vestland

## Sjekkliste: Er webbyrået seriøst?

✅ Registrert i Brønnøysundregisteret med organisasjonsnummer
✅ Kan vise til faktiske referanser med navn og kontaktperson
✅ Tydelig prisstruktur og skriftlig kontrakt
✅ Inkluderer SEO som standard, ikke tillegg
✅ Leverer kode og design du eier fullt ut
✅ Har supportavtale etter lansering

Vil du ha en uforpliktende prat om hva slags nettside som passer din bedrift? Se min [webdesign-tjeneste i Bergen](/tjenester/webdesign) – eller [ta kontakt](/kontakt) for en gratis prat. Jeg leverer nettsider med [SEO](/tjenester/seo) innebygd fra dag én.
`,
  },
  {
    slug: 'lokal-seo-bergen-guide',
    title: 'Lokal SEO i Bergen: Den komplette guiden til å rangere på Google',
    excerpt: 'Lær hvordan du får Bergen-bedriften din øverst på Google uten å betale for annonser. En steg-for-steg guide til lokal SEO som faktisk virker.',
    metaTitle: 'Slik rangerer du på Google i Bergen – guide til lokal SEO',
    category: 'SEO',
    date: '10. mars 2026',
    updatedAt: '2026-09-23',
    readTime: '9 min',
    relatedService: { href: '/tjenester/seo' },
    image: { src: '/blog/lokal-seo-bergen-guide-2025.png', alt: 'Illustrasjon av lokal søkemotoroptimalisering og Google-rangering' },
    content: `
Kort svar: **lokal SEO er det som får Bergen-bedriften din til å dukke opp når folk søker «din tjeneste + Bergen» – uten å betale per klikk.** Start med Google Business Profile, deretter nettside, anmeldelser og lokalt innhold. Hos [Frameflow](/tjenester/seo) starter løpende lokal SEO fra 4 500 kr/mnd.

## Hva er lokal SEO, og hvorfor er det viktig for Bergen-bedrifter?

Lokal SEO handler om å optimalisere din digitale tilstedeværelse slik at du dukker opp når folk i Bergen søker etter produkter eller tjenester du tilbyr. Når noen skriver «tannlege Bergen» eller «frisør Bergenhus» på Google, er det lokal SEO som bestemmer hvem som vises øverst.

For en Bergen-bedrift er dette gull verdt. Brukere som søker lokalt, har høy kjøpsintensjon – de leter aktivt etter noen å handle med akkurat nå.

## De viktigste elementene i lokal SEO

### 1. Google Business Profile

Dette er fundamentet for lokal SEO. Et komplett og oppdatert Google Business-profil øker sjansene dramatisk for å dukke opp i «Local Pack» – de tre bedriftene som vises øverst på Google med kart. Vil du gå i dybden, har jeg laget en egen [steg-for-steg-guide til Google Business Profile](/blogg/google-my-business-bergen-guide).

Slik optimaliserer du profilen din:

- Fyll ut alle felt: navn, adresse, telefon, åpningstider, nettsted
- Velg riktige kategorier – vær spesifikk
- Last opp profesjonelle bilder av lokalet, teamet og produktene
- Svar på alle anmeldelser – både positive og negative
- Legg inn Bergen-spesifikke søkeord i beskrivelsesteksten

### 2. NAP-konsistens: Navn, adresse og telefon

Google sammenligner informasjonen om bedriften din på tvers av alle nettsteder. Hvis adressen din er skrevet forskjellig på Finn, 1881, nettstedet ditt og Facebook, svekker det tilliten din hos Google.

Sjekk at du er konsekvent med bedriftsnavn, eksakt adresseformat og telefonnummer.

### 3. Lokale søkeord på nettsiden din

Integrer Bergen-spesifikke søkeord naturlig i innholdet på nettstedet ditt. Nevn bydeler som Bergenhus, Fana, Åsane, Fyllingsdalen og Laksevåg der det er relevant.

### 4. Lokal innholdsstrategi

Google belønner nettsted som publiserer relevant, lokalt innhold. Start en blogg der du skriver om hendelser og nyheter i Bergen som er relevante for bransjen din.

### 5. Tilbakekoblinger fra lokale nettsteder

Lenker fra andre Bergen-nettsteder forteller Google at du er en etablert aktør lokalt. Bergen Næringsråd, Bergens Tidende og lokale samarbeidspartnere er gode kilder.

### 6. Mobiloptimalisering og hastighet

Over 70 % av lokale søk skjer på mobil. Test siden din med PageSpeed Insights og sørg for en score over 80 på mobil. En [profesjonelt designet nettside optimalisert for mobil](/tjenester/webdesign) er fundamentet for god lokal SEO.

## Vanlige SEO-feil Bergen-bedrifter gjør

Mange bedrifter har metabeskrivelser uten å nevne Bergen – en enorm bortkastet mulighet. Ignorerte anmeldelser og inaktive Google-profiler er de to andre klassikerne.

## Resultater du kan forvente

Lokal SEO er en investering. Med konsekvent innsats kan du forvente synlig forbedring innen 3–6 måneder, og etablert lokal autoritet innen et år.

Har du spørsmål om lokal SEO for din Bergen-bedrift? Ta gjerne kontakt med meg for en gratis gjennomgang. Vurderer du å sette bort jobben i stedet, se hva et [SEO-byrå i Bergen](/tjenester/seo) koster og hva du bør kreve før du bestemmer deg.
    `.trim(),
  },
  {
    slug: 'webdesign-bergen-nettside-som-konverterer',
    title: 'Konverteringsoptimalisering i Bergen: 6 elementer som gjør nettsiden din til en salgsmaskin',
    excerpt: 'En vakker nettside er ikke nok – den må konvertere. Se de 6 elementene som skiller en nettside som selger fra en som bare ser bra ut, for Bergen-bedrifter.',
    category: 'Webdesign',
    date: '5. mars 2026',
    updatedAt: '2026-03-05',
    readTime: '7 min',
    metaTitle: 'Nettside som konverterer: 6 elementer for Bergen-bedrifter',
    relatedService: { href: '/tjenester/webdesign' },
    image: { src: '/blog/webdesign-bergen-nettside-som-konverterer.png', alt: 'Illustrasjon av konverteringsoptimalisert nettsidedesign med tydelige call-to-action-elementer' },
    content: `
## Hvorfor de fleste nettsider ikke konverterer

Du har betalt for en nettside, og den ser fin ut. Men telefonen ringer ikke. Skjemaet får ingen innmeldinger. Trafikken er der – men ingenting skjer.

Dette er den vanligste frustrasjonen jeg hører fra Bergen-bedrifter. Problemet er sjelden at nettsiden er stygg. Problemet er at den er designet for å se bra ut, ikke for å selge.

## De 6 elementene som gjør en nettside til en salgsmaskin

### 1. Tydelig verditilbud på toppen av siden

Innen 5 sekunder skal en besøkende forstå hva du tilbyr, for hvem, og hvorfor de skal velge deg. «Velkommen til vår nettside» er ikke et verditilbud. «Profesjonell rørlegger i Bergen – på plass innen 2 timer» er det.

### 2. En klar call-to-action

Hva er den ene handlingen du vil at besøkende skal ta? Ring? Fylle ut skjema? Bestille time? Gjør den handlingen enkelt synlig og gjenta den strategisk. Bruk handlingsverb: «Book gratis samtale», «Få et uforpliktende tilbud».

### 3. Sosialt bevis

Bergen-folk stoler på anbefalinger. Inkluder kundeanmeldelser med fullt navn og bedrift, konkrete resultater med tall, og logoer fra kunder folk kjenner igjen.

### 4. Hastighet

53 % av mobile brukere forlater en side som bruker mer enn 3 sekunder å laste. Test siden din på Google PageSpeed Insights og sørg for en score over 80 på mobil. Husk: sidehastighet er også en viktig [SEO-rangeringsfaktor](/tjenester/seo).

### 5. Mobildesign som prioritet

Over 60 % av trafikken til de fleste lokale bedriftsnettsteder kommer fra mobil. Design for mobil først.

### 6. Lokal tillit

For Bergen-bedrifter: vis at dere er lokale. Inkluder adressen tydelig på siden, bilder fra Bergen, og omtale av lokale referanser.

## Hva en nettside bør koste i Bergen

Ferdigmaler: 5 000–15 000 kr. Frilanser: 15 000–50 000 kr. Lokalt byrå: 30 000–120 000 kr.

Min anbefaling: ikke se på nettside som en kostnad, men som en investering. En nettside som genererer én ekstra kunde i måneden er raskt nedbetalt. Jeg har samlet [prisene i Bergen og et enkelt regnestykke for når nettsiden er nedbetalt](/blogg/nettside-pris-bergen) i en egen guide.

Er du klar for å oppgradere din [digitale tilstedeværelse i Bergen](/tjenester/webdesign)? Jeg tilbyr gratis konsultasjon der jeg ser på din nåværende nettside og gir konkrete forbedringsforslag.
    `.trim(),
  },
  {
    slug: 'google-my-business-bergen-guide',
    title: 'Google Business Profile for Bergen-bedrifter: Den komplette optimeringsguiden',
    excerpt: 'Google Business Profile er det kraftigste gratisverktøyet for lokal synlighet. Lær hvordan du setter det opp riktig og dominerer lokale søk i Bergen.',
    category: 'SEO',
    date: '28. februar 2026',
    updatedAt: '2026-02-28',
    readTime: '8 min',
    metaTitle: 'Google Business Profile Bergen: Komplett optimeringsguide',
    relatedService: { href: '/tjenester/seo' },
    image: { src: '/blog/google-my-business-bergen-guide.png', alt: 'Illustrasjon av en Google Business Profile-bedriftsprofil' },
    content: `
## Hva er Google Business Profile og hvorfor er det kritisk?

Google Business Profile er din gratis bedriftsprofil på Google – det som styrer hva som vises når noen søker på bedriften din. For en restaurant på Bryggen, en frisør i Sandviken eller et regnskapsbyrå på Mindemyren er Local Pack-plasseringen forretningskritisk. De tre første resultatene i Local Pack tar over 44 % av alle klikk.

## Steg-for-steg: Optimaliser GBP-profilen din

### Steg 1: Krev og verifiser profilen din

Søk etter bedriften din på Google Maps. Eksisterer profilen allerede? Mange Bergen-bedrifter har en Google-opprettet profil de ikke vet om. Gå til business.google.com og krev profilen.

### Steg 2: Fyll ut 100 % av profilens felt

Google belønner komplette profiler. Sørg for eksakt bedriftsnavn, riktig primærkategori og relevante sekundærkategorier, fullstendig adresse, åpningstider og en god beskrivelse med Bergen-spesifikke søkeord.

### Steg 3: Bilder som imponerer

GBP-profiler med bilder får 42 % flere forespørsler om veibeskrivelse. Last opp forsidebilde, logo, eksteriør- og interiørbilder, teambilder og produktbilder.

### Steg 4: Administrer anmeldelser aktivt

Svar på ALLE anmeldelser innen 48 timer. Bruk Bergen-spesifikke søkeord i svarene: «Takk for at du valgte oss for din [tjeneste] i Bergen!»

### Steg 5: Legg ut Google-innlegg regelmessig

Publiser minst én post i uken. Dette signaliserer aktivitet til Google og gir potensielle kunder ny informasjon.

### Steg 6: Q&A-seksjonen

Legg inn dine egne spørsmål og svar proaktivt om parkering, betaling og booking.

## Vanlige feil Bergen-bedrifter gjør

Inkonsekvens mellom GBP og nettstedet, ignorerte innsiktsdata, og glemte sekundærkategorier er de tre vanligste fellene.

GBP er bare én brikke i det større bildet – se hele min [guide til lokal SEO i Bergen](/blogg/lokal-seo-bergen-guide) for å forstå hvordan delene henger sammen. Ta gjerne kontakt med Frameflow for en gratis gjennomgang av din [Google Business-profil og lokal SEO](/tjenester/seo). En solid [nettside i Bergen](/tjenester/webdesign) forsterker effekten av en optimalisert GBP-profil betraktelig.
    `.trim(),
  },
  {
    slug: 'nettside-pris-bergen',
    title: 'Hva koster en nettside i Bergen? Priser for 2027',
    excerpt: 'Hva du bør betale for en ny nettside, hva den koster å ha etterpå, og et enkelt regnestykke som viser når den har betalt seg selv.',
    category: 'Webdesign',
    date: '20. februar 2026',
    updatedAt: '2026-12-30',
    readTime: '7 min',
    metaTitle: 'Hva koster en nettside i Bergen? Priser for 2027',
    relatedService: { href: '/tjenester/webdesign' },
    image: { src: '/blog/nettside-pris-bergen.png', alt: 'Illustrasjon av prisoversikt og nettsideelementer for bedriftsnettsider' },
    content: `
Kort svar: **en bedriftsnettside i Bergen koster som regel fra 15 000 kr for en enkel løsning og 35 000–120 000 kr for en større nettside fra et byrå.** Nettbutikker og mer kompliserte løsninger koster mer. Hos [Frameflow](/tjenester/webdesign) starter webdesign på 15 000 kr uten mva., til fast pris.

## Hva koster en nettside i Bergen?

| Løsning | Vanlig pris | Passer for |
|---|---|---|
| Gjør det selv, med mal | 0–⁠15 000 kr | Deg som har god tid og få krav |
| Frilanser | 15 000–⁠45 000 kr | En enkel nettside med få sider |
| Byrå | 35 000–⁠120 000 kr | Bedrifter som skal få kunder fra nettsiden |
| Nettbutikk eller spesialløsning | Fra 100 000 kr | Mange produkter, innlogging eller egne systemer |

Tallene er omtrentlige og gjelder markedet generelt. Hos meg starter en bedriftsnettside på 15 000 kr og en [nettbutikk i Shopify](/tjenester/shopify) på 20 000 kr, begge uten mva.

## Hva er det som gjør en nettside dyrere?

- **Antall sider.** Fem sider tar kortere tid enn tjue.
- **Designet.** En mal er billigere enn noe som er tegnet for deg.
- **Funksjoner.** Booking, betaling, innlogging og flere språk tar tid å bygge.
- **Innholdet.** Har du tekst og bilder klare, sparer du penger. Må noen skrive og fotografere, må det med i prisen.
- **SEO.** Spør om det er inkludert. En nettside som ingen finner, er dyr uansett hva den kostet.

## Hva koster det å ha en nettside?

Prisen for å lage nettsiden er ikke hele regnestykket. Spør alltid hva den koster etterpå:

- **Domene:** som regel noen hundrelapper i året for en .no-adresse.
- **Hosting eller plattform:** Webflow koster typisk 200–500 kr i måneden. Shopify starter på rundt 300 kr.
- **Vedlikehold:** alt fra null, hvis du gjør det selv, til en fast månedspris hos den som laget siden.

Sørg også for at domenet står i bedriftens navn, og at du får med deg alt hvis du bytter leverandør.

## Når har nettsiden betalt seg selv?

Du trenger bare to tall: hva nettsiden koster, og hva du sitter igjen med på en ny kunde.

La oss si at en håndverker betaler 45 000 kr for nettsiden og tjener 5 000 kr på en vanlig jobb etter at utgiftene er trukket fra. Da er nettsiden nedbetalt etter ni jobber. Kommer det én ny kunde i måneden fra Google, tar det ni måneder. Kommer det tre, tar det tre måneder.

Bruk det du tjener, ikke det kunden betaler. Ellers ser regnestykket mye bedre ut enn det er.

Går det ikke opp, bør du velge noe enklere. Har du allerede flere kunder enn du rekker over, trenger du kanskje ikke ny nettside i det hele tatt.

## Slik sammenligner du tilbud

To tilbud på en nettside kan inneholde helt forskjellige ting. Spør om dette før du velger:

- Hvor mange sider er med, og hvem skriver teksten?
- Er SEO inkludert, og hva betyr det i praksis?
- Kan jeg endre tekst og bilder selv?
- Hva skjer hvis jeg vil ha noe mer underveis?
- Hva koster nettsiden hver måned etter lansering?

I [guiden til å velge webbyrå i Bergen](/blogg/webbyraa-bergen-guide) finner du flere spørsmål. Har du en nettside fra før, bør du også lese hvordan du [bytter uten å miste plassen på Google](/blogg/ny-nettside-uten-a-miste-google).

## Vanlige spørsmål om pris på nettside

### Hva koster en enkel nettside for en liten bedrift?

Hos meg starter en bedriftsnettside på 15 000 kr uten mva. Du får en fast pris før jeg begynner, så du vet hva du skal betale.

### Er det billigere å bruke en frilanser enn et byrå?

Ofte, ja. En frilanser tar typisk 15 000–45 000 kr, mens et byrå gjerne ligger på 35 000–120 000 kr. Se på hva som er inkludert, og hvem som faktisk gjør jobben, før du sammenligner prisene.

### Kan jeg lage nettsiden gratis selv?

Du kan lage et utkast gratis. Vil du ha siden på din egen adresse, må du regne med å betale for domene og abonnement.

### Hvor lang tid tar det å lage en nettside?

Som regel 3–6 uker fra vi setter i gang. Det kommer an på hvor stor den er, og hvor raskt tekst og bilder er klare.

## Vil du vite hva din koster?

[Be om et tilbud](/tilbud) og fortell kort hva du trenger, så får du en fast pris innen 24 timer. Er du usikker på om du trenger noe nytt, kan du først [sjekke nettsiden din gratis](/nettsidesjekk).
    `.trim(),
  },
  {
    slug: 'sosiale-medier-strategi-bergen-bedrifter',
    title: 'Sosiale medier for Bergen-bedrifter: Strategien som faktisk gir resultater',
    excerpt: 'Å poste tilfeldig på Instagram holder ikke lenger. Lær den sosiale medier-strategien som fungerer for lokale bedrifter i Bergen – med konkrete eksempler.',
    category: 'Sosiale medier',
    date: '12. februar 2026',
    updatedAt: '2026-02-12',
    readTime: '8 min',
    metaTitle: 'Sosiale medier Bergen: Strategi som faktisk gir resultater',
    relatedService: { href: '/tjenester/sosiale-medier' },
    image: { src: '/blog/sosiale-medier-strategi-bergen-bedrifter.png', alt: 'Illustrasjon av et sosiale medier-innlegg med engasjement, en sjekkliste og en vekstkurve' },
    content: `
## Virkeligheten om sosiale medier for lokale bedrifter

De fleste Bergen-bedrifter bruker sosiale medier feil. De poster sporadisk, uten strategi, og måler suksess i likes fremfor faktiske forespørsler. Godt nytt: med riktig tilnærming kan sosiale medier bli din mest kostnadseffektive markedsføringskanal.

## Hvilke plattformer bør Bergen-bedrifter prioritere?

### Instagram

Best for restauranter, kafeer, frisører, interiørbutikker og alle bransjer med visuelt appell. Bergen er en vakker by – og Instagram elsker vakre byer. Bruk hashtags som #Bergen, #BergenCity, #BergenNorway og bydel-tags. Lokale hashtags har langt høyere engasjement per post enn generelle.

### Facebook

Best for B2B-bedrifter, eiendom, håndverkere og bedrifter som henvender seg til 35+-segmentet. Facebook-grupper som «Bergen Næringsliv» er gull for lokal synlighet.

### TikTok

Vokser raskt i Bergen-markedet. En viral video kan gi tusenvis av visninger fra lokale brukere – organisk og gratis.

### LinkedIn

Best for B2B, konsulenter og alle som henvender seg til næringsliv og bedrifter.

## Innholdsstrategi som faktisk fungerer

80 % av innholdet skal gi verdi til følgerne. 20 % kan handle om deg og dine tilbud. Konsistens slår perfeksjon – det er bedre å poste tre ganger i uken konsekvent enn ti ganger én uke og ingenting de neste tre.

For Bergen-bedrifter: gjør det lokalt. Nevn Bergen, vis Bergen, tagg Bergen. Samarbeid med andre Bergen-bedrifter og tagg hverandre.

## Slik måler du resultater

Mål nettstedtrafikk fra sosiale medier, direkte meldinger og forespørsler, rekkevidde til Bergen-folk, og lenkeklikk til booking eller kontakt.

Ønsker du å overlate det til profesjonelle? Frameflow tilbyr [skreddersydde pakker for sosiale medier](/tjenester/sosiale-medier) til Bergen-bedrifter. For best effekt: kombiner sosiale medier med en sterk [merkevare og visuell identitet](/tjenester/branding) som gjør innholdet ditt umiskjennelig.
    `.trim(),
  },
  {
    slug: 'branding-bergen-bygg-merkevare-som-skiller-seg-ut',
    title: 'Branding i Bergen: Slik bygger du en merkevare som folk husker – og velger',
    excerpt: 'Sterk merkevarebygging er ikke forbeholdt storbyene. Se hvordan Bergen-bedrifter kan bygge en distinkt identitet som skiller dem ut i et lokalt marked.',
    category: 'Branding',
    date: '5. februar 2026',
    updatedAt: '2026-02-05',
    readTime: '7 min',
    metaTitle: 'Branding i Bergen: Bygg en merkevare som folk husker',
    relatedService: { href: '/tjenester/branding' },
    image: { src: '/blog/branding-bergen-bygg-merkevare-som-skiller-seg-ut.png', alt: 'Illustrasjon av logodesign, fargepalett og merkevareelementer' },
    content: `
## Hva er egentlig branding?

Branding er ikke bare en fin logo. Det er summen av alle inntrykk folk har av bedriften din: hvordan dere ser ut, snakker, oppfører dere og behandler kundene.

For en Bergen-bedrift betyr sterk branding at når noen tenker «jeg trenger en [din tjeneste]», er det din bedrift som dukker opp i hodet deres.

## Merkevarebygging i Bergen: Hva som fungerer lokalt

Bergen har en sterk lokal kultur og stolthet. Bedrifter som omfavner dette vinner i markedet. Spør deg selv: hva er det bergenske ved din bedrift? Lokal forankring, kjennskap til markedet, lokale leverandører – alt dette er verdifulle differensiatorer.

Sterk branding betyr at kunden opplever det samme inntrykket enten de ser annonsen din på Instagram, besøker nettsiden, åpner pakken eller møter deg personlig.

## De fem elementene i en profesjonell visuell identitet

### 1. Logo

En god logo er skalerbar, tidløs, distinkt og fleksibel. Ser like bra ut på visittkort som på vegg-skilt.

### 2. Fargepalett

For Bergen: blå og grønn toner assosieres med hav og fjell. Varm gull signaliserer tradisjoner og håndverk. Velg 2–3 primærfarger og hold deg til dem konsekvent.

### 3. Typografi

Skrifttyper sier mye om personligheten til en merkevare. En advokatfirma i Bergen bør ikke bruke samme skrifttype som en trendy kafe i Nygårdsparken.

### 4. Tone of voice

Hvordan snakker dere? Formelt? Uformelt? Direkte? Bestem dette og vær konsekvent i alle kanaler.

### 5. Bildestil

Et konsistent bildespråk forsterker merkevareopplevelsen på tvers av alle flater.

## Hva koster profesjonell branding i Bergen?

Logodesign: 5 000–20 000 kr. Komplett visuell identitet: 20 000–60 000 kr. Full branding inkl. strategi: 50 000–150 000 kr.

Frameflow tilbyr [skreddersydd branding](/tjenester/branding) for Bergen-bedrifter – fra logodesign til komplett merkevareidentitet. En sterk merkevare trenger en nettside som gjenspeiler den – se min [webdesign-tjeneste i Bergen](/tjenester/webdesign).
    `.trim(),
  },
  {
    slug: 'foto-video-bedrifter-bergen',
    title: 'Profesjonell foto og video for Bergen-bedrifter: Hvorfor kvalitetsinnhold gir flere kunder',
    excerpt: 'Dårlige produktbilder og lavkvalitets-video koster deg kunder. Lær hvorfor Bergen-bedrifter som investerer i profesjonelt innhold vinner i markedet.',
    category: 'Foto og video',
    date: '25. januar 2026',
    updatedAt: '2026-01-25',
    readTime: '6 min',
    metaTitle: 'Bedriftsfoto og video Bergen: Slik vinner du med innhold',
    relatedService: { href: '/tjenester/foto-og-videografi' },
    image: { src: '/blog/foto-video-bedrifter-bergen.png', alt: 'Illustrasjon av profesjonelt foto- og videoinnhold for bedrifter' },
    content: `
## Bildet som koster deg kunder

Jeg ser det daglig: en Bergen-bedrift med et fantastisk produkt, fremstilt med kornete mobilbilder tatt i dårlig lys. Potensielle kunder danner seg et inntrykk på sekunder – og et uskarpt profilbilde sender ett signal: uprofesjonelt.

## Tallene lyver ikke

Innlegg med profesjonelle bilder får 6x mer engasjement på LinkedIn. Video på landingssider øker konverteringsraten med opptil 80 %. GBP-profiler med bilder får 42 % flere forespørsler om veibeskrivelse.

## Typer foto og video jeg produserer for Bergen-bedrifter

### Bedriftsfotografering

Portrettbilder av teamet, arbeidsmiljø-bilder og generelle profil-bilder for nettsider og sosiale medier.

### Produktfotografering

Produkter på hvit bakgrunn for netthandel, livsstilsbilder i kontekst og detaljbilder.

### Bedriftsfilm

Fortell historien om bedriften din på 60–90 sekunder. Perfekt for hjemmeside, LinkedIn og annonser.

### Sosiale medier-innhold

Konsistent innhold produsert i bulk – bilder og videoer for 1–3 måneders publisering på én produksjonsdag.

### Drone-fotografering

Bergen er utrolig vakker sett ovenfra. Drone-bilder gir et unikt perspektiv som løfter enhver Bergen-bedrifts presentasjon.

## Priser i Bergen

Halvdags bedriftsfotografering: 4 000–8 000 kr. Bedriftsfilm (60–90 sek): 12 000–30 000 kr. Månedlig innholdsproduksjon: 3 000–8 000 kr/mnd.

Bergen som kulisse er en av de uunngåelige fordelene med å drive bedrift her. Jeg utnytter Bryggen, fjellet og fjorden aktivt i min [foto- og videoproduksjon](/tjenester/foto-og-videografi). Godt visuelt innhold er fundamentet for effektive [sosiale medier](/tjenester/sosiale-medier) og profesjonelt presenterte nettsider.
    `.trim(),
  },
  {
    slug: 'bedriftsfotografering-pris-bergen',
    title: 'Bedriftsfotografering i Bergen: Hva koster det og hva bør du forvente?',
    excerpt: 'Vurderer du å leie inn en fotograf? En uavhengig prisguide til bedriftsfotografering i Bergen – hva de ulike typene koster og hva som påvirker prisen.',
    metaTitle: 'Hva koster bedriftsfotografering i Bergen? Prisguide',
    category: 'Foto og video',
    date: '13. august 2026',
    updatedAt: '2026-08-13',
    readTime: '7 min',
    relatedService: { href: '/tjenester/foto-og-videografi' },
    content: `
Vurderer du allerede å leie inn en fotograf? Se hva som inngår i [Frameflows tjeneste for foto og videografi](/tjenester/foto-og-videografi) og få et konkret pristilbud – eller fortsett å lese for en uavhengig oversikt over hva bedriftsfotografering faktisk koster i Bergen.

## Hva koster bedriftsfotografering i Bergen?

Prisen varierer mye med type oppdrag. Her er et realistisk bilde av hva du kan forvente:

| Type | Pris | Hva du får |
|---|---|---|
| Halvdags bedriftsfotografering | 4 000–8 000 kr | Portrett-, team- og lokalebilder til nettside og sosiale medier |
| Produktfotografering | 2 500–6 000 kr | Bilder på hvit bakgrunn og i kontekst for nettbutikk og annonser |
| Bedriftsfilm (60–90 sek) | 12 000–30 000 kr | Historiefortelling for hjemmeside, LinkedIn og annonser |
| Drone-fotografering | 2 000–4 000 kr | Tillegg til ordinær fotografering, unikt perspektiv over Bergen |
| Månedlig innholdsproduksjon | 3 000–8 000 kr/mnd | Løpende bilder og video til sosiale medier, produsert i bulk |

## Hva som påvirker prisen

- **Antall timer på location.** En times fotografering koster mindre enn en hel dag, men gir naturlig nok færre motiver å velge mellom.
- **Antall ferdigredigerte bilder.** De fleste fotografer priser etter hvor mange bilder som skal fargekorrigeres og leveres, ikke bare hvor mange som tas.
- **Lokasjon og reisetid.** Fotografering utenfor Bergen sentrum, eller på flere lokasjoner samme dag, påvirker prisen.
- **Bruksrettigheter.** Skal bildene brukes i betalte annonser eller kun organisk på sosiale medier og nettside? Utvidet bruksrett koster ofte noe mer.
- **Video vs. stillbilde.** Video krever mer tid til planlegging, opptak og redigering, og prises derfor høyere per time enn ren fotografering.

## Fotograf, byrå eller gjør det selv?

**Gjør det selv (mobilkamera):** Fungerer til raske oppdateringer på sosiale medier, men gir sjelden godt nok resultat til nettside, annonser eller Google Business Profile – bilder her er noe av det som påvirker førsteinntrykket mest.

**Frilansfotograf:** Ofte det rimeligste alternativet for et enkeltoppdrag. Kvaliteten varierer mer enn hos et byrå, så be alltid om å se tidligere arbeid som ligner ditt eget behov.

**Byrå som Frameflow:** Dyrere per time enn en frilanser, men du får en helhetlig leveranse – bildene tilpasses nettsiden og merkevaren din direkte, og kan kombineres med [sosiale medier-forvaltning](/tjenester/sosiale-medier) eller [webdesign](/tjenester/webdesign) i samme leveranse. Lønner seg mest når innholdet skal brukes på tvers av flere kanaler.

## Slik forbereder du en vellykket fotoseanse

1. **Lag en motivliste på forhånd.** Hvilke rom, produkter eller ansatte skal med? En tydelig liste sparer tid og penger på selve dagen.
2. **Rydd og planlegg lyssetting.** Fotografen kan tilføre lys, men et ryddig og godt naturlig belyst lokale gir bedre resultater raskere.
3. **Avklar bruksområde før du bestiller.** Fortell om bildene skal brukes i annonser, på nettsiden eller kun sosiale medier – det påvirker hvilken oppløsning og hvilket format som trengs.
4. **Sett av mer tid enn du tror du trenger.** De fleste oppdrag tar litt lengre tid enn planlagt når man også skal fange spontane, autentiske øyeblikk.

## Ofte stilte spørsmål

### Hva koster bedriftsfotografering i Bergen?

En halvdags bedriftsfotografering koster typisk 4 000–8 000 kr. Bedriftsfilm ligger på 12 000–30 000 kr, mens løpende innholdsproduksjon til sosiale medier koster 3 000–8 000 kr/mnd. Prisen avhenger av antall timer, antall bilder som redigeres og bruksrettigheter.

### Bør jeg velge frilansfotograf eller et byrå?

En frilansfotograf er ofte billigst for et enkeltstående oppdrag. Et byrå koster mer per time, men leverer bilder tilpasset nettsiden og merkevaren din direkte, og kan kombinere fotografering med andre tjenester i én leveranse.

### Hvor lang tid tar det å få ferdige bilder?

De fleste leverer redigerte bilder innen 5–7 virkedager etter fotografering. Video tar normalt noe lengre tid på grunn av redigering og fargekorrigering.

### Trenger jeg nye bedriftsfoto hvert år?

Ikke nødvendigvis. Hovedbildene bør fornyes hvert 1–2 år, eller når teamet, lokalet eller produktutvalget endrer seg vesentlig. Innhold beregnet på sosiale medier bør derimot fornyes løpende.

### Kan jeg bruke de samme bildene i annonser og på sosiale medier?

Ja, så lenge bruksretten dere har avtalt dekker det. Avklar dette før fotograferingen, siden utvidet bruksrett i betalte annonser noen ganger prises høyere enn ren organisk bruk.

## Neste steg

Vil du vite mer om hvorfor kvalitetsinnhold faktisk gir flere kunder, ikke bare hvordan det prises? Min guide til [profesjonell foto og video for Bergen-bedrifter](/blogg/foto-video-bedrifter-bergen) går gjennom tallene bak. Klar til å bestille? Se min [foto- og videotjeneste](/tjenester/foto-og-videografi), eller [ta kontakt](/kontakt) for et konkret pristilbud tilpasset ditt behov.
    `.trim(),
  },
  {
    slug: 'digital-markedsforing-bergen-5-kanaler',
    title: 'Digital markedsføring i Bergen: De 5 viktigste kanalene for lokale bedrifter',
    excerpt: 'Med begrenset tid og budsjett må Bergen-bedrifter velge riktige markedsføringskanaler. Her er de fem som gir mest igjen for lokale Bergen-bedrifter.',
    category: 'Markedsføring',
    date: '15. januar 2026',
    updatedAt: '2026-01-15',
    readTime: '7 min',
    metaTitle: 'Digital markedsføring Bergen: De 5 viktigste kanalene',
    relatedService: { href: '/tjenester/sosiale-medier' },
    image: { src: '/blog/digital-markedsforing-bergen-5-kanaler-2025.png', alt: 'Illustrasjon av digitale markedsføringskanaler og kampanjeelementer' },
    content: `
## Ikke alle kanaler passer for alle Bergen-bedrifter

Det finnes dusinvis av digitale markedsføringskanaler. For en Bergen-bedrift med begrenset tid og budsjett er det avgjørende å velge riktig. Her er de fem kanalene som konsekvent gir best resultater for lokale Bergen-bedrifter.

## Kanal 1: Lokal SEO og Google Business Profile

Intet slår organisk trafikk fra Google for kostnadseffektivitet på lang sikt. Google Business Profile er gratis og gir umiddelbar lokal synlighet. Dette er fundamentet all annen digital markedsføring bør bygge på. Se hva som inngår i en profesjonell [SEO-pakke for Bergen-bedrifter](/tjenester/seo).

Hvem bør prioritere dette: Alle Bergen-bedrifter uten unntak.

## Kanal 2: Google Ads

Mens SEO tar tid, gir Google Ads umiddelbare resultater. Du betaler kun når noen klikker, og kan begrense visning til Bergen-postnumre og målrette mot folk som søker spesifikke tjenester akkurat nå.

Typisk budsjett i Bergen: 3 000–15 000 kr/mnd.

## Kanal 3: Instagram og Facebook

For Bergen-bedrifter med visuell appell er kombinasjonen ekstremt kraftig. Organiske innlegg bygger merkevare. Betalte annonser skalerer rekkevidden. Du kan målrette mot folk innenfor X kilometer fra adressen din.

## Kanal 4: E-postmarkedsføring

E-post har en gjennomsnittlig ROI på 3 600 %. De fleste Bergen-bedrifter samler ikke aktivt e-postadresser – noe som er en enorm tapt mulighet. Start enkelt: tilby verdi i bytte mot e-postadressen og send et nyhetsbrev månedlig.

## Kanal 5: Innholdsmarkedsføring og blogg

En blogg med SEO-optimaliserte artikler er en langsiktig maskin for gratis trafikk. En artikkel som rangerer på side 1 kan gi hundrevis av besøkende månedlig, år etter år, uten løpende annonsekostnader.

## Min anbefaling for Bergen-bedrifter

Start med å optimalisere Google Business Profile og nettsiden, bygg e-postliste og vær konsekvent på 1–2 sosiale plattformer, test Google Ads, og bygg bloggen gradvis med kvalitetsartikler.

Lurer du på hvor du bør starte for din spesifikke bedrift? Se mine [tjenester for digital markedsføring i Bergen](/tjenester) eller kontakt Frameflow for en gratis strategisamtale.
    `.trim(),
  },
  {
    slug: 'app-utvikling-pris-bergen',
    title: 'Hva koster apputvikling i Bergen? Komplett prisguide',
    excerpt: 'Prisen på en app varierer enormt – fra 45 000 kr for en MVP til 500 000+ for fullskala løsninger. Her er hva som påvirker prisen og hva du får for pengene.',
    category: 'Apputvikling',
    date: '8. mai 2026',
    updatedAt: '2026-05-08',
    readTime: '8 min',
    relatedService: { href: '/tjenester/app-utvikling' },
    image: { src: '/blog/app-utvikling-pris-bergen-2026.png', alt: 'Illustrasjon av mobilapp-utvikling med skjermelementer og grensesnitt' },
    content: `
## Hva koster en app i Bergen?

Det korte svaret: mellom 45 000 og 500 000+ kr, avhengig av hva du vil bygge. Det lange svaret krever at jeg ser på hva som faktisk driver prisen – og hva du bør forvente fra en seriøs leverandør.

Her er en realistisk prisoversikt for apputvikling i Bergen i 2026:

| Type løsning | Estimert pris |
|---|---|
| MVP / testversjon | 45 000 – 80 000 kr |
| Enkel mobilapp (iOS eller Android) | 80 000 – 150 000 kr |
| Mobilapp (iOS + Android) | 120 000 – 250 000 kr |
| Fullskala webapplikasjon | 150 000 – 400 000 kr |
| Kompleks plattform med integrasjoner | 300 000 – 800 000+ kr |

## Hva påvirker prisen på en app?

### 1. Antall funksjoner (scope)

Dette er den enkeltfaktoren som påvirker prisen mest. Hver funksjon krever design, utvikling, testing og vedlikehold. En app med brukerpålogging, betalingsintegrasjon, push-varslinger og admin-panel koster vesentlig mer enn én med én kjernefunksjon.

Tips: Start med én ting appen skal gjøre bedre enn noe annet. Det er MVP-filosofien, og den er akkurat like relevant i Bergen som i Silicon Valley.

### 2. iOS, Android eller begge?

Native apper (separat kodebase for iOS og Android) er dyrest, men gir best ytelse. Hybride rammeverk som React Native og Flutter lar deg bygge for begge plattformer fra én kodebase – og er derfor langt mer kostnadseffektive for de fleste Bergen-bedrifter.

Hos Frameflow bygger jeg i React Native og Flutter for mobilapper, og Next.js for webapplikasjoner. Valget avhenger av hva som gir best resultat for ditt prosjekt.

### 3. Backend og integrasjoner

Trenger appen din en server, database, eller integrasjon mot et tredjepartssystem (betalingsløsning, CRM, booking-system)? Hvert integrasjonspunkt legger til tid og kostnad. Enkel backend kan koste 20 000–50 000 kr i tillegg.

### 4. Design og UX

En gjennomarbeidet brukeropplevelse er ikke gratis – og det er heller ikke billig å rette opp i dårlig UX etter lansering. God UX-design utgjør typisk 20–30 % av totalbudsjettet.

### 5. Hvem utvikler?

Prisene varierer enormt mellom:

- **Lavkost-leverandører (Øst-Europa, Asia):** 20–50 USD/t. Kan fungere for enkle prosjekter, men kommunikasjonsutfordringer og revisjoner spiser fort opp innsparingene.
- **Norske frilansere:** 800–1 400 kr/t. Fleksibelt, men du koordinerer selv.
- **Norske byråer:** 1 000–1 800 kr/t. Full prosjektstyring, men dyrere overhead.
- **Frameflow:** Fast pris per prosjekt. Du vet hva du betaler fra dag én.

## MVP – din beste investering

En MVP (Minimum Viable Product) er en testversjon med kun kjernefunksjonene. Hos Frameflow leverer jeg en testbar MVP på 2–4 uker.

Fordelen? Du kan validere idéen med ekte brukere før du investerer 200 000 kr i full utvikling. Mange av Bergens mest vellykkede digitale produkter startet som en enkel MVP.

## Hva bør du be om i et tilbud?

Når du kontakter et apputviklingsbyrå i Bergen, bør tilbudet alltid inkludere:

- Fast pris (ikke timepris der sluttbeløpet er ukjent)
- Detaljert scope-beskrivelse
- Milepæler og leveransedatoer
- Hva som skjer etter lansering (support, vedlikehold)
- Hvem som eier koden (du bør alltid eie koden)

## Apputvikling i Bergen med Frameflow

Frameflow bygger skreddersydde apper for Bergen-bedrifter. Jeg gir alltid fast pris, starter med MVP, og leverer kode du eier. Priser fra 45 000 kr.

Les mer om min [apputvikling i Bergen](/tjenester/app-utvikling), eller ta kontakt for en gratis samtale om prosjektet ditt – du får et konkret prisestimat innen 24 timer. Mange app-prosjekter starter med et [nettsted som konverterer](/tjenester/webdesign) – jeg tilbyr begge deler under ett tak.
    `.trim(),
  },
  {
    slug: 'logo-design-bergen',
    title: 'Logo design i Bergen: Hva koster det og hva bør du forvente?',
    excerpt: 'Kjøperguide for Bergen-bedrifter: hva koster logodesign, hva bør leveransen inkludere, og hvilke spørsmål du MÅ stille designeren din.',
    category: 'Branding',
    date: '8. mai 2026',
    updatedAt: '2026-05-08',
    readTime: '6 min',
    relatedService: { href: '/tjenester/branding' },
    image: { src: '/blog/logo-design-bergen.png', alt: 'Illustrasjon av ulike logoalternativer og en prisoversikt for logodesign' },
    content: `
## Hva koster logo design i Bergen?

Logo design i Bergen varierer i pris fra noen hundre kroner (Fiverr) til 50 000+ kr for store merkevareprosjekter. Her er hva du realistisk sett kan forvente på ulike prisnivåer:

| Tjenestenivå | Pris | Hva du får |
|---|---|---|
| Billige plattformer (Fiverr etc.) | 500 – 3 000 kr | Generiske maler, ingen strategi, begrenset støtte |
| Frilanser | 5 000 – 15 000 kr | Tilpasset design, men varierende kvalitet |
| Bergen-byrå (basis) | 8 000 – 20 000 kr | Profesjonell prosess, brand guidelines, alle filformater |
| Bergen-byrå (fullservice) | 20 000 – 50 000+ kr | Komplett merkevarebygging, strategi og identitetssystem |

Hos Frameflow starter logodesign fra 8 000 kr eks. mva. og inkluderer alltid full leveranse i alle nødvendige formater.

## Hva bør en profesjonell logo inkludere?

Når du bestiller logo design fra en seriøs grafisk designer eller et byrå i Bergen, skal du alltid få:

### Logovariasjoner
- Horisontal og vertikal variant
- Med og uten bildetekst/tagline
- Lys og mørk versjon (for bruk på mørk bakgrunn)

### Filformater
- **SVG og AI:** Vektorfiler – skalerer uten kvalitetstap til enhver størrelse
- **PDF:** For trykkeri
- **PNG med transparent bakgrunn:** For nett og sosiale medier
- **JPG:** For enkel bruk

Hvis en designer ikke leverer SVG-filer, er det et rødt flagg.

### Brand guidelines
Et minimum av retningslinjer som viser:
- Godkjente farger med HEX, RGB og CMYK-koder
- Typografi (hvilke fonter som hører til merkevaren)
- Soner og mellomrom rundt logoen
- Hva du ikke skal gjøre med logoen

## Hva er forskjellen på logodesign og branding?

**Logo** er ett element – selve tegnet eller ordmerket.

**Branding** er helheten: logo, farger, typografi, tone of voice, visittkort, sosiale medier-maler, og retningslinjene som holder alt konsistent. En logo uten et system rundt seg mangler kraft.

For Bergen-bedrifter som nettopp har startet, er en god logo med basis brand guidelines det viktigste første steget. Etter hvert kan systemet bygges ut.

## Slik velger du riktig grafisk designer i Bergen

### Sjekk porteføljen
Se etter arbeid som ligner på din bransje og stil. Ber du om en logo for en tannlegeklinikk i Bergen, bør designeren ha erfaring med profesjonelle, tillitvekkende merkevarer.

### Spør om prosessen
En god designer starter alltid med spørsmål om bedriften din – hvem du er, hvem målgruppen er, og hva du vil formidle. Designere som hopper rett til skisser uten å forstå merkevaren, leverer sjelden det du trenger.

### Be om fast pris
Unngå timesprising på logodesign. Du vil vite hva du betaler før prosjektet starter.

### Sjekk hvem som eier filene
Du skal alltid eie alle logofiler og opphavsretten etter levering. Be om dette skriftlig.

## Grafisk designer Bergen – frilanser eller byrå?

**Frilanser:** Rimeligere, men varierende tilgjengelighet og support. Bra for enkle logoer uten behov for helhetlig identitet.

**Byrå (som Frameflow):** Mer komplett leveranse, langsiktig relasjon, kan hjelpe med alt fra logo til nettside og sosiale medier-maler i ett løp.

## Klar til å bestille logo i Bergen?

Nå vet du hva du bør se etter, hva du bør betale, og spørsmålene du skal stille. Neste steg er å finne riktig leverandør for deg.

Se hva [Frameflow tilbyr innen branding og logodesign](/tjenester/branding) – eller [ta kontakt](/kontakt) for å høre om jeg passer for prosjektet ditt. Etter at logoen er på plass, er neste steg gjerne en [profesjonell nettside i Bergen](/tjenester/webdesign) som presenterer merkevaren din korrekt.
    `.trim(),
  },
  {
    slug: 'usynlig-for-chatgpt-bergen',
    title: 'Er bedriften din usynlig for ChatGPT? 6 tegn du bør sjekke',
    excerpt: 'Flere og flere søker med ChatGPT og Perplexity i stedet for Google. Her er seks tegn på at bedriften din er usynlig for AI-søk – og hvordan du sjekker det selv.',
    metaTitle: 'Usynlig for ChatGPT? 6 tegn du bør sjekke i Bergen',
    category: 'AI SEO',
    date: '8. september 2026',
    updatedAt: '2026-09-08',
    readTime: '7 min',
    relatedService: { href: '/tjenester/ai-seo' },
    image: { src: '/blog/ai-automasjon-oppgaver-bergen.png', alt: 'Illustrasjon av en digital arbeidsflyt og en sjekkliste med fem punkter' },
    content: `
Vil du vite nøyaktig hva som skal til for at ChatGPT og Google AI Overviews anbefaler bedriften din? Se hva som inngår i [Frameflows AI SEO-tjeneste](/tjenester/ai-seo) – eller fortsett å lese for seks konkrete tegn du kan sjekke selv, helt gratis, i løpet av fem minutter.

## Test det selv: Spør ChatGPT om bedriften din

Før du leser videre, gjør denne testen. Åpne ChatGPT, Perplexity eller Google og spør noe en potensiell kunde faktisk ville spurt – for eksempel «beste [din bransje] i Bergen» eller «anbefal en [din tjeneste] i [din bydel]». Dukker bedriften din opp? Blir den beskrevet riktig? Nevnes konkurrentene dine i stedet?

Svarer du «nei», «vet ikke» eller «konkurrentene mine, ikke meg» på noen av spørsmålene, er du ikke alene – de aller fleste lokale bedrifter er usynlige for AI-søk i dag, rett og slett fordi nettsiden deres aldri er bygget for å bli forstått av en språkmodell.

## 6 tegn på at bedriften din er usynlig for AI-søk

### 1. Ingen strukturert data (schema markup)

Sjekk nettsiden din med [Google Rich Results Test](https://search.google.com/test/rich-results). Får du ingen treff, mangler nettsiden strukturert data – den maskinlesbare beskrivelsen AI-systemer bruker for å forstå hvem dere er og hva dere tilbyr, i stedet for å måtte tolke det fra løs tekst.

### 2. Inkonsekvent navn, adresse og telefon (NAP)

Søk opp bedriftsnavnet ditt sammen med «Bergen». Står navnet, adressen og telefonnummeret skrevet identisk på nettsiden, Google Business Profile, Facebook og eventuelle bransjekataloger? Selv små avvik – «AS» ett sted og ikke et annet, gammel adresse i en gammel oppføring – gjør det vanskeligere for AI-systemer å slå sammen informasjonen til én sikker entitet.

### 3. Ingen tydelige svar på vanlige spørsmål

AI-genererte svar er bygget av konkrete spørsmål-og-svar-par. Har nettsiden din en FAQ-seksjon som faktisk svarer på det kundene lurer på – pris, leveringstid, hvordan dere jobber – eller er all informasjonen spredt utover lange avsnitt uten klare spørsmål å hente svaret fra?

### 4. Konkurrentene dukker opp i AI-svar, men ikke du

Gjorde testen øverst i artikkelen at en konkurrent ble anbefalt i stedet for deg? Det er som regel ikke tilfeldig – konkurrenten har trolig sterkere entitetssignaler, mer strukturert innhold eller flere troverdige kilder som nevner dem, ikke nødvendigvis et bedre produkt.

### 5. Nettsiden mangler en tydelig «om oss»-side med reell informasjon

AI-systemer leter etter en tydelig beskrivelse av hvem dere er: grunnlagt når, av hvem, hvilken erfaring, hvilket område dere dekker. En tynn «om oss»-side med kun en logo og noen få setninger gir lite å bygge en sikker anbefaling på.

### 6. Ingen omtaler eller eksterne kilder nevner bedriften

Har dere Google-anmeldelser? Er dere nevnt i lokale nyheter, bransjenettverk eller samarbeidspartneres nettsider? AI-systemer vekter troverdighet ut fra hvor mange uavhengige kilder som bekrefter det samme om dere – null omtale andre steder enn deres egen nettside er et svakt signal.

## Hva gjør du med funnene?

Kjenner du deg igjen i ett eller to av tegnene, er det ofte nok å rette opp nettopp de tingene – strukturert data og NAP-konsistens kan for eksempel rettes uten en stor ombygging. Kjenner du deg igjen i tre eller flere, er det som regel et tegn på at nettsiden aldri har vært bygget med AI-synlighet i tankene, og en helhetlig gjennomgang lønner seg.

Hos Frameflow starter jeg alltid med akkurat denne kartleggingen – jeg sjekker hvordan ChatGPT, Perplexity og Google AI Overviews i dag omtaler (eller overser) bedriften din, før jeg bygger en plan for [AI SEO og Generative Engine Optimization](/tjenester/ai-seo). Det bygger videre på – og krever ikke at du dropper – klassisk [SEO](/tjenester/seo), som fortsatt er fundamentet AI-systemene henter mye av informasjonen sin fra.

## Ofte stilte spørsmål

### Hvordan sjekker jeg selv om ChatGPT kjenner til bedriften min?

Spør ChatGPT eller Perplexity et spørsmål en kunde faktisk ville stilt, som «beste [tjeneste] i Bergen». Dukker dere opp, og er beskrivelsen riktig? Det er den raskeste og mest direkte testen, og den er helt gratis å gjøre selv.

### Koster det noe å teste AI-synligheten sin?

Nei, å teste det selv koster ingenting – du trenger bare å stille de riktige spørsmålene i ChatGPT, Perplexity eller Google. Det som koster er arbeidet med å faktisk forbedre synligheten, dersom testen avdekker svakheter.

### Er strukturert data noe jeg kan sette opp selv, eller trenger jeg hjelp?

Enkel strukturert data kan settes opp selv med riktig verktøy og noe teknisk kompetanse. Skal det gjøres riktig på tvers av en hel nettside – med korrekte @id-referanser og entitetskoblinger – krever det som regel utviklerkompetanse for å unngå feil som gjør mer skade enn nytte.

### Hvor ofte bør jeg sjekke om bedriften min dukker opp i AI-svar?

Jeg anbefaler en enkel sjekk hver 1.–2. måned, siden AI-modellene oppdateres og endrer seg jevnlig. En grundigere gjennomgang, gjerne kombinert med klassiske SEO-tall fra Search Console, bør gjøres kvartalsvis.
    `.trim(),
  },
]

export const projects: Project[] = [
  {
    slug: 'bara-eiendom',
    title: 'Bara Eiendom',
    client: 'Bara Eiendom',
    description: 'Webdesign og SEO for eiendomsselskapet bak Kronstadparken i Bergen.',
    fullDescription:
      'Bara Eiendom utvikler, eier og forvalter næringseiendom i Bergen, med Kronstadparken som hjertet i porteføljen. Frameflow har stått for webdesign og SEO, og laget nettsiden i Webflow. Den samler ledige lokaler, eiendommer, fasiliteter og beliggenhet på ett sted, og lar bildene av byggene og menneskene der gjøre mye av jobben.',
    challenge: 'Nettsiden skal hjelpe bedrifter som leter etter lokaler, og samtidig vise livet i Kronstadparken til dem som allerede jobber der. Derfor ligger ledige lokaler og Kronstadparken fremst, med veien videre til areal, adresse og kontaktperson.',
    tags: ['Webdesign', 'SEO', 'Webflow'],
    location: 'Bergen, Norge',
    year: '2026',
    results: [
      'Ny nettside, designet og bygget i Webflow',
      'SEO som del av leveransen',
      'Ledige lokaler med bilder, areal og kontaktperson',
      'Eget søk som leter i alt innhold på siden',
      'Egne sider for eiendommer, fasiliteter og beliggenhet',
    ],
    image: {
      src: '/project-bara.webp',
      alt: 'Nettsiden til Bara Eiendom på skjerm og mobil, med et kontorbygg i Bergen og ledige lokaler',
    },
    seo: {
      titleNo: 'Bara Eiendom – webdesign og SEO | Frameflow',
      titleEn: 'Bara Eiendom – web design and SEO | Frameflow',
      descNo: 'Webdesign og SEO for Bara Eiendom i Bergen: ny nettside i Webflow med ledige lokaler i Kronstadparken og eget søk. Se prosjektet.',
      descEn: 'Web design and SEO for Bara Eiendom in Bergen: a new Webflow website with available premises in Kronstadparken and a custom search.',
      keywordsNo: ['Bara Eiendom', 'Kronstadparken', 'nettside eiendom', 'Webflow Bergen', 'Frameflow'],
      keywordsEn: ['Bara Eiendom', 'Kronstadparken', 'real estate website', 'Webflow Bergen', 'Frameflow'],
      ogImage: 'https://www.frameflow.no/og?title=Bara+Eiendom+%E2%80%93+Webdesign+og+SEO&label=Webdesign',
      schemaName: 'Bara Eiendom – Webdesign og SEO',
      schemaDescription: 'Webdesign og SEO for eiendomsselskapet Bara Eiendom i Bergen: nettside i Webflow med ledige lokaler og eget søk.',
      dateCreated: '2026',
      schemaKeywords: 'Web design, SEO, Webflow, eiendom, Bara Eiendom, Kronstadparken, Bergen',
      schemaLocation: 'Bergen, Norge',
    },
    faqs: [
      { q: 'Hvem er Bara Eiendom?', a: 'Bara Eiendom er et eiendomsselskap i Bergen som utvikler, eier og forvalter næringseiendom, med Kronstadparken som hjertet i porteføljen.' },
      { q: 'Hva har Frameflow laget for Bara Eiendom?', a: 'Frameflow har levert webdesign og SEO. Nettsiden er bygget i Webflow, med ledige lokaler, eiendommer og fasiliteter, og et eget søk som leter i alt innhold på siden.' },
      { q: 'Hvilken plattform er nettsiden bygget på?', a: 'Nettsiden er bygget på Webflow.' },
    ],
  },
  {
    slug: 'pawtraits',
    title: 'Pawtraits',
    client: 'Pawtraits',
    description: 'Nettside, nettbutikk og SEO for fotografen som tar portretter av kjæledyr over hele Nederland.',
    fullDescription:
      'Pawtraits fotograferer kjæledyr i dyrebutikker og hagesentre over hele Nederland. Frameflow har laget nettsiden og nettbutikken i Shopify, og stått for SEO. Kundene kan se hvor fotografen kommer neste gang, og bestille portrettet sitt på nytt med nummeret de fikk ved fotograferingen.',
    challenge: 'Nettsiden skal ta seg av det som skjer før og etter fotograferingen: vise hvor og når den neste er, og gjøre det enkelt å bestille bildet igjen etterpå.',
    tags: ['Webdesign', 'SEO', 'Nettbutikk', 'Shopify'],
    location: 'Nederland',
    year: '2026',
    results: [
      'Nettside og nettbutikk i Shopify',
      'SEO som del av leveransen',
      'Bestilling med fotonummer på produktsiden',
      'Portretter som digital fil, på plast, i ramme eller som løse bilder',
      'Agenda med kalender, steder og veibeskrivelse',
      'Egen side for butikker som vil ha en fotodag',
    ],
    image: {
      src: '/project-pawtraits.webp',
      alt: 'Nettsiden til Pawtraits på skjerm og mobil, med dyreportretter og kalender over fotodager',
    },
    seo: {
      titleNo: 'Pawtraits – nettbutikk i Shopify og SEO | Frameflow',
      titleEn: 'Pawtraits – Shopify store and SEO | Frameflow',
      descNo: 'Nettside, nettbutikk i Shopify og SEO for Pawtraits, som fotograferer kjæledyr over hele Nederland. Med agenda og bestilling på fotonummer.',
      descEn: 'Website, Shopify store and SEO for Pawtraits, a pet photographer working across the Netherlands. With a calendar and orders by photo number.',
      keywordsNo: ['Pawtraits', 'nettbutikk Shopify', 'nettside fotograf', 'nettbutikk Bergen', 'Frameflow'],
      keywordsEn: ['Pawtraits', 'Shopify store', 'photographer website', 'online store Bergen', 'Frameflow'],
      ogImage: 'https://www.frameflow.no/og?title=Pawtraits+%E2%80%93+Nettbutikk+i+Shopify&label=Nettbutikk',
      schemaName: 'Pawtraits – nettside, nettbutikk og SEO',
      schemaDescription: 'Nettside, nettbutikk i Shopify og SEO for kjæledyrfotografen Pawtraits i Nederland, med agenda og bestilling på fotonummer.',
      dateCreated: '2026',
      schemaKeywords: 'Web design, SEO, nettbutikk, Shopify, fotograf, kjæledyr, Pawtraits',
      schemaLocation: 'Nederland',
    },
    faqs: [
      { q: 'Hva er Pawtraits?', a: 'Pawtraits tar portretter av kjæledyr. De fotograferer i dyrebutikker og hagesentre over hele Nederland, og selger bildene som digitale filer, på plast, i ramme eller som løse bilder.' },
      { q: 'Hva har Frameflow laget for Pawtraits?', a: 'Frameflow har laget nettsiden og nettbutikken, med agenda over fotodager og bestilling med fotonummer. SEO var også en del av jobben.' },
      { q: 'Hvilken plattform er nettbutikken bygget på?', a: 'Nettbutikken er bygget på Shopify.' },
      { q: 'Lager Frameflow nettbutikker for norske bedrifter også?', a: 'Ja. Frameflow holder til i Bergen og lager nettbutikker for bedrifter i hele Norge og i utlandet.' },
    ],
  },
  {
    slug: 'betlehem',
    title: 'Betlehem, Bergens Indremisjon',
    client: 'Betlehem, Bergens Indremisjon',
    clientLogo: {
      src: '/betlehem-logo.svg',
      alt: 'Betlehem, Bergens Indremisjons logo',
    },
    description: 'Løpende nettsidevedlikehold og SEO-opprydning for Betlehem, Bergens Indremisjon sin Webflow-side.',
    fullDescription:
      'Frameflow tok over det løpende vedlikeholdet av nettsiden til Betlehem, Bergens Indremisjon – bygget på Webflow. Jeg holder kalender, arrangementer og innhold oppdatert, følger opp tekniske endringer fortløpende, og har gått gjennom nettsidens SEO-grunnlag som hadde svekket seg noe over tid.',
    challenge: 'Nettsiden hadde mistet noe av sin SEO-helse over tid – metadata, strukturert data og tekniske detaljer trengte en gjennomgang for at Betlehem skulle være synlige for de som søker etter fellesskap, arrangementer og trosinnhold i Bergen.',
    tags: ['Webflow', 'SEO', 'Vedlikehold'],
    location: 'Bergen, Norge',
    year: '2026',
    results: [
      'Fullstendig SEO-gjennomgang og opprydning av metadata',
      'Kontinuerlig oppdatert kalender og arrangementsinnhold',
      'Rask oppfølging av innholdsendringer på Webflow',
      'Stabil, sikker og oppdatert nettsideplattform',
    ],
    image: {
      src: '/project-betlehem.webp',
      alt: 'Nettsiden til Betlehem, Bergens Indremisjon på skjerm og mobil',
    },
    seo: {
      titleNo: 'Betlehem – Webflow-vedlikehold og SEO | Frameflow',
      titleEn: 'Betlehem – Webflow maintenance and SEO | Frameflow',
      descNo: 'Løpende Webflow-vedlikehold og SEO for Betlehem / Bergens Indremisjon. Levert av Frameflow i Bergen.',
      descEn: 'Ongoing Webflow maintenance and SEO for Betlehem / Bergens Indremisjon. Delivered by Frameflow in Bergen.',
      keywordsNo: ['Betlehem Bergens Indremisjon', 'Webflow vedlikehold', 'SEO Bergen', 'Frameflow'],
      keywordsEn: ['Betlehem Bergens Indremisjon', 'Webflow maintenance', 'SEO Bergen', 'Frameflow'],
      ogImage: 'https://www.frameflow.no/og?title=Betlehem+%E2%80%93+Webflow-vedlikehold+og+SEO&label=Webflow',
      schemaName: 'Betlehem, Bergens Indremisjon – Webflow-vedlikehold og SEO',
      schemaDescription: 'Løpende nettsidevedlikehold og SEO-forbedringer for Betlehem, Bergens Indremisjon på Webflow.',
      dateCreated: '2026',
      schemaKeywords: 'Webflow, SEO, vedlikehold, Betlehem, Bergens Indremisjon, Bergen',
      schemaLocation: 'Bergen, Norge',
    },
    faqs: [
      { q: 'Hva gjør Frameflow for Betlehem, Bergens Indremisjon?', a: 'Frameflow leverer løpende vedlikehold av nettsiden til Betlehem, Bergens Indremisjon, som er bygget på Webflow. Dette inkluderer innholdsoppdateringer, tekniske endringer og SEO-forbedringer.' },
      { q: 'Hvilken plattform er nettsiden bygget på?', a: 'Nettsiden til Betlehem er bygget på Webflow. Frameflow tilbyr vedlikehold og videreutvikling for bedrifter og organisasjoner som allerede har en Webflow-side.' },
      { q: 'Hva innebar SEO-arbeidet for Betlehem?', a: 'Frameflow gikk gjennom nettsidens tekniske SEO-grunnlag – metadata, strukturert data og innholdsstruktur – for å styrke synligheten i søkemotorer.' },
      { q: 'Hvor holder Betlehem, Bergens Indremisjon til?', a: 'Betlehem, Bergens Indremisjon holder til i Bergen, og er en del av Indremisjonsforbundet.' },
    ],
  },
  {
    slug: 'h-orbit',
    title: 'h-orbit',
    client: 'h-orbit',
    clientLogo: {
      src: '/h-orbit-logo.png',
      alt: 'h-orbit-logo',
    },
    description: 'Musikkplattform for artister – dele musikk, samarbeid og arrangementer',
    fullDescription:
      'h-orbit er en musikkplattform designet for spirende artister. Jeg bygde en intuitiv app hvor musikere kan dele musikken sin, finne samarbeidsmuligheter med andre artister, oppdage arrangementer og musikkrelaterte muligheter – alt på ett sted.',
    challenge: 'Unge musikere manglet en sentralisert plass for å dele musikken sin, finne samarbeid og oppdage relevante arrangementer. De måtte bruke flere plattformer (SoundCloud, Instagram, e-post) og mistet ofte muligheter.',
    tags: ['Apputvikling', 'Branding'],
    location: 'Amsterdam, Nederland',
    year: '2026',
    results: [
      'Artistprofiler med egen musikk',
      'Søk etter artister på sted og sjanger',
      'Arrangementer, radio og podkaster på samme sted',
      'Egen visuell identitet, på mobil og skjerm',
    ],
    image: {
      src: '/project-h-orbit.webp',
      alt: 'h-orbit på skjerm og mobil, med forsiden og ny musikk',
    },
    seo: {
      titleNo: 'h-orbit – Musikkplattform for artister | Frameflow',
      titleEn: 'h-orbit – Music platform for artists | Frameflow',
      descNo: 'Frameflow bygde h-orbit, en musikkplattform for artister i startfasen: del musikk, finn samarbeid og oppdag arrangementer. Se prosjektet.',
      descEn: 'Frameflow built h-orbit, a music platform for emerging artists: share music, find collaborators and discover events. See the project.',
      keywordsNo: ['h-orbit', 'musikkplattform', 'apputvikling Bergen', 'Frameflow'],
      keywordsEn: ['h-orbit', 'music platform app', 'app development Bergen', 'Frameflow'],
      ogImage: 'https://www.frameflow.no/og?title=h-orbit+%E2%80%93+Musikkplattform+for+artister&label=Apputvikling',
      schemaName: 'h-orbit – Musikkplattform for artister',
      schemaDescription: 'En musikkplattform som samler artister og fans på ett sted.',
      dateCreated: '2025',
      schemaKeywords: 'Apputvikling, Branding, React, Full-stack, musikk, artister',
      schemaLocation: 'Bergen, Norge',
    },
    faqs: [
      { q: 'Hva er h-orbit?', a: 'h-orbit er en musikkplattform for artister, bygget av Frameflow. Plattformen lar musikere dele musikken sin, finne samarbeidspartnere og oppdage arrangementer – alt på ett sted.' },
      { q: 'Hvilke tjenester leverte Frameflow til h-orbit?', a: 'Frameflow sto for apputvikling og branding av h-orbit, fra idé til lansert plattform.' },
      { q: 'Hva kan man gjøre på h-orbit?', a: 'Artister kan lage en profil og dele musikken sin. Lytterne kan finne artister etter sted og sjanger, høre radio og podkaster og se kommende arrangementer.' },
      { q: 'Hvor er h-orbit basert?', a: 'h-orbit er basert i Amsterdam, Nederland. Frameflow har base i Bergen, men jobber like gjerne med kunder i resten av Norge og internasjonalt.' },
    ],
  },
  {
    slug: 'sportsbytte',
    title: 'Sportsbytte',
    client: 'Sportsbytte',
    description: 'Webdesign og branding for norsk platform for kjøp, salg og bytte av brukt sportsutstyr',
    fullDescription:
      'Sportsbytte er en norsk plattform for kjøp, salg og bytte av brukt sportsutstyr. Plattformen trengte en moderne nettside og sterk visuell identitet som appellerte til sportsinteresserte nordmenn og forenklet prosessen med å finne og tilby utstyr.',
    challenge: 'Plattformen manglet en profesjonell digital tilstedeværelse som reflekterte ambisjonene til en nasjonal markedsplass. Den eksisterende løsningen var utdatert og konverterte dårlig – potensielle brukere fant ikke frem til tilbudene.',
    tags: ['Webdesign', 'Branding', 'SEO'],
    location: 'Norge',
    year: '2026',
    results: [
      'Moderne og konverteringsfokusert nettside lansert',
      'Tydelig visuell identitet og brand guidelines levert',
    ],
    image: {
      src: '/project-sportsbytte.webp',
      alt: 'Sportsbytte på skjerm og mobil, med oversikt over idrettsklubbene på markedsplassen',
    },
    seo: {
      titleNo: 'Sportsbytte – webdesign og branding | Frameflow',
      titleEn: 'Sportsbytte – web design and branding | Frameflow',
      descNo: 'Ny nettside og visuell identitet for Sportsbytte, plattformen for brukt sportsutstyr. Case fra Frameflow i Bergen.',
      descEn: 'New website and visual identity for Sportsbytte, Norway’s used sports marketplace. A Frameflow case from Bergen.',
      keywordsNo: ['Sportsbytte', 'sportsutstyr plattform', 'webdesign Norge', 'Frameflow'],
      keywordsEn: ['Sportsbytte', 'sports marketplace Norway', 'web design Norway', 'Frameflow'],
      ogImage: 'https://www.frameflow.no/og?title=Sportsbytte+%E2%80%93+Webdesign+og+branding&label=Webdesign',
      schemaName: 'Sportsbytte – Webdesign og branding for norsk bytteplatform',
      schemaDescription: 'Ny nettside og visuell identitet for Sportsbytte – plattformen for kjøp, salg og bytte av brukt sportsutstyr i Norge.',
      dateCreated: '2025',
      schemaKeywords: 'Web design, Branding, SEO, sportsbytte, brukt sportsutstyr, Norge',
      schemaLocation: 'Bergen, Norge',
    },
    faqs: [
      { q: 'Hva er Sportsbytte?', a: 'Sportsbytte er en norsk plattform for kjøp, salg og bytte av brukt sportsutstyr. Frameflow bygget en ny nettside og visuell identitet for plattformen.' },
      { q: 'Hvilke tjenester leverte Frameflow til Sportsbytte?', a: 'Frameflow leverte webdesign, branding og SEO for Sportsbytte – en komplett digital relansering av plattformen.' },
      { q: 'Hvilke resultater fikk Sportsbytte etter relanseringen?', a: 'Sportsbytte fikk en moderne, konverteringsfokusert nettside og en tydelig visuell identitet med brand guidelines.' },
      { q: 'Hvor er Sportsbytte basert?', a: 'Sportsbytte opererer i Norge. Frameflow er basert i Bergen og jobber med kunder i hele landet.' },
    ],
  },
]

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug)
}

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug)
}
