import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import PodvucenaRec from '@/components/PodvucenaRec'
import PotezRazdelnik from '@/components/PotezRazdelnik'
import PhoneCta from '@/components/PhoneCta'
import MapaServisa from '@/components/MapaServisa'
import { ORGANIZACIJA_ID, SITE_URL } from '@/lib/firma'
import { adsVodjenjeCena } from '@/lib/cenaPodaci'
import { OG_SLIKE } from '@/lib/og'

/**
 * Nova stranica P5 (run „SEO prepravka, fokus Beograd"). Tekst odobren 2026-12-03
 * („Odobravam"), demo 11b odobren 2026-12-03 („Odobravam demo"). Raspored i oblici sekcija:
 * `04_SEO_Analitika/arhitektura-sajta.md` (H12, D4, U1, D3, cena, F1, futer). Namerno bez
 * mreže kartica, liste koraka sa krugovima, cene u okviru i FAQ harmonike, koje imaju
 * ostale stranice usluga. Sve brojke su već objavljene na `/rezultati/mobilni-vulkanizer-milan`,
 * `/blog/google-ads-servis-bele-tehnike-pogresne-pretrage` i `/usluge/google-ads`.
 */

const PUTANJA = '/usluge/google-ads-za-servise'
const URL_STRANE = `${SITE_URL}${PUTANJA}`
const NASLOV = 'Google Ads za servise: oglas samo tamo gde izlazite'
const OPIS =
  'Google Ads za servise koji idu kod kupca: oglas samo u delovima grada gde radite, u vašem radnom vremenu, uz dva primera iz Beograda i cenu vođenja.'

export const metadata: Metadata = {
  title: { absolute: NASLOV },
  description: OPIS,
  alternates: { canonical: URL_STRANE },
  openGraph: { images: OG_SLIKE, title: NASLOV, description: OPIS, url: URL_STRANE, type: 'website' },
}

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Google Ads za servise',
  serviceType: 'Google Ads za servise',
  description: `Vođenje Google Ads kampanja za servise koji idu kod kupca: oglas u delovima grada gde servis radi, u radnom vremenu servisa, sa grupama oglasa po vrsti popravke i negativnim rečima. Vođenje ${adsVodjenjeCena} evra mesečno, bez ugovora.`,
  // Ista organizacija kao u app/layout.tsx, preko `@id`, ne nov entitet.
  provider: { '@id': ORGANIZACIJA_ID },
  // Beograd prvi; rad i sa celom Srbijom (odluka vlasnika 2026-11-25).
  areaServed: [
    { '@type': 'City', name: 'Beograd' },
    { '@type': 'Country', name: 'Serbia' },
  ],
  offers: {
    '@type': 'Offer',
    priceCurrency: 'EUR',
    price: String(adsVodjenjeCena),
    description: `Mesečno vođenje Google Ads kampanja, ${adsVodjenjeCena} evra mesečno.`,
  },
}

// `/usluge` nema svoju stranicu, pa je u mrvici „Usluge" tekst bez linka, a lista ima tri stavke.
const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Početna', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'Google Ads', item: `${SITE_URL}/usluge/google-ads` },
    { '@type': 'ListItem', position: 3, name: 'Servisi na terenu', item: URL_STRANE },
  ],
}

// JSON-LD bez `<` u sadržaju (node_modules/next/dist/docs/01-app/02-guides/json-ld.md).
const ld = (o: object) => JSON.stringify(o).replace(/</g, '\\u003c')

const milan = [
  { broj: '7.150', jedinica: 'evra', opis: 'uloženo u kampanju i sajt' },
  { broj: '1.109', opis: 'poziva' },
  { broj: '706', opis: 'potvrđenih terena' },
  { broj: '21.850', jedinica: 'evra', opis: 'neto zarade' },
]

const podesavanja = [
  {
    broj: '01',
    naslov: 'Područje, ne ceo grad',
    opis: 'Oglas ide samo u delove grada do kojih stižete. Specijaltehnik se prikazuje u Borči i Zemunu. Posle šest meseci pozivi su stizali i sa adresa van tog područja. To je bila jedna od grešaka koje smo ispravili.',
  },
  {
    broj: '02',
    naslov: 'Sati kad radite',
    opis: 'Oglas se vrti u vašem pravom radnom vremenu. Milanu smo već u prvom mesecu dodali rezervnu kampanju za večernje sate, kada su intervencije skuplje.',
  },
  {
    broj: '03',
    naslov: 'Grupe po onome što popravljate',
    opis: 'Specijaltehnik ima tri grupe oglasa: Bosch, Siemens i hitne intervencije. Tako tekst oglasa odgovara onome što je čovek ukucao.',
  },
  {
    broj: '04',
    naslov: 'Pretrage koje ne donose posao',
    opis: 'Negativne reči sklanjaju upite koji liče na vaš posao, a nisu. Kod Specijaltehnika su se pojavili kupovina motora, auto hladnjaci, Beko mašine i Xiaomi usisivači.',
  },
]

// Pitanja bez harmonike i bez FAQPage markupa (Google ga od maja 2026 ne prikazuje, znanje/08).
const pitanja = [
  {
    pitanje: 'Radite li samo sa servisima iz Beograda?',
    odgovor: 'Oba servisa sa ove stranice su iz Borče, i Beograd nam je na prvom mestu. Radimo i sa servisima iz drugih gradova u Srbiji.',
  },
  {
    pitanje: 'Koliki budžet za oglase treba?',
    odgovor: 'Zavisi od toga koliko ljudi u vašem području traži uslugu i koliko tamo košta klik. Milanov planirani dnevni budžet na početku bio je 5.000 dinara, a Specijaltehniku smo ga podigli sa 1.200 na 2.000 dinara dnevno. Na konsultaciji vam kažemo od čega bismo krenuli kod vas.',
  },
  {
    pitanje: 'Već sam prihvatao Google-ove predloge. Da li je to problem?',
    odgovor: 'Ne mora da bude. Procenat uz predlog je ocena naloga, a ne zarada, pa gledamo šta se tačno promenilo u kampanji. Pregled naloga je besplatan.',
  },
  {
    pitanje: 'Ko vodi kampanju?',
    odgovor: 'Kampanju vodi Nikola, a Anđela radi analizu i podatke. Na upit odgovaramo u roku od 24 sata.',
  },
]

const H2 = 'font-display font-medium text-3xl md:text-4xl tracking-tight text-balance'
const P = 'text-ink-muted leading-relaxed max-w-[34em] text-pretty'
const MONO = 'font-mono text-xs uppercase tracking-widest'

export default function GoogleAdsZaServisePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld(breadcrumbSchema) }} />
      <Navbar />
      {/* overflow-x-clip: mapa u heroju i traka sa brojkama izlaze iz kontejnera do ivice ekrana. */}
      <main id="glavni-sadrzaj" className="text-ink-text pt-28 md:pt-40 pb-20 px-6 md:px-12 overflow-x-clip">

        {/* ── 1. HEROJ, H12: mapa kao heroj ── */}
        <section className="max-w-5xl mx-auto mb-20" aria-labelledby="naslov-strane">
          <nav className="mb-8 font-mono text-xs text-ink-muted flex flex-wrap items-center gap-2 uppercase tracking-widest" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-ink-text transition">Početna</Link>
            <span aria-hidden="true">/</span>
            <span>Usluge</span>
            <span aria-hidden="true">/</span>
            <Link href="/usluge/google-ads" className="hover:text-ink-text transition">Google Ads</Link>
            <span aria-hidden="true">/</span>
            <span className="text-ink-text" aria-current="page">Servisi na terenu</span>
          </nav>

          <div className="grid gap-12 lg:grid-cols-12 lg:gap-x-6 lg:items-center">
            <div className="relative z-[2] lg:col-start-1 lg:col-span-8 lg:row-start-1 lg:py-6">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-wine-text mb-4">
                Usluge · servisi na terenu
              </p>
              <h1 id="naslov-strane" className="font-display font-medium text-4xl md:text-6xl leading-[1.1] tracking-tight mb-6 text-balance">
                Google Ads za servise koji idu <PodvucenaRec>kod kupca</PodvucenaRec>
              </h1>
              <p className="text-lg text-ink-muted leading-relaxed max-w-[28em] text-pretty mb-6 lg:mb-8">
                Google Ads za servise radi kad se oglas prikazuje samo tamo gde izlazite, dok radite, i ljudima kojima treba vaša popravka.
              </p>
              <div className="flex flex-col sm:flex-row sm:flex-wrap gap-4">
                <Link
                  href="#kontakt"
                  className="btn-fx bg-wine hover:bg-wine-bright text-ink-text px-10 py-5 rounded-xl font-semibold text-base text-center shadow-lg shadow-wine/20"
                >
                  <span>Zakažite besplatnu konsultaciju</span>
                </Link>
                <PhoneCta location="servisi_hero" className="press bg-ink-bg px-4 min-[360px]:px-10 py-5 rounded-xl text-base" />
              </div>
            </div>

            <figure className="relative z-[1] lg:col-start-6 lg:col-end-13 lg:row-start-1 karta-izlaz">
              <MapaServisa opisId="mapa-opis" />
              <figcaption className="px-6 md:px-0 mt-4 lg:mt-2 lg:ml-[34%]">
                <div className={`flex flex-wrap gap-x-6 gap-y-2 mb-3 text-ink-muted ${MONO}`} aria-hidden="true">
                  <span className="inline-flex items-center gap-2">
                    <i className="inline-block w-[18px] h-3 rounded-md bg-wine-bright/35 border-[1.5px] border-wine-bright" />
                    Specijaltehnik
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <i className="inline-block w-[18px] h-3 rounded-md border-[1.5px] border-dashed border-wine-text" />
                    Milan
                  </span>
                </div>
                <p id="mapa-opis" className="text-sm leading-relaxed text-ink-muted max-w-[40em] text-pretty">
                  Borča: odatle na teren kreću oba servisa sa ove stranice. Specijaltehnik se oglašava za Borču i Zemun, a Milan za delove Beograda u kojima radi.
                </p>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* ── 2. D4, traka činjenica: Milan, preko cele širine ── */}
        <section className="-mx-6 md:-mx-12 mb-20 bg-ink-surface border-y border-ink-border py-14 md:py-[72px] px-6 md:px-12" aria-labelledby="h2-milan">
          <div className="max-w-5xl mx-auto">
            <PotezRazdelnik className="mb-4" />
            <h2 id="h2-milan" className={`${H2} mb-2`}>
              Mobilni vulkanizer: pet meseci kampanje
            </h2>
            <p className={`text-ink-muted mb-10 ${MONO}`}>
              Mobilni Vulkanizer Milan, od maja do septembra 2026.
            </p>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-8 mb-10 lg:grid-cols-4 lg:gap-0">
              {milan.map((m, i) => (
                <div key={m.opis} className={`flex flex-col ${i > 0 ? 'lg:border-l lg:border-ink-border lg:px-6' : 'lg:pr-6'}`}>
                  <dt className="order-2 mt-2 text-sm leading-[1.45] text-ink-muted max-w-[16em]">{m.opis}</dt>
                  <dd className="order-1 font-display font-medium text-[34px] md:text-5xl leading-[1.05] tracking-tight tabular-nums whitespace-nowrap">
                    {m.broj}
                    {m.jedinica && <span className="text-[0.5em] tracking-normal text-ink-muted ml-1">{m.jedinica}</span>}
                  </dd>
                </div>
              ))}
            </dl>
            <p className={P}>
              Brojke su Milanove, a račun povraćaja je naš. Ceo slučaj, mesec po mesec, je{' '}
              <Link href="/rezultati/mobilni-vulkanizer-milan" className="text-wine-text underline hover:no-underline">
                na stranici o Milanu
              </Link>
              .
            </p>
          </div>
        </section>

        {/* ── 3. U1, numerisana lista bez kartica ── */}
        <section className="max-w-5xl mx-auto mb-20" aria-labelledby="h2-podesavanja">
          <PotezRazdelnik className="mb-4" />
          <h2 id="h2-podesavanja" className={`${H2} mb-6`}>
            Šta Google Ads za servise podešava drugačije
          </h2>
          <p className={`${P} mb-10`}>
            Servis koji dolazi kod kupca ne prodaje isto što i radnja. Kupac je kod kuće, sa kvarom, i traži nekoga ko može da stigne. Zato se kampanja gradi oko četiri stvari.
          </p>
          <ol className="border-b border-ink-border">
            {podesavanja.map((s) => (
              <li
                key={s.broj}
                className="border-t border-ink-border py-7 grid grid-cols-[56px_minmax(0,1fr)] gap-x-4 gap-y-2 lg:grid-cols-12 lg:gap-x-6 lg:py-8 lg:items-baseline"
              >
                <span aria-hidden="true" className="row-span-2 lg:row-span-1 lg:col-span-2 font-display font-medium text-[28px] lg:text-[44px] leading-none text-wine-text tabular-nums">
                  {s.broj}
                </span>
                <h3 className="font-display font-medium text-[21px] lg:text-2xl leading-[1.25] text-balance lg:col-span-4">
                  {s.naslov}
                </h3>
                <p className={`${P} col-start-2 lg:col-start-7 lg:col-span-6`}>{s.opis}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* ── 4. D3, studija slučaja: Specijaltehnik ── */}
        <section className="max-w-5xl mx-auto mb-20 grid gap-10 lg:grid-cols-12 lg:gap-x-6 lg:items-start" aria-labelledby="h2-specijaltehnik">
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <PotezRazdelnik className="mb-4" />
            <h2 id="h2-specijaltehnik" className={H2}>
              Servis bele tehnike: kad&nbsp;počnu da zovu pogrešni ljudi
            </h2>
          </div>
          <div className="lg:col-start-7 lg:col-span-6">
            <ol className="relative pl-7 before:absolute before:left-[5px] before:top-2 before:bottom-2 before:w-px before:bg-ink-border-strong">
              {[
                { oznaka: 'Problem', tekst: 'Specijaltehnik je posle šest meseci dobre kampanje počeo da dobija pozive za kvarove koje ne popravlja. Nekoliko puta je prihvatio Google-ove predloge za poboljšanje naloga i sam ograničio cenu klika.' },
                { oznaka: 'Šta smo uradili', tekst: 'Ispravili smo greške i ostavili mu kratko uputstvo, pa kampanju sada održava sam, a nas zove kad zapne.' },
                { oznaka: 'Rezultat', tekst: 'Ponovo zovu ljudi sa pravim kvarom. Početkom novembra 2026. oglas je bio prvi u 68% prikaza.' },
              ].map((k, i, sve) => {
                const poslednji = i === sve.length - 1
                return (
                  <li key={k.oznaka} className={`relative ${i > 0 ? 'mt-9' : ''}`}>
                    <span
                      aria-hidden="true"
                      className={`absolute -left-7 top-[3px] w-[11px] h-[11px] rounded-full border-[1.5px] ${
                        poslednji ? 'bg-wine-bright border-wine-bright' : 'bg-ink-bg border-ink-border-strong'
                      }`}
                    />
                    <h3 className="font-mono font-normal text-xs uppercase tracking-[0.12em] text-wine-text mb-2">{k.oznaka}</h3>
                    {poslednji && (
                      <p aria-hidden="true" className="font-display font-medium text-[56px] md:text-7xl leading-none tracking-[-0.03em] mb-0">
                        68<span className="text-wine-text">%</span>
                      </p>
                    )}
                    <p className={P}>{k.tekst}</p>
                  </li>
                )
              })}
            </ol>
            <Link
              href="/blog/google-ads-servis-bele-tehnike-pogresne-pretrage"
              className="group inline-flex items-center gap-2 min-h-[44px] mt-8 ml-7 font-medium text-wine-text underline underline-offset-[3px] hover:text-ink-text transition-colors"
            >
              Pročitajte ceo slučaj Specijaltehnik
              <span aria-hidden="true" className="arrow-fx group-hover:translate-x-[5px]">→</span>
            </Link>
          </div>
        </section>

        {/* ── 5. Cena: jedan veliki iznos, bez okvira i tabele ── */}
        <section className="max-w-5xl mx-auto mb-20 text-center" aria-labelledby="h2-cena">
          <PotezRazdelnik className="mb-4 mx-auto" />
          <h2 id="h2-cena" className={`${H2} mb-6`}>Koliko košta</h2>
          <p className="font-display font-medium text-[56px] md:text-7xl leading-none tracking-[-0.03em]">
            {adsVodjenjeCena} <span className="text-[0.42em] tracking-normal text-ink-muted">evra</span>
          </p>
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-wine-text mt-3 mb-8">mesečno</p>
          <p className={`${P} mx-auto mb-8`}>
            Vođenje Google Ads kampanja košta isto kao za svaku drugu delatnost. Budžet za oglase plaćate direktno Google-⁠u i sami odlučujete koliki je. Ugovora i otkaznog roka nema.
          </p>
          <Link
            href="/cene"
            className="press inline-flex px-10 py-5 rounded-xl font-semibold text-base border-2 border-ink-border hover:border-wine transition-colors"
          >
            Pogledajte sve cene
          </Link>
        </section>

        {/* ── 6. F1, pitanja u dve kolone; na telefonu pitanje pa odgovor ── */}
        <section className="max-w-5xl mx-auto" aria-labelledby="h2-pitanja">
          <PotezRazdelnik className="mb-4" />
          <h2 id="h2-pitanja" className={`${H2} mb-10`}>Pitanja servisa</h2>
          <dl className="grid gap-9 lg:gap-10">
            {pitanja.map((q) => (
              <div key={q.pitanje} className="grid gap-2 lg:grid-cols-12 lg:gap-x-6">
                <dt className="font-display font-medium text-xl leading-[1.3] text-balance lg:col-span-5">{q.pitanje}</dt>
                <dd className={`${P} lg:col-start-6 lg:col-span-7`}>{q.odgovor}</dd>
              </div>
            ))}
          </dl>
        </section>
      </main>
      <Footer
        ctaHeading="Imate servis koji ide kod kupca?"
        ctaDescription="Recite nam gde izlazite i šta popravljate. Za 15 minuta vam kažemo kako bi kampanja izgledala kod vas."
      />
    </>
  )
}
