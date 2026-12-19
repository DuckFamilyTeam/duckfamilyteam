import type { Metadata } from 'next'
import Zaglavlje from '@/components/zum/Zaglavlje'
import Podnozje from '@/components/zum/Podnozje'
import Crtez from '@/components/svetla/Crtez'
import { Dugmad, Heroj, Redovi, Traka } from '@/components/svetla/delovi'
import Link from 'next/link'
import Image from 'next/image'
import FaqAccordion from '@/components/FaqAccordion'
import { ORGANIZACIJA_ID, RADNO_VREME } from '@/lib/firma'
import BrowserFrame from '@/components/BrowserFrame'
import Voznja, { type Smer } from '@/components/svetla/Voznja'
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

/** Kud kamera ide posle svake sekcije. */
const PUT: Smer[] = ['desno', 'dole', 'desno', 'desno', 'gore']

export default function IzradaSajtovaPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Zaglavlje />
      <main id="glavni-sadrzaj" className="pod">
        <Voznja put={PUT}>
        <Heroj
          boja="tirkiz"
          mrvice={[{ naziv: 'Izrada sajtova' }]}
          natpis="Next.js i Astro sajtovi"
          naslov={<>Izrada sajtova u Beogradu, gotovih za {sajtRok}</>}
          desno={<Crtez prizor="noviSajt" opis="Sajt Mobilnog vulkanizera Milana na računaru i na telefonu" />}
        >
          <p>
            Izrada sajtova za firme iz Beograda: Next.js ili Astro sajt sa osnovnim SEO-om, od {sajtCenaMin} do {formatBroj(sajtCenaMax)}{' '}evra.
          </p>
          <Dugmad>
            <Link href="#kontakt" className="z-dugme">Zakažite besplatnu konsultaciju</Link>
            <Link href="#cena" className="z-linija">Pogledaj cenu</Link>
          </Dugmad>
        </Heroj>

        {/* Dokaz da tvrdnja o brzom sajtu nije samo tvrdnja (vizuelna provera, krug 7). */}
        <Traka boja="pesak" naslov="Milanov mobilni servis za gume, izrađen i optimizovan kod nas" dve>
          <p className="natpis">Primer sajta koji smo izradili</p>
          <BrowserFrame
            url="mobilnivulkanizermilan.com"
            caption="mobilnivulkanizermilan.com, snimak septembar 2026."
          >
            <Image
              src="/img/milan-vulkanizer-sajt-screenshot.webp"
              alt="Naslovna strana sajta mobilnivulkanizermilan.com koji smo izradili za Milana"
              width={1264}
              height={800}
              sizes="(min-width: 821px) 55vw, 92vw"
            />
          </BrowserFrame>
          <Link href="/rezultati/mobilni-vulkanizer-milan" className="z-link">
            Pogledajte ceo slučaj, 306{' '}odsto povraćaja za{' '}pet{' '}meseci
          </Link>
          {/* N-022: linkovi na srodne usluge, tekst linka = reč te stranice iz mape. */}
          <p>
            Za Milana smo i{' '}
            <Link href="/usluge/google-ads">Google Ads agencija</Link>{' '}
            i{' '}
            <Link href="/usluge/google-business-profil">agencija za Google Business profil</Link>
            : uz sajt mu vodimo oglase i profil na mapi.
          </p>
        </Traka>

        <Traka boja="plava" naslov="Zašto Next.js ili Astro umesto WordPress-a" dve>
          <p>
            WordPress sajt zavisi od dodataka koje treba stalno ažurirati, a svaki dodatak je još koda koji se učitava. Next.js i Astro stranicu generišu unapred, pa posetilac odmah dobija gotovu stranicu.
          </p>
          <p>
            Google piše da koristi Core Web Vitals u rangiranju, ali da nijedan signal nije presudan. Brzina je zato pre svega važna posetiocu koji vas traži sa telefona. Cilj nam je da sajt prođe Google-ove granice, na primer da se glavni sadržaj pojavi za najviše 2,5{' '}sekunde.
          </p>
        </Traka>

        <Traka boja="zuta" naslov="Koliko košta izrada sajta" id="cena">
          <p>
            Kad izaberete paket, otvara se forma za zakazivanje sa vašim izborom. Kako da uporedite dve ponude piše u tekstu{' '}
            <Link href="/blog/koliko-kosta-izrada-sajta">koliko košta izrada sajta</Link>
            .
          </p>
          <PaketiSajta />
          <p>
            Održavanje je odvojeno od izrade:{' '}
            {planoviOdrzavanja.map((o) => `${formatEvra(o.cena)} mesečno (${o.sati.replace(' mesečno', '')})`).join(' ili ')}.{' '}
            <Link href="/cene#odrzavanje">Šta ulazi u održavanje</Link>
          </p>
        </Traka>

        <Traka boja="menta" naslov="Šta je uključeno u svaki sajt">
          <Redovi stavke={ukljuceno} />
        </Traka>

        <Traka boja="bela" naslov="Pitanja o izradi sajtova u Beogradu" dve>
          <FaqAccordion
            pitanja={faqPitanja.mainEntity.map((item) => ({
              question: item.name,
              answer: item.acceptedAnswer.text,
            }))}
          />
        </Traka>
        </Voznja>
      </main>
      <Podnozje
        naslov="Pokrenite novi sajt"
        opis="Recite nam čime se bavite i do kada vam sajt treba, pa dobijate obim posla i cenu."
      />
    </>
  )
}
