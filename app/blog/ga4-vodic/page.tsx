import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import NewsletterForm from '@/components/NewsletterForm'
import Potpis from '@/components/Potpis'
import { adsStavke } from '@/lib/cenaPodaci'

// P4-6 (2026-12-01): tekst po odobrenom nacrtu iz tekstovi.md (N-042). Konverzije u GA4
// su sada „ključni događaji" (key events), pristanak na kolačiće ima svoj korak, a CTA
// navodi stavku iz cenovnika umesto usluge koje nema u ponudi.
const NASLOV = 'GA4 vodič za preduzetnike: šta da merite'
const OPIS =
  'GA4 vodič za firme u Srbiji: podešavanje, ključni događaji (key events), pristanak na kolačiće, merenje poziva i formi i veza sa Google Ads-om.'
const ga4Cena = adsStavke.find((s) => s.id === 'ga4-konekcija')!.cena

// Isto kao članci iz P4-1 do P4-3: red do ~66 znakova (em, ne ch), naslovi sa
// text-balance, kratka reč ne ostaje sama u poslednjem redu.
const H2 = 'font-display font-medium text-2xl md:text-3xl lg:text-4xl text-ink-text leading-tight text-balance'
const P = 'leading-relaxed max-w-[32em] text-pretty'
const OKVIR_P = 'text-ink-text m-0 max-w-[32em] text-pretty'
const ZNAK = 'text-wine-text font-bold text-xl leading-none shrink-0 mt-1 w-5 text-center'

export const metadata: Metadata = {
  title: { absolute: 'GA4 vodič za preduzetnike: šta da merite i gde' },
  description: OPIS,
  alternates: {
    canonical: 'https://www.duckfamilyteam.online/blog/ga4-vodic',
  },
  openGraph: {
    title: NASLOV,
    description: OPIS,
    url: 'https://www.duckfamilyteam.online/blog/ga4-vodic',
    type: 'article',
    publishedTime: '2026-02-28',
    modifiedTime: '2026-12-01',
    authors: ['Duck Family Team'],
    images: [
      {
        url: 'https://www.duckfamilyteam.online/img/blog/ga4-vodic.png',
        width: 1200,
        height: 630,
        alt: 'GA4 analitika',
      },
    ],
  },
}

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: NASLOV,
  description: OPIS,
  image: 'https://www.duckfamilyteam.online/img/blog/ga4-vodic.png',
  datePublished: '2026-02-28',
  dateModified: '2026-12-01',
  wordCount: 950,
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
    '@id': 'https://www.duckfamilyteam.online/blog/ga4-vodic',
  },
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Početna', item: 'https://www.duckfamilyteam.online' },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.duckfamilyteam.online/blog' },
    { '@type': 'ListItem', position: 3, name: 'GA4 vodič', item: 'https://www.duckfamilyteam.online/blog/ga4-vodic' },
  ],
}

const koraci = [
  {
    n: '1',
    t: 'Napravite GA4 property',
    d: 'Na analytics.google.com: Admin, Create, Property. Vremenska zona „Europe/Belgrade“ i valuta EUR ili RSD.',
  },
  {
    n: '2',
    t: 'Postavite Google Tag Manager',
    d: 'Koristite GTM umesto direktnog GA4 koda na sajtu. Tako kasnije dodajete nove tagove bez menjanja koda sajta.',
  },
  {
    n: '3',
    t: 'Podesite pristanak na kolačiće',
    d: 'Pre prvog taga ide baner za kolačiće i Consent Mode. U osnovnom režimu Google tagovi se ne učitavaju dok posetilac ne pristane; u naprednom se učitavaju odmah i šalju podatke bez kolačića. Na ovom sajtu koristimo osnovni režim.',
  },
  {
    n: '4',
    t: 'Povežite GA4 sa Google Ads-⁠om',
    d: 'U GA4: Admin, Product links, Google Ads links. Tako u Google Ads-⁠u vidite koje kampanje donose ključne događaje.',
  },
  {
    n: '5',
    t: 'Označite ključne događaje',
    d: 'GA4 neke događaje beleži sam, a vi birate koji su vam bitni. Od 2024. Google ih zove ključni događaji (key events), a naziv „konverzija“ ostao je za Google Ads. Događaj označite u Admin delu, kod liste događaja, opcijom Mark as key event.',
  },
  {
    n: '6',
    t: 'Povežite Search Console',
    d: 'Admin, Product links, Search Console links. Tako u GA4 vidite organske upite i klikove.',
  },
]

const dogadjaji = [
  { e: 'click_telefon', d: 'Klik na broj telefona. Naziv birate sami; ovo nije Google-⁠ov standardni događaj.' },
  { e: 'generate_lead', d: 'Poslata forma za upit. Ovaj naziv Google preporučuje za upite.' },
  { e: 'purchase', d: 'Kupovina u online prodavnici.' },
  { e: 'file_download', d: 'Preuzet cenovnik ili katalog. GA4 ga beleži sam, kroz poboljšano merenje.' },
  { e: 'scroll', d: 'Posetilac je stigao do dna stranice. GA4 sam beleži samo 90% stranice.' },
  { e: 'video_complete', d: 'Odgledan ugrađen YouTube snimak. GA4 ga beleži sam.' },
]

function Okvir({ naslov, akcent = false, children }: { naslov: string; akcent?: boolean; children: React.ReactNode }) {
  return (
    <div className={`bg-ink-bg p-5 md:p-8 border-l-4 rounded-r-xl shadow-sm ${akcent ? 'border-wine' : 'border-ink-border'}`}>
      <p className={OKVIR_P}>
        <strong className={`${akcent ? 'text-wine-text' : 'text-ink-muted'} uppercase text-xs md:text-sm tracking-widest block mb-2`}>
          {naslov}
        </strong>
        {children}
      </p>
    </div>
  )
}

export default function GA4VodicPage() {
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
      <Navbar />
      <main id="glavni-sadrzaj" className="bg-ink-bg text-ink-text pt-28 md:pt-40 pb-20 px-4 md:px-6">
        <article className="max-w-4xl mx-auto">
          {/* Breadcrumb */}
          <nav className="mb-8 font-mono text-xs uppercase tracking-widest text-ink-muted flex items-center gap-2" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-ink-text transition">Početna</Link>
            <span>/</span>
            <Link href="/blog" className="hover:text-ink-text transition">Blog</Link>
            <span>/</span>
            <span className="text-ink-text">GA4 vodič</span>
          </nav>

          {/* Header */}
          <div className="text-center mb-16 md:mb-20">
            <span className="bg-wine text-ink-text text-[10px] md:text-[11px] font-mono uppercase px-4 py-1.5 md:px-5 md:py-2 rounded-full tracking-widest">
              GA4 · merenje
            </span>
            <h1 className="font-display font-medium text-[2rem] md:text-4xl lg:text-5xl text-ink-text mt-6 mb-6 md:mb-8 leading-tight px-2 text-balance">
              {NASLOV}
            </h1>
            <Potpis className="mx-auto -mt-1 mb-6 md:mb-7" />
            <p className="text-lg md:text-2xl text-ink-muted max-w-2xl mx-auto leading-relaxed text-pretty">
              Google Analytics 4 ima desetine izveštaja. Za firmu koja živi od poziva i upita bitno je nekoliko, i ovde je kako da ih podesite.
            </p>
            {/* Autor u svom redu ispod 640 px, pa datum i vreme čitanja zajedno u jednom.
                Ranije je razdelnik „·" završavao ili počinjao red na telefonu
                (vizuelna provera, krugovi 10 i 12, ispravka 3d). */}
            <div className="mt-6 font-mono text-[11px] text-ink-muted uppercase tracking-widest text-center leading-relaxed">
              <span className="block sm:inline">Duck Family Team</span>
              <span className="hidden sm:inline"> · </span>
              <span className="block sm:inline whitespace-nowrap">
                <time dateTime="2026-02-28">28. februar 2026.</time> · 5 min čitanja
              </span>
              {/* Datum izmene, isto kao u P4-1 do P4-3. Isti datum je dateModified. */}
              <span className="block mt-1">
                Ažurirano <time dateTime="2026-12-01">1. decembra 2026.</time>
              </span>
            </div>
          </div>

          <Image
            src="/img/blog/ga4-vodic.svg"
            unoptimized
            alt="GA4 analitika, Duck Family Team"
            width={1200}
            height={600}
            className="w-full h-[250px] md:h-[500px] object-cover rounded-2xl mb-12 md:mb-16 border border-ink-border"
            priority
          />

          {/* Content */}
          <div className="bg-ink-surface border border-ink-border rounded-2xl p-6 md:p-12 lg:p-16 space-y-10 md:space-y-12 text-ink-muted text-base md:text-xl">
            <div className="space-y-4 md:space-y-6">
              <p className={P}>
                Ovaj GA4 vodič je za vlasnika male firme, ne za analitičara. Većina ljudi u GA4 ili odustane posle prvog pogleda ili gleda brojeve koji ništa ne govore o zaradi.
              </p>
              <p className={P}>
                Ovde je samo ono što koristimo kod klijenata: podešavanje naloga, pristanak na kolačiće, merenje poziva i formi preko Google Tag Manager-⁠a i izveštaji koje gledamo svake nedelje.
              </p>
            </div>

            <div className="space-y-4 md:space-y-6">
              <h2 className={H2}>Zašto GA4, a ne stari Universal Analytics?</h2>
              <p className={P}>
                Google je 1. jula 2023. prestao da obrađuje podatke u standardnom Universal Analytics-⁠u. GA4 je sada jedina opcija i{' '}
                <strong className="text-ink-text font-medium">zasnovan je na događajima</strong>: svaki pregled stranice, klik ili poslata forma je događaj.
              </p>
              <p className={P}>Šta GA4 donosi firmi koja ulaže u oglase i sajt:</p>
              <ul className="space-y-3 pl-6 list-none leading-relaxed max-w-[32em] text-pretty">
                {[
                  'Veza sa Google Ads-⁠om: vidite koje kampanje donose pozive i upite.',
                  'Isti nalog za sajt i aplikaciju, ako je imate.',
                  'Ključni događaji (key events): sami birate šta se računa kao rezultat.',
                  'Pristanak na kolačiće (Consent Mode): GA4 poštuje odluku posetioca.',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className={ZNAK} aria-hidden="true">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4 md:space-y-6">
              <h2 className={H2}>GA4 vodič za podešavanje, korak po korak</h2>
              <p className={P}>
                Pre nego što gledate bilo kakve brojeve, GA4 mora da bude dobro podešen. Mnoge firme imaju kod na sajtu, ali mere pogrešne stvari ili nemaju označen nijedan ključni događaj.
              </p>
              <div className="relative">
                <span aria-hidden="true" className="absolute left-[15px] top-2 bottom-2 w-px bg-ink-border" />
                {koraci.map((item, i, niz) => (
                  <div key={item.n} className={`relative grid grid-cols-[32px_1fr] gap-4 md:gap-6 ${i < niz.length - 1 ? 'pb-8' : ''}`}>
                    <span className="relative z-10 flex h-8 w-8 items-center justify-center rounded-full border border-ink-border-strong bg-ink-surface font-mono text-xs text-wine-text">
                      {item.n.padStart(2, '0')}
                    </span>
                    <div className="pt-0.5">
                      <h3 className="font-display font-medium text-lg md:text-xl text-ink-text mb-1 text-balance">{item.t}</h3>
                      <p className={`${P} m-0`}>{item.d}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4 md:space-y-6">
              <h2 className={H2}>Merenje poziva i formi sa Google Tag Manager-⁠om</h2>
              <p className={P}>
                Ključni događaj je akcija koja ima vrednost za vaš posao: poziv, poslata forma, kupovina, preuzet cenovnik. Bez njih ne znate koji kanal donosi posao.
              </p>
              <p className={P}>Događaji koje najčešće podešavamo:</p>
              <ul className="space-y-3 pl-6 list-none leading-relaxed max-w-[32em] text-pretty">
                {dogadjaji.map((item) => (
                  <li key={item.e} className="flex flex-wrap items-start gap-x-3 gap-y-1">
                    <span className="text-wine-text font-mono text-sm font-bold shrink-0 mt-1 bg-ink-bg px-2 py-0.5 rounded">{item.e}</span>
                    <span className="flex-1 min-w-[12em]">{item.d}</span>
                  </li>
                ))}
              </ul>
              <Okvir naslov="Pro tip" akcent>
                U GTM-⁠u okidač „Click URL contains tel:“ beleži klikove na telefon na svim stranicama, bez menjanja koda sajta. Za formu je pouzdanije da sajt sam pošalje generate_lead posle uspešnog slanja nego da se oslanjate na automatski form_submit.
              </Okvir>
              <Okvir naslov="Kako merimo na ovom sajtu">
                Klik na broj telefona šalje događaj click_telefon, a uspešno poslata forma generate_lead. Oba stižu u GA4 tek pošto posetilac prihvati kolačiće.
              </Okvir>
            </div>

            <div className="space-y-4 md:space-y-6">
              <h2 className={H2}>1. Stopa ključnih događaja</h2>
              <p className={P}>
                Ovo je <strong className="text-ink-text font-medium">najvažniji broj u GA4</strong>: koliko ljudi koji dođu na sajt urade nešto što vam donosi posao.
              </p>
              <p className={P}>
                Možete imati 10.000 posetilaca mesečno, ali ako nijedan ne pozove ni ne pošalje upit, sajt vam ne donosi ništa.
              </p>
              <Okvir naslov="Gde naći" akcent>
                Reports, Acquisition, Traffic acquisition: kolone Key events i Session key event rate.
              </Okvir>
              <Okvir naslov="Šta je dobro?">
                Uporedite se sa sobom iz prošlog meseca, ne sa „prosekom industrije“. Brojke koje kruže po internetu retko imaju izvor i skoro nikad nisu za Srbiju.
              </Okvir>
            </div>

            <div className="space-y-4 md:space-y-6">
              <h2 className={H2}>2. Odakle dolaze posetioci</h2>
              <p className={P}>
                Da li vaš posao dolazi iz Google Ads-⁠a, organske pretrage ili Instagrama? GA4 pokazuje koji kanali dovode ljude koji urade ključni događaj, ne samo one koji kliknu.
              </p>
              <Okvir naslov="Gde naći">
                Reports, Acquisition, Traffic acquisition. Sortirajte po ključnim događajima, ne po broju posetilaca.
              </Okvir>
              <p className={P}>
                Praktičan primer: otkrijete da Instagram donosi 1.000 klikova, ali 0 prodaja. Google Ads donosi 200 klikova, ali 15 prodaja. Gde ćete uložiti budžet sledeći mesec?
              </p>
            </div>

            <div className="space-y-4 md:space-y-6">
              <h2 className={H2}>3. Događaji (Events)</h2>
              <p className={P}>GA4 je zasnovan na događajima, pa možete da merite skoro svaki klik:</p>
              <ul className="space-y-3 pl-6 list-none leading-relaxed max-w-[32em] text-pretty">
                {[
                  'Klik na telefon („Click to Call“)',
                  'Preuzimanje PDF-⁠a sa cenovnikom',
                  'Koliko daleko su korisnici skrolovali stranicu',
                  'Reprodukcija video snimka',
                  'Klik na CTA dugme („Zakaži konsultaciju“)',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className={ZNAK} aria-hidden="true">→</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className={P}>
                Ovo vam daje jasnu sliku ponašanja posetilaca. Vidite tačno gde gube interesovanje i odlaze sa sajta.
              </p>
              <Okvir naslov="Gde naći" akcent>
                Reports, Engagement, Events. Nove događaje pravite kroz Google Tag Manager.
              </Okvir>
            </div>

            <div className="space-y-4 md:space-y-6">
              <h2 className={H2}>Bonus: ROAS, prihod u odnosu na oglase</h2>
              <p className={P}>
                Uložili ste 1.000 evra u oglase i dobili 5.000 evra prihoda.{' '}
                <strong className="text-wine-text font-medium">To je ROAS 5, odnosno 500%.</strong> ROI uračunava i ostale troškove, pa nije isti broj.
              </p>
              <p className={P}>
                GA4 prihod po izvoru vidi ako uz kupovinu šaljete događaj purchase sa vrednošću, ili ako ključnim događajima date vrednost.
              </p>
              <Okvir naslov="Gde naći">
                Reports, Monetization, Purchase revenue (ako je e-commerce), ili kreirajte izveštaj sa vrednošću ključnih događaja.
              </Okvir>
            </div>

            <div className="space-y-4 md:space-y-6">
              <h2 className={H2}>Šta ne treba da gledate (bar ne svaki dan)</h2>
              <p className={P}>Ovi brojevi nisu loši, ali sami ne kažu da li posao raste:</p>
              <ul className="space-y-3 pl-6 list-none leading-relaxed max-w-[32em] text-pretty">
                {[
                  'Bounce rate: u GA4 je to procenat sesija bez angažovanja, obrnuto od stope angažovanja (engagement rate). Koristan je, ali sam ne kaže da li ste dobili posao.',
                  'Session Duration (retko relevantno za prodaju)',
                  'Page Views (samo broj, ne znači ništa bez konteksta)',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className={ZNAK} aria-hidden="true">✗</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className={P}>
                <strong className="text-ink-text font-medium">Pravilo:</strong> ako broj ne može da se veže za poziv, upit ili prodaju, ne gledajte ga svaki dan.
              </p>
            </div>

            <hr className="border-ink-border my-8 md:my-12" />

            {/* CTA: stavka „ga4-konekcija" iz lib/cenaPodaci.ts, ne ručno prepisan broj. */}
            <div className="text-center py-4 md:py-6">
              <h3 className="font-display font-medium text-2xl md:text-3xl lg:text-4xl text-ink-text mb-6 leading-tight text-balance">
                Ne znate kako da podesite GA4?
              </h3>
              <p className="mb-8 md:mb-10 text-ink-muted text-lg md:text-xl max-w-[28em] mx-auto text-pretty">
                Povezivanje GA4 sa Google Ads nalogom je {ga4Cena} evra. Merenje poziva i formi podešavamo u svakoj izradi sajta i u svakoj kampanji koju vodimo.
              </p>
              <Link
                href="/kontakt"
                className="bg-wine hover:bg-wine-bright text-ink-text px-8 py-5 md:px-10 md:py-6 rounded-xl font-medium inline-block transition-colors text-sm md:text-base"
              >
                Zakažite besplatnu konsultaciju
              </Link>
            </div>
          </div>

          {/* Related links */}
          {/* Tekst u osi sa člankom (P4-1, #29). */}
          <div className="mt-12 px-6 py-6 md:px-12 md:py-8 lg:px-16 bg-ink-surface border border-ink-border rounded-2xl">
            <h3 className="font-display font-medium text-xl md:text-2xl text-ink-text mb-4">Povezani tekstovi</h3>
            <ul className="space-y-2 lista-meta">
              <li><Link href="/usluge/google-ads" className="text-wine-text hover:text-ink-text font-medium">Google Ads agencija, naša usluga →</Link></li>
              <li><Link href="/blog/google-ads-trosak" className="text-wine-text hover:text-ink-text font-medium">Zašto Google Ads troši novac bez konverzija →</Link></li>
              <li><Link href="/blog/seo-2026" className="text-wine-text hover:text-ink-text font-medium">SEO u 2026: šta Google kaže da radi, a šta ne →</Link></li>
            </ul>
          </div>

          {/* Newsletter — traka od jednog reda, ne još jedna CTA kutija sa
              velikim naslovom. Ranije je ovde stajao pun boks odmah iznad
              "Nazad na sve blogove" i Footer-ovog "Vreme je da pobedite.",
              pa je članak imao tri poziva na akciju zaredom (vizuelna
              provera, krug 7, ispravka 3). Prijava ide preko sopstvene
              /api/newsletter rute. */}
          <div className="mt-12 py-8 border-t border-b border-ink-border flex flex-col md:flex-row items-center md:items-start justify-between gap-6 text-center md:text-left">
            <div className="md:max-w-xs">
              <p className="font-mono text-xs uppercase tracking-widest text-wine-text mb-1">
                Newsletter
              </p>
              <p className="text-ink-muted text-sm">
                Jedna analiza tržišta mesečno, bez spama.
              </p>
            </div>
            <div className="w-full md:w-auto md:flex-1 md:max-w-md">
              <NewsletterForm />
            </div>
          </div>

          {/* Back to blog */}
          <div className="mt-12 text-center">
            <Link
              href="/blog"
              className="text-wine-text font-medium hover:text-ink-text transition text-sm md:text-base flex items-center justify-center gap-2 min-h-[44px]"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l-4-4m0 0l4-4m-4 4h18" />
              </svg>
              Nazad na sve blogove
            </Link>
          </div>
        </article>
      </main>
      <Footer containerClassName="max-w-4xl" />
    </>
  )
}
