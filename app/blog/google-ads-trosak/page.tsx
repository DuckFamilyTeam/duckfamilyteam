import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import NewsletterForm from '@/components/NewsletterForm'
import Potpis from '@/components/Potpis'

// P4-7 (2026-12-01): tekst po odobrenom nacrtu iz tekstovi.md (N-047). Brojke bez izvora
// su uklonjene, Quality Score je opisan kako ga opisuje Google (alat za dijagnozu, ne ulaz
// u aukciju), a primer iz prakse vodi na slučaj Specijaltehnik.
const NASLOV = 'Zašto Google Ads troši novac bez konverzija'
const OPIS =
  'Google Ads troši novac bez konverzija? Sedam razloga koje najčešće nađemo u nalozima: pogrešne pretrage, stranica, merenje, kvalitet oglasa, lokacija i uređaji.'

// Isto kao članci iz P4-1 do P4-6: red do ~66 znakova (em, ne ch), naslovi sa
// text-balance, kratka reč ne ostaje sama u poslednjem redu.
const H2 = 'font-display font-medium text-2xl md:text-3xl lg:text-4xl text-ink-text leading-tight text-balance'
const P = 'leading-relaxed max-w-[32em] text-pretty'
const ZNAK = 'text-wine-text font-bold text-xl leading-none shrink-0 mt-1 w-5 text-center'

export const metadata: Metadata = {
  title: { absolute: 'Google Ads troši novac bez konverzija: 7 razloga' },
  description: OPIS,
  alternates: {
    canonical: 'https://www.duckfamilyteam.online/blog/google-ads-trosak',
  },
  openGraph: {
    title: NASLOV,
    description: OPIS,
    url: 'https://www.duckfamilyteam.online/blog/google-ads-trosak',
    type: 'article',
    publishedTime: '2026-04-01',
    modifiedTime: '2026-12-01',
    authors: ['Duck Family Team'],
    images: [
      {
        url: 'https://www.duckfamilyteam.online/img/blog/google-ads-trosak.png',
        width: 1200,
        height: 630,
        alt: 'Google Ads analitika, troškovi bez konverzija',
      },
    ],
  },
}

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: NASLOV,
  description: OPIS,
  image: 'https://www.duckfamilyteam.online/img/blog/google-ads-trosak.png',
  datePublished: '2026-04-01',
  dateModified: '2026-12-01',
  wordCount: 1070,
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
    '@id': 'https://www.duckfamilyteam.online/blog/google-ads-trosak',
  },
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Početna', item: 'https://www.duckfamilyteam.online' },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.duckfamilyteam.online/blog' },
    { '@type': 'ListItem', position: 3, name: 'Google Ads trošak', item: 'https://www.duckfamilyteam.online/blog/google-ads-trosak' },
  ],
}

// Jedna izvedba okvira „Rešenje" u celom članku (P4-6 #70: okviri iste vrste
// ne treba da imaju dve boje).
function Resenje({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-ink-bg p-5 md:p-8 border-l-4 border-wine rounded-r-xl shadow-sm">
      <p className="text-ink-text m-0 max-w-[32em] text-pretty">
        <strong className="text-wine-text uppercase text-xs md:text-sm tracking-widest block mb-2">Rešenje</strong>
        {children}
      </p>
    </div>
  )
}

export default function GoogleAdsTrosakPage() {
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
            <span className="text-ink-text">Google Ads trošak</span>
          </nav>

          {/* Header */}
          <div className="text-center mb-16 md:mb-20">
            <span className="bg-wine text-ink-text text-[10px] md:text-[11px] font-mono uppercase px-4 py-1.5 md:px-5 md:py-2 rounded-full tracking-widest">
              Google Ads · greške
            </span>
            <h1 className="font-display font-medium text-[2rem] md:text-4xl lg:text-5xl text-ink-text mt-6 mb-6 md:mb-8 leading-tight px-2 text-balance">
              {NASLOV}
            </h1>
            <Potpis className="mx-auto -mt-1 mb-6 md:mb-7" />
            <p className="text-lg md:text-2xl text-ink-muted max-w-2xl mx-auto leading-relaxed text-pretty">
              Klikovi stižu, budžet nestaje, a telefon ne zvoni. Ovo su razlozi koje najčešće nađemo kad pregledamo tuđi nalog.
            </p>
            {/* Autor u svom redu ispod 640 px, pa datum i vreme čitanja zajedno u jednom.
                Ranije je razdelnik „·" završavao ili počinjao red na telefonu
                (vizuelna provera, krugovi 10 i 12, ispravka 3d). */}
            <div className="mt-6 font-mono text-[11px] text-ink-muted uppercase tracking-widest text-center leading-relaxed">
              <span className="block sm:inline">Duck Family Team</span>
              <span className="hidden sm:inline"> · </span>
              <span className="block sm:inline whitespace-nowrap">
                <time dateTime="2026-04-01">1. april 2026.</time> · 6 min čitanja
              </span>
              {/* Datum izmene, isto kao u P4-1 do P4-6. Isti datum je dateModified. */}
              <span className="block mt-1">
                Ažurirano <time dateTime="2026-12-01">1. decembra 2026.</time>
              </span>
            </div>
          </div>

          <Image
            src="/img/blog/google-ads-trosak.svg"
            unoptimized
            alt="Google Ads analitika, troškovi bez konverzija"
            width={1200}
            height={600}
            className="w-full h-[250px] md:h-[500px] object-cover rounded-2xl mb-12 md:mb-16 border border-ink-border"
            priority
          />

          {/* Content */}
          <div className="bg-ink-surface border border-ink-border rounded-2xl p-6 md:p-12 lg:p-16 space-y-10 md:space-y-12 text-ink-muted text-base md:text-xl">
            <div className="space-y-4 md:space-y-6">
              <p className={P}>
                Kad Google Ads troši novac bez konverzija, problem je retko u samom Google-⁠u. Kampanja radi ono za šta je podešena, a podešena je da troši budžet na klikove. Ako joj niko ne kaže koji klik vredi, ona razliku ne zna.
              </p>
              <p className={P}>
                Ovo je sedam razloga koje najčešće nađemo kad pregledamo nalog firme koja nam se javi. Uz svaki je i šta možete sami da proverite.
              </p>
            </div>

            {/* RAZLOG 1 */}
            <div className="space-y-4 md:space-y-6">
              <h2 className={H2}>1. Oglas se prikazuje za pogrešne pretrage</h2>
              <p className={P}>
                Ako prodajete luksuzne satove, a oglas se prikaže za „kako popraviti stari sat“, platili ste klik nekome ko traži <strong className="text-ink-text font-medium">savet</strong>, ne <strong className="text-ink-text font-medium">proizvod</strong>.
              </p>
              <p className={P}>
                Isto se dešava sa opštim rečima kao što su „advokat“, „zubar“ ili „auto servis“, bez grada i bez vrste usluge. Kampanja tada plaća i klikove ljudi koji samo istražuju.
              </p>
              <p className={P}>
                Pomaže da pretrage podelite po nameri: neko želi da nauči, neko traži određen sajt, neko poredi ponude, a neko je spreman da kupi ili pozove. Oglas plaćate za poslednje dve grupe.
              </p>
              <Resenje>
                Svake nedelje pogledajte izveštaj o pretragama (Search terms) i nebitne pretrage dodajte u negativne ključne reči. Birajte reči koje kažu šta se kupuje i gde: „prodaja satova Beograd“ umesto samo „satovi“.
              </Resenje>
              <div className="bg-ink-bg p-5 md:p-8 border-l-4 border-ink-border rounded-r-xl shadow-sm">
                <p className="text-ink-text m-0 max-w-[32em] text-pretty">
                  <strong className="text-ink-muted uppercase text-xs md:text-sm tracking-widest block mb-2">Primer iz prakse</strong>
                  Kod servisa bele tehnike Specijaltehnik kampanja je posle šest meseci počela da troši budžet na pogrešne pozive. Šta smo našli i šta smo promenili opisali smo u{' '}
                  <Link href="/blog/google-ads-servis-bele-tehnike-pogresne-pretrage" className="text-wine-text hover:text-ink-text underline decoration-wine-text underline-offset-4 transition-colors">
                    posebnom tekstu
                  </Link>
                  .
                </p>
              </div>
            </div>

            {/* RAZLOG 2 */}
            <div className="space-y-4 md:space-y-6">
              <h2 className={H2}>2. Stranica ne odgovara oglasu</h2>
              <p className={P}>
                Neko klikne na oglas „dubinsko pranje tepiha Beograd“, a stigne na početnu stranicu koja priča o istoriji firme i čišćenju prozora. Takav posetilac ne traži dalje, nego se vrati na pretragu.
              </p>
              <p className={P}>
                Oglas je obećanje, a stranica treba da ga ispuni: ista usluga, cena i način da se odmah pozove. Kad ocenjuje kvalitet oglasa, Google gleda i koliko je stranica korisna i da li odgovara onome što je oglas najavio.
              </p>
              <p className={P}>
                Bitna je i brzina na telefonu. Ko traži hitnu uslugu, ne čeka stranicu koja se sporo učitava.
              </p>
              <Resenje>
                Neka svaki oglas vodi na stranicu baš o toj usluzi. Brzinu proverite u PageSpeed Insights; Google kao dobro računa da se glavni sadržaj pojavi za najviše 2,5 sekunde. Broj telefona i dugme za upit neka se vide bez pomeranja stranice.
              </Resenje>
            </div>

            {/* RAZLOG 3 */}
            <div className="space-y-4 md:space-y-6">
              <h2 className={H2}>3. Google Ads troši novac jer ne zna šta je za vas konverzija</h2>
              <p className={P}>
                Ako konverzije nisu podešene, automatsko licitiranje nema na čemu da uči. Kampanja onda juri klikove, a ne pozive i upite, pa dobijete mnogo poseta i malo posla.
              </p>
              <p className={P}>
                Ovo je najosetljivije kod strategija Target CPA i Maximize conversions. One postavljaju ponudu prema tome koliko je verovatno da će klik doneti konverziju, pa pogrešan signal znači i pogrešne ponude.
              </p>
              <Resenje>
                Merite klik na broj telefona i uspešno poslatu formu, kroz Google Ads konverzije ili kroz ključne događaje (key events) iz GA4 uvezene u Google Ads. Kako se to podešava, pisali smo u{' '}
                <Link href="/blog/ga4-vodic" className="text-wine-text hover:text-ink-text underline decoration-wine-text underline-offset-4 transition-colors">
                  GA4 vodiču
                </Link>
                . Automatsko licitiranje uključite tek kad kampanja ima dovoljno konverzija iz kojih može da uči.
              </Resenje>
            </div>

            {/* RAZLOG 4 */}
            <div className="space-y-4 md:space-y-6">
              <h2 className={H2}>4. Nemate negativne ključne reči</h2>
              <p className={P}>
                Negativne ključne reči isključuju pretrage za koje ne želite da se oglas prikaže. Za malu firmu su često <strong className="text-ink-text font-medium">najbrži način da budžet prestane da curi</strong>.
              </p>
              <p className={P}>
                Primer: firma koja naplaćuje računovodstvene usluge prikazuje se za „besplatni računovodstveni program“. Agencija za nekretnine koja traži kupce prikazuje se za „iznajmljivanje stanova“. Svaki takav klik je plaćen, a posla iz njega nema.
              </p>
              <Resenje>
                Napravite listu pre pokretanja kampanje: „besplatno“, „kako“, „sam“, „šta je“, „posao“ i slične reči, po vašoj delatnosti. Posle je dopunjavajte iz izveštaja o pretragama.
              </Resenje>
            </div>

            {/* RAZLOG 5 */}
            <div className="space-y-4 md:space-y-6">
              <h2 className={H2}>5. Oglas i stranica slabog kvaliteta</h2>
              <p className={P}>
                Za svaku ključnu reč Google prikazuje ocenu kvaliteta (Quality Score) od 1 do 10. Računa se iz tri dela: očekivani procenat klikova, koliko oglas odgovara nameri pretrage i koliko je stranica korisna onome ko klikne.
              </p>
              <p className={P}>
                Sama ocena ne ulazi u aukciju, Google je zove alatom za dijagnozu. Kvalitet oglasa i stranice ipak ulazi, i Google piše da kvalitetniji oglasi po pravilu plaćaju manje po kliku. Ocena vam zato pokazuje gde da tražite problem.
              </p>
              <Resenje>
                Ključne reči grupišite u uske grupe oglasa, po nekoliko bliskih reči. Neka naslov oglasa sadrži reč koju ljudi pretražuju, a stranica govori baš o toj usluzi. Pogledajte koji od tri dela je „ispod proseka“ i njega popravite prvo.
              </Resenje>
            </div>

            {/* RAZLOG 6 */}
            <div className="space-y-4 md:space-y-6">
              <h2 className={H2}>6. Pogrešno vreme i mesto prikazivanja</h2>
              <p className={P}>
                Da li znate u koje dane i sate vaši kupci traže vašu uslugu? Ako ne znate, deo budžeta verovatno odlazi u vreme kad niko ne kupuje.
              </p>
              <p className={P}>
                Usluge za firme se retko kupuju vikendom. Restoranu ne trebaju oglasi u tri ujutru. Firma iz Beograda koja ne radi u Novom Sadu ne treba da se prikazuje ljudima u Novom Sadu.
              </p>
              <Resenje>
                U Google Ads-⁠u pogledajte rezultate po danu i satu i podesite raspored prikazivanja. Lokaciju ograničite na grad ili na krug oko vas. Uz ručne ponude, korekcijama ponuda smanjite ili povećajte ponudu za određene dane i sate.
              </Resenje>
            </div>

            {/* RAZLOG 7 */}
            <div className="space-y-4 md:space-y-6">
              <h2 className={H2}>7. Telefon i računar tretirate isto</h2>
              <p className={P}>
                Kod mnogih delatnosti ljudi istražuju na telefonu, a upit pošalju sa računara. Kod drugih je obrnuto: hitne usluge kao što su vodoinstalater, ključar ili auto servis dobijaju pozive direktno sa telefona, iz oglasa.
              </p>
              <p className={P}>
                Ako ne znate kako se ponaša vaša publika, plaćate isto za klikove koji ne vrede isto.
              </p>
              <Resenje>
                U izveštaju po uređajima uporedite cenu konverzije za telefon, računar i tablet. Uz ručne ponude koristite korekcije po uređaju. Uz automatsko licitiranje Google ponude postavlja sam. Uređaj i dalje možete da isključite korekcijom od -⁠100%, a kod strategije Target CPA korekcija po uređaju menja ciljnu cenu konverzije, ne ponudu. Za pozive sa telefona dodajte dugme za poziv (call asset).
              </Resenje>
            </div>

            {/* BONUS */}
            <div className="space-y-4 md:space-y-6">
              <h2 className={H2}>Bonus: kome oglas dobija zasluge</h2>
              <p className={P}>
                I kad je sve gore podešeno, ostaje pitanje <strong className="text-ink-text font-medium">atribucije</strong>. Neko vidi oglas, ode, pa se vrati preko pretrage ili direktno i tek tada pozove. Po modelu „poslednji klik“ cela zasluga ide poslednjem kliku, pa oglas koji je započeo put ne dobija ništa.
              </p>
              <p className={P}>
                Google Ads za većinu konverzija sada podrazumevano koristi model zasnovan na podacima (data-driven), koji zasluge deli prema vašim ranijim podacima. Model „poslednji klik“ je i dalje dostupan, a ostali stari modeli su ukinuti.
              </p>
            </div>

            {/* Checklist */}
            <div className="bg-ink-bg border border-ink-border rounded-2xl p-6 md:p-8">
              <h3 className="font-display font-medium text-xl md:text-2xl text-ink-text mb-4 text-balance">Brza provera vašeg naloga</h3>
              <ul className="space-y-3 text-ink-muted list-none pl-0 leading-relaxed max-w-[32em] text-pretty">
                {[
                  'Svaka kampanja ima negativne ključne reči?',
                  'Svaki oglas vodi na stranicu o toj usluzi?',
                  'Pozivi i forme se mere kao konverzije?',
                  'Znate koji deo ocene kvaliteta je „ispod proseka“?',
                  'Oglas se prikazuje samo tamo gde radite?',
                  'Pogledali ste rezultate po danu i satu?',
                  'Znate koji model atribucije koristite?',
                  'Imate dodatke oglasa: linkove ka stranicama, napomene i dugme za poziv?',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className={ZNAK} aria-hidden="true">☐</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <hr className="border-ink-border my-8 md:my-12" />

            {/* CTA: besplatan pregled naloga postoji (vlasnik, 2026-12-01). */}
            <div className="text-center py-4 md:py-6">
              <h3 className="font-display font-medium text-2xl md:text-3xl lg:text-4xl text-ink-text mb-6 leading-tight text-balance">
                Ne znate gde vam curi budžet?
              </h3>
              <p className="mb-8 md:mb-10 text-ink-muted text-lg md:text-xl max-w-[28em] mx-auto text-pretty">
                Pogledaćemo vaš Google Ads nalog besplatno i reći vam gde odlazi novac i šta bismo prvo promenili. Ako je nalog dobro podešen, reći ćemo vam i to.
              </p>
              <Link
                href="/kontakt"
                className="bg-wine hover:bg-wine-bright text-ink-text px-8 py-5 md:px-10 md:py-6 rounded-xl font-medium inline-block transition-colors text-sm md:text-base"
              >
                Zatražite besplatan pregled naloga
              </Link>
            </div>
          </div>

          {/* Related links */}
          {/* Tekst u osi sa člankom (P4-1, #29). */}
          <div className="mt-12 px-6 py-6 md:px-12 md:py-8 lg:px-16 bg-ink-surface border border-ink-border rounded-2xl">
            <h3 className="font-display font-medium text-xl md:text-2xl text-ink-text mb-4">Povezani tekstovi</h3>
            <ul className="space-y-2 lista-meta">
              <li><Link href="/usluge/google-ads" className="text-wine-text hover:text-ink-text font-medium">Google Ads agencija, naša usluga →</Link></li>
              <li><Link href="/blog/google-ads-servis-bele-tehnike-pogresne-pretrage" className="text-wine-text hover:text-ink-text font-medium">Google Ads za servis bele tehnike: pogrešni pozivi →</Link></li>
              <li><Link href="/blog/ga4-vodic" className="text-wine-text hover:text-ink-text font-medium">GA4 vodič za preduzetnike →</Link></li>
            </ul>
          </div>

          {/* Newsletter — traka od jednog reda, ne još jedna CTA kutija sa
              velikim naslovom. Ranije je ovde stajao pun boks odmah iznad
              "Nazad na sve blogove" i Footer-ovog "Vreme je da pobedite.",
              pa je članak imao tri poziva na akciju zaredom (vizuelna
              provera, krug 7, ispravka 3). Prijava ide preko sopstvene
              /api/newsletter rute. */}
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
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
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
