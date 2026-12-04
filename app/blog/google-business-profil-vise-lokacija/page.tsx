import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import NewsletterForm from '@/components/NewsletterForm'
import Potpis from '@/components/Potpis'
import { gbpOsnovnaCena, gbpPostavkaCena } from '@/lib/cenaPodaci'

/**
 * P4-10 (2026-12-03): tekst po odobrenom nacrtu iz tekstovi.md (N-038). Ranija verzija je
 * tvrdila da je veza sa GA4 jedini način da se uporede poslovnice; Google piše suprotno
 * (answer/16930347): za više povezanih profila GA4 prikazuje samo zbir.
 */
const NASLOV = 'Google Business profile za više lokacija i lance'
const OPIS =
  'Google Business profile za više lokacija: kako lanac vodi profil za svaku poslovnicu, šta Google traži za nazive i kako da uporedite poslovnice.'
const PET_PROFILA = 5 * gbpOsnovnaCena

export const metadata: Metadata = {
  title: { absolute: 'Google Business profile za više lokacija, lance i franšize' },
  description: OPIS,
  alternates: {
    canonical: 'https://www.duckfamilyteam.online/blog/google-business-profil-vise-lokacija',
  },
  openGraph: {
    title: 'Google Business profile za više lokacija, lance i franšize',
    description: OPIS,
    url: 'https://www.duckfamilyteam.online/blog/google-business-profil-vise-lokacija',
    type: 'article',
    publishedTime: '2026-10-05',
    modifiedTime: '2026-12-03',
    authors: ['Duck Family Team'],
    images: [
      {
        url: 'https://www.duckfamilyteam.online/img/blog/gbp-vise-lokacija.svg',
        width: 1200,
        height: 630,
        alt: 'Jedan brend povezan sa četiri odvojena profila na mapi',
      },
    ],
  },
}

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: NASLOV,
  description: OPIS,
  image: 'https://www.duckfamilyteam.online/img/blog/gbp-vise-lokacija.svg',
  datePublished: '2026-10-05',
  dateModified: '2026-12-03',
  wordCount: 1000,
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
    '@id': 'https://www.duckfamilyteam.online/blog/google-business-profil-vise-lokacija',
  },
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Početna', item: 'https://www.duckfamilyteam.online' },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.duckfamilyteam.online/blog' },
    { '@type': 'ListItem', position: 3, name: 'Profili za više lokacija', item: 'https://www.duckfamilyteam.online/blog/google-business-profil-vise-lokacija' },
  ],
}

/**
 * Pitanja i odgovori za vidljivu sekciju na dnu teksta. FAQPage markup je uklonjen
 * 2026-11-27 (odluka vlasnika): Google ga od maja 2026 ne prikazuje (`znanje/08`).
 */
const faqs: { q: string; a: string }[] = [
  {
    q: 'Da li naziv sme da sadrži deo grada, da bi se poslovnice razlikovale?',
    a: 'Ne, osim ako taj deo stvarno i stalno stoji na tabli, sajtu ili memorandumu te poslovnice. Kupac ih na mapi razlikuje po adresi.',
  },
  {
    q: 'Otvaramo drugu poslovnicu. Da li menjamo postojeći profil?',
    a: 'Ne. Postojeći profil ostaje prvoj poslovnici, sa svojim recenzijama, a za drugu se otvara nov. Adresu na starom profilu menjate samo kad se ta poslovnica preseli.',
  },
  {
    q: 'Ko je vlasnik profila kad je u pitanju franšiza?',
    a: 'To rešite ugovorom o franšizi, pre otvaranja. Praktično je da profil bude u grupi centrale, a da primalac franšize ima pristup kao menadžer.',
  },
  {
    q: 'Možemo li da dobijemo bolju poziciju ako platimo?',
    a: 'Ne. Google piše da bolja lokalna pozicija ne može da se traži ni plati. Poslovnicu na mapu dovode relevantnost, udaljenost i istaknutost.',
  },
]

const pravila: { naslov: string; tekst: string }[] = [
  {
    naslov: 'Isti naziv svuda',
    tekst: 'Unutar jedne zemlje sve lokacije nose isti naziv, bez grada i kraja. Google daje primer lanca Home Depot: ne dozvoljava naziv sa dopisanim mestom. Drugačiji naziv sme da ima podbrend, ili lokacija koja ga stvarno i stalno koristi na tabli, sajtu ili memorandumu.',
  },
  {
    naslov: 'Ista kategorija',
    tekst: 'Poslovnice koje pružaju istu uslugu imaju istu glavnu kategoriju.',
  },
  {
    naslov: 'Telefon ili stranica poslovnice',
    tekst: 'Uz profil ide broj koji zvoni u toj poslovnici, ili stranica sajta o njoj. Google lokalni broj stavlja ispred centrale.',
  },
  {
    naslov: 'Jedan profil po mestu',
    tekst: 'Dva profila za isto mesto prave problem u prikazu na mapi. Kad preuzimate firmu ili franšizu, prvo proverite da li profil već postoji.',
  },
]

const izvori: { naziv: string; url: string }[] = [
  { naziv: 'Google, pravila za Business Profile i lance', url: 'https://support.google.com/business/answer/3038177' },
  { naziv: 'Google, zbirna verifikacija profila', url: 'https://support.google.com/business/answer/4490296' },
  { naziv: 'Google, učinak profila i preuzimanje tabele', url: 'https://support.google.com/business/answer/9918094' },
  { naziv: 'Google, povezivanje profila sa GA4', url: 'https://support.google.com/analytics/answer/16930347' },
  { naziv: 'Google, pravila o spamu za pretragu', url: 'https://developers.google.com/search/docs/essentials/spam-policies' },
  { naziv: 'Google, pravila za recenzije', url: 'https://support.google.com/contributionpolicy/answer/7400114' },
]

// Isto kao članci iz P4-1 do P4-9: red do ~66 znakova (em, ne ch), naslovi sa
// text-balance, kratka reč ne ostaje sama u poslednjem redu.
const H2 = 'font-display font-medium text-2xl md:text-3xl lg:text-4xl text-ink-text leading-tight text-balance'
const P = 'leading-relaxed max-w-[32em] text-pretty'
const LINK = 'text-wine-text hover:text-ink-text underline decoration-wine-text underline-offset-4 transition-colors'
// Razmak unutar odeljka je manji od pola razmaka između odeljaka (64/80 px na kartici,
// #119, `znanje/14` sekcija 8 br. 9). Ostali članci još nemaju ovaj razmak.
const ODELJAK = 'space-y-4 md:space-y-5'

function Lista({ stavke, znak = '→' }: { stavke: ReactNode[]; znak?: string }) {
  return (
    <ul className="space-y-3 pl-0 md:pl-6 list-none leading-relaxed max-w-[32em] text-pretty">
      {stavke.map((item, i) => (
        <li key={i} className="flex items-start gap-4 md:gap-3">
          <span className="text-wine-text font-bold text-xl leading-none shrink-0 mt-1 w-8 md:w-5 text-center" aria-hidden="true">{znak}</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

// Isti oblik koraka kao vodič za GBP i tekst o ceni (P4-1, nalazi #24 i #25).
function Koraci({ stavke }: { stavke: { naslov: string; tekst: string }[] }) {
  return (
    <ol className="relative">
      <span aria-hidden="true" className="absolute left-[15px] top-2 bottom-2 w-px bg-ink-border" />
      {stavke.map((stavka, i) => (
        <li key={stavka.naslov} className={`relative grid grid-cols-[32px_1fr] gap-4 md:gap-6 ${i < stavke.length - 1 ? 'pb-5 md:pb-6' : ''}`}>
          <span className="relative z-10 flex h-8 w-8 items-center justify-center rounded-full border border-ink-border-strong bg-ink-surface font-mono text-xs text-wine-text">
            {String(i + 1).padStart(2, '0')}
          </span>
          <div className="pt-0.5">
            <h3 className="font-display font-medium text-lg md:text-xl text-ink-text mb-0 md:mb-1">{stavka.naslov}</h3>
            <p className={`${P} m-0`}>{stavka.tekst}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}

export default function GbpViseLokacijaPage() {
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
            <span className="text-ink-text">Profili za više lokacija</span>
          </nav>

          {/* Header */}
          <div className="text-center mb-16 md:mb-20">
            <span className="bg-wine text-ink-text text-[10px] md:text-[11px] font-mono uppercase px-4 py-1.5 md:px-5 md:py-2 rounded-full tracking-widest">
              GBP · više lokacija
            </span>
            <h1 className="font-display font-medium text-[2rem] md:text-4xl lg:text-5xl text-ink-text mt-6 mb-6 md:mb-8 leading-tight px-2 text-balance">
              {NASLOV}
            </h1>
            <Potpis className="mx-auto -mt-1 mb-6 md:mb-7" />
            <p className="text-lg md:text-2xl text-ink-muted max-w-2xl mx-auto leading-relaxed md:leading-relaxed text-pretty">
              Svaka poslovnica ima svoj profil, sa svojim radnim vremenom i recenzijama. Evo šta Google traži od lanaca i kako da to održavate.
            </p>
            {/* Autor u svom redu ispod 640 px, pa datum i vreme čitanja zajedno u jednom.
                Ranije je razdelnik „·" završavao ili počinjao red na telefonu
                (vizuelna provera, krugovi 10 i 12, ispravka 3d). */}
            <div className="mt-5 md:mt-6 font-mono text-[11px] text-ink-muted uppercase tracking-widest text-center leading-relaxed">
              <span className="block sm:inline">Duck Family Team</span>
              <span className="hidden sm:inline"> · </span>
              <span className="block sm:inline whitespace-nowrap">
                <time dateTime="2026-10-05">5. oktobar 2026.</time> · 5 min čitanja
              </span>
              {/* Datum izmene, isto kao u P4-1 do P4-9. Isti datum je dateModified. */}
              <span className="block mt-1">
                Ažurirano <time dateTime="2026-12-03">3. decembra 2026.</time>
              </span>
            </div>
          </div>

          <Image
            src="/img/blog/gbp-vise-lokacija.svg"
            unoptimized
            alt="Ilustracija: jedan brend u sredini, povezan tankim linijama sa četiri odvojena profila na mapi"
            width={1200}
            height={630}
            className="w-full h-[250px] md:h-[500px] object-cover rounded-2xl mb-12 md:mb-16 border border-ink-border"
            priority
            fetchPriority="high"
          />

          {/* Content */}
          <div className="bg-ink-surface border border-ink-border rounded-2xl p-6 md:p-12 lg:p-16 space-y-16 md:space-y-20 text-ink-muted text-base md:text-xl">
            <div className={ODELJAK}>
              <p className={P}>
                Google Business profile za više lokacija nije jedan profil sa spiskom adresa. Firma sa pet poslovnica ima pet profila, pet radnih vremena i pet odvojenih ocena. Ko u Zemunu traži vašu uslugu, treba da vidi poslovnicu u Zemunu, a ne sedište firme.
              </p>
              <p className={P}>
                Tekst je za lance, franšize i firme koje su otvorile drugu ili treću poslovnicu. Pravila su iz Google-⁠ove dokumentacije, a izvori su na dnu.
              </p>
            </div>

            <div className={ODELJAK}>
              <h2 className={H2}>Koja lokacija može da ima svoj profil</h2>
              <p className={P}>
                Profil sa vidljivom adresom dobija mesto na kome stoji stalna tabla sa nazivom firme i na kome neko dočeka kupca u objavljenom radnom vremenu. Poštansko sanduče i iznajmljena adresa bez ljudi to ne ispunjavaju.
              </p>
              <Lista znak="→" stavke={[
                'Poslovnica u koju ulaze kupci: svoj profil, sa adresom.',
                'Magacin ili kancelarija u koju se ne ulazi: bez profila.',
                'Ekipe na terenu iz jedne baze: jedan profil, sakrivena adresa i označeno područje rada.',
                'Terenske ekipe sa odvojenim bazama, osobljem i područjem: po jedan profil za svaku bazu.',
              ]} />
            </div>

            <div className={ODELJAK}>
              <h2 className={H2}>Google-⁠ova pravila za lance i franšize</h2>
              <Koraci stavke={pravila} />
            </div>

            <div className={ODELJAK}>
              <h2 className={H2}>Upravljanje profilima za lance iz jednog naloga</h2>
              <p className={P}>
                Više profila vodi se u alatu Business Profile Manager. Profili mogu da stoje u poslovnoj grupi, pa pristup delite za celu grupu, bez slanja lozinke.
              </p>
              <p className={P}>
                Za firmu sa deset ili više lokacija postoji i zbirna verifikacija. Nekoliko uslova se lako previdi:
              </p>
              <Lista znak="→" stavke={[
                'U tabeli moraju da budu svi profili koje firma ima.',
                'Duplikati i suspendovani profili ne ulaze u tih deset.',
                'Firma koja radi samo na terenu ne može da je koristi.',
                'Ne može ni agencija koja u istom nalogu drži više firmi, pa zahtev šalje firma iz svog naloga.',
              ]} />
              <p className={P}>
                Posebno radno vreme može da se unese i preko tabele, za sve poslovnice odjednom. To je korisno pred praznike, kad poslovnica u tržnom centru i ona u ulici ne rade isto.
              </p>
            </div>

            <div className={ODELJAK}>
              <h2 className={H2}>Stranica za svaku poslovnicu, a ne za svaki grad</h2>
              <p className={P}>
                Na profil poslovnice stavite link ka njenoj stranici, a ne ka početnoj. Na toj stranici treba da bude ono što važi samo za nju:
              </p>
              <Lista znak="→" stavke={[
                'adresa, mapa, telefon i radno vreme',
                'fotografije tog prostora i ljudi koji u njemu rade',
                'usluge koje druge poslovnice nemaju',
                'parking, ulaz i prevoz do vrata',
              ]} />
              <p className={P}>
                Gotovo iste stranice za razne gradove, koje posetioca vode na jedno isto mesto, Google zove doorway i ubraja u spam. Tri poslovnice znače tri stranice. Za grad u kome nemate poslovnicu ne pravite stranicu koja se pretvara da je imate.
              </p>
            </div>

            <div className={ODELJAK}>
              <h2 className={H2}>Kako da uporedite poslovnice</h2>
              <p className={P}>
                Ocena, broj recenzija i broj poziva vezani su za profil. Prosek cele firme zato može da sakrije poslovnicu kojoj niko ne odgovara na recenzije.
              </p>
              <p className={P}>
                Učinak se gleda po profilu: pregledi, klikovi na dugme za poziv i na sajt, i zahtevi za putanju. Iz Business Profile Managera možete da preuzmete jednu tabelu za više profila i uporedite lokacije u istom periodu.
              </p>
              <div className="bg-ink-bg p-5 md:p-8 border-l-4 border-wine rounded-r-xl shadow-sm">
                <p className="text-ink-text m-0 max-w-[32em] leading-relaxed text-pretty">
                  <strong className="text-wine-text uppercase text-xs md:text-sm tracking-widest block mb-2">Za to poređenje nemojte računati na GA4</strong>
                  Profil može da se poveže sa Google Analytics 4, ali kad je povezano više profila, GA4 prikazuje samo njihov zbir. Google izričito piše da brojke ne mogu da se podele po pojedinačnom profilu.
                </p>
              </div>
            </div>

            <div className={ODELJAK}>
              <h2 className={H2}>Recenzije u više poslovnica</h2>
              <p className={P}>
                Svakoj poslovnici treba njen link za recenziju, i isto pravilo za sve: link dobija svaki kupac, a ne samo zadovoljan. Takmičenje poslovnica sa nagradom za kupce nije dozvoljeno, jer Google zabranjuje recenzije u zamenu za novac, popust ili poklon.
              </p>
              <p className={P}>
                Dogovorite ko odgovara. Ako odgovara centrala, neka pre odgovora pita poslovnicu šta se desilo. Isti odgovor na svih pet profila kupac primeti.
              </p>
            </div>

            <div className={ODELJAK}>
              <h2 className={H2}>Koliko košta Google Business profile za više lokacija</h2>
              <p className={P}>
                Cena se računa po profilu. Postavljanje i verifikacija su {gbpPostavkaCena} evra po profilu, jednom, a vođenje je {gbpOsnovnaCena} evra mesečno. Za pet poslovnica to je {PET_PROFILA} evra mesečno. Profil koji je verifikovan i uredan ne plaća postavljanje.
              </p>
              <p className={P}>
                Svaki profil dobija dve objave i jednu fotografiju nedeljno i odgovor na svaku recenziju. Šta još ulazi u cenu, piše u tekstu o tome{' '}
                <Link href="/blog/cena-vodjenja-google-business-profila" className={LINK}>koliko košta vođenje Google Business profila</Link>.
              </p>
              <p className={P}>
                Za apoteke važi i poseban zakon o oglašavanju lekova. O tome imamo odvojen tekst,{' '}
                <Link href="/blog/google-business-profil-za-apoteke" className={LINK}>Google Business profile za apoteke</Link>.
              </p>
            </div>


            <div className={ODELJAK}>
              <h2 className={H2}>Česta pitanja</h2>
              <div className="space-y-4">
                {faqs.map((f) => (
                  <div key={f.q} className="bg-ink-bg rounded-xl border border-ink-border p-4 sm:p-5 md:p-6">
                    <h3 className="font-medium text-ink-text mb-2 text-balance">{f.q}</h3>
                    <p className="text-ink-muted leading-relaxed m-0 max-w-[32em] text-pretty">{f.a}</p>
                  </div>
                ))}
              </div>
            </div>

            <hr className="border-ink-border" />

            {/* CTA */}
            <div className="text-center">
              <h3 className="font-display font-medium text-2xl md:text-3xl lg:text-4xl text-ink-text mb-6 leading-tight text-balance">
                Imate više poslovnica?
              </h3>
              <p className="mb-8 md:mb-10 text-ink-muted text-lg md:text-xl leading-relaxed md:leading-relaxed max-w-[28em] mx-auto text-pretty">
                Pošaljite spisak adresa. Za 15 minuta prođemo kroz nekoliko profila i kažemo šta prvo treba srediti.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Link
                  href="/kontakt"
                  className="bg-wine hover:bg-wine-bright text-ink-text px-8 py-5 md:px-10 md:py-6 rounded-xl font-medium inline-block transition-colors text-sm md:text-base"
                >
                  Zakažite besplatnu konsultaciju
                </Link>
                <Link
                  href="/usluge/google-business-profil"
                  className="border border-ink-border-strong hover:border-wine text-ink-text px-8 py-5 md:px-10 md:py-6 rounded-xl font-medium inline-block transition-colors text-sm md:text-base"
                >
                  Pogledajte uslugu
                </Link>
              </div>
            </div>

            {/* Izvori, isti oblik kao u vodiču za GBP (P4-1). */}
            <div className="bg-ink-bg p-4 md:p-8 rounded-xl border border-ink-border">
              <h3 className="text-ink-muted uppercase text-xs md:text-sm tracking-widest font-bold mb-3">Izvori</h3>
              <ul className="space-y-2 text-sm m-0 list-none pl-0 max-w-[32em] lista-meta">
                {izvori.map((izvor) => (
                  <li key={izvor.url}>
                    <a href={izvor.url} target="_blank" rel="noopener noreferrer" className="text-ink-muted hover:text-wine-text focus-visible:text-wine-text underline decoration-ink-border underline-offset-4 transition-colors">
                      {`${izvor.naziv} →`}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Related links: tekst u osi sa člankom (P4-1, #29). */}
          <div className="mt-12 px-6 py-6 md:px-12 md:py-8 lg:px-16 bg-ink-surface border border-ink-border rounded-2xl">
            <h3 className="font-display font-medium text-xl md:text-2xl text-ink-text mb-4">Povezani tekstovi</h3>
            <ul className="space-y-2 lista-meta">
<li><Link href="/blog/google-business-profil-za-apoteke" className="text-wine-text hover:text-ink-text font-medium">Google Business profile za apoteke →</Link></li>
<li><Link href="/blog/cena-vodjenja-google-business-profila" className="text-wine-text hover:text-ink-text font-medium">Google Business profile cena: šta plaćate mesečno →</Link></li>
<li><Link href="/blog/google-business-profil" className="text-wine-text hover:text-ink-text font-medium">Google Business profil: vodič za lokalne firme →</Link></li>
            </ul>
          </div>

          {/* Newsletter: traka od jednog reda (vizuelna provera, krug 7, ispravka 3). */}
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
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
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
