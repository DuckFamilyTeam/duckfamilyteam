import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import FaqAccordion from '@/components/FaqAccordion'
import { ADRESA, ORGANIZACIJA_ID, RADNO_VREME } from '@/lib/firma'
import { gbpOsnovnaCena, gbpPostavkaCena, gbpDodatak, formatEvra } from '@/lib/cenaPodaci'
import PodvucenaRec from '@/components/PodvucenaRec'
import PotezRazdelnik from '@/components/PotezRazdelnik'
import ListaBezOkvira from '@/components/ListaBezOkvira'
import { OG_SLIKE } from '@/lib/og'

/**
 * Tekst prepisan 2026-11-28 (P4-2, nalazi N-015 do N-018, N-022, N-024, N-030, N-040).
 * Podaci o tome ko vodi profile, izveštaju, fotografijama, recenzijama i ugovoru su
 * odgovori vlasnika na pitanje P-16 (2026-11-28). Raspored stranice se ne menja (P-8).
 */

// „od 9 do 22" iz jedinog izvora radnog vremena (lib/firma.ts).
const SAT_OD = Number(RADNO_VREME.otvara.slice(0, 2))
const SAT_DO = Number(RADNO_VREME.zatvara.slice(0, 2))

const OPIS = `Vodimo Google Business profil vaše firme: 2 objave i 1 fotografija nedeljno, odgovor na svaku recenziju, izveštaj u PDF-u. Bez ugovora, ${gbpOsnovnaCena} € mesečno.`

export const metadata: Metadata = {
  title: { absolute: 'Agencija za Google Business profil u Beogradu' },
  description: OPIS,
  alternates: {
    canonical: 'https://www.duckfamilyteam.online/usluge/google-business-profil',
  },
  openGraph: {
    images: OG_SLIKE,
    title: 'Agencija za Google Business profil u Beogradu',
    description: OPIS,
    url: 'https://www.duckfamilyteam.online/usluge/google-business-profil',
    type: 'website',
  },
}

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Vođenje Google Business profila',
  description: `Vođenje Google Business profila: 2 objave i 1 fotografija nedeljno, odgovor na svaku recenziju i mesečni izveštaj. Postavljanje i verifikacija profila ${gbpPostavkaCena} evra jednokratno, vođenje ${gbpOsnovnaCena} evra mesečno po profilu, bez ugovora.`,
  // Ista organizacija kao u app/layout.tsx, preko `@id`, ne nov entitet.
  provider: { '@id': ORGANIZACIJA_ID },
  areaServed: [
    { '@type': 'Country', name: 'Serbia' },
    { '@type': 'City', name: 'Beograd' },
  ],
  serviceType: 'Google Business Profile Management',
  offers: [
    {
      '@type': 'Offer',
      priceCurrency: 'EUR',
      price: String(gbpPostavkaCena),
      description: `Postavljanje i verifikacija profila, ${gbpPostavkaCena} evra jednokratno.`,
    },
    {
      '@type': 'Offer',
      priceCurrency: 'EUR',
      price: String(gbpOsnovnaCena),
      description: `Mesečno vođenje profila, ${gbpOsnovnaCena} evra mesečno po profilu.`,
    },
  ],
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Početna', item: 'https://www.duckfamilyteam.online' },
    { '@type': 'ListItem', position: 2, name: 'Google Business profil', item: 'https://www.duckfamilyteam.online/usluge/google-business-profil' },
  ],
}

// Pitanja za vidljivu sekciju FAQ. FAQPage markup je uklonjen 2026-11-27 (odluka
// vlasnika): Google ga od maja 2026 ne prikazuje (`znanje/08`).
const faqPitanja = [
  {
    question: 'Šta tačno radite svake nedelje?',
    answer: 'Napišemo i objavimo dve objave, postavimo jednu fotografiju i odgovorimo na svaku recenziju koja stigne. Jednom mesečno šaljemo izveštaj u PDF-u.',
  },
  {
    question: 'Ko piše objave i odakle su fotografije?',
    answer: 'Objave pišemo mi, o vašim uslugama i poslovima. Fotografije šaljete vi, sa terena, iz radionice ili iz radnje, a mi biramo koje idu na profil.',
  },
  {
    question: 'Da li odgovarate na recenzije u moje ime?',
    answer: 'Da. Odgovaramo čim recenzija stigne, u ime firme, i na dobre i na loše.',
  },
  {
    question: 'Da li potpisujemo ugovor?',
    answer: 'Ne. Radimo dok su obe strane zadovoljne. Kad poželite da prekinete, saradnja se završava istog trenutka.',
  },
  {
    question: 'Već imam profil. Da li plaćam postavljanje?',
    answer: `Ako je profil verifikovan i uredno popunjen, ne plaćate. Krećemo odmah od mesečnog vođenja, ${gbpOsnovnaCena} evra.`,
  },
  {
    question: 'Za koliko vremena profil počne da donosi pozive?',
    answer: 'To ne možemo da obećamo. Google ne objavljuje koliko objave i recenzije utiču na mesto na mapi, a broj poziva zavisi i od delatnosti i od konkurencije u vašem kraju.',
  },
]

const sta_radimo = [
  { title: 'Postavljanje i verifikacija', desc: 'Jednom, na početku. Otvaramo i verifikujemo profil, biramo kategorije i upisujemo usluge, opis, radno vreme i atribute.' },
  { title: '2 objave nedeljno', desc: 'Pišemo ih mi, o vašim uslugama, ponudama i poslovima koje ste završili.' },
  { title: '1 fotografija nedeljno', desc: 'Slike sa terena, iz radionice ili radnje šaljete nam vi, a mi biramo koja ide na profil.' },
  { title: 'Odgovor na svaku recenziju', desc: 'Odmah po stizanju, u ime vaše firme. I na pohvalu i na pritužbu.' },
  { title: 'Mesečni izveštaj', desc: 'Jednom mesečno, kao PDF fajl.' },
]

// N-018: umesto opštih kartica „Zašto Duck Family Team", stvarni podaci (P-16).
const ko_vodi = [
  { title: 'Nikola Stanković, lično', desc: 'On piše objave i odgovara na recenzije, bez posrednika. Danas vodi naš profil i profil Mobilnog vulkanizera Milana.' },
  { title: 'Bez ugovora', desc: 'Saradnja traje dok ste zadovoljni. Ako niste, prekidamo odmah.' },
  { title: 'Sremčica ili kod vas', desc: `Klijente primamo u Sremčici, ${ADRESA.ulica}, svakog dana od ${SAT_OD} do ${SAT_DO}, a možemo i da dođemo kod vas.` },
]

// Vizuelna provera P4-2 krug 1, #36: pasusi i liste najviše ~66 znakova u redu (34em), podnaslov
// heroja ~55 (28em); #41: text-pretty da kratka reč ne ostaje sama u poslednjem redu.
const LINK = 'text-wine-text underline hover:no-underline'

export default function GoogleBusinessProfilPage() {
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
            <span className="text-ink-text">Google Business profil</span>
          </nav>

          {/* ── HERO ── */}
          <section className="mb-20 grid lg:grid-cols-12 gap-10 lg:items-center">
            <div className="lg:col-span-7">
              <div className="font-mono text-xs uppercase tracking-[0.12em] text-wine-text mb-4">
                Vođenje profila i objave
              </div>
              <h1 className="font-display font-medium text-4xl md:text-6xl leading-[1.1] tracking-tight mb-6 text-balance">
                Agencija za Google Business profil za <PodvucenaRec>lokalne firme</PodvucenaRec>
              </h1>
              <p className="text-lg text-ink-muted leading-relaxed max-w-[28em] text-pretty mb-8">
                Kao agencija za Google Business profil preuzimamo objave, fotografije i odgovore na recenzije. Postavljanje {gbpPostavkaCena} evra, vođenje {gbpOsnovnaCena} evra mesečno.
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
              {/* .svg, ne obojena tezga sa tendom: generička "lokalni biznis"
                  ikona (vizuelna provera krug 7, stavka 9). Novi crtež je
                  uzdržana linija u jeziku ostalih ilustracija. */}
              <Image
                src="/img/usluge-google-business-profil.svg"
                unoptimized
                alt="Radnja sa pet zvezdica ocene, Google Business profil"
                width={1000}
                height={753}
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="w-full h-auto rounded-2xl border border-ink-border"
                priority
              />
            </div>
          </section>

          {/* ── ŠTA RADI AGENCIJA ── */}
          <section className="mb-20">
            <PotezRazdelnik className="mb-4" />
            <h2 className="font-display font-medium text-3xl md:text-4xl tracking-tight mb-6 text-balance">
              Šta radi agencija za Google Business profil
            </h2>
            <p className="text-ink-muted leading-relaxed mb-4 max-w-[34em] text-pretty">
              Na Google mapi klijent bira firmu po onome što vidi na profilu: ocenama, odgovorima vlasnika, fotografijama i radnom vremenu. Profil je besplatan, ali traži posao svake nedelje. Taj posao preuzimamo: pišemo objave, objavljujemo fotografije koje nam pošaljete i odgovaramo na recenzije čim stignu.
            </p>
            <p className="text-ink-muted leading-relaxed mb-4 max-w-[34em] text-pretty">
              Google ne tvrdi da objave i fotografije podižu profil na mapi. Radimo ih zbog klijenta koji pre poziva otvori vaš profil i gleda da li firma radi i kako se ophodi prema ljudima.
            </p>
            <p className="text-ink-muted leading-relaxed max-w-[34em] text-pretty">
              Za neke delatnosti važe i dodatna pravila. Apoteke, na primer, na profilu ne smeju da oglašavaju lekove na recept; šta sme da se objavi opisali smo u tekstu{' '}
              <Link href="/blog/google-business-profil-za-apoteke" className={LINK}>Google Business profil za apoteke</Link>.
            </p>
          </section>

          {/* ── ŠTA RADIMO ── */}
          <section className="mb-20">
            <PotezRazdelnik className="mb-4" />
            <h2 className="font-display font-medium text-3xl md:text-4xl tracking-tight mb-10 text-balance">
              Šta je uključeno u vođenje profila
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {sta_radimo.map((item) => (
                <div key={item.title} className="bg-ink-surface border border-ink-border rounded-2xl p-6">
                  <h3 className="font-display font-medium text-xl mb-2">{item.title}</h3>
                  <p className="text-ink-muted text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* ── CENA ── */}
          <section id="cena" className="mb-20">
            <PotezRazdelnik className="mb-4" />
            <h2 className="font-display font-medium text-3xl md:text-4xl tracking-tight mb-6 text-balance">
              Koliko plaćate
            </h2>
            <p className="text-ink-muted leading-relaxed mb-4 max-w-[34em] text-pretty">
              Cena ima dve stavke, jer su i poslovi dva. Postavljanje i verifikacija profila plaćaju se jednom, {gbpPostavkaCena} evra. Mesečno vođenje je {gbpOsnovnaCena} evra po profilu. Šta ulazi u cenu kod drugih i kako da uporedite ponude objasnili smo u tekstu o tome{' '}
              <Link href="/blog/cena-vodjenja-google-business-profila" className={LINK}>koliko košta vođenje Google Business profila</Link>.
            </p>
            <div className="border border-ink-border rounded-2xl overflow-hidden mb-4">
              <div className="p-6 md:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-ink-surface">
                <div>
                  <h3 className="font-medium text-lg mb-1">Postavljanje i verifikacija profila</h3>
                  <p className="text-ink-muted text-sm">Otvaranje i verifikacija, kategorije, usluge, opis, radno vreme i atributi.</p>
                </div>
                <span className="font-mono text-wine-text text-lg whitespace-nowrap">{formatEvra(gbpPostavkaCena)} / jednokratno</span>
              </div>
              <div className="p-6 md:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-ink-bg">
                <div>
                  <h3 className="font-medium text-lg mb-1">Mesečno vođenje profila</h3>
                  <p className="text-ink-muted text-sm">2 objave i 1 fotografija nedeljno, odgovor na svaku recenziju, izveštaj u PDF-u.</p>
                </div>
                <span className="font-mono text-wine-text text-lg whitespace-nowrap">{formatEvra(gbpOsnovnaCena)} / mesečno</span>
              </div>
            </div>
            <ul className="text-ink-muted leading-relaxed mb-8 max-w-[34em] text-pretty list-disc pl-5 space-y-1">
              <li>Više lokacija: svaka poslovnica ima svoj profil, pa je svaki sledeći profil još {gbpOsnovnaCena} evra mesečno. Kako se takvi profili vode bez duplikata pročitajte u tekstu o <Link href="/blog/google-business-profil-vise-lokacija" className={LINK}>Google Business profilima za firme sa više lokacija</Link>.</li>
              <li>Pojačano objavljivanje: 4 objave i 2 fotografije nedeljno, za još {gbpDodatak.cena} evra mesečno.</li>
              <li>Ako je profil već verifikovan i uredan, postavljanje ne plaćate i krećemo od mesečnog vođenja.</li>
            </ul>
            <p className="text-ink-muted leading-relaxed max-w-[34em] text-pretty">
              Ne radimo na ugovor. Saradnja traje dok su obe strane zadovoljne, a prekinuti je možete kad kažete, bez otkaznog roka. Za besplatnu konsultaciju dovoljno je 15 minuta: pogledamo vaš profil i kažemo šta mu fali. Sve naše cene su u{' '}
              <Link href="/cene" className={LINK}>opštem cenovniku</Link>
              , a kako profil radi i šta Google o njemu piše je u{' '}
              <Link href="/blog/google-business-profil" className={LINK}>vodiču za Google Business profil</Link>.
            </p>
          </section>

          {/* ── KO VODI ── */}
          <section className="mb-20">
            <PotezRazdelnik className="mb-4" />
            <h2 className="font-display font-medium text-3xl md:text-4xl tracking-tight mb-10 text-balance">
              Ko vodi vaš profil
            </h2>
            <ListaBezOkvira stavke={ko_vodi} />
          </section>

          {/* ── PROFIL KOJI VODIMO ── (N-015: jedan stvaran profil, bez brojki koje nemamo) */}
          <section className="mb-20">
            <PotezRazdelnik className="mb-4" />
            <h2 className="font-display font-medium text-3xl md:text-4xl tracking-tight mb-6 text-balance">
              Profil koji vodimo: Mobilni vulkanizer Milan
            </h2>
            <p className="text-ink-muted leading-relaxed mb-6 max-w-[34em] text-pretty">
              Za Mobilnog vulkanizera Milana vodimo Google Business profil, Google Ads kampanje i sajt. Brojke u studiji slučaja odnose se na kampanje; za sam profil ih ne objavljujemo odvojeno. Ako uz profil želite i oglase, pogledajte šta radimo kao{' '}
              <Link href="/usluge/google-ads" className={LINK}>Google Ads agencija</Link>.
            </p>
            <Link
              href="/rezultati/mobilni-vulkanizer-milan"
              className="inline-flex items-center gap-2 min-h-[44px] font-medium text-wine-text hover:underline"
            >
              Pogledaj studiju slučaja →
            </Link>
          </section>

          {/* ── FAQ ── */}
          <section className="mb-20">
            <PotezRazdelnik className="mb-4" />
            <h2 className="font-display font-medium text-3xl md:text-4xl tracking-tight mb-10 text-balance">
              Pitanja o Google Business profilu
            </h2>
            <FaqAccordion pitanja={faqPitanja} />
          </section>

        </div>
      </main>
      <Footer
        ctaHeading="Neka vas ljudi u okolini pronađu"
        ctaDescription="Pogledamo vaš profil na mapi i kažemo šta mu fali."
      />
    </>
  )
}
