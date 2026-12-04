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
 * P4-10 (2026-12-03): tekst po odobrenom nacrtu iz tekstovi.md (N-038). Ranija verzija je
 * navodila član 118 Zakona o lekovima; on govori o sertifikatima laboratorija. Oglašavanje
 * uređuju članovi 164 do 169 (Pravno-informacioni sistem, pročitano 2026-12-02).
 */
const NASLOV = 'Google Business profile za apoteke'
const OPIS =
  'Google Business profile za apoteke: kako se unose dežurstva i praznici i šta Zakon o lekovima i Google-ova pravila zabranjuju u objavama na profilu.'

export const metadata: Metadata = {
  title: { absolute: 'Google Business profile za apoteke: radno vreme i objave' },
  description: OPIS,
  alternates: {
    canonical: 'https://www.duckfamilyteam.online/blog/google-business-profil-za-apoteke',
  },
  openGraph: {
    title: 'Google Business profile za apoteke: radno vreme i objave',
    description: OPIS,
    url: 'https://www.duckfamilyteam.online/blog/google-business-profil-za-apoteke',
    type: 'article',
    publishedTime: '2026-10-05',
    modifiedTime: '2026-12-03',
    authors: ['Duck Family Team'],
    images: [
      {
        url: 'https://www.duckfamilyteam.online/img/blog/gbp-za-apoteke.svg',
        width: 1200,
        height: 630,
        alt: 'Oznaka apoteke na mapi uz sat koji pokazuje radno vreme',
      },
    ],
  },
}

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: NASLOV,
  description: OPIS,
  image: 'https://www.duckfamilyteam.online/img/blog/gbp-za-apoteke.svg',
  datePublished: '2026-10-05',
  dateModified: '2026-12-03',
  wordCount: 1000,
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
    '@id': 'https://www.duckfamilyteam.online/blog/google-business-profil-za-apoteke',
  },
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Početna', item: 'https://www.duckfamilyteam.online' },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.duckfamilyteam.online/blog' },
    { '@type': 'ListItem', position: 3, name: 'GBP za apoteke', item: 'https://www.duckfamilyteam.online/blog/google-business-profil-za-apoteke' },
  ],
}

/**
 * Pitanja i odgovori za vidljivu sekciju na dnu teksta. FAQPage markup je uklonjen
 * 2026-11-27 (odluka vlasnika): Google ga od maja 2026 ne prikazuje (`znanje/08`).
 */
const faqs: { q: string; a: string }[] = [
  {
    q: 'Sme li apoteka da objavi akciju na lekove bez recepta?',
    a: 'Zakon reklamiranje takvih lekova dozvoljava pod uslovima, ali Google-⁠ova pravila ne dozvoljavaju cene i popuste na regulisane lekove. Zato akciju na lek ne stavljajte na profil. Pravilo govori o robi čija je prodaja uređena propisima, pa kozmetiku proverite posebno.',
  },
  {
    q: 'Da li objave podižu apoteku na mapi?',
    a: 'Google ih ne navodi među faktorima. Navodi relevantnost, udaljenost i istaknutost, a težine ne objavljuje. Objava pomaže čoveku koji već gleda vaš profil.',
  },
  {
    q: 'Da li apoteka u sklopu marketa ili doma zdravlja može da ima svoj profil?',
    a: 'Može, ako radi kao zasebna celina za kupce. Google kao znake navodi poseban ulaz i drugačiju kategoriju od glavne firme.',
  },
  {
    q: 'Ko po Google-⁠u odgovara za sadržaj objave?',
    a: 'Google piše da za usklađenost sa zakonom odgovara onaj ko objavljuje. Zato tekst pre objave treba da pročita odgovorni farmaceut, i kad ga piše agencija.',
  },
]

const radnoVreme: { naslov: string; tekst: string }[] = [
  {
    naslov: 'Redovno radno vreme',
    tekst: 'Ono što važi svake nedelje. Apoteka koja radi svaku noć unosi noćne sate ovde, kao deo redovnog vremena.',
  },
  {
    naslov: 'Dežurstvo određenih dana',
    tekst: 'Unosi se kao posebno radno vreme za taj datum. Za jedan dan možete da unesete više termina, i termin koji prelazi u sledeći dan.',
  },
  {
    naslov: 'Praznici',
    tekst: 'Nova godina, Božić, Sretenje, Uskrs, Prvi maj i Dan primirja unose se po datumu. Google savetuje da vreme za državne praznike potvrdite i kad je isto kao svakog drugog dana.',
  },
  {
    naslov: 'Duže zatvaranje',
    tekst: 'Posebno vreme služi za izmene do šest dana zaredom. Za sedam dana ili više Google traži da profil označite kao privremeno zatvoren.',
  },
]

const podesavanja: { naslov: string; tekst: string }[] = [
  {
    naslov: 'Naziv sa table',
    tekst: 'Bez „0-⁠24“, naziva kraja i reči „dežurna“. Google upozorava da suvišne reči u nazivu mogu da dovedu do suspenzije.',
  },
  {
    naslov: 'Kategorija',
    tekst: 'Glavna kategorija je apoteka, i kad prodajete kozmetiku i opremu za bebe. Google savetuje što manje kategorija.',
  },
  {
    naslov: 'Telefon apoteke',
    tekst: 'Google traži lokalni broj te apoteke umesto centrale, kad god je to moguće.',
  },
  {
    naslov: 'Fotografije ulaza',
    tekst: 'Slikajte izlog, vrata i ulicu ispred. Po njima vas čovek koji dolazi prvi put lakše nađe.',
  },
  {
    naslov: 'Stranica na sajtu',
    tekst: 'Za podatke o firmi u kodu sajta postoji poseban tip, Pharmacy. Tačniji je od opšteg LocalBusiness. Google ne navodi da on pomera profil na mapi.',
  },
]

const izvori: { naziv: string; url: string }[] = [
  { naziv: 'Zakon o lekovima i medicinskim sredstvima, članovi 164 do 168', url: 'https://www.pravno-informacioni-sistem.rs/eli/rep/sgrs/skupstina/zakon/2010/30/7/reg' },
  { naziv: 'Google, posebno radno vreme', url: 'https://support.google.com/business/answer/6303076' },
  { naziv: 'Google, zabranjen i ograničen sadržaj', url: 'https://support.google.com/contributionpolicy/answer/7400114' },
  { naziv: 'Google, pravila za objave i fotografije', url: 'https://support.google.com/business/answer/7213077' },
  { naziv: 'Google, pravila za Business Profile', url: 'https://support.google.com/business/answer/3038177' },
]

// Isto kao članci iz P4-1 do P4-9: red do ~66 znakova (em, ne ch), naslovi sa
// text-balance, kratka reč ne ostaje sama u poslednjem redu.
const H2 = 'font-display font-medium text-2xl md:text-3xl lg:text-4xl text-ink-text leading-tight text-balance'
const P = 'leading-relaxed max-w-[32em] text-pretty'
const LINK = 'text-wine-text hover:text-ink-text underline decoration-wine-text underline-offset-4 transition-colors'
// Razmak unutar odeljka je manji od pola razmaka između odeljaka (64/80 px na kartici,
// #119, `znanje/14` sekcija 8 br. 9). Ostali članci još nemaju ovaj razmak.
const ODELJAK = 'space-y-4 md:space-y-5'

function Lista({ stavke, znak = '→' }: { stavke: ReactNode[]; znak?: string }) {
  return (
    <ul className="space-y-3 pl-0 md:pl-6 list-none leading-relaxed max-w-[32em] text-pretty">
      {stavke.map((item, i) => (
        <li key={i} className="flex items-start gap-4 md:gap-3">
          <span className="text-wine-text font-bold text-xl leading-none shrink-0 mt-1 w-8 md:w-5 text-center" aria-hidden="true">{znak}</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

// Isti oblik koraka kao vodič za GBP i tekst o ceni (P4-1, nalazi #24 i #25).
function Koraci({ stavke }: { stavke: { naslov: string; tekst: string }[] }) {
  return (
    <ol className="relative">
      <span aria-hidden="true" className="absolute left-[15px] top-2 bottom-2 w-px bg-ink-border" />
      {stavke.map((stavka, i) => (
        <li key={stavka.naslov} className={`relative grid grid-cols-[32px_1fr] gap-4 md:gap-6 ${i < stavke.length - 1 ? 'pb-5 md:pb-6' : ''}`}>
          <span className="relative z-10 flex h-8 w-8 items-center justify-center rounded-full border border-ink-border-strong bg-ink-surface font-mono text-xs text-wine-text">
            {String(i + 1).padStart(2, '0')}
          </span>
          <div className="pt-0.5">
            <h3 className="font-display font-medium text-lg md:text-xl text-ink-text mb-0 md:mb-1">{stavka.naslov}</h3>
            <p className={`${P} m-0`}>{stavka.tekst}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}

export default function GbpZaApotekePage() {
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
            <span className="text-ink-text">GBP za apoteke</span>
          </nav>

          {/* Header */}
          <div className="text-center mb-16 md:mb-20">
            <span className="bg-wine text-ink-text text-[10px] md:text-[11px] font-mono uppercase px-4 py-1.5 md:px-5 md:py-2 rounded-full tracking-widest">
              GBP · apoteke
            </span>
            <h1 className="font-display font-medium text-[2rem] md:text-4xl lg:text-5xl text-ink-text mt-6 mb-6 md:mb-8 leading-tight px-2 text-balance">
              {NASLOV}
            </h1>
            <Potpis className="mx-auto -mt-1 mb-6 md:mb-7" />
            <p className="text-lg md:text-2xl text-ink-muted max-w-2xl mx-auto leading-relaxed md:leading-relaxed text-pretty">
              Ko traži apoteku, obično je traži za danas i u blizini. Zato prvo sredite radno vreme, a pre objava pročitajte šta zakon zabranjuje.
            </p>
            {/* Autor u svom redu ispod 640 px, pa datum i vreme čitanja zajedno u jednom.
                Ranije je razdelnik „·" završavao ili počinjao red na telefonu
                (vizuelna provera, krugovi 10 i 12, ispravka 3d). */}
            <div className="mt-5 md:mt-6 font-mono text-[11px] text-ink-muted uppercase tracking-widest text-center leading-relaxed">
              <span className="block sm:inline">Duck Family Team</span>
              <span className="hidden sm:inline"> · </span>
              <span className="block sm:inline whitespace-nowrap">
                <time dateTime="2026-10-05">5. oktobar 2026.</time> · 5 min čitanja
              </span>
              {/* Datum izmene, isto kao u P4-1 do P4-9. Isti datum je dateModified. */}
              <span className="block mt-1">
                Ažurirano <time dateTime="2026-12-03">3. decembra 2026.</time>
              </span>
            </div>
          </div>

          <Image
            src="/img/blog/gbp-za-apoteke.svg"
            unoptimized
            alt="Ilustracija: oznaka apoteke na mapi, uz sat koji pokazuje da je otvoreno u trenutku pretrage"
            width={1200}
            height={630}
            className="w-full h-[250px] md:h-[500px] object-cover rounded-2xl mb-12 md:mb-16 border border-ink-border"
            priority
            fetchPriority="high"
          />

          {/* Content */}
          <div className="bg-ink-surface border border-ink-border rounded-2xl p-6 md:p-12 lg:p-16 space-y-16 md:space-y-20 text-ink-muted text-base md:text-xl">
            <div className={ODELJAK}>
              <p className={P}>
                Google Business profile za apoteke ima ista polja kao profil svake druge radnje. Razlika je u dve stvari: netačno radno vreme šalje čoveka pred zatvorena vrata, a u objavama ne sme da stoji sve što bi inače stajalo.
              </p>
              <p className={P}>
                U tekstu prvo objašnjavamo radno vreme i dežurstva, pa šta kažu Zakon o lekovima i medicinskim sredstvima i Google. Na kraju su podešavanja profila, recenzije i naša cena.
              </p>
            </div>

            <div className={ODELJAK}>
              <h2 className={H2}>Dežurna apoteka na Google mapi: kako se unosi vreme</h2>
              <p className={P}>
                Google razlikuje redovno radno vreme, posebno radno vreme za određene datume i dodatne sate za pojedine usluge. Apoteci trebaju najmanje prva dva. Evo šta se gde unosi:
              </p>
              <Koraci stavke={radnoVreme} />
              <p className={P}>
                Najlakše je da raspored dežurstava unesete čim ga dobijete, za sve datume odjednom. Posle toga profil proverite samo kad se raspored promeni.
              </p>
            </div>

            <div className={ODELJAK}>
              <h2 className={H2}>Šta Zakon o lekovima zabranjuje u objavama</h2>
              <p className={P}>
                Zakon o lekovima i medicinskim sredstvima u oglašavanje ubraja i reklamiranje lekova na internetu. Objavu na javnom profilu zato pišite kao da je oglas. Dva člana su ovde najvažnija:
              </p>
              <Lista znak="→" stavke={[
                'Član 168. zabranjuje da se opštoj javnosti reklamiraju lekovi na recept i lekovi na teret zdravstvenog osiguranja. Na istom spisku su i lekovi sa opojnim drogama, za infektivne bolesti, za dijabetes i još nekoliko grupa.',
                'Član 166. dozvoljava reklamiranje lekova bez recepta, ali objektivno i samo u skladu sa sažetkom karakteristika leka.',
              ]} />
              <p className={P}>
                Promotivni materijal za lekove odobrava Agencija za lekove i medicinska sredstva (ALIMS). Samo ime leka, navedeno kao podsetnik, zakon ne smatra oglašavanjem. Gde je ta granica u konkretnoj objavi, pitajte pravnika, a ne agenciju za marketing.
              </p>
              <p className={P}>
                Google ima i svoje pravilo. U sadržaju na profilu nisu dozvoljeni ponuda, cena, popust ni poziv na kupovinu lekova i medicinskih sredstava čija je prodaja uređena propisima. Za objave dodatno piše da za poštovanje zakona odgovara onaj ko ih objavi.
              </p>
              <div className="grid md:grid-cols-2 gap-4 md:gap-5">
                <div className="bg-ink-bg rounded-xl p-5 md:p-6 border border-ink-border">
                  <h3 className="font-display font-medium text-lg md:text-xl text-ink-text mb-3 md:mb-4">Ne stavljajte u objavu</h3>
                  <ul className="space-y-3 list-none pl-0 text-base md:text-lg leading-relaxed text-balance">
                    {[
                      'reklamu za lek koji se izdaje na recept',
                      'cenu, popust ili kupon za lek',
                      'opis bolesti i uspeha lečenja koji navodi na samolečenje',
                      'besplatne uzorke lekova',
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span className="text-wine-text font-bold text-xl leading-none shrink-0 mt-1 w-5 text-center" aria-hidden="true">✗</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-ink-bg rounded-xl p-5 md:p-6 border border-ink-border">
                  <h3 className="font-display font-medium text-lg md:text-xl text-ink-text mb-3 md:mb-4">Može u objavu</h3>
                  <ul className="space-y-3 list-none pl-0 text-base md:text-lg leading-relaxed text-balance">
                    {[
                      'radno vreme, dežurstvo i izmene za praznik',
                      'usluge, na primer merenje pritiska ili savet farmaceuta',
                      'parking, ulaz bez stepenica, plaćanje karticom',
                      'preseljenje ili nov ulaz',
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span className="text-ink-text font-bold text-xl leading-none shrink-0 mt-1 w-5 text-center" aria-hidden="true">✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <p className={P}>
                Ovo je pregled propisa, a ne pravni savet. Tekst zakona pročitali smo u Pravno-informacionom sistemu 2. decembra 2026.
              </p>
            </div>

            <div className={ODELJAK}>
              <h2 className={H2}>Kako se podešava Google Business profile za apoteke</h2>
              <Koraci stavke={podesavanja} />
              <p className={P}>
                Ostala podešavanja, koja važe za svaku delatnost, opisali smo u{' '}
                <Link href="/blog/google-business-profil" className={LINK}>vodiču za Google Business profil</Link>.
              </p>
            </div>

            <div className={ODELJAK}>
              <h2 className={H2}>Recenzije: ne pominjite šta je čovek kupio</h2>
              <p className={P}>
                U recenziji apoteke ljudi ponekad napišu i koji su lek tražili i zbog čega. U odgovoru to ne ponavljajte, čak ni kad je recenzija dobra. Zahvalite se, odgovorite na ono što se tiče usluge, a za ostalo ponudite telefon.
              </p>
              <p className={P}>
                Recenziju tražite od svih, bez poklona i bez popusta. Slanje linka samo zadovoljnima Google zabranjuje.
              </p>
            </div>

            <div className={ODELJAK}>
              <h2 className={H2}>Koliko košta i šta radimo mi</h2>
              <p className={P}>
                Postavljanje profila apoteke, sa verifikacijom, plaća se jednom, {gbpPostavkaCena} evra. Mesečno vođenje je {gbpOsnovnaCena} evra: dve objave i jedna fotografija nedeljno, odgovor na svaku recenziju i izveštaj u PDF-⁠u. Raspored dežurstava nam šaljete vi, a mi ga unosimo na profil.
              </p>
              <p className={P}>
                Objave za apoteku pišemo o radnom vremenu i uslugama, a ne o lekovima. Pre objavljivanja ih čita vaš odgovorni farmaceut. Mesto na mapi ne obećavamo, jer ga Google ne prodaje.
              </p>
              <p className={P}>
                Ako imate više apoteka, svaka ima svoj profil. Kako se to postavlja piše u tekstu o{' '}
                <Link href="/blog/google-business-profil-vise-lokacija" className={LINK}>Google Business profilu za više lokacija</Link>.
              </p>
            </div>


            <div className={ODELJAK}>
              <h2 className={H2}>Česta pitanja</h2>
              <div className="space-y-4">
                {faqs.map((f) => (
                  <div key={f.q} className="bg-ink-bg rounded-xl border border-ink-border p-4 sm:p-5 md:p-6">
                    <h3 className="font-medium text-ink-text mb-2 text-balance">{f.q}</h3>
                    <p className="text-ink-muted leading-relaxed m-0 max-w-[32em] text-pretty">{f.a}</p>
                  </div>
                ))}
              </div>
            </div>

            <hr className="border-ink-border" />

            {/* CTA */}
            <div className="text-center">
              <h3 className="font-display font-medium text-2xl md:text-3xl lg:text-4xl text-ink-text mb-6 leading-tight text-balance">
                Da pogledamo profil vaše apoteke?
              </h3>
              <p className="mb-8 md:mb-10 text-ink-muted text-lg md:text-xl leading-relaxed md:leading-relaxed max-w-[28em] mx-auto text-pretty">
                Pošaljite link do profila. Za 15 minuta kažemo da li su radno vreme, naziv, kategorija i objave u redu.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Link
                  href="/kontakt"
                  className="bg-wine hover:bg-wine-bright text-ink-text px-8 py-5 md:px-10 md:py-6 rounded-xl font-medium inline-block transition-colors text-sm md:text-base"
                >
                  Zakažite besplatnu konsultaciju
                </Link>
                <Link
                  href="/usluge/google-business-profil"
                  className="border border-ink-border-strong hover:border-wine text-ink-text px-8 py-5 md:px-10 md:py-6 rounded-xl font-medium inline-block transition-colors text-sm md:text-base"
                >
                  Pogledajte uslugu
                </Link>
              </div>
            </div>

            {/* Izvori, isti oblik kao u vodiču za GBP (P4-1). */}
            <div className="bg-ink-bg p-4 md:p-8 rounded-xl border border-ink-border">
              <h3 className="text-ink-muted uppercase text-xs md:text-sm tracking-widest font-bold mb-3">Izvori</h3>
              <ul className="space-y-2 text-sm m-0 list-none pl-0 max-w-[32em] lista-meta">
                {izvori.map((izvor) => (
                  <li key={izvor.url}>
                    <a href={izvor.url} target="_blank" rel="noopener noreferrer" className="text-ink-muted hover:text-wine-text focus-visible:text-wine-text underline decoration-ink-border underline-offset-4 transition-colors">
                      {`${izvor.naziv} →`}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Related links: tekst u osi sa člankom (P4-1, #29). */}
          <div className="mt-12 px-6 py-6 md:px-12 md:py-8 lg:px-16 bg-ink-surface border border-ink-border rounded-2xl">
            <h3 className="font-display font-medium text-xl md:text-2xl text-ink-text mb-4">Povezani tekstovi</h3>
            <ul className="space-y-2 lista-meta">
<li><Link href="/blog/google-business-profil-vise-lokacija" className="text-wine-text hover:text-ink-text font-medium">Google Business profile za više lokacija →</Link></li>
<li><Link href="/blog/cena-vodjenja-google-business-profila" className="text-wine-text hover:text-ink-text font-medium">Google Business profile cena: šta plaćate mesečno →</Link></li>
<li><Link href="/usluge/google-business-profil" className="text-wine-text hover:text-ink-text font-medium">Agencija za Google Business profil, naša usluga →</Link></li>
            </ul>
          </div>

          {/* Newsletter: traka od jednog reda (vizuelna provera, krug 7, ispravka 3). */}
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
