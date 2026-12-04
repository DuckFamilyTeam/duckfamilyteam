import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import PodvucenaRec from '@/components/PodvucenaRec'
import BrowserFrame from '@/components/BrowserFrame'
import PotezRazdelnik from '@/components/PotezRazdelnik'
import { slucajMilanBrojke } from '@/lib/slucajMilan'
import { OG_SLIKE } from '@/lib/og'

/**
 * Tekst prepisan 2026-11-29 (P4-4, nalazi N-051, N-034, N-027). Mesta klijenata: odgovor
 * vlasnika od 2026-11-29. Ostali klijenti se samo pominju, bez opisa saradnje (vlasnik,
 * 2026-11-29). Brojke Specijaltehnika su iz slučaja na blogu (Google Ads nalog, početak
 * novembra 2026).
 */

const brojke = slucajMilanBrojke

const specijaltehnikBrojke = [
  { value: '76%', label: 'gornji oglasi' },
  { value: '68%', label: 'prvi oglas' },
  { value: '100%', label: 'udeo u prikazima' },
]

// H1, pasus i opis: izbor vlasnika 2026-12-02. Prosek 4.370 = 21.850 / 5 meseci.
const OPIS =
  'Mobilni Vulkanizer Milan: 7.150 evra uloženo, 21.850 evra neto zarade za pet meseci, po našem obračunu. Specijaltehnik: oglas prvi u 68% prikaza.'

export const metadata: Metadata = {
  title: 'Rezultati klijenata',
  description: OPIS,
  alternates: {
    canonical: 'https://www.duckfamilyteam.online/rezultati',
  },
  openGraph: {
    images: OG_SLIKE,
    title: 'Rezultati klijenata | Duck Family Team',
    description: OPIS,
    url: 'https://www.duckfamilyteam.online/rezultati',
    type: 'website',
  },
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Početna', item: 'https://www.duckfamilyteam.online' },
    { '@type': 'ListItem', position: 2, name: 'Rezultati', item: 'https://www.duckfamilyteam.online/rezultati' },
  ],
}

export default function RezultatiPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Navbar />
      <main id="glavni-sadrzaj" className="bg-ink-bg text-ink-text pt-28 md:pt-40 pb-20 px-6 md:px-12">
        <div className="max-w-5xl mx-auto">

          {/* ── BREADCRUMB ── */}
          <nav className="mb-8 font-mono text-xs text-ink-muted flex items-center gap-2 uppercase tracking-widest" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-ink-text transition">Početna</Link>
            <span>/</span>
            <span className="text-ink-text">Rezultati</span>
          </nav>

          {/* ── HERO ── */}
          <section className="mb-16">
            <div className="font-mono text-xs uppercase tracking-[0.12em] text-wine-text mb-4">
              Ono što možemo da dokažemo
            </div>
            <h1 className="font-display font-medium text-4xl md:text-6xl leading-[1.1] tracking-tight mb-6 max-w-3xl text-balance">
              7.150 evra uloženo, <PodvucenaRec>21.850 evra</PodvucenaRec> zarade
            </h1>
            <p className="text-lg text-ink-muted leading-relaxed max-w-[34em] text-pretty">
              To je Mobilni Vulkanizer Milan, za prvih pet meseci saradnje: u proseku 4.370 evra čiste zarade mesečno. Brojke je dao Milan, a obračun je naš. Za Specijaltehnik pokazujemo podatke iz Google Ads naloga. Žive Google recenzije su na našoj početnoj strani.
            </p>
          </section>

          {/* ── CASE STUDY KARTICA ──
              Ranije samo tekstualna kartica, cela stranica se svodila na
              jedan pasus. Sad nosi traku od 4 brojke i sličicu istog snimka
              sa studije slučaja, kao dodatni dokaz (vizuelna provera, krug 7,
              ispravka 5f). */}
          <section className="mb-6">
            <Link
              href="/rezultati/mobilni-vulkanizer-milan"
              className="group block bg-ink-surface hover:bg-ink-surface-hover border border-ink-border hover:border-wine rounded-2xl p-5 sm:p-8 md:p-10 transition-colors"
            >
              {/* lg, ne md: na 768px bi 7/12 kolona bila preuska za naslov i
                  4 statistike (isti problem kao na studiji slučaja, krug 8). */}
              {/* `grid-cols-1` (minmax(0,1fr)) ispod lg: bez njega je kolona
                  bila široka koliko pun red adrese u BrowserFrame-u, pa je na
                  320 px kartica izlazila 14 do 26 px van ekrana. */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7">
                  <div className="font-mono text-[11px] uppercase tracking-widest text-wine-text mb-3.5">
                    Google Ads &amp; SEO
                  </div>
                  <h2 className="font-display font-medium text-2xl md:text-3xl mb-3 text-balance">
                    Mobilni Vulkanizer Milan, 306 odsto povraćaja za pet meseci
                  </h2>
                  <p className="text-ink-muted leading-relaxed mb-6 text-pretty">
                    7.150 evra uloženo, 21.850 evra neto zarade posle svih troškova, u pet meseci. Povraćaj je naš obračun na osnovu brojki koje je dao klijent. Kampanja se i dalje vodi.
                  </p>
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
                    {brojke.map((item) => (
                      <div key={item.label} className="bg-ink-bg border border-ink-border rounded-xl p-3 text-center">
                        <div className="font-display font-medium text-lg text-wine-text mb-0.5 whitespace-nowrap">{item.value}</div>
                        <div className="text-ink-muted text-[10px] uppercase tracking-widest font-mono">{item.label}</div>
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center gap-2 text-sm font-medium">
                    Pročitaj ceo slučaj →
                  </div>
                </div>
                <div className="lg:col-span-5">
                  <BrowserFrame url="mobilnivulkanizermilan.com" className="pointer-events-none">
                    <Image
                      src="/img/milan-vulkanizer-sajt-screenshot.webp"
                      alt="Naslovna strana sajta mobilnivulkanizermilan.com koji smo izradili za Milana"
                      width={1264}
                      height={800}
                      sizes="(min-width: 1024px) 35vw, 90vw"
                      className="w-full h-auto"
                    />
                  </BrowserFrame>
                </div>
              </div>
            </Link>
          </section>

          {/* ── DRUGI SLUČAJ: SPECIJALTEHNIK ── (N-051, N-034; ista kartica, bez snimka) */}
          <section className="mb-16">
            <Link
              href="/blog/google-ads-servis-bele-tehnike-pogresne-pretrage"
              className="group block bg-ink-surface hover:bg-ink-surface-hover border border-ink-border hover:border-wine rounded-2xl p-5 sm:p-8 md:p-10 transition-colors"
            >
              <div className="font-mono text-[11px] uppercase tracking-widest text-wine-text mb-3.5">
                Google Ads
              </div>
              <h2 className="font-display font-medium text-2xl md:text-3xl mb-3 text-balance">
                Specijaltehnik, kampanja vraćena na prave pozive
              </h2>
              <p className="text-ink-muted leading-relaxed mb-6 max-w-[34em] text-pretty">
                Servis bele tehnike iz Borče. Kampanju smo prebacili sa Performance Max na Search i podelili na Bosch, Siemens i hitne intervencije. Posle šest meseci počela je da troši na pogrešne pretrage, pa smo je popravili.
              </p>
              <div className="grid grid-cols-3 gap-3 mb-3 max-w-xl">
                {specijaltehnikBrojke.map((item) => (
                  <div key={item.label} className="bg-ink-bg border border-ink-border rounded-xl p-3 text-center">
                    <div className="font-display font-medium text-lg text-wine-text mb-0.5 whitespace-nowrap">{item.value}</div>
                    <div className="text-ink-muted text-[10px] uppercase tracking-widest font-mono">{item.label}</div>
                  </div>
                ))}
              </div>
              <p className="text-ink-muted text-sm mb-6">Prikazi oglasa, početak novembra 2026, iz Google Ads naloga.</p>
              <div className="flex items-center gap-2 text-sm font-medium">
                Pročitaj ceo slučaj →
              </div>
            </Link>
          </section>

          {/* ── OSTALI KLIJENTI ── samo pominjanje, bez opisa saradnje (vlasnik, 2026-11-29).
              Potez iznad naslova kao kod ostalih H2 na sajtu (vizuelna provera P4-4, #56). */}
          <section>
            <PotezRazdelnik className="mb-4" />
            <h2 className="font-display font-medium text-3xl md:text-4xl tracking-tight mb-6 text-balance">
              Ostali klijenti
            </h2>
            <p className="text-lg text-ink-muted leading-relaxed max-w-[34em] text-pretty">
              Sarađivali smo i sa Tepih Servisom Jevtić, Diviana Beauty Studiom i Shara Mara Nails, a povremeno im pomažemo kad im zaškripi.
            </p>
          </section>

        </div>
      </main>
      <Footer />
    </>
  )
}
