import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import Zaglavlje from '@/components/zum/Zaglavlje'
import Podnozje from '@/components/zum/Podnozje'
import Voznja, { type Smer } from '@/components/svetla/Voznja'
import Bilten from '@/components/svetla/Bilten'
import { bojaClanka } from '@/lib/blogPosts'

// P4-6 (2026-12-01): tekst po odobrenom nacrtu iz tekstovi.md (N-045). Bez Lighthouse
// kartica sa brojkama (sukob sa „brojku ne dajemo unapred"), INP umesto FID, sitemap i SEO
// podaci opisani kako zaista rade. Deo o Tepih Servisu Jevtić je namerno netaknut.
const OPIS =
  'Astro sajtovi: arhitektura ostrva i stranice bez JavaScript-a. Za koje sajtove je Astro najbolji izbor, a kada je Next.js prava odluka, iz naše prakse.'

// Isto kao članci iz P4-1 do P4-3: red do ~66 znakova (em, ne ch), naslovi sa
// text-balance, kratka reč ne ostaje sama u poslednjem redu.
const H2 = 'font-display font-naslov cl-h2 text-balance'
const P = 'leading-relaxed max-w-[36em] text-pretty'

export const metadata: Metadata = {
  title: { absolute: 'Astro sajtovi: kada su najbolji izbor, a kada nisu' },
  description: OPIS,
  alternates: {
    canonical: 'https://www.duckfamilyteam.online/blog/astro-sajtovi',
  },
  openGraph: {
    title: 'Astro sajtovi: kada su najbolji izbor, a kada nisu',
    description: OPIS,
    url: 'https://www.duckfamilyteam.online/blog/astro-sajtovi',
    type: 'article',
    publishedTime: '2026-05-09',
    modifiedTime: '2026-12-01',
    authors: ['Duck Family Team'],
    images: [
      {
        url: 'https://www.duckfamilyteam.online/img/blog/astro-sajtovi.png',
        width: 1200,
        height: 630,
        alt: 'Astro Sajtovi, Duck Family Team',
      },
    ],
  },
}

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: 'Astro sajt ili Next.js: kada šta izabrati?',
  description: OPIS,
  image: 'https://www.duckfamilyteam.online/img/blog/astro-sajtovi.png',
  datePublished: '2026-05-09',
  dateModified: '2026-12-01',
  wordCount: 1370,
  author: {
    '@type': 'Organization',
    name: 'Duck Family Team',
    url: 'https://www.duckfamilyteam.online',
  },
  publisher: {
    '@type': 'Organization',
    name: 'Duck Family Team',
    logo: {
      '@type': 'ImageObject',
      url: 'https://www.duckfamilyteam.online/img/logo-za-nasu-agenciju.png',
    },
  },
  mainEntityOfPage: {
    '@type': 'WebPage',
    '@id': 'https://www.duckfamilyteam.online/blog/astro-sajtovi',
  },
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Početna', item: 'https://www.duckfamilyteam.online' },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.duckfamilyteam.online/blog' },
    { '@type': 'ListItem', position: 3, name: 'Astro sajtovi', item: 'https://www.duckfamilyteam.online/blog/astro-sajtovi' },
  ],
}

/** Vrh, ceo tekst u jednoj tabli, pa prijava na mejl. */
const PUT: Smer[] = ['desno', 'desno']

export default function AstroSajtoviPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <Zaglavlje />
      <main id="glavni-sadrzaj" className="pod clanak">
        <Voznja put={PUT}>
        <article>
          <div className={`traka heroj cl-vrh b-${bojaClanka('astro-sajtovi')}`}>
          {/* Breadcrumb */}
          <nav className="mrvice cl-mrvice" aria-label="Breadcrumb">
            <Link href="/">Početna</Link>
            <span aria-hidden="true">/</span>
            <Link href="/blog">Blog</Link>
            <span aria-hidden="true">/</span>
            <span>Astro sajtovi</span>
          </nav>

          {/* Header */}
          <div className="cl-naslov">
            <p className="natpis">Izrada sajtova</p>
            <h1>
              Astro sajt ili Next.js: kada šta izabrati?
            </h1>
            <p className="cl-uvod">
              Arhitektura ostrva i stranice bez JavaScript-a. Evo za koje sajtove je Astro prava odluka, a za koje je Next.js bolji.
            </p>
            {/* Razdelnik "·" grupisan UZ sledecu stavku (ne sopstveni flex
                child): na uskom ekranu se lomi zajedno s njom, pa ne ostaje
                da visi sam na kraju reda (vizuelna provera, krug 7,
                ispravka 4b). */}
            {/* Autor u svom redu ispod 640 px, pa datum i vreme čitanja zajedno u jednom.
                Ranije je razdelnik „·" završavao ili počinjao red na telefonu
                (vizuelna provera, krugovi 10 i 12, ispravka 3d). */}
            <div className="cl-podaci">
              <span className="block sm:inline">Duck Family Team</span>
              <span className="hidden sm:inline"> · </span>
              <span className="block sm:inline whitespace-nowrap">
                <time dateTime="2026-05-09">9. maj 2026.</time> · 7 min čitanja
              </span>
              {/* Datum izmene, isto kao u P4-1 do P4-3. Isti datum je dateModified. */}
              <span className="block mt-1">
                Ažurirano <time dateTime="2026-12-01">1. decembra 2026.</time>
              </span>
            </div>
          </div>

          <Image
            src="/img/blog/astro-sajtovi.svg"
            unoptimized
            alt="Astro Sajtovi, Duck Family Team web development"
            width={1200}
            height={630}
            className="cl-slika"
            priority
          />
          </div>

          {/* Content */}
          <div className="tabla b-bela">
          <div className="cl-telo">

            <p className={P}>
              Pravimo sajtove u dve tehnologije, Astro i Next.js. Skoro svaki razgovor sa klijentom dođe do istog pitanja: koja je bolja. Nijedna. One rešavaju različite probleme, a pogrešan izbor se plaća ili brzinom sajta ili mesecima dodatnog posla. Ovaj tekst objašnjava gde je granica i kako da prepoznate{' '}
              <strong className="text-ink-text font-medium">na kojoj strani je vaš sajt</strong>.
            </p>

            {/* Šta je Astro */}
            <div className="space-y-4 md:space-y-6">
              <h2 className={H2}>
                Šta je zapravo Astro?
              </h2>
              <p className={P}>
                Astro polazi od jedne pretpostavke: <strong className="text-ink-text font-medium">većini stranica JavaScript u pregledaču uopšte ne treba</strong>. Tekst, slike, cenovnik, radno vreme, mapa. Sve je to HTML. Astro zato podrazumevano ne pošalje ni jednu liniju JS-a, pa ga vi dodajete samo tamo gde stvarno postoji interakcija.
              </p>
              <p className={P}>
                Next.js polazi od druge pretpostavke, i ima dobar razlog: da stranica jeste aplikacija. Zato u pregledač šalje React, pa dobijate stanje, rutiranje, forme koje reaguju bez osvežavanja i sve ostalo što aplikacija traži. Taj runtime nije trošak nego alat. Samo se plaća i kada vam ne treba.
              </p>
              <div className="okvir okvir-jak">
                <p className="text-ink-text m-0 max-w-[36em] text-pretty">
                  <strong className="ok-naslov mb-2">
                    Razlika u pristupu
                  </strong>
                  Astro počinje od nule JavaScript-a i vi ga dodajete kad zatreba. Next.js počinje od React aplikacije i vi je skraćujete. Oba stižu do brzog sajta. Pitanje je samo koliko posla ima između, a to zavisi od toga šta stranica radi.
                </p>
              </div>
            </div>

            {/* Island Architecture */}
            <div className="space-y-4 md:space-y-6">
              <h2 className={H2}>
                Island Architecture, kako Astro bira šta dobija JavaScript
              </h2>
              <p className={P}>
                Astro to radi kroz <strong className="text-ink-text font-medium">Island Architecture</strong>, arhitekturu ostrva. Princip je jednostavan:
              </p>
              <ul className="space-y-3 pl-6 list-none leading-relaxed max-w-[36em] text-pretty">
                <li className="flex items-start gap-3">
                  <span className="text-wine-text font-bold text-xl leading-none shrink-0 mt-1 w-5 text-center" aria-hidden="true">→</span>
                  <span>Stranica se sastoji od „ostrva“, interaktivnih komponenti</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-wine-text font-bold text-xl leading-none shrink-0 mt-1 w-5 text-center" aria-hidden="true">→</span>
                  <span>Sve ostalo (tekst, slike, navigacija) je statični HTML, bez JavaScript-a</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-wine-text font-bold text-xl leading-none shrink-0 mt-1 w-5 text-center" aria-hidden="true">→</span>
                  <span>Samo „ostrva“ dobijaju JavaScript, i to samo kada je potrebno</span>
                </li>
              </ul>
              <p className={P}>
                Rezultat je stranica koja u pregledač pošalje tačno onoliko JavaScript-a koliko na njoj ima ostrva. Na prezentacionom sajtu to je često nula. Koliko se to na kraju vidi u sekundama zavisi od sadržaja, slika, fontova i hostinga, pa <strong className="text-ink-text font-medium">brojku ne dajemo unapred</strong>, nego je izmerimo na vašem sajtu.
              </p>

              <div className="okvir okvir-jak">
                <p className="text-ink-text m-0 max-w-[36em] text-pretty">
                  <strong className="ok-naslov mb-2">
                    Primer iz prakse
                  </strong>
                  Zamislite sajt restorana. Skoro sve je statično: meni, adresa, radno vreme. Samo rezervacija treba JavaScript. Astro pošalje JS za tu jednu formu, a sve ostalo stigne kao gotov HTML. Da je ista stranica React aplikacija, pregledač bi morao da preuzme i pokrene framework samo da bi ispisao meni koji se ne menja.
                </p>
              </div>
            </div>

            {/* Lighthouse Score */}
            <div className="space-y-4 md:space-y-6">
              <h2 className={H2}>
                Lighthouse ocena, i šta ona zaista znači
              </h2>
              <p className={P}>
                Google Lighthouse meri sajt ocenama od 0 do 100 u četiri kategorije: performanse, pristupačnost, dobre prakse i SEO. Na sadržajnoj stranici Astro lako dolazi do visokih ocena, jer nema JavaScript-a koji bi odložio prikaz, ali tačan broj zavisi od slika, fontova i hostinga, pa ga merimo na vašem sajtu.
              </p>

              <p className={P}>
                Na sadržajnoj stranici Astro do visokih ocena stiže podrazumevano. Next.js do visokih ocena takođe stiže, ali se tamo na tome radi: šta ide na server, šta u pregledač, šta se učitava kasnije. Taj posao radimo i naplaćujemo kao deo izrade. Razlika nije u tome da li je moguće, nego koliko košta da bude tako.
              </p>
              <p className={P}>
                I jedna ograda, da se cifra ne čita pogrešno. Lighthouse meri jednu posetu u kontrolisanim uslovima, na simuliranom telefonu i simuliranoj mreži. Ono što Google koristi za rangiranje su podaci od stvarnih korisnika, a oni umeju da izgledaju drugačije. Zato ocenu gledamo kao alat za otkrivanje problema, ne kao rezultat sam po sebi.
              </p>
            </div>

            {/* Zašto Google voli Astro */}
            <div className="space-y-4 md:space-y-6">
              <h2 className={H2}>
                Core Web Vitals, gde se razlika zaista vidi
              </h2>
              <p className={P}>
                Google piše da sistemi za rangiranje koriste <strong className="text-ink-text font-medium">Core Web Vitals</strong>, ali da nijedan signal nije presudan. Mere se tri stvari:
              </p>
              <ul className="space-y-5 pl-6 list-none">
                <li className="flex items-start gap-3">
                  <span className="text-wine-text font-bold text-2xl leading-none">1.</span>
                  <div>
                    <strong className="text-ink-text font-medium">LCP (Largest Contentful Paint)</strong>
                    <p className="text-ink-muted text-base mt-1 max-w-[36em] text-pretty">Koliko brzo se pojavi najveći element na stranici. Google kao dobro računa sve do 2,5 sekunde. Kad u pregledaču nema JavaScript-a koji prvo mora da se preuzme i pokrene, ta granica se lakše drži.</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-wine-text font-bold text-2xl leading-none">2.</span>
                  <div>
                    <strong className="text-ink-text font-medium">INP (Interaction to Next Paint)</strong>
                    <p className="text-ink-muted text-base mt-1 max-w-[36em] text-pretty">Koliko sajt brzo odgovori na klik ili dodir. INP je 12. marta 2024. zamenio raniju metriku FID. Što manje JavaScript-a drži glavnu nit, to je odziv bolji. Na stranici bez ostrva nema šta da je zadrži.</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-wine-text font-bold text-2xl leading-none">3.</span>
                  <div>
                    <strong className="text-ink-text font-medium">CLS (Cumulative Layout Shift)</strong>
                    <p className="text-ink-muted text-base mt-1 max-w-[36em] text-pretty">Da li sadržaj skače dok se stranica učitava. Gotov HTML sa zadatim dimenzijama slika nema odakle da skoči. Isto važi i za Next.js kad se dimenzije postave, samo se tamo na to mora paziti.</p>
                  </div>
                </li>
              </ul>
              <div className="okvir okvir-jak">
                <p className="text-ink-text m-0 max-w-[36em] text-pretty">
                  <strong className="ok-naslov mb-2">
                    Direktna veza
                  </strong>
                  Google je potvrdio da Core Web Vitals ulaze u rangiranje. Oni nisu najvažniji faktor, ali su jedan od onih na koje stvarno možete da utičete. Astro na sadržajnim stranicama ulazi u to sa prednošću, jer najčešći izvor problema, JavaScript koji blokira glavnu nit, tamo prosto ne postoji.
                </p>
              </div>
            </div>

            {/* SEO Prednosti */}
            <div className="space-y-4 md:space-y-6">
              <h2 className={H2}>
                SEO koji dobijate bez dodatnog rada
              </h2>
              <p className={P}>
                Veći deo SEO osnove Astro daje podrazumevano, bez podešavanja. Next.js ima ekvivalent za svaku stavku sa ove liste, samo se neke uključuju ručno i neke zahtevaju odluku:
              </p>
              <ul className="space-y-4 pl-6 list-none leading-relaxed max-w-[36em] text-pretty">
                {[
                  {
                    title: 'Statički generisan HTML',
                    desc: 'Google bot odmah vidi kompletan sadržaj bez potrebe za JavaScript izvršavanjem. Nema čekanja na hydration.',
                  },
                  {
                    title: 'SEO podaci na jednom mestu',
                    desc: 'Naslov, opis, Open Graph i strukturisane podatke pišemo jednom u zajedničkom rasporedu stranice, pa ih dobija svaka stranica. Astro ih ne generiše sam.',
                  },
                  {
                    title: 'Optimizacija slika',
                    desc: 'Astro-⁠ova komponenta Image sama pravi WebP verziju slike, upisuje dimenzije i učitava sliku tek kad zatreba (lazy loading).',
                  },
                  {
                    title: 'Sitemap uz zvaničan dodatak',
                    desc: 'Uz dodatak @astrojs/sitemap Astro pravi sitemap.xml pri svakoj izradi. Sitemap se zatim prijavi u Search Console i navede u robots.txt; sam od sebe se Google-⁠u ne javlja.',
                  },
                  {
                    title: 'Core Web Vitals bez borbe',
                    desc: 'Bez JavaScript-a nema šta da odloži prikaz, pa se dobre vrednosti dobijaju same. U Next.js-u se do istog dolazi, ali uz rad.',
                  },
                ].map((item) => (
                  <li key={item.title} className="flex items-start gap-3">
                    <span className="text-wine-text font-bold text-xl leading-none shrink-0 mt-1 w-5 text-center" aria-hidden="true">✓</span>
                    <div>
                      <strong className="text-ink-text font-medium">{item.title}: </strong>
                      <span className="text-ink-muted">{item.desc}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Astro vs Next.js */}
            <div className="space-y-4 md:space-y-6">
              <h2 className={H2}>
                Astro vs Next.js, kada koristiti šta?
              </h2>
              <p className={P}>
                Oba su ozbiljna, oba koristimo, i nijedno nije rezervno rešenje. Razlikuju se po tome za koji tip projekta su pravljena. Zvezdice ispod su naša ocena iz prakse, ne merenje:
              </p>

              <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Poređenje Astro i Next.js">
                <table className="w-full text-sm rounded-2xl overflow-hidden border border-ink-border">
                  <thead>
                    <tr className="bg-ink-bg text-ink-text">
                      <th className="text-left p-4 font-medium font-display">Kriterijum</th>
                      <th className="text-center p-4 font-medium font-display text-wine-text">Astro</th>
                      <th className="text-center p-4 font-medium font-display text-ink-muted">Next.js</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-ink-border">
                    {[
                      { crit: 'Performanse', astro: '★★★★★', next: '★★★★' },
                      { crit: 'SEO', astro: '★★★★★', next: '★★★★★' },
                      { crit: 'Prezentacioni sajtovi', astro: '★★★★★', next: '★★★' },
                      { crit: 'E-commerce', astro: '★★★', next: '★★★★★' },
                      { crit: 'Blog / Sadržaj', astro: '★★★★★', next: '★★★★' },
                      { crit: 'Autentifikacija', astro: '★★★', next: '★★★★★' },
                      { crit: 'Baza podataka', astro: '★★', next: '★★★★★' },
                      { crit: 'JS u pregledaču, podrazumevano', astro: 'nula', next: 'React runtime' },
                    ].map((row, i) => (
                      <tr key={row.crit} className={i % 2 === 0 ? 'bg-ink-surface' : 'bg-ink-bg'}>
                        <td className="p-4 font-medium text-ink-text">{row.crit}</td>
                        <td className="p-4 text-center text-wine-text font-medium">{row.astro}</td>
                        <td className="p-4 text-center text-ink-muted font-medium">{row.next}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mt-6">
                <div className="bg-ink-bg rounded-2xl p-6 border border-wine">
                  <h3 className="font-display font-naslov text-wine-text mb-3 text-xl">Koristite Astro za</h3>
                  <ul className="space-y-2 text-sm text-ink-muted">
                    {['Prezentacioni sajtovi biznisa', 'Blogovi i informativni portali', 'Landing stranice', 'Lokalni biznisi (maksimalan SEO)', 'Portfolio sajtovi', 'Dokumentacija'].map(item => (
                      <li key={item} className="flex items-center gap-2">
                        <span className="text-wine-text">✓</span> {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-ink-bg rounded-2xl p-6 border border-ink-border">
                  <h3 className="font-display font-naslov text-ink-text mb-3 text-xl">Koristite Next.js za</h3>
                  <ul className="space-y-2 text-sm text-ink-muted">
                    {['E-commerce prodavnice', 'Aplikacije sa loginom', 'Dashboard-i i admin paneli', 'Sajtovi sa bazom podataka', 'Real-time funkcionalnosti', 'SaaS platforme'].map(item => (
                      <li key={item} className="flex items-center gap-2">
                        <span className="text-ink-muted">✓</span> {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Vercel */}
            <div className="space-y-4 md:space-y-6">
              <h2 className={H2}>
                Vercel, gde hostujemo i jedne i druge
              </h2>
              <p className={P}>
                I Astro i Next.js sajtove hostujemo na <strong className="text-ink-text font-medium">Vercel platformi</strong>, globalnoj CDN mreži koja sadržaj servira sa servera najbližeg korisniku. Ovaj sajt koji sada čitate radi na Next.js-u, na istoj platformi.
              </p>
              <ul className="space-y-3 pl-6 list-none leading-relaxed max-w-[36em] text-pretty">
                <li className="flex items-start gap-3">
                  <span className="text-wine-text font-bold text-xl leading-none shrink-0 mt-1 w-5 text-center" aria-hidden="true">→</span>
                  <span><strong className="text-ink-text">Globalna mreža servera</strong>, stranica se šalje sa servera blizu posetioca</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-wine-text font-bold text-xl leading-none shrink-0 mt-1 w-5 text-center" aria-hidden="true">→</span>
                  <span><strong className="text-ink-text">Objava posle svake izmene</strong>, nova verzija sajta ide uživo bez ručnog prenosa fajlova</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-wine-text font-bold text-xl leading-none shrink-0 mt-1 w-5 text-center" aria-hidden="true">→</span>
                  <span><strong className="text-ink-text">Besplatni SSL</strong>, HTTPS sertifikat bez dodatnih troškova</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-wine-text font-bold text-xl leading-none shrink-0 mt-1 w-5 text-center" aria-hidden="true">→</span>
                  <span><strong className="text-ink-text">Vraćanje prethodne verzije</strong>, ako izmena nešto pokvari, prethodna verzija sajta se vraća bez ponovne izgradnje</span>
                </li>
              </ul>
            </div>

            {/* Naši primeri */}
            <div className="space-y-4 md:space-y-6">
              <h2 className="font-display font-naslov cl-h2">
                Naši Astro sajtovi, realni rezultati
              </h2>
              <p className="leading-relaxed">
                Jedan naš Astro sajt za lokalni biznis u Srbiji:
              </p>

              <div className="grid md:grid-cols-1 gap-6 max-w-xl">
                <div className="bg-ink-bg rounded-2xl p-6 border border-ink-border">
                  <h3 className="font-display font-naslov text-ink-text mb-2">Tepih Servis Jevtić</h3>
                  <p className="text-wine-text font-medium text-sm mb-3">Dok smo vodili njihovu kampanju, bili su na 2. mestu na Google-u za „tepih servis“ u Beogradu</p>
                  <p className="text-ink-muted text-sm mb-4">Čist Astro sajt sa visokim Lighthouse score-om. Dok smo sarađivali, klijenti su servis pronalazili i slali upite putem organskog SEO-a.</p>
                  <a
                    href="https://tepihservisjevtic.rs"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-wine-text font-bold flex items-center gap-2 min-h-[44px] hover:gap-4 transition-[gap] duration-200"
                  >
                    Poseti sajt
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            {/* Zaključak */}
            <div className="space-y-4 md:space-y-6">
              <h2 className={H2}>
                Zaključak: Astro ili Next.js za vaš sajt?
              </h2>
              <p className={P}>
                Postoji jedno pitanje koje razrešava skoro svaki slučaj: <strong className="text-wine-text">da li vaša stranica prikazuje sadržaj ili radi nešto</strong>. Ako prikazuje, idite na Astro. Ako radi, idite na Next.js.
              </p>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-ink-bg rounded-2xl p-6 border border-wine">
                  <h3 className="font-display font-naslov text-wine-text mb-3 text-xl">Astro, ako vam treba</h3>
                  <ul className="space-y-3 text-base text-ink-muted">
                    <li className="flex items-start gap-3"><span className="text-wine-text font-bold leading-none">✓</span><span>Prezentacioni sajt, blog ili landing stranica</span></li>
                    <li className="flex items-start gap-3"><span className="text-wine-text font-bold leading-none">✓</span><span>Učitavanje na telefonu koje nema šta da ga zadrži</span></li>
                    <li className="flex items-start gap-3"><span className="text-wine-text font-bold leading-none">✓</span><span>Core Web Vitals koji se drže sami, bez stalnog nadzora</span></li>
                    <li className="flex items-start gap-3"><span className="text-wine-text font-bold leading-none">✓</span><span>Jeftinije održavanje, jer ima manje pokretnih delova</span></li>
                  </ul>
                </div>
                <div className="bg-ink-bg rounded-2xl p-6 border border-ink-border">
                  <h3 className="font-display font-naslov text-ink-text mb-3 text-xl">Next.js, ako vam treba</h3>
                  <ul className="space-y-3 text-base text-ink-muted">
                    <li className="flex items-start gap-3"><span className="text-ink-muted font-bold leading-none">✓</span><span>Prodavnica, korpa, plaćanje, stanje artikala</span></li>
                    <li className="flex items-start gap-3"><span className="text-ink-muted font-bold leading-none">✓</span><span>Nalozi i login, lični deo sajta za svakog korisnika</span></li>
                    <li className="flex items-start gap-3"><span className="text-ink-muted font-bold leading-none">✓</span><span>Baza podataka, pretraga, filteri, kalkulatori</span></li>
                    <li className="flex items-start gap-3"><span className="text-ink-muted font-bold leading-none">✓</span><span>Sajt koji će rasti u aplikaciju, pa da se ne seli kasnije</span></li>
                  </ul>
                </div>
              </div>

              <p className={P}>
                Granica nije uvek čista i to je u redu. Prezentacioni sajt kojem za godinu treba zakazivanje termina i korisnički nalozi je od početka Next.js posao, ne Astro. Isto tako, prodavnica od dvanaest proizvoda bez naloga i bez stanja lager liste je Astro posao. Zato pitamo šta sajt treba da radi <strong className="text-ink-text font-medium">za dve godine</strong>, ne samo na dan predaje.
              </p>
              <div className="okvir okvir-jak">
                <p className="text-ink-text m-0 max-w-[36em] text-pretty">
                  <strong className="ok-naslov mb-2">
                    Kako mi biramo
                  </strong>
                  Ne počinjemo od tehnologije. Prvo popišemo šta sajt treba da radi, pa izbor ispadne sam. Kod lokalnih biznisa to najčešće ispadne Astro, jer im sajt prikazuje usluge i prima upite. Sajt koji sada čitate je Next.js, jer ima kalkulator cena, forme i sadržaj koji se povlači u toku rada. Nijedan od ta dva izbora nije kompromis.
                </p>
              </div>
            </div>

            <hr className="border-ink-border my-8 md:my-12" />

            {/* CTA */}
            <div className="text-center py-4 md:py-6">
              <h3 className="font-display font-naslov text-2xl md:text-3xl lg:text-4xl text-ink-text mb-6 leading-tight text-balance">
                Niste sigurni koja vam tehnologija treba?
              </h3>
              <p className="mb-8 md:mb-10 text-ink-muted text-lg md:text-xl max-w-[28em] mx-auto text-pretty">
                Recite nam šta sajt treba da radi, a izbor tehnologije je naš posao. Pravimo i Astro i Next.js sajtove, sa SEO osnovom postavljenom od prvog dana.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/kontakt"
                  className="z-dugme text-center"
                >
                  Zakažite besplatnu konsultaciju
                </Link>
                <Link
                  href="/rezultati"
                  className="z-linija"
                >
                  Pogledaj rezultate klijenata
                </Link>
              </div>
            </div>
          </div>

          {/* Related links */}
          {/* Tekst u osi sa člankom (P4-1, #29). */}
          <div className="cl-telo cl-povezani">
            <h3 className="font-display font-naslov text-xl md:text-2xl text-ink-text mb-4">Povezani tekstovi</h3>
            <ul className="space-y-2 lista-meta">
              <li><Link href="/usluge/izrada-sajtova" className="text-wine-text hover:text-ink-text font-medium">Izrada sajtova u Beogradu, naša usluga →</Link></li>
              <li><Link href="/blog/seo-2026" className="text-wine-text hover:text-ink-text font-medium">SEO u 2026: šta Google kaže da radi, a šta ne →</Link></li>
              <li><Link href="/blog/google-ads-trosak" className="text-wine-text hover:text-ink-text font-medium">Zašto Google Ads troši novac bez konverzija →</Link></li>
            </ul>
          </div>

          <div className="cl-nazad">
            <Link className="z-link" href="/blog">Nazad na sve blogove</Link>
          </div>

          </div>

          <Bilten />
        </article>
        </Voznja>
      </main>
      <Podnozje />
    </>
  )
}
