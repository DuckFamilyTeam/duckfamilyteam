import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import NewsletterForm from '@/components/NewsletterForm'
import Potpis from '@/components/Potpis'
import { gbpOsnovnaCena, gbpPostavkaCena } from '@/lib/cenaPodaci'

/**
 * Tekst prepisan 2026-11-28 (P4-1, nalazi N-029, N-031, N-037, N-040).
 * Svaka tvrdnja o Google-u ima izvor u listi „Izvori" na dnu, proveren na zvaničnoj
 * stranici 2026-11-28. Cene se čitaju iz lib/cenaPodaci.ts, ne prepisuju se ručno.
 */

const NASLOV = 'Google Business profil: vodič za lokalne firme'
const OPIS =
  'Kako se Google Business profil podešava i vodi: naziv, kategorija, adresa ili područje rada, recenzije i objave. Šta Google piše, a šta su samo mišljenja.'

export const metadata: Metadata = {
  title: { absolute: 'Google Business profil: vodič za firme u Srbiji' },
  description: OPIS,
  alternates: {
    canonical: 'https://www.duckfamilyteam.online/blog/google-business-profil',
  },
  openGraph: {
    title: 'Google Business profil: vodič za firme u Srbiji',
    description: OPIS,
    url: 'https://www.duckfamilyteam.online/blog/google-business-profil',
    type: 'article',
    publishedTime: '2026-07-23',
    modifiedTime: '2026-11-28',
    authors: ['Duck Family Team'],
    images: [
      {
        url: 'https://www.duckfamilyteam.online/img/blog/google-business-profil.png',
        width: 1200,
        height: 630,
        alt: 'Google Business profil na mapi',
      },
    ],
  },
}

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: NASLOV,
  description: OPIS,
  image: 'https://www.duckfamilyteam.online/img/blog/google-business-profil.png',
  datePublished: '2026-07-23',
  dateModified: '2026-11-28',
  wordCount: 988,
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
    '@id': 'https://www.duckfamilyteam.online/blog/google-business-profil',
  },
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Početna', item: 'https://www.duckfamilyteam.online' },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.duckfamilyteam.online/blog' },
    { '@type': 'ListItem', position: 3, name: 'Google Business profil', item: 'https://www.duckfamilyteam.online/blog/google-business-profil' },
  ],
}

const izvori: { naziv: string; url: string }[] = [
  { naziv: 'Google, lokalno rangiranje', url: 'https://support.google.com/business/answer/7091' },
  { naziv: 'Google, pravila za Business Profile (naziv, kategorije, adresa i područje rada)', url: 'https://support.google.com/business/answer/3038177' },
  { naziv: 'Google, pravila za recenzije', url: 'https://support.google.com/contributionpolicy/answer/7400114' },
  { naziv: 'Google, gašenje poruka i istorije poziva', url: 'https://support.google.com/business/answer/14919056' },
  { naziv: 'Google, povezivanje profila sa GA4', url: 'https://support.google.com/analytics/answer/16930347' },
  { naziv: 'Whitespark, Local Search Ranking Factors 2026 (anketa)', url: 'https://whitespark.ca/local-search-ranking-factors/' },
  { naziv: 'BrightLocal, Local Consumer Review Survey 2026 (SAD)', url: 'https://www.brightlocal.com/research/local-consumer-review-survey/' },
]

// Vizuelna provera P4-1 krug 1: #23 (najviše ~66 znakova u redu na 1440; em, ne ch: u ovom fontu je „0" šire od prosečnog slova), #27 (naslovi bez
// jedne reči u poslednjem redu), #30 (liste sa istim proredom kao pasusi).
const H2 = 'font-display font-medium text-2xl md:text-3xl lg:text-4xl text-ink-text leading-tight text-balance'
const P = 'leading-relaxed max-w-[32em]'
const LINK = 'text-wine-text underline hover:no-underline'

function Lista({ stavke, znak = '→' }: { stavke: ReactNode[]; znak?: string }) {
  return (
    <ul className="space-y-3 pl-6 list-none leading-relaxed max-w-[32em]">
      {stavke.map((item, i) => (
        <li key={i} className="flex items-start gap-3">
          <span className="text-wine-text font-bold text-xl leading-none shrink-0 mt-1" aria-hidden="true">{znak}</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

const koraci: { naslov: string; tekst: string }[] = [
  {
    naslov: 'Naziv',
    tekst: 'Upisuje se stvarni naziv firme, isti kao na tabli: bez grada, usluge, slogana i broja telefona. Google piše da nepotrebne informacije u nazivu mogu da dovedu do suspenzije profila. „Vulkanizer Beograd 0-24“ je rizik; „Auto servis Petrović“ nije.',
  },
  {
    naslov: 'Kategorija',
    tekst: 'Google savetuje što manje kategorija, i to onih koje dovršavaju rečenicu „Ova firma JESTE ___“. Naš profil ima primarnu „Marketing agency“ i tri dodatne kategorije.',
  },
  {
    naslov: 'Adresa ili područje rada',
    tekst: 'Firma koja ide kod klijenata (mobilni servis, majstor, dostava) sakriva adresu i upisuje područje rada; Google piše da ono ne treba da bude dalje od oko dva sata vožnje. Firma kod koje klijenti dolaze mora na adresi da ima stalnu tablu sa nazivom i nekoga ko ih prima u radnom vremenu. Mi imamo tablu u Sremčici i primamo klijente svakog dana od 9 do 22 časa, pa nam je adresa vidljiva.',
  },
  {
    naslov: 'Naziv, adresa i telefon svuda isti',
    tekst: 'Na profilu, na sajtu i u direktorijumima. Telefon pišemo sa +381, a adresu uvek istim oblikom. „Bulevar kralja Aleksandra 73“ i „Bul. kralja Aleksandra 73“ su za poređenje dve različite adrese.',
  },
  {
    naslov: 'Radno vreme',
    tekst: 'Upisuje se vreme kad klijent može da dođe ili pozove, plus praznično radno vreme: Nova godina, Božić 7. januara, Sretenje, Uskrs, 1. i 2. maj, Dan primirja 11. novembra.',
  },
]

export default function GoogleBusinessProfilPage() {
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
            <span className="text-ink-text">Google Business profil</span>
          </nav>

          {/* Header */}
          <div className="text-center mb-16 md:mb-20">
            <span className="bg-wine text-ink-text text-[10px] md:text-[11px] font-mono uppercase px-4 py-1.5 md:px-5 md:py-2 rounded-full tracking-widest">
              Google Business profil
            </span>
            <h1 className="font-display font-medium text-[2rem] md:text-4xl lg:text-5xl text-ink-text mt-6 mb-6 md:mb-8 leading-tight px-2 text-balance">
              {NASLOV}
            </h1>
            <Potpis className="mx-auto -mt-1 mb-6 md:mb-7" />
            <p className="text-lg md:text-2xl text-ink-muted max-w-2xl mx-auto leading-relaxed">
              Besplatan je i klijent ga vidi pre vašeg sajta. Ovde je šta Google o njemu piše i kako vodimo sopstveni profil.
            </p>
            {/* Autor u svom redu ispod 640 px, pa datum i vreme čitanja zajedno u jednom.
                Ranije je razdelnik „·" završavao ili počinjao red na telefonu
                (vizuelna provera, krugovi 10 i 12, ispravka 3d). */}
            <div className="mt-6 font-mono text-[11px] text-ink-muted uppercase tracking-widest text-center leading-relaxed">
              <span className="block sm:inline">Duck Family Team</span>
              <span className="hidden sm:inline"> · </span>
              <span className="block sm:inline whitespace-nowrap">
                <time dateTime="2026-07-23">23. jul 2026.</time> · 5 min čitanja
              </span>
              {/* Datum izmene (vlasnik, 2026-11-28): tekst je prepisan u P4-1 i navodi događaje
                  posle datuma objave. Isti datum je dateModified u BlogPosting. */}
              <span className="block mt-1">
                Ažurirano <time dateTime="2026-11-28">28. novembra 2026.</time>
              </span>
            </div>
          </div>

          <Image
            src="/img/blog/google-business-profil.svg"
            unoptimized
            alt="Google Business profil na mapi, Duck Family Team"
            width={1200}
            height={600}
            className="w-full h-[250px] md:h-[500px] object-cover rounded-2xl mb-12 md:mb-16 border border-ink-border"
            priority
          />

          {/* Content */}
          <div className="bg-ink-surface border border-ink-border rounded-2xl p-6 md:p-12 lg:p-16 space-y-10 md:space-y-12 text-ink-muted text-base md:text-xl">
            {/* #28: dva pasusa uvoda sa istim razmakom kao ostali pasusi. */}
            <div className="space-y-4 md:space-y-6">
            <p className={P}>
              Kad neko u Beogradu ukuca „vulkanizer Zemun“ ili „servis veš mašina Borča“, prvo vidi mapu sa nekoliko firmi, njihovim ocenama i dugmetom za poziv. Podaci u tim karticama dolaze iz Google Business profila, a ne sa sajta. Za firmu koja radi lokalno, Google Business profil je često prvo što klijent o njoj vidi.
            </p>
            <p className={P}>
              Vođenje profila je jedna od naših usluga, a svoj profil vodimo sami. Profil Duck Family Team otvoren je 24. jula 2026. i verifikovan je. Primarna kategorija mu je „Marketing agency“, a na dan pisanja ima ocenu 5,0 sa 13 recenzija. U tekstu ga koristimo kao primer.
            </p>
            </div>

            <div className="space-y-4 md:space-y-6">
              <h2 className={H2}>Kako Google bira firme na mapi</h2>
              <p className={P}>Google navodi tri faktora za lokalne rezultate:</p>
              <Lista
                stavke={[
                  <><strong className="text-ink-text">Relevantnost:</strong> koliko profil odgovara onome što neko traži.</>,
                  <><strong className="text-ink-text">Udaljenost:</strong> koliko je firma daleko od mesta pretrage.</>,
                  <><strong className="text-ink-text">Istaknutost:</strong> koliko je firma poznata, između ostalog po linkovima ka njoj i po broju recenzija.</>,
                ]}
              />
              <p className={P}>
                Koliko koji faktor vredi, Google ne objavljuje. Procenat „uticaja“ recenzija ili kategorije koji ćete naći po blogovima nije Google-ov podatak. Bolju poziciju na mapi, po Google-u, nije moguće platiti.
              </p>
              <p className={P}>
                Postoji i anketa Whitespark (Local Search Ranking Factors 2026): 47 stručnjaka ocenjuje 187 faktora. To je mišljenje ljudi koji nemaju uvid u Google-ov algoritam, i sami to kažu. Mi ga uzimamo kao smernicu.
              </p>
            </div>

            <div className="space-y-4 md:space-y-6">
              <h2 className={H2}>Kako se Google Business profil podešava od početka</h2>
              {/* #24 i #25: isti oblik koraka kao ListaBezOkvira „koraci" (broj u krugu, mono
                  font, linija koja vezuje korake), bez kutije u kutiji; opis u veličini tela. */}
              <ol className="relative">
                <span aria-hidden="true" className="absolute left-[15px] top-2 bottom-2 w-px bg-ink-border" />
                {koraci.map((korak, i) => (
                  <li key={korak.naslov} className={`relative grid grid-cols-[32px_1fr] gap-4 md:gap-6 ${i < koraci.length - 1 ? 'pb-8' : ''}`}>
                    <span className="relative z-10 flex h-8 w-8 items-center justify-center rounded-full border border-ink-border-strong bg-ink-surface font-mono text-xs text-wine-text">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <div className="pt-0.5">
                      <h3 className="font-display font-medium text-lg md:text-xl text-ink-text mb-1">{korak.naslov}</h3>
                      <p className={`${P} m-0`}>{korak.tekst}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="space-y-4 md:space-y-6">
              <h2 className={H2}>Recenzije: šta je dozvoljeno, a šta ne</h2>
              <p className={P}>
                Recenzije ulaze u istaknutost, treći Google-ov faktor. Zato je pravilo jednostavno: tražite ih od svakog klijenta, bez uslova.
              </p>
              <p className={P}>Google zabranjuje:</p>
              <Lista
                znak="✗"
                stavke={[
                  'plaćene recenzije, i u novcu i u uslugama',
                  'recenzije koje nisu iz stvarnog iskustva',
                  'slanje linka za recenziju samo zadovoljnim klijentima (review gating)',
                  'pritisak da klijent ostavi recenziju dok je kod vas, i traženje da napiše nešto određeno',
                ]}
              />
              <p className={P}>
                Odgovarajte na svaku recenziju, posebno. U anketi BrightLocal iz 2026. (1.002 ispitanika u SAD) šablonski odgovor odbija polovinu ispitanika. Podatak je američki, ali se poklapa sa onim što vidimo kad sami biramo majstora.
              </p>
            </div>

            <div className="space-y-4 md:space-y-6">
              <h2 className={H2}>Objave, fotografije i atributi</h2>
              <p className={P}>
                Google ih nigde ne navodi kao faktore rangiranja. Mi ih ipak koristimo, zato što ih vidi čovek koji bira između tri firme: fotografija urađenog posla, praznično radno vreme, „plaćanje karticom“ ili „ulaz bez stepenica“.
              </p>
              <p className={P}>Dve stvari koje se često ne znaju:</p>
              <Lista
                stavke={[
                  'Poruke preko profila (chat) Google je ugasio 31. jula 2024. Ne gradite kontakt sa klijentima oko te funkcije. Umesto njega, u nekim zemljama profil može da ima dugme za WhatsApp ili SMS; da li je dostupno u Srbiji, vidi se u izmeni kontakta na profilu.',
                  'Profil može da se poveže sa Google Analytics 4. Pozivi, rezervacije i zahtevi za putanju tada se vide u GA4.',
                ]}
              />
            </div>

            <div className="space-y-4 md:space-y-6">
              <h2 className={H2}>Lanci i firme sa više lokacija</h2>
              <p className={P}>
                Lanac, banka ili mreža benzinskih pumpi vodi jedan profil po lokaciji, i svaka lokacija mora da ima tablu i ljude koji primaju klijente. Kako se to postavlja bez dupliranih profila i bez gradskih stranica sa istim tekstom opisali smo u tekstu o{' '}
                <Link href="/blog/google-business-profil-vise-lokacija" className={LINK}>Google Business profilima za firme sa više lokacija</Link>.
              </p>
              <p className={P}>
                Apoteke imaju i zakonsko ograničenje: objava na profilu ne sme da oglašava lekove koji se izdaju na recept. Šta sme da se objavi piše u tekstu{' '}
                <Link href="/blog/google-business-profil-za-apoteke" className={LINK}>Google Business profil za apoteke</Link>.
              </p>
            </div>

            <div className="space-y-4 md:space-y-6">
              <h2 className={H2}>Greške zbog kojih firme gube profil</h2>
              <Lista
                znak="✗"
                stavke={[
                  'Grad ili usluga dopisani u naziv firme.',
                  'Virtuelna kancelarija ili poštansko sanduče upisani kao adresa.',
                  'Vidljiva adresa kod firme koja radi samo kod klijenata.',
                  'Dva profila za istu lokaciju, pa se recenzije dele na dva mesta.',
                  'Drugi naziv ili drugi telefon na sajtu nego na profilu.',
                ]}
              />
            </div>

            <hr className="border-ink-border my-8 md:my-12" />

            {/* CTA: cene iz lib/cenaPodaci.ts (N-037). */}
            <div className="text-center py-4 md:py-6">
              <h3 className="font-display font-medium text-2xl md:text-3xl lg:text-4xl text-ink-text mb-6 leading-tight text-balance">
                Želite da profil vodi neko drugi?
              </h3>
              <p className="mb-8 md:mb-10 text-ink-muted text-lg md:text-xl max-w-[28em] mx-auto text-pretty">
                Postavljanje i verifikacija profila koštaju {gbpPostavkaCena} evra jednokratno, a mesečno vođenje {gbpOsnovnaCena} evra: dve objave i jedna fotografija nedeljno i odgovori na sve recenzije. Šta tačno radimo piše na stranici{' '}
                <Link href="/usluge/google-business-profil" className={LINK}>agencija za Google Business profil</Link>.
              </p>
              <Link
                href="/kontakt"
                className="bg-wine hover:bg-wine-bright text-ink-text px-8 py-5 md:px-10 md:py-6 rounded-xl font-medium inline-block transition-colors text-sm md:text-base"
              >
                Zakažite besplatnu konsultaciju
              </Link>
            </div>

            {/* Izvori (P4-1). */}
            <div className="bg-ink-bg p-4 md:p-8 rounded-xl border border-ink-border">
              <h3 className="text-ink-muted uppercase text-xs md:text-sm tracking-widest font-bold mb-3">Izvori</h3>
              <ul className="space-y-2 text-sm m-0 list-none pl-0 max-w-[32em] lista-meta">
                {izvori.map((izvor) => (
                  <li key={izvor.url}>
                    {/* #26: izvori tiši od CTA dugmeta; strelica vezana za poslednju reč. */}
                    <a href={izvor.url} target="_blank" rel="noopener noreferrer" className="text-ink-muted hover:text-wine-text focus-visible:text-wine-text underline decoration-ink-border underline-offset-4 transition-colors">
                      {`${izvor.naziv} →`}
                    </a>
                  </li>
                ))}
              </ul>
              <p className="text-sm mt-4 mb-0">Stranice su pročitane između avgusta i oktobra 2026, a ponovo proverene 28. novembra.</p>
            </div>
          </div>

          {/* Related links */}
          {/* #29: tekst u osi sa člankom (isti bočni razmak kao kartica članka). */}
          <div className="mt-12 px-6 py-6 md:px-12 md:py-8 lg:px-16 bg-ink-surface border border-ink-border rounded-2xl">
            <h3 className="font-display font-medium text-xl md:text-2xl text-ink-text mb-4">Povezani tekstovi</h3>
            <ul className="space-y-2 lista-meta">
              <li><Link href="/blog/google-business-profil-vise-lokacija" className="text-wine-text hover:text-ink-text font-medium">Google Business profile za više lokacija →</Link></li>
              <li><Link href="/blog/google-business-profil-za-apoteke" className="text-wine-text hover:text-ink-text font-medium">Google Business profile za apoteke →</Link></li>
              <li><Link href="/blog/cena-vodjenja-google-business-profila" className="text-wine-text hover:text-ink-text font-medium">Google Business profile cena: šta plaćate mesečno →</Link></li>
              <li><Link href="/blog/seo-2026" className="text-wine-text hover:text-ink-text font-medium">SEO u 2026: šta Google kaže da radi, a šta ne →</Link></li>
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
