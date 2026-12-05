import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import FaqAccordion from '@/components/FaqAccordion'
import { ORGANIZACIJA_ID } from '@/lib/firma'
import { adsVodjenjeCena, adsStavke, analizaOpcije, formatEvra } from '@/lib/cenaPodaci'
import PodvucenaRec from '@/components/PodvucenaRec'
import PotezRazdelnik from '@/components/PotezRazdelnik'
import ListaBezOkvira from '@/components/ListaBezOkvira'
import { OG_SLIKE } from '@/lib/og'

/**
 * Tekst prepisan 2026-11-29 (P4-3, nalazi N-022, N-024, N-028, N-034, N-043).
 * Primarna reč „Google Ads agencija" (P-5). Podaci o Milanovom prvom mesecu (maj 2026)
 * su iz `01_Klijent_Mobilni_Vulkanizer` (konverzije iz panela; poslovi i zarada usmeno
 * od klijenta, uz ogradu), uz dozvolu vlasnika. Raspored stranice se ne menja (P-8).
 */

const adsPostavkaCena = adsStavke.find((s) => s.id === 'postavka')!.cena
const adsGa4Cena = adsStavke.find((s) => s.id === 'ga4-konekcija')!.cena
const adsGbpCena = adsStavke.find((s) => s.id === 'gbp-konekcija')!.cena
const analizaPuna = analizaOpcije.find((a) => a.id === 'puna')!.cena
const analizaAktivne = analizaOpcije.find((a) => a.id === 'aktivne')!.cena

const NASLOV = 'Google Ads agencija u Beogradu: vođenje kampanja'
const OPIS = `Google Ads agencija za lokalne firme u Beogradu: Search kampanje koje mere pozive, mesečni izveštaj u PDF-u, bez ugovora. Vođenje ${adsVodjenjeCena} € mesečno.`

export const metadata: Metadata = {
  title: { absolute: NASLOV },
  description: OPIS,
  alternates: {
    canonical: 'https://www.duckfamilyteam.online/usluge/google-ads',
  },
  openGraph: {
    images: OG_SLIKE,
    title: NASLOV,
    description: OPIS,
    url: 'https://www.duckfamilyteam.online/usluge/google-ads',
    type: 'website',
  },
}

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Vođenje Google Ads kampanja',
  description: `Vođenje Google Ads kampanja za lokalne firme: Search, Performance Max, Shopping, Display i remarketing, uz merenje poziva i mesečni izveštaj. Vođenje ${adsVodjenjeCena} evra mesečno, bez ugovora.`,
  // Ista organizacija kao u app/layout.tsx, preko `@id`, ne nov entitet.
  provider: { '@id': ORGANIZACIJA_ID },
  areaServed: [
    { '@type': 'Country', name: 'Serbia' },
    { '@type': 'City', name: 'Beograd' },
  ],
  serviceType: 'Google Ads PPC',
  offers: {
    '@type': 'Offer',
    priceCurrency: 'EUR',
    price: String(adsVodjenjeCena),
    description: `Mesečno vođenje Google Ads kampanja, ${adsVodjenjeCena} evra mesečno.`,
  },
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Početna', item: 'https://www.duckfamilyteam.online' },
    { '@type': 'ListItem', position: 2, name: 'Google Ads', item: 'https://www.duckfamilyteam.online/usluge/google-ads' },
  ],
}

// Pitanja za vidljivu sekciju FAQ. FAQPage markup je uklonjen 2026-11-27 (odluka
// vlasnika): Google ga od maja 2026 ne prikazuje (`znanje/08`).
const faqPitanja = [
  {
    question: 'Koliko košta vođenje Google Ads kampanja?',
    answer: `Mesečno vođenje je ${adsVodjenjeCena} evra. U to ulazi svakodnevno praćenje kampanje, izmene ključnih i negativnih reči i mesečni izveštaj u PDF-u. Jednokratna postavka kampanje, bez vođenja, je ${adsPostavkaCena} evra po kampanji. Budžet za klikove plaćate Google-⁠u odvojeno.`,
  },
  {
    question: 'Za koliko se vide prvi rezultati?',
    answer: 'Kod Mobilnog vulkanizera Milana već u prvom mesecu, u maju 2026. Google Ads je zabeležio 210 konverzija, a Milan je prijavio 126 obavljenih poslova i oko 5.210 evra čiste zarade. Poslove i zaradu naveo je on; mi ih nismo merili.',
  },
  {
    question: 'Šta piše u mesečnom izveštaju?',
    answer: 'Koliko je potrošeno, koliko je bilo poziva i konverzija, koliko je ljudi videlo oglase, prosečna cena klika i cena po klijentu, i da li kampanje rade kako treba. Šaljemo ga kao PDF.',
  },
  {
    question: 'Moram li da potpišem ugovor na godinu dana?',
    answer: 'Ne. Ugovora nema, a saradnju prekidate kad odlučite, bez otkaznog roka.',
  },
  {
    question: 'Da li garantujete prvo mesto?',
    answer: 'Ne. Mesto oglasa zavisi od aukcije: od ponude, kvaliteta oglasa i stranice i od konkurencije. Kod Specijaltehnika je početkom novembra 2026. oglas bio prvi u 68% prikaza, ali to je merenje, a ne obećanje.',
  },
]

// N-028: svaka vrsta ima stvaran primer ili jasan uslov (odgovor vlasnika, 2026-11-29).
const kampanje = [
  {
    title: 'Search kampanje',
    desc: 'Oglas u rezultatima pretrage, za ljude koji traže vašu uslugu. Ovako vodimo Mobilnog vulkanizera Milana i Specijaltehnik.',
  },
  {
    title: 'Performance Max',
    desc: 'Google sam raspoređuje oglase na pretragu, mapu, YouTube i druge svoje mreže. Specijaltehnik ga je imao pre nas, bez rezultata, pa smo ga prebacili na Search.',
  },
  {
    title: 'Shopping kampanje',
    desc: 'Proizvod sa slikom i cenom u pretrazi, za online prodavnice. Vodili smo ih za jednu prodavnicu igračaka.',
  },
  {
    title: 'Display mreža',
    desc: 'Baneri na sajtovima i u aplikacijama. Radili smo ih za istu prodavnicu igračaka.',
  },
  {
    title: 'Remarketing',
    desc: 'Oglasi za ljude koji su već bili na vašem sajtu. Uvodimo ga kad sajt već ima redovne posete.',
  },
  {
    title: 'Lokalno ciljanje',
    desc: 'Oglas samo tamo gde izlazite na teren. Za Specijaltehnik su to Borča i Zemun, a za Milana delovi Beograda u kojima radi.',
  },
]

const proces = [
  {
    step: '01',
    title: 'Analiza tržišta i konkurencije',
    desc: 'Pre pokretanja gledamo ko se već oglašava, šta nudi i koje fraze ljudi stvarno kucaju. Specijaltehniku smo tako našli ponudu koju malo ko ima: besplatan dolazak u Borči.',
  },
  {
    step: '02',
    title: 'Grupe oglasa i ključne reči',
    desc: 'Reči delimo u grupe po onome što ljudi traže. Kod Specijaltehnika su to Bosch, Siemens i hitne intervencije.',
  },
  {
    step: '03',
    title: 'Oglasi',
    desc: 'Pišemo oglase koji vode na poziv ili formu. Ako stranica na koju oglas vodi koči poziv, predlažemo izmene.',
  },
  {
    step: '04',
    title: 'Merenje',
    desc: 'Podešavamo da se klik na broj telefona beleži kao konverzija, pa se vidi koje reči i oglasi dovode do poziva.',
  },
  {
    step: '05',
    title: 'Praćenje i izmene',
    desc: 'Čitamo izveštaj termina pretrage, dodajemo negativne reči i gasimo ono što troši bez poziva.',
  },
  {
    step: '06',
    title: 'Mesečni izveštaj',
    desc: 'Jednom mesečno, u PDF-u: potrošnja, pozivi, konverzije, broj prikaza, prosečna cena klika, cena po klijentu i da li kampanje rade kako treba.',
  },
]

// Isto kao na usluzi GBP (vizuelna provera P4-2, #36 i #41): red teksta najviše ~66 znakova.
const P = 'text-ink-muted leading-relaxed max-w-[34em] text-pretty'
const LINK = 'text-wine-text underline hover:no-underline'

export default function GoogleAdsPage() {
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
            <span className="text-ink-text">Google Ads</span>
          </nav>

          {/* ── HERO ── */}
          <section className="mb-20 grid lg:grid-cols-12 gap-10 lg:items-center">
            <div className="lg:col-span-7">
              <div className="font-mono text-xs uppercase tracking-[0.12em] text-wine-text mb-4">
                Google Ads
              </div>
              <h1 className="font-display font-medium text-4xl md:text-6xl leading-[1.1] tracking-tight mb-6 text-balance">
                Google Ads agencija za firme koje žive od <PodvucenaRec>poziva</PodvucenaRec>
              </h1>
              <p className="text-lg text-ink-muted leading-relaxed max-w-[28em] text-pretty mb-8">
                Kao Google Ads agencija vodimo Search kampanje za lokalne firme i merimo pozive koje donose. Mesečno vođenje {adsVodjenjeCena} evra, bez ugovora.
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
            <div className="lg:col-span-5">
              {/* .svg, u istom jeziku kao GBP i blog ilustracije (tanka
                  parchment linija, wine akcenat, bez teksta i brojki u slici),
                  zamenjuje stari sjajni raster sa telefonom i nišanom
                  (vizuelna provera krug 9/10, stavka Vizuali: "dva jezika
                  heroja"). Priča: pretraga → klik na oglas → rast. */}
              <Image
                src="/img/usluge-google-ads.svg"
                unoptimized
                alt="Google Ads: pretraga, poziv klijenta, zabeleženi pozivi"
                width={1000}
                height={753}
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="w-full h-auto rounded-2xl border border-ink-border"
                priority
              />
            </div>
          </section>

          {/* ── ZAŠTO ── */}
          <section className="mb-20">
            <PotezRazdelnik className="mb-4" />
            <h2 className="font-display font-medium text-3xl md:text-4xl tracking-tight mb-6 text-balance">
              Zašto Google Ads
            </h2>
            <p className={`${P} mb-4`}>
              Google u Srbiji ima 96% pretraga (StatCounter, oktobar 2026). Kad neko traži hitnu uslugu, traži je tamo, a oglas se pojavi baš u tom trenutku. Organski rezultat za istu pretragu gradi se mesecima.
            </p>
            <p className={`${P} mb-10`}>
              Plaćate klik, ne prikaz oglasa. Budžet, sate u kojima se oglas prikazuje i područje zadajete vi, od jednog naselja do cele Srbije.
            </p>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-ink-surface border border-ink-border rounded-2xl p-6">
                <div className="font-display font-medium text-3xl text-wine-text mb-2">96,1%</div>
                <div className="text-ink-muted text-sm">Google udeo u pretrazi u Srbiji (StatCounter, oktobar 2026)</div>
              </div>
              <Link
                href="/rezultati/mobilni-vulkanizer-milan"
                className="bg-ink-surface hover:bg-ink-surface-hover border border-ink-border hover:border-wine rounded-2xl p-6 transition-colors"
              >
                <div className="font-display font-medium text-3xl text-wine-text mb-2">126</div>
                <div className="text-ink-muted text-sm">poslova u prvom mesecu, Mobilni vulkanizer Milan, maj 2026 (podatak klijenta) →</div>
              </Link>
              <Link
                href="/rezultati/mobilni-vulkanizer-milan"
                className="bg-ink-surface hover:bg-ink-surface-hover border border-ink-border hover:border-wine rounded-2xl p-6 transition-colors"
              >
                <div className="font-display font-medium text-3xl text-wine-text mb-2">306%</div>
                <div className="text-ink-muted text-sm">Povraćaj na uloženo, Mobilni Vulkanizer Milan, 5 meseci (naš obračun) →</div>
              </Link>
            </div>
          </section>

          {/* ── TIPOVI KAMPANJA ── */}
          <section className="mb-20">
            <PotezRazdelnik className="mb-4" />
            <h2 className="font-display font-medium text-3xl md:text-4xl tracking-tight mb-3 text-balance">
              Vrste kampanja koje vodimo
            </h2>
            <p className={`${P} mb-10`}>
              Za lokalne servise skoro uvek počinjemo od Search kampanje, jer ona prikazuje oglas onome ko u tom trenutku traži uslugu. Ostale vrste uvodimo kad za njih postoji razlog.
            </p>
            <div className="grid md:grid-cols-2 gap-4 mb-8">
              {kampanje.map((item) => (
                <div key={item.title} className="bg-ink-surface border border-ink-border rounded-2xl p-6">
                  <h3 className="font-display font-medium text-xl mb-2">{item.title}</h3>
                  <p className="text-ink-muted text-sm leading-relaxed text-pretty">{item.desc}</p>
                </div>
              ))}
            </div>
            {/* N-034: drugi stvaran slučaj, ranije bez dolaznog linka sa usluge. */}
            <p className={P}>
              Kako smo Specijaltehniku popravili kampanju koja je počela da troši na pogrešne pozive opisali smo u tekstu{' '}
              <Link href="/blog/google-ads-servis-bele-tehnike-pogresne-pretrage" className={LINK}>Google Ads za servis bele tehnike</Link>. Kako kampanju podešavamo za servise koji izlaze na teren piše na stranici{' '}
              <Link href="/usluge/google-ads-za-servise" className={LINK}>Google Ads za servise</Link>.
            </p>
          </section>

          {/* ── PROCES ── */}
          <section className="mb-20">
            <PotezRazdelnik className="mb-4" />
            <h2 className="font-display font-medium text-3xl md:text-4xl tracking-tight mb-10 text-balance">
              Kako radimo kao Google&nbsp;Ads agencija
            </h2>
            <ListaBezOkvira stavke={proces} oblik="koraci" />
          </section>

          {/* ── CENA ── (N-043: cenovne upite nosi tekst o ceni, ova sekcija daje našu cenu) */}
          <section id="cena" className="mb-20">
            <PotezRazdelnik className="mb-4" />
            <h2 className="font-display font-medium text-3xl md:text-4xl tracking-tight mb-6 text-balance">
              Cena vođenja kod nas
            </h2>
            <div className="border border-ink-border rounded-2xl overflow-hidden mb-6">
              {[
                ['Mesečno vođenje Google Ads kampanja', `${formatEvra(adsVodjenjeCena)} / mesečno`],
                ['Jednokratna postavka kampanje, bez mesečnog vođenja', `${formatEvra(adsPostavkaCena)} / kampanja`],
                ['Detaljna analiza naloga, sa istorijom kampanja i proverom konverzija', formatEvra(analizaPuna)],
                ['Detaljna analiza naloga, samo trenutne aktivne kampanje', formatEvra(analizaAktivne)],
                ['Povezivanje GA4 sa Google Ads nalogom', formatEvra(adsGa4Cena)],
                ['Povezivanje Google Business profila sa Google Ads nalogom', formatEvra(adsGbpCena)],
              ].map(([label, price], i) => (
                <div
                  key={label}
                  className={`flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-5 md:p-6 ${i % 2 === 0 ? 'bg-ink-surface' : 'bg-ink-bg'}`}
                >
                  <span className="text-ink-text">{label}</span>
                  <span className="font-mono text-wine-text whitespace-nowrap">{price}</span>
                </div>
              ))}
            </div>
            <p className={P}>
              Kampanje lično vodi Nikola Stanković. Ugovora nema, a saradnja traje dok su obe strane zadovoljne. Ovo je cena našeg rada; koliko ide Google-⁠u i kako da izračunate budžet objasnili smo u tekstu{' '}
              <Link href="/blog/koliko-kosta-google-ads" className={LINK}>Google oglašavanje cena</Link>
              . Uz kampanju Milanu vodimo i profil na mapi, a šta tu radimo piše na stranici{' '}
              <Link href="/usluge/google-business-profil" className={LINK}>agencija za Google Business profil</Link>.
            </p>
          </section>

          {/* ── FAQ ── */}
          <section className="mb-20">
            <PotezRazdelnik className="mb-4" />
            <h2 className="font-display font-medium text-3xl md:text-4xl tracking-tight mb-10 text-balance">
              Pitanja o Google Ads oglašavanju
            </h2>
            <FaqAccordion pitanja={faqPitanja} />
          </section>

        </div>
      </main>
      <Footer
        ctaHeading="Da vidimo da li vam se oglasi isplate"
        ctaDescription="Pogledamo šta ljudi u vašem kraju traže i procenimo budžet pre nego što bilo šta platite."
      />
    </>
  )
}
