import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import NewsletterForm from '@/components/NewsletterForm'
import Potpis from '@/components/Potpis'
import { gbpDodatak, gbpOsnovnaCena, gbpPostavkaCena } from '@/lib/cenaPodaci'

/**
 * Tekst prepisan 2026-11-28 (P4-2, nalazi N-030, N-032, N-033). Cene i primeri se
 * računaju iz lib/cenaPodaci.ts. Izgled teksta prati popravke iz vizuelne provere
 * P4-1 (#23 do #30), jer je ovo isti šablon članka.
 */

const NASLOV = 'Google Business profile cena: šta plaćate mesečno'
const OPIS =
  'Koliko košta vođenje Google Business profila: od čega zavisi mesečni iznos, šest pitanja za svaku ponudu, kada se isplati raditi sami i naša cena.'

// Primeri iz teksta, izvedeni iz cena (ne prepisuju se ručno).
const PRVA_GODINA = gbpPostavkaCena + 12 * gbpOsnovnaCena
const SLEDECA_GODINA = 12 * gbpOsnovnaCena
const TRI_LOKACIJE = 3 * gbpOsnovnaCena

export const metadata: Metadata = {
  title: { absolute: 'Google Business profile cena: koliko košta vođenje' },
  description: OPIS,
  alternates: {
    canonical: 'https://www.duckfamilyteam.online/blog/cena-vodjenja-google-business-profila',
  },
  openGraph: {
    title: 'Google Business profile cena: koliko košta vođenje',
    description: OPIS,
    url: 'https://www.duckfamilyteam.online/blog/cena-vodjenja-google-business-profila',
    type: 'article',
    publishedTime: '2026-08-31',
    modifiedTime: '2026-11-28',
    authors: ['Duck Family Team'],
    images: [
      {
        url: 'https://www.duckfamilyteam.online/img/blog/gbp-objave-i-fotografije.png',
        width: 1200,
        height: 630,
        alt: 'Google Business profile cena, vođenje profila',
      },
    ],
  },
}

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: NASLOV,
  description: OPIS,
  image: 'https://www.duckfamilyteam.online/img/blog/gbp-objave-i-fotografije.png',
  datePublished: '2026-08-31',
  dateModified: '2026-11-28',
  wordCount: 815,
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
    '@id': 'https://www.duckfamilyteam.online/blog/cena-vodjenja-google-business-profila',
  },
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Početna', item: 'https://www.duckfamilyteam.online' },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.duckfamilyteam.online/blog' },
    { '@type': 'ListItem', position: 3, name: 'Google Business profile cena', item: 'https://www.duckfamilyteam.online/blog/cena-vodjenja-google-business-profila' },
  ],
}

/**
 * Pitanja i odgovori za vidljivu sekciju na dnu teksta. FAQPage markup je uklonjen
 * 2026-11-27 (odluka vlasnika): Google ga od maja 2026 ne prikazuje (`znanje/08`).
 */
const faqs: { q: string; a: string }[] = [
  {
    q: 'Da li je sam profil besplatan?',
    a: 'Jeste. Google ne naplaćuje otvaranje profila, objave ni odgovore na recenzije. Plaća se samo rad onoga ko profil vodi umesto vas.',
  },
  {
    q: 'Koliko košta vođenje profila za tri lokacije?',
    a: `Mesečno vođenje tri profila je ${TRI_LOKACIJE} evra, po ${gbpOsnovnaCena} za svaki.`,
  },
  {
    q: 'Mogu li da platim samo postavljanje, bez mesečnog vođenja?',
    a: `Možete. Postavljanje i verifikacija se naplaćuju i bez vođenja, ${gbpPostavkaCena} evra jednom.`,
  },
  {
    q: 'Da li cena raste ako stigne mnogo recenzija?',
    a: `Ne. Mesečnih ${gbpOsnovnaCena} evra je isti iznos i kad stigne jedna recenzija i kad ih stigne dvadeset.`,
  },
]

const stavke: { naslov: string; tekst: string }[] = [
  {
    naslov: 'Broj lokacija',
    tekst: 'Svaka poslovnica ima svoj profil, sa svojim objavama, recenzijama i fotografijama. Pet lokacija je pet profila, pa se cena računa po profilu.',
  },
  {
    naslov: 'Broj recenzija',
    tekst: 'Profil koji mesečno dobije pet recenzija i profil koji dobije pedeset ne traže isto vreme. Svaku treba pročitati, proveriti na šta se klijent žali ili šta hvali, i odgovoriti tako da se vidi da je pisao čovek.',
  },
  {
    naslov: 'Učestalost objava',
    tekst: 'Jedna objava mesečno i dve nedeljno nisu isti posao, ni po pisanju ni po broju fotografija koje treba izabrati.',
  },
  {
    naslov: 'Podešavanja profila',
    tekst: 'Kategorije, usluge, opis i atributi kao što su parking ili dostava. To se uredi na početku i proverava kad se u firmi nešto promeni.',
  },
]

// Isto kao članci iz P4-1: najviše ~66 znakova u redu (em, ne ch), naslovi sa
// text-balance, liste sa istim proredom kao pasusi.
const H2 = 'font-display font-medium text-2xl md:text-3xl lg:text-4xl text-ink-text leading-tight text-balance'
const P = 'leading-relaxed max-w-[32em] text-pretty'
const LINK = 'text-wine-text underline hover:no-underline'

function Lista({ stavke, znak = '→' }: { stavke: ReactNode[]; znak?: string }) {
  return (
    <ul className="space-y-3 pl-6 list-none leading-relaxed max-w-[32em] text-pretty">
      {stavke.map((item, i) => (
        <li key={i} className="flex items-start gap-3">
          {/* #42: znak u polju iste širine, pa liste sa „→", „✓" i „•" počinju na istom x. */}
          <span className="text-wine-text font-bold text-xl leading-none shrink-0 mt-1 w-5 text-center" aria-hidden="true">{znak}</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

export default function CenaVodjenjaGbpPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Navbar />
      <main id="glavni-sadrzaj" className="bg-ink-bg text-ink-text pt-28 md:pt-40 pb-20 px-4 md:px-6">
        <article className="max-w-4xl mx-auto">
          {/* Breadcrumb */}
          <nav className="mb-8 font-mono text-xs uppercase tracking-widest text-ink-muted flex items-center gap-2" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-ink-text transition">Početna</Link>
            <span>/</span>
            <Link href="/blog" className="hover:text-ink-text transition">Blog</Link>
            <span>/</span>
            <span className="text-ink-text">Google Business profile cena</span>
          </nav>

          {/* Header */}
          <div className="text-center mb-16 md:mb-20">
            <span className="bg-wine text-ink-text text-[10px] md:text-[11px] font-mono uppercase px-4 py-1.5 md:px-5 md:py-2 rounded-full tracking-widest">
              GBP · cena
            </span>
            <h1 className="font-display font-medium text-[2rem] md:text-4xl lg:text-5xl text-ink-text mt-6 mb-6 md:mb-8 leading-tight px-2 text-balance">
              {NASLOV}
            </h1>
            <Potpis className="mx-auto -mt-1 mb-6 md:mb-7" />
            <p className="text-lg md:text-2xl text-ink-muted max-w-2xl mx-auto leading-relaxed">
              Profil je besplatan, rad na njemu nije. Ovde je od čega se sastoji mesečni iznos, kako da poredite ponude i koliko naplaćujemo mi.
            </p>
            {/* Autor u svom redu ispod 640 px, pa datum i vreme čitanja zajedno u jednom.
                Ranije je razdelnik „·" završavao ili počinjao red na telefonu
                (vizuelna provera, krugovi 10 i 12, ispravka 3d). */}
            <div className="mt-6 font-mono text-[11px] text-ink-muted uppercase tracking-widest text-center leading-relaxed">
              <span className="block sm:inline">Duck Family Team</span>
              <span className="hidden sm:inline"> · </span>
              <span className="block sm:inline whitespace-nowrap">
                <time dateTime="2026-08-31">31. avgust 2026.</time> · 5 min čitanja
              </span>
              {/* Datum izmene, isto kao u P4-1 (vlasnik, 2026-11-28). Isti datum je dateModified. */}
              <span className="block mt-1">
                Ažurirano <time dateTime="2026-11-28">28. novembra 2026.</time>
              </span>
            </div>
          </div>

          <Image
            src="/img/blog/gbp-objave-i-fotografije.webp"
            alt="Ilustracija: telefon koji objavljuje fotografiju na Google Business profil, sa ocenom od pet zvezdica"
            width={1200}
            height={630}
            className="w-full h-[250px] md:h-[500px] object-cover rounded-2xl mb-12 md:mb-16 border border-ink-border"
            priority
          />

          {/* Content */}
          <div className="bg-ink-surface border border-ink-border rounded-2xl p-6 md:p-12 lg:p-16 space-y-10 md:space-y-12 text-ink-muted text-base md:text-xl">
            <div className="space-y-4 md:space-y-6">
              <p className={P}>
                Kad neko ukuca „google business profile cena“, obično već zna da Google za sam profil ne naplaćuje ništa. Pita se koliko košta da neko drugi vodi profil umesto njega: piše objave, objavljuje fotografije i odgovara na recenzije.
              </p>
              <p className={P}>
                Odgovor zavisi od toga šta je uračunato. Zato prvo idu stavke koje pomeraju cenu, pa pitanja za poređenje ponuda, a na kraju naš cenovnik sa primerom za prvu godinu.
              </p>
            </div>

            <div className="space-y-4 md:space-y-6">
              <h2 className={H2}>Od čega zavisi Google Business profile cena</h2>
              {/* Isti oblik koraka kao vodič za GBP (P4-1, nalazi #24 i #25). */}
              <ol className="relative">
                <span aria-hidden="true" className="absolute left-[15px] top-2 bottom-2 w-px bg-ink-border" />
                {stavke.map((stavka, i) => (
                  <li key={stavka.naslov} className={`relative grid grid-cols-[32px_1fr] gap-4 md:gap-6 ${i < stavke.length - 1 ? 'pb-8' : ''}`}>
                    <span className="relative z-10 flex h-8 w-8 items-center justify-center rounded-full border border-ink-border-strong bg-ink-surface font-mono text-xs text-wine-text">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <div className="pt-0.5">
                      <h3 className="font-display font-medium text-lg md:text-xl text-ink-text mb-1">{stavka.naslov}</h3>
                      <p className={`${P} m-0`}>{stavka.tekst}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="space-y-4 md:space-y-6">
              <h2 className={H2}>Kako da uporedite dve ponude</h2>
              <p className={P}>
                Pre nego što uporedite dve cene, uporedite šta je u njima. Pod istim imenom „vođenje profila“ jedna ponuda podrazumeva samo objave, a druga i recenzije, fotografije i izveštaj. Šest pitanja koja vredi postaviti za svaku ponudu:
              </p>
              <Lista
                stavke={[
                  'Koliko objava nedeljno ulazi u cenu?',
                  'Ko pravi fotografije i koliko ih ide na profil?',
                  'Da li se odgovara na svaku recenziju, i na negativne?',
                  'Da li je postavljanje profila uračunato ili se plaća posebno?',
                  'Da li postoji ugovor i otkazni rok?',
                  'Da li dobijate mesečni izveštaj, i u kom obliku?',
                ]}
              />
              <div className="bg-ink-bg p-5 md:p-8 border-l-4 border-wine rounded-r-xl shadow-sm">
                <p className="text-ink-text m-0 max-w-[32em]">
                  <strong className="text-wine-text uppercase text-xs md:text-sm tracking-widest block mb-2">
                    Naši odgovori na tih šest pitanja
                  </strong>
                  Dve objave nedeljno. Jedna fotografija nedeljno, od slika koje nam pošaljete. Odgovor na svaku recenziju, i na lošu. Postavljanje {gbpPostavkaCena} evra jednom, vođenje {gbpOsnovnaCena} evra mesečno. Ugovora nema. Izveštaj stiže jednom mesečno, u PDF-u.
                </p>
              </div>
            </div>

            <div className="space-y-4 md:space-y-6">
              <h2 className={H2}>Kada možete da vodite profil sami</h2>
              <p className={P}>
                Ako imate jednu lokaciju, nekoliko recenzija mesečno i pola sata nedeljno, profil možete da vodite sami. Fotografija ili odgovor na recenziju traju par minuta sa telefona.
              </p>
              <p className={P}>
                Posao obično ne stane zbog alata, nego zbog vremena. Profil ostane dva meseca bez objave, recenzija nedeljama čeka odgovor, a čovek koji vaš profil uporedi sa susednom firmom vidi da tamo neko odgovara, a kod vas ne.
              </p>
              <p className={P}>
                Plaćeno vođenje ima smisla kad imate više od jedne lokacije, kad recenzija ima previše da biste ih pratili ručno, ili kad znate da profil neće doći na red.
              </p>
            </div>

            <div className="space-y-4 md:space-y-6">
              <h2 className={H2}>Koliko naplaćujemo mi</h2>
              <p className={P}>
                Dve stavke, jer su dva posla. Postavljanje i verifikacija profila su {gbpPostavkaCena} evra, jednom. Mesečno vođenje je {gbpOsnovnaCena} evra po profilu, isti iznos bez obzira na to koliko recenzija tog meseca stigne. U mesečnu cenu ulazi:
              </p>
              <Lista
                znak="✓"
                stavke={[
                  'Dve objave nedeljno, koje pišemo mi.',
                  'Jedna fotografija nedeljno: biramo je od slika koje nam šaljete.',
                  'Odgovor na svaku recenziju: čim stigne, u ime firme.',
                  'Mesečni izveštaj: kao PDF fajl.',
                ]}
              />
              <p className={P}>Dodaci i izuzeci:</p>
              {/* #42: ista oznaka kao ista lista na stranici usluge. */}
              <Lista
                znak="•"
                stavke={[
                  `Svaki sledeći profil, za drugu ili treću lokaciju, je još ${gbpOsnovnaCena} evra mesečno.`,
                  `Pojačano objavljivanje, četiri objave i dve fotografije nedeljno, je još ${gbpDodatak.cena} evra mesečno.`,
                  'Za profil koji je već verifikovan i sređen, postavljanje se ne naplaćuje.',
                ]}
              />
              <p className={P}>
                Primer za jednu lokaciju: prva godina je {PRVA_GODINA} evra, {gbpPostavkaCena} za postavljanje i dvanaest meseci po {gbpOsnovnaCena}. Svaka sledeća godina je {SLEDECA_GODINA} evra.
              </p>
              <p className={P}>
                Radimo kao fizičko lice i navedena cena je krajnja. Ugovor ne potpisujemo, pa saradnju možete da prekinete kad god hoćete. Ko vodi profil i šta tačno radimo piše na stranici{' '}
                <Link href="/usluge/google-business-profil" className={LINK}>agencija za Google Business profil</Link>.
              </p>
            </div>

            <div className="space-y-4 md:space-y-6">
              <h2 className={H2}>Česta pitanja</h2>
              <div className="space-y-4">
                {faqs.map((f) => (
                  <div key={f.q} className="bg-ink-bg rounded-xl p-4 sm:p-5 md:p-6">
                    <h3 className="font-medium text-ink-text mb-2 text-balance">{f.q}</h3>
                    {/* #40: odgovor u veličini tela teksta, ne sitnije. */}
                    <p className="text-ink-muted leading-relaxed m-0 max-w-[32em] text-pretty">{f.a}</p>
                  </div>
                ))}
              </div>
            </div>

            <hr className="border-ink-border my-8 md:my-12" />

            {/* CTA */}
            <div className="text-center py-4 md:py-6">
              <h3 className="font-display font-medium text-2xl md:text-3xl lg:text-4xl text-ink-text mb-6 leading-tight text-balance">
                Da pogledamo vaš profil?
              </h3>
              <p className="mb-8 md:mb-10 text-ink-muted text-lg md:text-xl max-w-[28em] mx-auto text-pretty">
                Pošaljite link do svog profila. Za 15 minuta kažemo šta mu fali i šta bismo od toga radili mi.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Link
                  href="/kontakt"
                  className="bg-wine hover:bg-wine-bright text-ink-text px-8 py-5 md:px-10 md:py-6 rounded-xl font-medium inline-block transition-colors text-sm md:text-base"
                >
                  Zakažite besplatnu konsultaciju
                </Link>
                <Link
                  href="/cene"
                  className="border border-ink-border-strong hover:border-wine text-ink-text px-8 py-5 md:px-10 md:py-6 rounded-xl font-medium inline-block transition-colors text-sm md:text-base"
                >
                  Pogledaj cenovnik
                </Link>
              </div>
            </div>
          </div>

          {/* Related links: tekst u osi sa člankom (P4-1, #29). */}
          <div className="mt-12 px-6 py-6 md:px-12 md:py-8 lg:px-16 bg-ink-surface border border-ink-border rounded-2xl">
            <h3 className="font-display font-medium text-xl md:text-2xl text-ink-text mb-4">Povezani tekstovi</h3>
            <ul className="space-y-2 lista-meta">
              <li><Link href="/blog/google-business-profil" className="text-wine-text hover:text-ink-text font-medium">Google Business profil: vodič za lokalne firme →</Link></li>
              <li><Link href="/blog/google-business-profil-vise-lokacija" className="text-wine-text hover:text-ink-text font-medium">Google Business profile za više lokacija →</Link></li>
              <li><Link href="/usluge/google-business-profil" className="text-wine-text hover:text-ink-text font-medium">Agencija za Google Business profil, naša usluga →</Link></li>
            </ul>
          </div>

          {/* Newsletter — traka od jednog reda, ne još jedna CTA kutija sa
              velikim naslovom (vizuelna provera, krug 7, ispravka 3). Prijava
              ide preko sopstvene /api/newsletter rute. */}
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
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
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
