import type { Metadata } from 'next'
import Script from 'next/script'
import { Analytics } from '@vercel/analytics/next'
import CookieConsent from '@/components/CookieConsent'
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
import { fontZum } from '@/components/zum/font'
import './globals.css'
import './izgled.css'
import './voznja.css'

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
      className={fontZum}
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
      <body className="tema-svetla antialiased">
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

        {/* Baner je prvi u redosledu tastature: ko ga vidi, do njega stiže prvim
            Tab-om, a ne tek posle cele stranice. Kad je skriven, ne postoji za Tab. */}
        <CookieConsent />

        {children}

        <MotionRuntime />
        {/* Vercel Web Analytics — bez kolačića i bez ličnih podataka. */}
        <Analytics />
      </body>
    </html>
  )
}
