import type { Metadata } from 'next'
import localFont from 'next/font/local'
import Script from 'next/script'
import { Analytics } from '@vercel/analytics/next'
import CookieConsent from '@/components/CookieConsent'
import Aurora from '@/components/Aurora'
import MotionRuntime from '@/components/MotionRuntime'
import { GA_MEASUREMENT_ID, GA_DOZVOLJENI_HOSTOVI } from '@/lib/analytics'
import {
  SITE_URL,
  ORGANIZACIJA_ID,
  NAZIV,
  TELEFON,
  MEJL,
  ADRESA,
  RADNO_VREME,
  MAPA_URL,
} from '@/lib/firma'
import './globals.css'

// latin-ext nosi č, ć, š, ž, đ — praktično svaka srpska rečenica ima bar jedno
// od tih slova, pa je taj podskup na ovom sajtu kritičan, ne opcioni.
//
// Težina 400 je 2026-09-27 uklonjena radi LCP-a (manje font fajlova za preuzimanje
// pre prvog prikaza). Provereno pre uklanjanja: `font-display` bez eksplicitne
// `font-medium`/`font-semibold` klase (dakle na 400) postoji samo na par sitnih,
// dekorativnih mesta (brojevi numerisanih listi u blogu, cifra u „step-dot“ na
// početnoj, ogroman upola providan navodnik u Testimonials) — tamo će sad pasti
// na najbližu učitanu težinu (500), vizuelno gotovo neprimetno.
//
// Težina 600 je 2026-11-02 uklonjena iz istog razloga. Prebrojano pre uklanjanja:
// `font-display font-semibold` je postojalo na tačno 2 mesta (broj „306%" na
// početnoj, 30px, i brojevi u Metrics, 48px) naspram 219 mesta na `font-medium`.
// Oba su prebačena na `font-medium`. Fraunces sada nosi jednu težinu.
//
// Fontovi su od 2026-12-05 lokalni i isečeni (krug 29, prag fontova ≤ 100 KB).
// Ranije je next/font/google za latin-ext slao ceo podskup (~43 KB u dva fajla),
// a sajt iz njega koristi samo č ć š ž đ (velika i mala). Sada: latinični fajl
// isti kao Google-ov, plus mali fajl samo sa srpskim slovima, sa istim imenom
// porodice i odvojenim `unicode-range`, kao što je radio Google. Ukupno ~79 KB.
// Licence i opis izmena: app/fonts/README.md. IBM Plex ima rezervisano ime
// „Plex“ (OFL), pa isečena kopija nosi ime „Duck Sans“. Vrednosti moraju biti
// napisane doslovno (next/font ne prima konstante).

const fraunces = localFont({
  src: './fonts/fraunces-500-latin.woff2',
  weight: '500',
  style: 'normal',
  variable: '--font-display',
  display: 'swap',
  preload: true,
  adjustFontFallback: 'Times New Roman',
  declarations: [
    { prop: 'font-family', value: 'fraunces' },
    { prop: 'unicode-range', value: 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD' },
  ],
})
const frauncesSr = localFont({
  src: './fonts/fraunces-500-sr-latin.woff2',
  weight: '500',
  style: 'normal',
  variable: '--font-display-sr',
  display: 'swap',
  preload: true,
  adjustFontFallback: false,
  declarations: [
    { prop: 'font-family', value: 'fraunces' },
    { prop: 'unicode-range', value: 'U+0106-0107, U+010C-010D, U+0110-0111, U+0160-0161, U+017D-017E' },
  ],
})

// 600 je dodat 2026-09-27: dugmad (`font-semibold`), `font-bold` i <strong> su
// tražili težinu koja nije bila učitana, pa ih je browser „podebljavao“ sam
// (lažni bold, razmazana slova na CTA dugmadima). Sada postoji prava 600 težina.
// Sve tri težine (400/500/600) su i dalje potrebne: 600 nosi SVE primarne CTA
// dugmad na sajtu (`font-semibold`, ~25 mesta), 500 je najčešća težina teksta na
// sajtu, a 400 je podrazumevana težina pasusa. Nijedna se nije mogla ukloniti bez
// vidljive štete, za razliku od Fraunces 400 i cele porodice IBM Plex Mono iznad.
const duckSans = localFont({
  src: './fonts/duck-sans-latin.woff2',
  weight: '400 600',
  style: 'normal',
  variable: '--font-sans',
  display: 'swap',
  preload: true,
  adjustFontFallback: 'Arial',
  declarations: [
    { prop: 'font-family', value: 'duckSans' },
    { prop: 'unicode-range', value: 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD' },
  ],
})
const duckSansSr = localFont({
  src: './fonts/duck-sans-sr-latin.woff2',
  weight: '400 600',
  style: 'normal',
  variable: '--font-sans-sr',
  display: 'swap',
  preload: true,
  adjustFontFallback: false,
  declarations: [
    { prop: 'font-family', value: 'duckSans' },
    { prop: 'unicode-range', value: 'U+0106-0107, U+010C-010D, U+0110-0111, U+0160-0161, U+017D-017E' },
  ],
})
// Ćirilica samo za retka mesta (npr. „.срб“ u članku o ceni sajta); ne učitava
// se unapred, pregledač je preuzima tek kad na strani ima ćiriličnog teksta.
const duckSansCir = localFont({
  src: './fonts/duck-sans-sr-cirilica.woff2',
  weight: '400 600',
  style: 'normal',
  variable: '--font-sans-cir',
  display: 'swap',
  preload: false,
  adjustFontFallback: false,
  declarations: [
    { prop: 'font-family', value: 'duckSans' },
    { prop: 'unicode-range', value: 'U+0402, U+0408-040B, U+040F-0418, U+041A-0428, U+0430-0438, U+043A-0448, U+0452, U+0458-045B, U+045F' },
  ],
})

// IBM Plex Mono je 2026-09-27 uklonjen u celini radi LCP-a (treća samohostovana
// porodica fontova, dodatni network zahtevi za sitne oznake/brojeve/cene koje se
// pojavljuju odmah iznad preloma na svakoj stranici — breadcrumb, eyebrow, cene).
// `font-mono` u tailwind.config.js sad vodi na sistemski monospace stek umesto na
// ovu porodicu: brojevi i cene ostaju monospace (poravnati, fiksne širine cifara),
// samo bez Plex Mono-ovih specifičnih slovnih oblika.

const siteUrl = SITE_URL

// Jedan @id za firmu: stranice usluga, /kontakt i /o-nama upućuju na isti
// entitet preko ovog `@id` umesto da prave sopstvenu organizaciju.
// Konstanta je u lib/firma.ts: Next dozvoljava da layout izvozi samo poznati
// skup imena (default, metadata, viewport…), pa izvoz odavde obara
// `tsc --noEmit` na generisanim tipovima u .next/types.
const ORGANIZATION_ID = ORGANIZACIJA_ID

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Google Ads, Google profil i sajtovi | Duck Family Team',
    template: '%s | Duck Family Team',
  },
  description:
    'Duck Family Team iz Beograda vodi Google Ads kampanje i Google Business profile i pravi sajtove za lokalne firme, bez ugovora. Besplatna konsultacija.',
  authors: [{ name: 'Duck Family Team', url: siteUrl }],
  creator: 'Duck Family Team',
  publisher: 'Duck Family Team',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  // openGraph.images i twitter.images namerno nisu navedeni — sliku isporučuje
  // app/opengraph-image.tsx, pa se generiše iz koda i ne može da nedostaje.
  openGraph: {
    type: 'website',
    locale: 'sr_RS',
    url: siteUrl,
    siteName: 'Duck Family Team',
    title: 'Duck Family Team | Marketing agencija Beograd',
    description:
      'Google Ads kampanje, Google Business profil i sajtovi za lokalne firme iz Beograda, sa mesečnim izveštajem u PDF-u.',
  },
  // Naslov i opis za Twitter namerno nisu ovde: Next ih tada preuzima iz
  // `openGraph` svake stranice, umesto da sve stranice nose naslov početne.
  twitter: {
    card: 'summary_large_image',
  },
  // Namerno bez `alternates.canonical` na nivou layouta: taj canonical nasleđuje
  // SVAKA stranica koja ne postavi sopstveni, pa je npr. 404 stranica tvrdila da
  // je kanonska adresa početna. Svaka stranica postavlja svoj canonical sama.
  verification: {
    google: 'c13b37c4c11f0b33',
  },
}

const webSiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${siteUrl}/#sajt`,
  name: 'Duck Family Team',
  url: siteUrl,
  description: 'Agencija za Google Ads, Google Business profil i izradu sajtova za firme u Beogradu i Srbiji.',
  inLanguage: 'sr-Latn-RS',
  publisher: { '@id': ORGANIZATION_ID },
}

const googleMapsUrl = MAPA_URL

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': ORGANIZATION_ID,
  // Naziv mora da bude identičan nazivu na Google Business profilu, koji je
  // 20.08.2026 skraćen na „Duck Family Team". Stari, duži oblik ostaje kao
  // alternateName jer se po njemu ljudi i dalje pretražuju.
  name: NAZIV,
  alternateName: 'Duck Family Team - Online Marketing',
  url: siteUrl,
  logo: `${siteUrl}/img/logo-za-nasu-agenciju.png`,
  image: `${siteUrl}/img/logo-za-nasu-agenciju.png`,
  description: 'Agencija za Google Ads, Google Business profil i izradu sajtova za firme u Beogradu i Srbiji.',
  telephone: TELEFON,
  email: MEJL,
  address: {
    '@type': 'PostalAddress',
    streetAddress: ADRESA.ulica,
    addressLocality: ADRESA.mesto,
    addressRegion: ADRESA.grad,
    postalCode: ADRESA.postanskiBroj,
    addressCountry: ADRESA.drzava,
  },
  hasMap: googleMapsUrl,
  // Isti oblik kao na stranicama usluga (app/usluge/*), da sve stranice
  // prijavljuju isto područje. Srbija ostaje, jer se sajtovi rade i van
  // Beograda; Beograd se dodaje kao lokalni signal.
  areaServed: [
    { '@type': 'Country', name: 'Serbia' },
    { '@type': 'City', name: 'Beograd' },
  ],
  // Radno vreme je isto kao na Google Business profilu: svih sedam dana,
  // vrednost iz lib/firma.ts, koju čitaju i futer i /kontakt.
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: [
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday',
      'Sunday',
    ],
    opens: RADNO_VREME.otvara,
    closes: RADNO_VREME.zatvara,
  },
  sameAs: ['https://www.instagram.com/duckfamilyteam/', googleMapsUrl],
  priceRange: '$$',
  serviceType: ['Google Ads', 'Google Business profil', 'Izrada sajtova'],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // suppressHydrationWarning je ovde obavezan: inline skripta u <head> doda
    // klasu `js` na <html> pre nego što React krene da hidratira, pa se server
    // i klijent nužno razlikuju baš u tom atributu. Isti obrazac koriste i
    // biblioteke za temu (next-themes). Ne utiče na decu, samo na ovaj element.
    <html
      lang="sr-Latn-RS"
      suppressHydrationWarning
      className={`${fraunces.variable} ${frauncesSr.variable} ${duckSans.variable} ${duckSansSr.variable} ${duckSansCir.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        {/* Sve što se skriva pre ulazne animacije skriveno je pod `.js` klasom.
            Ova skripta je jedini način da se klasa postavi PRE prvog paint-a —
            zato je inline i blokirajuća, a ne `next/script`. Ako JavaScript ne
            radi, klase nema, ništa se ne skriva i ceo sadržaj je odmah vidljiv.
            Time je i stari <noscript> blok postao nepotreban. */}
        {/* Ista skripta odlučuje i da li se baner za kolačiće prikazuje: ako u
            localStorage nema izbora, doda klasu `cc-open` pre prvog paint-a, pa
            se baner iscrta zajedno sa sadržajem umesto posle hidracije (vidi
            components/CookieConsent.tsx — to je ranije bio LCP element). */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(d){d.classList.add('js');try{if(!localStorage.getItem('cookie_consent'))d.classList.add('cc-open')}catch(e){d.classList.add('cc-open')}})(document.documentElement)`,
          }}
        />
      </head>
      <body className="font-sans antialiased bg-ink-bg text-ink-text">
        {/* Consent Mode v2, osnovni režim. Ovde se samo pripremi `gtag` red i
            podrazumevano stanje `denied`; sam gtag.js se učitava TEK posle
            pristanka (loadGoogleAnalytics u CookieConsent.tsx), pa Google pre
            izbora posetioca ne dobija nijedan zahtev. Reklamni tagovi su
            uklonjeni sa sajta, pa se ad_* nikad ne odobrava. */}
        <Script id="consent-default" strategy="beforeInteractive">
          {`
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('consent', 'default', {
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  analytics_storage: 'denied',
  wait_for_update: 500
});
gtag('js', new Date());
gtag('config', '${GA_MEASUREMENT_ID}');
try {
  // gtag.js samo na produkcijskom domenu (lib/analytics.ts, GA_DOZVOLJENI_HOSTOVI).
  if (${JSON.stringify(GA_DOZVOLJENI_HOSTOVI)}.indexOf(location.hostname) !== -1 &&
      localStorage.getItem('cookie_consent') === 'granted') {
    gtag('consent', 'update', { analytics_storage: 'granted' });
    var s = document.createElement('script');
    s.id = 'ga4-gtag';
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}';
    document.head.appendChild(s);
  }
} catch (e) {}
          `}
        </Script>

        {/* Traka napretka skrola i pozadinski slojevi stoje ispod sadržaja. */}
        <div className="scroll-progress" data-scroll-progress aria-hidden="true" />
        <Aurora />

        {/* Baner je prvi u redosledu tastature: ko ga vidi, do njega stiže prvim
            Tab-om, a ne tek posle cele stranice. Kad je skriven, ne postoji za Tab. */}
        <CookieConsent />

        {children}

        {/* Custom cursor je uklonjen: sa svetlom koje prati miša i magnetnim
            dugmadima prsten je postao vizuelni šum, `mix-blend-mode: difference`
            je skup za GPU, a skrivanje sistemskog kursora smeta posetiocima
            kojima ovaj sajt prodaje — vlasnicima lokalnih firmi. */}
        <MotionRuntime />
        {/* Vercel Web Analytics — bez kolačića i bez ličnih podataka. */}
        <Analytics />
      </body>
    </html>
  )
}
