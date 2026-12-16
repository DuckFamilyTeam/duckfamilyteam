import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import NewsletterForm from '@/components/NewsletterForm'
import Potpis from '@/components/Potpis'

/**
 * Tekst prepisan 2026-11-28 (P4-1, nalaz N-041). Pravilo vlasnika: „100% tačno".
 * Svaka tvrdnja o Google-u i AI alatima ima izvor u listi „Izvori" na dnu, proveren
 * na zvaničnoj stranici 2026-11-28. Tabela tvrdnja-izvor je u tekstovi.md klijenta.
 */

const NASLOV = 'SEO u 2026: šta Google zvanično kaže, a šta se samo prodaje'
const OPIS =
  'SEO u 2026. po Google-ovim dokumentima: šta ne utiče na rangiranje, kako da merite AI pretragu i šta smo proverili na svom sajtu. Uz izvore.'

export const metadata: Metadata = {
  title: { absolute: 'SEO u 2026: šta Google kaže da radi, a šta ne' },
  description: OPIS,
  alternates: {
    canonical: 'https://www.duckfamilyteam.online/blog/seo-2026',
  },
  openGraph: {
    title: 'SEO u 2026: šta Google kaže da radi, a šta ne',
    description: OPIS,
    url: 'https://www.duckfamilyteam.online/blog/seo-2026',
    type: 'article',
    publishedTime: '2026-03-15',
    modifiedTime: '2026-11-28',
    authors: ['Duck Family Team'],
    images: [
      {
        url: 'https://www.duckfamilyteam.online/img/blog/seo-2026.png',
        width: 1200,
        height: 630,
        alt: 'SEO u 2026, šta Google zvanično kaže',
      },
    ],
  },
}

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: NASLOV,
  description: OPIS,
  image: 'https://www.duckfamilyteam.online/img/blog/seo-2026.png',
  datePublished: '2026-03-15',
  dateModified: '2026-11-28',
  wordCount: 1494,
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
    '@id': 'https://www.duckfamilyteam.online/blog/seo-2026',
  },
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Početna', item: 'https://www.duckfamilyteam.online' },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.duckfamilyteam.online/blog' },
    { '@type': 'ListItem', position: 3, name: 'SEO u 2026', item: 'https://www.duckfamilyteam.online/blog/seo-2026' },
  ],
}

const izvori: { naziv: string; url: string }[] = [
  { naziv: 'Google, SEO Starter Guide', url: 'https://developers.google.com/search/docs/fundamentals/seo-starter-guide' },
  { naziv: 'Google, Search Essentials', url: 'https://developers.google.com/search/docs/essentials' },
  { naziv: 'Google, koristan sadržaj i E-E-A-T', url: 'https://developers.google.com/search/docs/fundamentals/creating-helpful-content' },
  { naziv: 'Google, optimizacija za generativne AI funkcije (ažurirano 10. jula 2026)', url: 'https://developers.google.com/search/docs/fundamentals/ai-optimization-guide' },
  { naziv: 'Google, AI funkcije i vaš sajt', url: 'https://developers.google.com/search/docs/appearance/ai-features' },
  { naziv: 'Google, izmene u dokumentaciji (llms.txt i FAQ, 15. jun 2026)', url: 'https://developers.google.com/search/updates' },
  { naziv: 'Google, izveštaj o generativnoj AI pretrazi', url: 'https://support.google.com/webmasters/answer/16984139' },
  { naziv: 'Google, podešavanje Search generative AI', url: 'https://support.google.com/webmasters/answer/16908024' },
  { naziv: 'Google, kanali u GA4 (AI Assistant)', url: 'https://support.google.com/analytics/answer/9756891' },
  { naziv: 'Google, novosti u GA4 (AI Assistant, 13. maj 2026)', url: 'https://support.google.com/analytics/answer/9164320' },
  { naziv: 'Google, iskustvo stranice i Core Web Vitals', url: 'https://developers.google.com/search/docs/appearance/page-experience' },
  { naziv: 'web.dev, granice za Core Web Vitals', url: 'https://web.dev/articles/vitals' },
  { naziv: 'Google, lokalno rangiranje', url: 'https://support.google.com/business/answer/7091' },
  { naziv: 'Google, pravila za Business Profile', url: 'https://support.google.com/business/answer/3038177' },
  { naziv: 'Google, pravila za recenzije', url: 'https://support.google.com/contributionpolicy/answer/7400114' },
  { naziv: 'Google, Google-Extended', url: 'https://developers.google.com/crawling/docs/google-extended' },
  { naziv: 'OpenAI, botovi', url: 'https://developers.openai.com/api/docs/bots' },
  { naziv: 'Anthropic, botovi', url: 'https://support.claude.com/en/articles/8896518' },
  { naziv: 'Perplexity, botovi', url: 'https://docs.perplexity.ai/guides/bots' },
  {
    naziv: 'Pew Research Center, AI sažeci i klikovi (22. jul 2025)',
    url: 'https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/',
  },
]

// Vizuelna provera P4-1 krug 1: #23 (najviše ~66 znakova u redu na 1440; em, ne ch: u ovom fontu je „0" šire od prosečnog slova), #27 (naslovi bez
// jedne reči u poslednjem redu), #30 (liste sa istim proredom kao pasusi).
const H2 = 'font-display font-medium text-2xl md:text-3xl lg:text-4xl text-ink-text leading-tight text-balance'
const P = 'leading-relaxed max-w-[32em]'

function Lista({ stavke }: { stavke: ReactNode[] }) {
  return (
    <ul className="space-y-3 pl-6 list-none leading-relaxed max-w-[32em]">
      {stavke.map((item, i) => (
        <li key={i} className="flex items-start gap-3">
          <span className="text-wine-text font-bold text-2xl leading-none" aria-hidden="true">→</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

export default function SEO2026Page() {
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
            <span className="text-ink-text">SEO u 2026</span>
          </nav>

          {/* Header */}
          <div className="text-center mb-16 md:mb-20">
            <span className="bg-wine text-ink-text text-[10px] md:text-[11px] font-mono uppercase px-4 py-1.5 md:px-5 md:py-2 rounded-full tracking-widest">
              SEO · izvori proverljivi
            </span>
            <h1 className="font-display font-medium text-[2rem] md:text-4xl lg:text-5xl text-ink-text mt-6 mb-6 md:mb-8 leading-tight px-2 text-balance">
              {NASLOV.replace(', a ', ', a ')}
            </h1>
            <Potpis className="mx-auto -mt-1 mb-6 md:mb-7" />
            <p className="text-lg md:text-2xl text-ink-muted max-w-2xl mx-auto leading-relaxed">
              Uz svaku tvrdnju o Google-u stoji izvor na dnu teksta, sa datumom kad smo ga pročitali. Ono što nismo mogli da potvrdimo, nismo napisali.
            </p>
            {/* Autor u svom redu ispod 640 px, pa datum i vreme čitanja zajedno u jednom.
                Ranije je razdelnik „·" završavao ili počinjao red na telefonu
                (vizuelna provera, krugovi 10 i 12, ispravka 3d). */}
            <div className="mt-6 font-mono text-[11px] text-ink-muted uppercase tracking-widest text-center leading-relaxed">
              <span className="block sm:inline">Duck Family Team</span>
              <span className="hidden sm:inline"> · </span>
              <span className="block sm:inline whitespace-nowrap">
                <time dateTime="2026-03-15">15. mart 2026.</time> · 8 min čitanja
              </span>
              {/* Datum izmene (vlasnik, 2026-11-28): tekst je prepisan u P4-1 i navodi događaje
                  posle datuma objave. Isti datum je dateModified u BlogPosting. */}
              <span className="block mt-1">
                Ažurirano <time dateTime="2026-11-28">28. novembra 2026.</time>
              </span>
            </div>
          </div>

          <Image
            src="/img/blog/seo-2026.svg"
            unoptimized
            alt="SEO u 2026, šta Google zvanično kaže"
            width={1200}
            height={600}
            className="w-full h-[250px] md:h-[500px] object-cover rounded-2xl mb-12 md:mb-16 border border-ink-border"
            priority
          />

          {/* Content */}
          <div className="bg-ink-surface border border-ink-border rounded-2xl p-6 md:p-12 lg:p-16 space-y-10 md:space-y-12 text-ink-muted text-base md:text-xl">
            <p className={P}>
              Većina saveta za SEO u 2026. nudi neki nov trik: fajl llms.txt, „optimizaciju za AI“, tekstove od tri hiljade reči. Mi vodimo Google Ads i Google Business profile i pravimo sajtove za male firme u Beogradu i Srbiji. Pre nego što klijentu nešto savetujemo, proverimo šta Google o tome piše u svojoj dokumentaciji. Ovaj tekst je taj spisak, sveden na ono što menja vaš posao.
            </p>

            <div className="space-y-4 md:space-y-6">
              <h2 className={H2}>Šta Google kaže da ne utiče na rangiranje</h2>
              <p className={P}>
                Google u vodiču za početnike (SEO Starter Guide) ima poseban odeljak o stvarima na koje ne treba trošiti vreme. Iz njega izdvajamo:
              </p>
              <Lista
                stavke={[
                  'Meta oznaka „keywords“: Google je ne koristi.',
                  'Ponavljanje ključne reči: ne pomaže, a tekst natrpan rečima krši Google-ova pravila protiv spama.',
                  'Dužina teksta: Google piše da sama dužina sadržaja ne utiče na rangiranje.',
                  'Ključna reč u imenu domena ili u adresi stranice: skoro bez efekta.',
                  'Broj i redosled naslova (H1, H2): ne rangiraju, ali pomažu čitaocu i čitačima ekrana.',
                ]}
              />
              <p className={P}>
                Google posebno piše da E-E-A-T sam po sebi nije faktor rangiranja. Pojam dolazi iz uputstva za ljude koji ocenjuju kvalitet pretrage.
              </p>
              <p className={P}>
                Šta Google traži, piše u njegovim osnovnim smernicama (Search Essentials): da stranica može da se pronađe i indeksira, da ne krši pravila protiv spama, i da je tekst pisan za ljude, sa ključnim rečima na prirodnim mestima. To su naslov stranice, podnaslovi, opis slike i tekst linka. I tada Google ne garantuje ni indeksiranje ni poziciju.
              </p>
              <div className="bg-ink-bg p-5 md:p-8 border-l-4 border-wine rounded-r-xl shadow-sm">
                <p className="text-ink-text m-0 max-w-[32em]">
                  <strong className="text-wine-text uppercase text-xs md:text-sm tracking-widest block mb-2">Proverili smo na svom sajtu</strong>
                  Dok je naš sajt imao FAQ markup (FAQPage), Search Console je pri proveri adrese 5. oktobra 2026. za te stranice prijavljivao samo putanju (Breadcrumbs). FAQ nije prijavio. To se slaže sa Google-ovom odlukom da FAQ prikaz u rezultatima ukine; dokumentaciju za njega uklonio je 15. juna 2026. Markup smo zato uklonili, a pitanja ostavili na stranicama, jer čitaocima i dalje služe.
                </p>
              </div>
            </div>

            <div className="space-y-4 md:space-y-6">
              <h2 className={H2}>Da li su ključne reči i dalje bitne?</h2>
              <p className={P}>
                Jesu, kao opis onoga što stranica nudi. Broj ponavljanja nije bitan. Na našim stranicama svaka ima jednu glavnu reč: ona stoji u naslovu stranice, u glavnom naslovu, u prvom pasusu i u jednom podnaslovu. Kad rečenica sa njom zvuči nasilno, reč izbacimo.
              </p>
              <p className={P}>
                Druga stvar je važnija od ponavljanja: dve stranice istog sajta ne treba da ciljaju istu reč. Na svom sajtu smo to videli u Search Console-u. Za upit „google business profile cena“ Google je od juna do novembra 2026. prikazivao i tekst o ceni i stranicu usluge, prvi na prosečnoj poziciji 3,8, drugu na 14,9. Zato sada svaka od te dve stranice ima svoju reč.
              </p>
            </div>

            <div className="space-y-4 md:space-y-6">
              <h2 className={H2}>AI pretraga u 2026: šta Google zvanično kaže</h2>
              <p className={P}>
                Google je 10. jula 2026. ažurirao dokument o generativnim AI funkcijama u pretrazi. U njemu piše da je optimizacija za AI pretragu i dalje SEO. Za pojavljivanje u AI pregledima (AI Overviews) i u AI režimu (AI Mode), po Google-u, nema dodatnih uslova ni posebne optimizacije.
              </p>
              <p className={P}>
                Google u istom dokumentu kaže i šta vam ne treba: fajl llms.txt ili sličan „AI“ fajl, seckanje teksta na kratke delove, posebna verzija stranice za AI i poseban schema markup.
              </p>
              <p className={P}>
                Pew Research Center je u julu 2025. objavio merenje na 68.879 Google pretraga iz marta 2025, u SAD. Kad je iznad rezultata stajao AI sažetak, ljudi su kliknuli na neki rezultat u 8% slučajeva. Bez sažetka, u 15%. Na link unutar samog sažetka kliknuli su u 1%. Podatak je američki, ne srpski, ali jasno kaže jedno: to što vas AI sažetak pomene ne znači da će vas neko posetiti.
              </p>
            </div>

            <div className="space-y-4 md:space-y-6">
              <h2 className={H2}>Kako da izmerite posete iz AI pretrage</h2>
              <Lista
                stavke={[
                  'Search Console ima izveštaj o generativnoj AI pretrazi, dostupan svim sajtovima od 31. avgusta 2026. Pokazuje prikaze, ne klikove. Ako sajt ima malo prikaza u AI funkcijama, izveštaj se možda neće ni pojaviti.',
                  'Google Analytics 4 od 13. maja 2026. ima kanal „AI Assistant“, za posete sa AI asistenata kao što su ChatGPT, Gemini, Claude i Copilot. Google-ove AI preglede i AI režim taj kanal ne broji. Broji samo asistente koje GA4 prepozna, pa deo takvih poseta može da završi u drugim kanalima.',
                  'U podešavanjima Search Console-a od 31. avgusta 2026. postoji i opcija „Search generative AI“, kojom se sajt isključuje iz AI pregleda, AI režima i AI funkcija u Discoveru. Google piše da to ne menja rangiranje u ostatku pretrage. Klijentima je ne uključujemo bez razgovora, jer sajt tada nestaje iz tih prikaza.',
                ]}
              />
            </div>

            <div className="space-y-4 md:space-y-6">
              <h2 className={H2}>llms.txt i AI botovi: šta stvarno radi</h2>
              <p className={P}>
                llms.txt je predlog fajla koji AI alatima opisuje sajt. Google je 15. juna 2026. upisao u svoju dokumentaciju da ga pretraga ne koristi. Nijedan veliki AI provajder (OpenAI, Anthropic, Google, Perplexity, Microsoft) nije objavio da ga čita dok odgovara korisniku. Naš sajt ga ima, jer pravljenje traje desetak minuta, ali ga klijentima ne naplaćujemo i ne obećavamo ništa od njega.
              </p>
              <p className={P}>U fajlu robots.txt važno je razlikovati dve vrste AI botova:</p>
              <Lista
                stavke={[
                  'Botovi koji skupljaju tekst za treniranje modela: GPTBot (OpenAI) i ClaudeBot (Anthropic). Ako ih blokirate, rangiranje se ne menja.',
                  'Botovi koji indeksiraju za pretragu u svojim alatima: OAI-SearchBot (pretraga u ChatGPT-u), Claude-SearchBot i PerplexityBot. Ako njih blokirate, sajt nestaje iz tih alata.',
                ]}
              />
              <p className={P}>
                Google-Extended je Google-ov token za treniranje modela Gemini. Google piše da ne utiče na pojavljivanje u Google pretrazi.
              </p>
            </div>

            <div className="space-y-4 md:space-y-6">
              <h2 className={H2}>Brzina sajta: koliko stvarno utiče na rangiranje</h2>
              <p className={P}>
                Google piše da sistemi za rangiranje koriste Core Web Vitals, da ne postoji jedan presudan signal, i da dobar rezultat u izveštaju ne garantuje vrh pretrage. Mi to čitamo ovako: brzina presuđuje između dve podjednako korisne stranice. Važnija je za posetioca, koji ne čeka sporu stranicu.
              </p>
              <p className={P}>Granice za „dobro“, merene na 75% poseta i posebno za telefon i računar:</p>
              <Lista
                stavke={[
                  'LCP, koliko brzo se pojavi glavni sadržaj: do 2,5 sekunde',
                  'INP, koliko brzo stranica odgovori na klik: do 200 milisekundi',
                  'CLS, koliko se sadržaj pomera dok se stranica učitava: do 0,1',
                ]}
              />
            </div>

            <div className="space-y-4 md:space-y-6">
              <h2 className={H2}>Lokalni SEO za firme u Beogradu i Srbiji</h2>
              <p className={P}>
                Za lokalne rezultate Google navodi tri faktora: relevantnost (koliko profil odgovara pretrazi), udaljenost i istaknutost (koliko je firma poznata, između ostalog po linkovima ka njoj i po recenzijama). Koliko koji faktor vredi, Google ne objavljuje. Ako vam neko navede procenat „težine“ za recenzije ili kategoriju, to nije Google-ov podatak. Google takođe piše da bolja lokalna pozicija ne može da se plati.
              </p>
              <p className={P}>Šta proverimo pre svega ostalog:</p>
              <Lista
                stavke={[
                  'Naziv profila je stvarni naziv firme. Grad, usluga ili slogan u nazivu su, po Google-u, razlog za suspenziju profila.',
                  'Naziv, adresa i telefon su isti na profilu, na sajtu i u direktorijumima. Telefon pišemo sa +381, adresu uvek istim oblikom.',
                  'Firma koja ide kod klijenata sakriva adresu i upisuje područje rada. Firma kod koje klijenti dolaze mora na adresi da ima stalnu tablu i nekoga ko ih prima u radnom vremenu.',
                  'Recenzije tražimo od svih klijenata. Kad se link za recenziju šalje samo zadovoljnima, Google to zove „review gating“ i zabranjuje ga.',
                  'Schema markup na sajtu ne ubacuje firmu u rezultate na mapi. Ti rezultati dolaze iz Google Business profila.',
                ]}
              />
              <p className={P}>
                Kako se profil podešava korak po korak opisali smo u{' '}
                <Link href="/blog/google-business-profil" className="text-wine-text underline hover:no-underline">vodiču za Google Business profil</Link>.
              </p>
            </div>

            <div className="bg-ink-bg border border-ink-border rounded-2xl p-4 sm:p-6 md:p-8">
              <h2 className="font-display font-medium text-xl md:text-2xl text-ink-text mb-4 text-balance">SEO u 2026: kratak spisak</h2>
              <ol className="space-y-3 text-ink-muted leading-relaxed max-w-[32em]">
                {[
                  'Pišite za ljude i odgovorite na pitanje. Dužina nije cilj.',
                  'Jedna glavna reč po stranici, na prirodnim mestima, i dve stranice nikad na istoj reči.',
                  'Za AI pretragu ne treba poseban trik. Treba stranica koju Google može da indeksira, sa konkretnim podacima u tekstu.',
                  'Posete iz AI pretrage pratite u Search Console-u i u GA4, i računajte da brojevi nisu potpuni.',
                  'llms.txt nije SEO usluga. Ne plaćajte ga kao takvu.',
                  'Lokalna firma prvo uređuje Google Business profil.',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="text-wine-text font-bold shrink-0">{i + 1}.</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ol>
            </div>

            <hr className="border-ink-border my-8 md:my-12" />

            {/* CTA */}
            <div className="text-center py-4 md:py-6">
              <h3 className="font-display font-medium text-2xl md:text-3xl lg:text-4xl text-ink-text mb-6 leading-tight text-balance">
                Ne znate šta od ovoga vaš sajt već radi?
              </h3>
              <p className="mb-8 md:mb-10 text-ink-muted text-lg md:text-xl max-w-[28em] mx-auto text-pretty">
                Na besplatnoj konsultaciji pogledamo vaš sajt i Google Business profil i kažemo šta prvo treba promeniti. Osnovni SEO je uračunat u izradu sajta i u vođenje profila, a napredni i lokalni SEO ulazi u Pro paket sajta, sa cenom na stranici{' '}
                <Link href="/cene" className="text-wine-text underline hover:no-underline">Cene</Link>.
              </p>
              <Link
                href="/kontakt"
                className="bg-wine hover:bg-wine-bright text-ink-text px-8 py-5 md:px-10 md:py-6 rounded-xl font-medium inline-block transition-colors text-sm md:text-base"
              >
                Zakažite besplatnu konsultaciju
              </Link>
            </div>

            {/* Izvori: pravilo vlasnika „100% tačno" (P4-1). */}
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
              <p className="text-sm mt-4 mb-0">Stranice su pročitane između avgusta i novembra 2026.</p>
            </div>
          </div>

          {/* Related links */}
          {/* #29: tekst u osi sa člankom (isti bočni razmak kao kartica članka). */}
          <div className="mt-12 px-6 py-6 md:px-12 md:py-8 lg:px-16 bg-ink-surface border border-ink-border rounded-2xl">
            <h3 className="font-display font-medium text-xl md:text-2xl text-ink-text mb-4">Povezani tekstovi</h3>
            <ul className="space-y-2 lista-meta">
              <li><Link href="/blog/google-business-profil" className="text-wine-text hover:text-ink-text font-medium">Vodič za Google Business profil →</Link></li>
              <li><Link href="/usluge/izrada-sajtova" className="text-wine-text hover:text-ink-text font-medium">Izrada sajtova u Beogradu, sa ugrađenim SEO-om →</Link></li>
              <li><Link href="/blog/koliko-kosta-izrada-sajta" className="text-wine-text hover:text-ink-text font-medium">Koliko košta izrada sajta u Srbiji →</Link></li>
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
