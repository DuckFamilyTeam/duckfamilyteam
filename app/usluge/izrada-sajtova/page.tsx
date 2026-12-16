import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import FaqAccordion from '@/components/FaqAccordion'
import { ORGANIZACIJA_ID, RADNO_VREME } from '@/lib/firma'
import PodvucenaRec from '@/components/PodvucenaRec'
import BrowserFrame from '@/components/BrowserFrame'
import PaketiSajta from '@/components/cene/PaketiSajta'
import {
  formatBroj,
  formatEvra,
  odrzavanjeCenaMax,
  odrzavanjeCenaMin,
  paketiSajta,
  planoviOdrzavanja,
  sajtCenaMax,
  sajtCenaMin,
  sajtRok,
} from '@/lib/cenaPodaci'
import PotezRazdelnik from '@/components/PotezRazdelnik'
import ListaBezOkvira from '@/components/ListaBezOkvira'
import { OG_SLIKE } from '@/lib/og'

/**
 * Tekst prepisan 2026-11-29 (P4-5, nalazi N-019, N-020, N-022, N-024, N-027). Primarna reč
 * „izrada sajtova Beograd" (`kljucne-reci.md`). Rok je od 2026-12-16 7 do 10 dana,
 * a cena su tri paketa umesto cene po tipu biznisa (vlasnik).
 */

// „od 9 do 22" iz jedinog izvora radnog vremena (lib/firma.ts).
const SAT_OD = Number(RADNO_VREME.otvara.slice(0, 2))
const SAT_DO = Number(RADNO_VREME.zatvara.slice(0, 2))

const NASLOV = 'Izrada sajtova Beograd: brzi sajtovi za lokalne firme'
const OPIS = `Izrada sajtova za firme iz Beograda: Next.js ili Astro sajt sa osnovnim SEO-om, od ${sajtCenaMin} do ${formatBroj(sajtCenaMax)} evra, gotov za ${sajtRok}. Besplatna konsultacija.`

export const metadata: Metadata = {
  title: { absolute: NASLOV },
  description: OPIS,
  alternates: {
    canonical: 'https://www.duckfamilyteam.online/usluge/izrada-sajtova',
  },
  openGraph: {
    images: OG_SLIKE,
    title: NASLOV,
    description: OPIS,
    url: 'https://www.duckfamilyteam.online/usluge/izrada-sajtova',
    type: 'website',
  },
}

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Izrada sajtova',
  description:
    `Izrada Next.js i Astro sajtova za firme iz Beograda i Srbije, sa osnovnim SEO-om i rokom od ${sajtRok}.`,
  // Ista organizacija kao u app/layout.tsx, preko `@id`, ne nov entitet.
  provider: { '@id': ORGANIZACIJA_ID },
  areaServed: [
    { '@type': 'Country', name: 'Serbia' },
    { '@type': 'City', name: 'Beograd' },
  ],
  serviceType: 'Izrada web sajtova',
  // AggregateOffer, ne Offer: cena nije jedna, nego tri paketa.
  // Brojevi se izvode iz `lib/cenaPodaci.ts`, da ne mogu da se raziđu sa cenovnikom.
  offers: {
    '@type': 'AggregateOffer',
    priceCurrency: 'EUR',
    lowPrice: String(sajtCenaMin),
    highPrice: String(sajtCenaMax),
    offerCount: String(paketiSajta.length),
    description: `Tri paketa izrade sajta: ${paketiSajta.map((p) => `${p.naziv} ${p.cena} evra`).join(', ')}.`,
  },
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Početna', item: 'https://www.duckfamilyteam.online' },
    { '@type': 'ListItem', position: 2, name: 'Izrada sajtova', item: 'https://www.duckfamilyteam.online/usluge/izrada-sajtova' },
  ],
}

// Pitanja za vidljivu sekciju FAQ. FAQPage markup je uklonjen 2026-11-27 (odluka
// vlasnika): Google ga od maja 2026 ne prikazuje (`znanje/08`).
const faqPitanja = {
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Koliko košta izrada sajta?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: `${paketiSajta.map((p) => `${p.naziv} je ${formatBroj(p.cena)} evra`).join(', ')}. Plaćate jednom, a šta ulazi u koji paket piše iznad. Održavanje je posebno, ${odrzavanjeCenaMin} ili ${odrzavanjeCenaMax} evra mesečno, i nije obavezno.`,
      },
    },
    {
      '@type': 'Question',
      name: 'Koliko dugo traje izrada sajta?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: `Od ${sajtRok}, od kad imamo vaše tekstove i fotografije. Ako kasni sadržaj ili ima više krugova izmena, za toliko se pomera i rok.`,
      },
    },
    {
      '@type': 'Question',
      name: 'Da li će sajt biti optimizovan za Google?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Da. Svaki sajt dobija naslov i opis za svaku stranicu, strukturisane podatke (JSON-⁠LD), mapu sajta i brzo učitavanje, bez posebne naplate. Napredni i lokalni SEO ulazi u Pro paket.',
      },
    },
    {
      '@type': 'Question',
      name: 'Već imam sajt, možete li ga samo poboljšati?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Da. Sređujemo brzinu učitavanja, SEO osnove i prikaz na telefonu, a ako treba i ceo izgled. Cena redizajna je po dogovoru: zavisi od vaših želja, veličine posla i hitnosti.',
      },
    },
    {
      '@type': 'Question',
      name: 'Da li moram da dođem kod vas?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: `Ne mora. Sve može telefonom i mejlom, a ako vam je lakše uživo, primamo vas u Sremčici svakog dana od ${SAT_OD} do ${SAT_DO} ili dolazimo kod vas.`,
      },
    },
  ],
}

const ukljuceno = [
  { title: 'SEO osnove', desc: 'Naslov i opis svake stranice, raspored naslova, strukturisani podaci (JSON-⁠LD) i mapa sajta.' },
  { title: 'Brzo učitavanje', desc: 'Cilj su Google-ove granice za Core Web Vitals, na primer glavni sadržaj za najviše 2,5 sekunde.' },
  { title: 'Mobilno prilagođen', desc: 'Dizajn koji radi na svim ekranima, od telefona do velikog monitora.' },
  { title: 'Sigurnost', desc: 'HTTPS i bezbednosna zaglavlja, bez dodataka koje treba stalno ažurirati.' },
  { title: 'Izgled linka na mrežama', desc: 'Kad neko podeli link na Facebook-u ili Instagramu, prikažu se naslov, opis i slika koje smo podesili.' },
  { title: 'Merenje u GA4', desc: 'Posete i pozivi se mere od prvog dana, uz pristanak posetioca na kolačiće.' },
]

export default function IzradaSajtovaPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Navbar />
      <main id="glavni-sadrzaj" className="bg-ink-bg text-ink-text pt-28 md:pt-40 pb-20 px-6 md:px-12">
        <div className="max-w-5xl mx-auto">

          {/* ── BREADCRUMB ── */}
          <nav className="mb-8 font-mono text-xs text-ink-muted flex items-center gap-2 uppercase tracking-widest" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-ink-text transition">Početna</Link>
            <span>/</span>
            <span className="text-ink-text">Izrada sajtova</span>
          </nav>

          {/* ── HERO ── */}
          <section className="mb-20 grid lg:grid-cols-12 gap-10 lg:items-center">
            <div className="lg:col-span-7">
              <div className="font-mono text-xs uppercase tracking-[0.12em] text-wine-text mb-4">
                Next.js i Astro sajtovi
              </div>
              <h1 className="font-display font-medium text-4xl md:text-6xl leading-[1.1] tracking-tight mb-6 text-balance">
                Izrada sajtova u Beogradu, gotovih za <PodvucenaRec>{sajtRok}</PodvucenaRec>
              </h1>
              <p className="text-lg text-ink-muted leading-relaxed max-w-[28em] text-pretty mb-8">
                Izrada sajtova za firme iz Beograda: Next.js ili Astro sajt sa osnovnim SEO-om, od {sajtCenaMin} do {formatBroj(sajtCenaMax)}{' '}evra.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="#kontakt" className="bg-wine hover:bg-wine-bright text-ink-text px-10 py-5 rounded-xl font-semibold text-base text-center transition-colors shadow-lg shadow-wine/20">
                  Zakažite besplatnu konsultaciju
                </Link>
                <Link href="#cena" className="px-10 py-5 rounded-xl font-semibold text-base text-center border-2 border-ink-border hover:border-wine transition-colors">
                  Pogledaj cenu
                </Link>
              </div>
            </div>
            {/* Širina ograničena ispod 1024 px: na 768 je ceo okvir bio visok
                oko 578 px i gurao sadržaj ispod preloma (vizuelna provera,
                krug 12, ispravka 3b). Sada je oko 337 px, bez sečenja crteža. */}
            <div className="lg:col-span-5 max-w-md mx-auto w-full lg:max-w-none">
              {/* .svg, u istom jeziku kao GBP i blog ilustracije (tanka
                  parchment linija, wine akcenat, bez teksta i brojki u slici),
                  zamenjuje stari sjajni raster sa munjom i perspektivnom mrežom
                  (vizuelna provera krug 9/10, stavka Vizuali: "dva jezika
                  heroja"). Wireframe stranice u prozoru pregledača, sa
                  kursorom koji klikće na dugme. */}
              <Image
                src="/img/usluge-izrada-sajtova.svg"
                unoptimized
                alt="Wireframe stranice sajta u prozoru pregledača, sa kursorom koji klikće na dugme za akciju"
                width={1000}
                height={753}
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="w-full h-auto rounded-2xl border border-ink-border"
                priority
              />
            </div>
          </section>

          {/* ── PRIMER SAJTA ──
              Dodatni dokaz da "brz sajt koji rangira" nije samo tvrdnja: isti
              snimak kao na studiji slučaja Milan (vizuelna provera, krug 7,
              ispravka 5g). */}
          <section className="mb-20">
            <div className="font-mono text-xs uppercase tracking-widest text-wine-text mb-3">
              Primer sajta koji smo izradili
            </div>
            <h2 className="font-display font-medium text-2xl md:text-3xl tracking-tight mb-6 max-w-2xl text-balance">
              Milanov mobilni servis za gume, izrađen i optimizovan kod nas
            </h2>
            <BrowserFrame
              url="mobilnivulkanizermilan.com"
              caption="mobilnivulkanizermilan.com · snimak septembar 2026."
              className="max-w-3xl"
            >
              <Image
                src="/img/milan-vulkanizer-sajt-screenshot.webp"
                alt="Naslovna strana sajta mobilnivulkanizermilan.com koji smo izradili za Milana"
                width={1264}
                height={800}
                sizes="(min-width: 1024px) 55vw, 90vw"
                className="w-full h-auto"
              />
            </BrowserFrame>
            <Link
              href="/rezultati/mobilni-vulkanizer-milan"
              className="inline-flex items-center gap-2 min-h-[44px] text-wine-text hover:text-ink-text font-medium mt-4 text-sm"
            >
              Pogledajte ceo slučaj, 306{' '}odsto povraćaja za{' '}pet{' '}meseci{' '}→
            </Link>
            {/* N-022: linkovi na srodne usluge, tekst linka = reč te stranice iz mape. */}
            <p className="text-ink-muted leading-relaxed mt-6 max-w-[34em] text-pretty">
              Za Milana smo i{' '}
              <Link href="/usluge/google-ads" className="text-wine-text underline hover:no-underline">Google Ads agencija</Link>{' '}
              i{' '}
              <Link href="/usluge/google-business-profil" className="text-wine-text underline hover:no-underline">agencija za Google Business profil</Link>
              : uz sajt mu vodimo oglase i profil na mapi.
            </p>
          </section>

          {/* ── ZAŠTO ── */}
          <section className="mb-20">
            <PotezRazdelnik className="mb-4" />
            <h2 className="font-display font-medium text-3xl md:text-4xl tracking-tight mb-6 text-balance">
              Zašto Next.js ili Astro umesto WordPress-a
            </h2>
            <p className="text-ink-muted leading-relaxed mb-4 max-w-[34em] text-pretty">
              WordPress sajt zavisi od dodataka koje treba stalno ažurirati, a svaki dodatak je još koda koji se učitava. Next.js i Astro stranicu generišu unapred, pa posetilac odmah dobija gotovu stranicu.
            </p>
            <p className="text-ink-muted leading-relaxed mb-10 max-w-[34em] text-pretty">
              Google piše da koristi Core Web Vitals u rangiranju, ali da nijedan signal nije presudan. Brzina je zato pre svega važna posetiocu koji vas traži sa telefona. Cilj nam je da sajt prođe Google-ove granice, na primer da se glavni sadržaj pojavi za najviše 2,5{' '}sekunde.
            </p>
          </section>

          {/* ── TIPOVI SAJTOVA ── */}
          <section id="cena" className="mb-20">
            <PotezRazdelnik className="mb-4" />
            <h2 className="font-display font-medium text-3xl md:text-4xl tracking-tight mb-3 text-balance">
              Koliko košta izrada sajta
            </h2>
            <p className="text-ink-muted leading-relaxed mb-10 max-w-[34em] text-pretty">
              Kad izaberete paket, otvara se forma za zakazivanje sa vašim izborom. Kako da uporedite dve ponude piše u tekstu{' '}
              <Link href="/blog/koliko-kosta-izrada-sajta" className="text-wine-text underline underline-offset-2 hover:text-ink-text transition">
                koliko košta izrada sajta
              </Link>
              .
            </p>
            <PaketiSajta />
            <p className="mt-6 text-ink-muted leading-relaxed max-w-[40em] text-pretty">
              Održavanje je odvojeno od izrade:{' '}
              {planoviOdrzavanja.map((o) => `${formatEvra(o.cena)} mesečno (${o.sati.replace(' mesečno', '')})`).join(' ili ')}.{' '}
              <Link href="/cene#odrzavanje" className="text-wine-text underline underline-offset-2 hover:text-ink-text transition">
                Šta ulazi u održavanje
              </Link>
            </p>
          </section>

          {/* ── ŠTA JE UKLJUČENO ── */}
          <section className="mb-20">
            <PotezRazdelnik className="mb-4" />
            <h2 className="font-display font-medium text-3xl md:text-4xl tracking-tight mb-10 text-balance">
              Šta je uključeno u svaki sajt
            </h2>
            <ListaBezOkvira stavke={ukljuceno} />
          </section>

          {/* ── FAQ ── */}
          <section className="mb-20">
            <PotezRazdelnik className="mb-4" />
            <h2 className="font-display font-medium text-3xl md:text-4xl tracking-tight mb-10 text-balance">
              Pitanja o izradi sajtova u Beogradu
            </h2>
            <FaqAccordion
              pitanja={faqPitanja.mainEntity.map((item) => ({
                question: item.name,
                answer: item.acceptedAnswer.text,
              }))}
            />
          </section>

        </div>
      </main>
      <Footer
        ctaHeading="Pokrenite novi sajt"
        ctaDescription="Recite nam čime se bavite i do kada vam sajt treba, pa dobijate obim posla i cenu."
      />
    </>
  )
}
