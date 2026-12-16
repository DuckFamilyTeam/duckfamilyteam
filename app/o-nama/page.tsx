import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import PotezRazdelnik from '@/components/PotezRazdelnik'
import PodvucenaRec from '@/components/PodvucenaRec'
import { sajtRok } from '@/lib/cenaPodaci'
import { ORGANIZACIJA_ID, RADNO_VREME } from '@/lib/firma'
import { OG_SLIKE } from '@/lib/og'

// P4-7 (2026-12-01): tekst po odobrenom nacrtu iz tekstovi.md (N-053), sa podacima vlasnika
// (P-13): šest klijenata, bez godine početka rada, ime od porodičnog nadimka Pače.
const OPIS =
  'Duck Family Team su Nikola i Anđela Stanković iz Beograda. Sami vodimo Google Ads i Google Business profile i pravimo sajtove za lokalne firme, bez ugovora.'
const P = 'text-lg text-ink-muted leading-relaxed max-w-[34em] text-pretty'

export const metadata: Metadata = {
  title: { absolute: 'O nama: Nikola i Anđela Stanković, Duck Family Team' },
  description: OPIS,
  alternates: {
    canonical: 'https://www.duckfamilyteam.online/o-nama',
  },
  openGraph: {
    images: OG_SLIKE,
    title: 'O nama: Nikola i Anđela Stanković, Duck Family Team',
    description: OPIS,
    url: 'https://www.duckfamilyteam.online/o-nama',
    type: 'profile',
  },
}

const aboutPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  name: 'O nama',
  url: 'https://www.duckfamilyteam.online/o-nama',
  // Ista organizacija kao u app/layout.tsx, preko `@id`; ovde joj se samo
  // dodaju osnivači.
  mainEntity: {
    '@id': ORGANIZACIJA_ID,
    founder: [
      { '@type': 'Person', name: 'Nikola Stanković' },
      { '@type': 'Person', name: 'Anđela Stanković' },
    ],
  },
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Početna', item: 'https://www.duckfamilyteam.online' },
    { '@type': 'ListItem', position: 2, name: 'O nama', item: 'https://www.duckfamilyteam.online/o-nama' },
  ],
}

export default function ONamaPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutPageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Navbar />
      <main id="glavni-sadrzaj" className="bg-ink-bg text-ink-text pt-28 md:pt-40 pb-20 px-6 md:px-12">
        <div className="max-w-5xl mx-auto">

          {/* ── BREADCRUMB ── */}
          <nav className="mb-8 font-mono text-xs text-ink-muted flex items-center gap-2 uppercase tracking-widest" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-ink-text transition">Početna</Link>
            <span>/</span>
            <span className="text-ink-text">O nama</span>
          </nav>

          {/* ── HERO ── */}
          {/* #78 (P4-7): tri dela umesto dva. Na telefonu i tabletu redosled je naslov i prvi
              pasus, fotografija, pa ostali pasusi, da fotografija ne padne ispod prvog ekrana.
              Na lg tekst je levo u dva reda mreže, fotografija desno preko oba. */}
          <section className="grid lg:grid-cols-2 gap-x-12 gap-y-8 lg:gap-y-4 mb-16">
            <div className="lg:self-end">
              <div className="font-mono text-xs uppercase tracking-[0.12em] text-wine-text mb-4">
                Upoznajte tim
              </div>
              {/* md:text-6xl, ne text-5xl: o-nama je imalo najmanji H1 na
                  sajtu (48px), gotovo isti kao završni CTA naslov u Footer-u
                  (44px) — odnos 1,09:1 umesto traženih 1,3:1 (vizuelna
                  provera, krug 8). Sad je 60px, isto kao ostale podstranice. */}
              {/* Zarez je NAMERNO unutar PodvucenaRec (ne odmah posle
                  zatvorenog span-a): sa text-balance je granica elementa
                  brojana kao mesto preloma, pa je zarez znao da ostane sam
                  na početku sledećeg reda (krug 10, nova greška). Zarez
                  zalepljen uz "Anđela" to sprečava — potez ispod ide i
                  ispod zareza, neprimetno. */}
              <h1 className="font-display font-medium text-4xl md:text-6xl leading-[1.1] tracking-tight mb-6 text-balance">
                <PodvucenaRec>Nikola i Anđela,</PodvucenaRec> tim iza Duck Family Team
              </h1>
              <p className={P}>
                Duck Family Team smo nas dvoje, Nikola i Anđela Stanković. Ime dolazi od porodičnog nadimka Pače, koji je Nikola nasledio od oca.
              </p>
            </div>
            <div className="relative lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:self-center">
              {/* Cela fotografija, bez sečenja (Nikolina odluka — dosadašnji
                  uzak detalj-kadar na ruke/tastaturu je prijavljen kao
                  "vidi se samo pola"). Ovaj kadar nikad ne prikazuje lica
                  (snimljen iz ugla iza leđa), to se ne menja izborom kadra —
                  ali bez sečenja se vidi ceo prizor: prozor, polica, oboje
                  za stolom, ne samo ruke. `aspect-[1085/1449]` odgovara
                  stvarnim dimenzijama fajla, pa `object-cover` ne seče ništa. */}
              <Image
                src="/img/andjela-i-nikola-u-radnoj-sobi-1-obradjena.webp"
                alt="Anđela i Nikola Stanković rade zajedno u radnoj sobi, beleške i analitika na laptopu, Duck Family Team"
                width={1085}
                height={1449}
                priority
                fetchPriority="high"
                className="rounded-2xl border border-ink-border w-full aspect-[1085/1449] object-cover"
              />
            </div>
            <div className="space-y-4 lg:col-start-1 lg:row-start-2 lg:self-start">
                <p className={P}>
                  Kampanje i Google Business profile vodi Nikola, a Anđela radi analizu, prikuplja podatke i piše tekstove. Vaš nalog ne prosleđujemo nikome, ni drugom timu ni saradnicima.
                </p>
                <p className={P}>
                  Do sada smo radili za šest firmi. Brojke za dve od njih, Mobilnog vulkanizera Milana i Specijaltehnik, pokazujemo na stranici{' '}
                  <Link href="/rezultati" className="text-wine-text hover:text-ink-text underline decoration-wine-text underline-offset-4 transition-colors">
                    Rezultati
                  </Link>
                  . Radili smo i za Tepih Servis Jevtić, Diviana Beauty Studio, Shara Mara Nails i jednu prodavnicu igračaka, za koju smo vodili Display i Shopping kampanje.
                </p>
                <p className={P}>
                  Radimo bez ugovora: ako vam saradnja ne odgovara, prekidamo odmah, bez otkaznog roka. Primamo vas u Sremčici, svakog dana od {RADNO_VREME.otvara} do {RADNO_VREME.zatvara}, ili dolazimo kod vas. Sa firmama iz ostatka Srbije radimo telefonom i mejlom.
                </p>
            </div>
          </section>

          {/* ── KAKO RADIMO ──
              Popunjava prazninu koju je vizuelna provera tri puta primetila
              (krug 8, 9, 10, preostala ispravka 2): o-nama nije imalo ništa
              osim heroja i sertifikata. Namerno DRUGAČIJA kompozicija od
              vertikalne linije sa tačkama „Naš proces“ na početnoj i od ravne
              liste kartica „Kako radimo kao Google Ads agencija“ na /usluge/google-ads:
              horizontalna traka od 4 koraka, veliki serifni broj i sitna
              ručno iscrtana wine linija (isti potez kao PodvucenaRec) kao
              razdelnik — signature element ovde prvi put služi kao razdelnik
              unutar sekcije, ne samo ispod naslova (stavka 8). Koraci su isti
              koje sajt već obećava drugde (kontakt CTA-ovi, cene, Footer). */}
          <section className="mb-16">
            <h2 className="font-display font-medium text-2xl md:text-3xl tracking-tight mb-3 text-balance">
              Kako radimo
            </h2>
            <p className="text-ink-muted mb-10 max-w-2xl">
              Isti tok za svakog klijenta, bez obzira na uslugu.
            </p>
            {/* #79 (P4-7): 2 x 2 umesto četiri uske kolone; opis u veličini teksta stranice. */}
            <div className="grid sm:grid-cols-2 gap-x-10 gap-y-10">
              {[
                {
                  n: '01',
                  t: 'Poziv ili poruka',
                  d: 'Javite se telefonom, mejlom ili preko forme. Konsultacija je besplatna, traje 15 minuta i ne obavezuje vas ni na šta.',
                },
                {
                  n: '02',
                  t: 'Predlog i cena',
                  d: 'Anđela pregleda vašu firmu i konkurenciju, a vi dobijete predlog i cenu unapred, po cenovniku sa sajta.',
                },
                {
                  n: '03',
                  t: 'Radimo',
                  d: `Nikola postavlja kampanju ili profil. Sajt je gotov za ${sajtRok}.`,
                },
                {
                  n: '04',
                  t: 'Izveštaj',
                  d: 'Za Google Ads jednom mesečno dobijate izveštaj u PDF-⁠u: potrošnja, broj poziva i konverzija, cena po kliku i cena po klijentu.',
                },
              ].map((item) => (
                <div key={item.n}>
                  <div className="font-display font-medium text-4xl md:text-5xl text-wine-text mb-2">
                    {item.n}
                  </div>
                  <PotezRazdelnik className="mb-4" />
                  <h3 className="font-display font-medium text-lg mb-2">{item.t}</h3>
                  <p className="text-ink-muted text-base md:text-lg leading-relaxed max-w-[34em] text-pretty">{item.d}</p>
                </div>
              ))}
            </div>
          </section>

          {/* ── SERTIFIKATI ── */}
          <section className="mb-16">
            <h2 className="font-display font-medium text-2xl md:text-3xl tracking-tight mb-6 text-balance">
              Sertifikati
            </h2>
            {/* #83: isti razmak kolona kao „Kako radimo" iznad. */}
            <div className="grid md:grid-cols-2 gap-4 md:gap-x-10">
              <div className="bg-ink-surface border border-ink-border rounded-2xl p-6 flex flex-col">
                <div className="w-12 h-12 rounded-full bg-wine/15 border border-wine flex items-center justify-center mb-4">
                  <span className="font-mono text-wine-text text-xs font-semibold tracking-wide">GA</span>
                </div>
                <h3 className="font-medium">Nikola Stanković</h3>
                <p className="text-ink-muted text-sm mb-4">Google Ads Measurement, važi do 24. marta 2027.</p>
                <a
                  href="/img/nikola-stankovic-slika-sertifikata.png"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto self-start inline-flex items-center gap-1 min-h-[44px] text-wine-text text-xs font-mono uppercase tracking-widest hover:text-ink-text transition"
                >
                  Pogledaj sertifikat →
                </a>
              </div>
              <div className="bg-ink-surface border border-ink-border rounded-2xl p-6 flex flex-col">
                <div className="w-12 h-12 rounded-full bg-wine/15 border border-wine flex items-center justify-center mb-4">
                  <span className="font-mono text-wine-text text-xs font-semibold tracking-wide">GA</span>
                </div>
                <h3 className="font-medium">Anđela Stanković</h3>
                <p className="text-ink-muted text-sm mb-4">Google Ads Search, važi do 28. marta 2027.</p>
                <a
                  href="/img/andjela-slika-sertifikata.png"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto self-start inline-flex items-center gap-1 min-h-[44px] text-wine-text text-xs font-mono uppercase tracking-widest hover:text-ink-text transition"
                >
                  Pogledaj sertifikat →
                </a>
              </div>
            </div>
          </section>

        </div>
      </main>
      <Footer
        ctaHeading="Upoznajmo se"
        ctaDescription="Razgovor traje 15 minuta, telefonom ili kod nas u Sremčici."
      />
    </>
  )
}
