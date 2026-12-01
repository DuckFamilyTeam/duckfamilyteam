import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import PotezRazdelnik from '@/components/PotezRazdelnik'
import AnimatedSection from '@/components/AnimatedSection'
import FaqAccordion from '@/components/FaqAccordion'
import ClientLogos from '@/components/ClientLogos'
import GoogleRating from '@/components/GoogleRating'
import PhoneCta from '@/components/PhoneCta'
import HeroTitle from '@/components/HeroTitle'
import Metrics, { type Metrika } from '@/components/Metrics'
import Testimonials from '@/components/Testimonials'
import StickyCta from '@/components/StickyCta'
import { getGoogleReviewsSummary, getGoogleReviews } from '@/lib/googleReviews'
import { blogPosts } from '@/lib/blogPosts'
import { homeFaqs } from '@/lib/faqs'
import { adsVodjenjeCena, adsStavke, formatEvra, gbpOsnovnaCena } from '@/lib/cenaPodaci'
import { RADNO_VREME } from '@/lib/firma'

const pocetnaPostavkaCena = adsStavke.find((s) => s.id === 'postavka')!.cena

// „od 9 do 22" iz jedinog izvora radnog vremena (lib/firma.ts).
const SAT_OD = Number(RADNO_VREME.otvara.slice(0, 2))
const SAT_DO = Number(RADNO_VREME.zatvara.slice(0, 2))

export const metadata: Metadata = {
  // P4-4 (2026-11-29): primarna reč „marketing agencija Beograd" (`kljucne-reci.md`), u
  // title-u, prvom pasusu i jednom H2; H1 ostaje brend (P-6). CTR eksperiment iz stavke 78
  // je zatvoren pre izmene: 47 dana pre i posle 2026-10-05 čista `/` je imala po 1 klik.
  // Pozicioniranje od 2026-11-25: Beograd je prioritet (`_KLIJENT_INFO.md`).
  title: 'Marketing agencija Beograd | Duck Family Team',
  description:
    'Marketing agencija iz Beograda: vodimo Google Ads kampanje i Google Business profile i pravimo sajtove za lokalne firme. Bez ugovora, konsultacija besplatna.',
  // Bez kose crte na kraju, da se poklopi sa sitemap.ts.
  alternates: { canonical: 'https://www.duckfamilyteam.online' },
}

const koraci = [
  {
    n: '01',
    t: 'Besplatna konsultacija',
    d: 'Petnaest minuta, telefonom ili kod nas u Sremčici. Pogledamo vaš sajt, profil ili kampanju i kažemo šta prvo treba uraditi.',
  },
  {
    n: '02',
    t: 'Ponuda bez ugovora',
    d: 'Cenu računamo po cenovniku koji vidite na stranici Cene. Ugovora nema, a saradnju prekidate kad hoćete.',
  },
  {
    n: '03',
    t: 'Postavka',
    d: 'Anđela prikupi podatke o vašoj firmi i konkurenciji, a Nikola postavlja kampanju ili profil. Sajt pravimo za 14 dana, ili za 7 i 3 dana uz doplatu.',
  },
  {
    n: '04',
    t: 'Mesečni izveštaj',
    d: 'Jednom mesečno šaljemo PDF. Za kampanje u njemu su potrošnja, pozivi, konverzije i cena po klijentu, i po njemu menjamo ono što ne radi.',
  },
]

const usluge = [
  {
    href: '/usluge/google-ads',
    oznaka: 'Najtraženije',
    naslov: 'Google Ads kampanje',
    opis: 'Search kampanje za firme koje žive od poziva, uz mesečni izveštaj u PDF-u. Prvi mesec kod Milana: 126 poslova, po njegovim rečima.',
  },
  {
    href: '/usluge/izrada-sajtova',
    oznaka: 'Sajtovi',
    naslov: 'Izrada brzih sajtova',
    opis: 'Brz sajt sa osnovnim SEO-om, gotov za 14 dana, ili brže uz doplatu.',
  },
  {
    href: '/usluge/google-business-profil',
    oznaka: 'Google Maps',
    naslov: 'Google Business profil',
    opis: `Objave, fotografije i odgovor na svaku recenziju, ${gbpOsnovnaCena} evra mesečno.`,
  },
]

export default async function Home() {
  // Vraća null ako Places API nije podešen — u tom slučaju se ocena ne prikazuje
  // umesto da se izmisli. AggregateRating u JSON-LD-u je uklonjen: Google ne
  // dozvoljava da firma sama sebi dodeljuje zbirnu ocenu na sopstvenom sajtu.
  const [reviews, recenzije] = await Promise.all([getGoogleReviewsSummary(), getGoogleReviews(3)])

  // Metrike se ispisuju samo ako su proverive. Ocena dolazi iz istog Places
  // poziva kao i badge u hero sekciji, pa se ne može razići sa njim.
  const metrike: Metrika[] = [
    {
      broj: 306,
      sufiks: '%',
      opis: 'Povraćaj na uloženo za pet meseci, Mobilni Vulkanizer Milan (naš obračun na osnovu brojki klijenta)',
      href: '/rezultati/mobilni-vulkanizer-milan',
    },
    ...(reviews
      ? [
          {
            broj: reviews.rating,
            decimale: 1,
            opis: `Prosečna ocena na Google profilu, ${reviews.count} recenzija`,
          },
          { broj: reviews.count, opis: 'Recenzija na Google Business profilu' },
        ]
      : []),
  ]

  return (
    <>
      <Navbar />
      <main id="glavni-sadrzaj" className="pt-24">

        {/* ── HERO ── */}
        <section className="text-ink-text px-6 md:px-12 pt-8 pb-20 md:pb-28">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-[1fr_0.92fr] gap-10 lg:gap-14 items-center mb-16 md:mb-20">
              <div>
                <div
                  className="font-mono text-xs uppercase tracking-[0.12em] text-wine-text mb-4"
                  data-hero-in
                  style={{ '--d': '0ms' } as React.CSSProperties}
                >
                  Marketing agencija · Beograd
                </div>

                {/* Reči se dele na serveru — ceo naslov je u HTML-u od prvog
                    bajta, animacija je samo sloj preko toga. */}
                <HeroTitle
                  className="font-display font-medium text-4xl md:text-6xl leading-[1.1] tracking-tight mb-6"
                  reci={[
                    'Klijenti',
                    'koji',
                    {
                      // Zarez mora da bude unutar iste „reči“ kao i podvučeni
                      // deo — inače podela na reči ubaci razmak i dobije se
                      // „zovu , ne“.
                      node: (
                        <>
                          <span className="squiggle">
                            zovu
                            <svg
                              viewBox="0 0 120 14"
                              preserveAspectRatio="none"
                              aria-hidden="true"
                            >
                              <path
                                d="M2 8C20 2 35 12 55 7C75 2 90 12 118 6"
                                stroke="#B03A47"
                                strokeWidth="3.2"
                                fill="none"
                                strokeLinecap="round"
                              />
                            </svg>
                          </span>
                          ,
                        </>
                      ),
                    },
                    'ne',
                    'klikovi',
                    'koji',
                    'nestaju.',
                  ]}
                />

                {/* Bez animacije uopšte: ovaj pasus je LCP element na telefonu
                    (izmereno, `lcp-breakdown-insight`). I `data-hero-rise` (bez
                    providnosti, samo blagi translateY) je i dalje merio ~906ms
                    „element render delay“ na ovom elementu — iznad fold-a je
                    uvek, nema šta da se „otkriva“, pa je animacija uklonjena u
                    celini umesto samo ublažena. */}
                <p className="text-base md:text-lg text-ink-muted leading-relaxed max-w-xl mb-8">
                  Marketing agencija iz Beograda za lokalne firme: vodimo Google Ads kampanje i Google Business profil, a sajt pravimo za 14 dana.
                </p>

                <div
                  className="flex flex-col sm:flex-row sm:items-center gap-4 mb-6"
                  data-hero-in
                  style={{ '--d': '240ms' } as React.CSSProperties}
                >
                  {/* Isti tekst i isti cilj kao na stranicama usluga (P-7, opcija a):
                      forma u futeru ove stranice, posetilac ostaje na stranici. */}
                  {/* Magnetni pomeraj je na omotaču, ne na samom linku: okvir fokusa i
                      `:active` odziv ostaju na linku (provera interakcija 12c, 35). */}
                  <span data-magnetic className="block sm:inline-block">
                    <Link
                      href="#kontakt"
                      className="btn-fx block bg-wine hover:bg-wine-bright text-ink-text px-10 py-5 rounded-xl font-semibold text-base text-center shadow-lg shadow-wine/20"
                    >
                      <span>Zakažite besplatnu konsultaciju</span>
                    </Link>
                  </span>
                  <PhoneCta location="pocetna_hero" className="press px-8 py-5 rounded-xl text-base" />
                </div>

                <div
                  className="mb-8"
                  data-hero-in
                  style={{ '--d': '300ms' } as React.CSSProperties}
                >
                  {/* Meta za dodir: izmereno 25px na 390px. Podvlaka ostaje uz
                      sam tekst (unutrašnji span), a link dobija 44px visine oko
                      njega — min-h na samom linku bi odvojio liniju od teksta. */}
                  <Link
                    href="/rezultati"
                    className="inline-flex items-center min-h-[44px] text-ink-muted hover:text-ink-text transition-colors"
                  >
                    <span className="border-b border-ink-border pb-1">
                      Pogledaj rezultate klijenata
                    </span>
                  </Link>
                </div>

                {reviews && (
                  <div
                    className="mb-8"
                    data-hero-in
                    style={{ '--d': '360ms' } as React.CSSProperties}
                  >
                    <GoogleRating summary={reviews} />
                  </div>
                )}

                <Link
                  href="/rezultati/mobilni-vulkanizer-milan"
                  className="flex items-baseline gap-4 border-t border-ink-border hover:border-ink-border-strong transition-colors pt-5 max-w-md group"
                  data-hero-in
                  style={{ '--d': '420ms' } as React.CSSProperties}
                >
                  <div className="font-display font-medium text-3xl text-wine-text leading-none">
                    306%
                  </div>
                  <p className="text-base md:text-sm text-ink-muted leading-relaxed">
                    <strong className="text-ink-text font-medium">Mobilni Vulkanizer Milan.</strong>{' '}
                    Povraćaj na uloženo za pet meseci, naš obračun na osnovu brojki klijenta.{' '}
                    <span className="text-wine-text group-hover:text-ink-text transition-colors">
                      Pogledaj kako <span className="arrow-fx">→</span>
                    </span>
                  </p>
                </Link>
              </div>

              {/* Slika se otkriva odozdo i lagano se pomera pri skrolu.
                  CSS filter je uklonjen — primenjivao se na svakom paint-u, i to
                  na LCP elementu. Isti izgled treba ispeći u samu sliku.
                  Blago „disanje" (beskonačan scale) je takođe uklonjeno (vizuelna
                  provera): 4,5% u 7s je ispod praga primetnosti, dupliralo se sa
                  pokretnom pozadinom (Aurora), nikad se nije gasilo van kadra, i
                  blago je omekšavalo oštrinu slike dok je stalno skalirana. */}
              <div
                className="relative rounded-3xl overflow-hidden border border-ink-border aspect-[4/5] lg:aspect-auto lg:h-full"
                data-hero-media
                data-parallax="0.06"
              >
                <div className="absolute inset-0">
                  <Image
                    // Obrada (sepia/brightness/contrast) je sada zapečena u samu
                    // sliku. Ranije je stajala kao CSS `filter` na LCP elementu,
                    // pa se računala pri svakom paint-u. Original je ostao u
                    // public/img/ nedirnut, ovo je izvedena datoteka.
                    src="/img/andjela-i-nikola-u-radnoj-sobi-1-obradjena.webp"
                    alt="Anđela i Nikola Stanković, Google Ads stručnjaci, Duck Family Team"
                    fill
                    sizes="(min-width: 1024px) 45vw, 100vw"
                    className="object-cover"
                    // `eager` bez `priority`: na desktopu je slika u kadru i odmah dobija
                    // visok prioritet; na telefonu je ispod prvog ekrana, pa više ne
                    // otima propusni opseg tekstu i fontovima pre prvog prikaza
                    // (ranije se preload-ovala sa fetchpriority=high i na telefonu).
                    loading="eager"
                  />
                </div>
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(160deg, rgba(140,36,56,0.28), rgba(20,16,14,0.55) 65%, rgba(20,16,14,0.85))',
                    mixBlendMode: 'multiply',
                  }}
                />
                <div className="absolute left-5 bottom-5 font-mono text-xs text-ink-text bg-ink-bg/55 backdrop-blur-md border border-ink-text/15 rounded-full px-3.5 py-2">
                  Nikola i Anđela, uživo
                </div>
              </div>
            </div>

            {/* Ovo je h2, a sve kartice ispod su h3 — ranije je prva kartica
                bila h2 a ostale h3, iako su na istom nivou. */}
            <h2 className="font-mono text-xs uppercase tracking-widest text-ink-muted mb-4" data-rv="up">
              Usluge naše marketing agencije u Beogradu
            </h2>
            {/* Asimetrični bento iz dizajn sistema (resursi_brenda.md, „Layout“):
                Google Ads je najveća kartica (dve kolone, dva reda), a druge dve
                usluge stoje jedna ispod druge desno od nje, svaka preko dve kolone.
                Tri kartice od 2026-11-27, kad je usluga AI agenti uklonjena. */}
            <div
              className="grid sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2 gap-3.5"
              style={{ perspective: '1200px' }}
            >
              {usluge.map((u, i) => {
                const glavna = i === 0
                return (
                  <Link
                    key={u.href}
                    href={u.href}
                    data-tilt
                    data-rv="up"
                    data-rv-delay={i * 90}
                    className={`group bg-ink-surface hover:bg-ink-surface-hover border hover:border-wine rounded-2xl flex flex-col justify-between ${
                      glavna
                        ? 'sm:col-span-2 lg:row-span-2 border-ink-border-strong p-8 md:p-10 min-h-[260px] lg:min-h-[420px]'
                        : 'border-ink-border p-8 min-h-[200px] lg:col-span-2'
                    }`}
                  >
                    <div>
                      <div className="font-mono text-[11px] uppercase tracking-widest text-wine-text mb-3.5">
                        {u.oznaka}
                      </div>
                      <h3
                        className={`font-display font-medium mb-2 ${
                          glavna ? 'text-3xl md:text-4xl tracking-tight mb-4' : 'text-xl'
                        }`}
                      >
                        {u.naslov}
                      </h3>
                      <p
                        // Na telefonu je telo teksta bilo 14px; `text-base md:text-sm`
                        // diže mobilnu veličinu na 16px a od md nadalje ostavlja 14px
                        // kakvo je i bilo.
                        className={`text-ink-muted leading-relaxed ${
                          glavna ? 'text-base md:text-lg max-w-md' : 'text-base md:text-sm'
                        }`}
                      >
                        {u.opis}
                      </p>
                    </div>
                    {glavna && (
                      <p className="font-mono text-base md:text-sm text-ink-text mt-8">
                        Mesečno vođenje <span className="text-wine-text">{formatEvra(adsVodjenjeCena)}</span>
                        <span className="text-ink-muted"> · </span>
                        postavka kampanje <span className="text-wine-text">{formatEvra(pocetnaPostavkaCena)}</span>
                      </p>
                    )}
                    <div className="flex items-center gap-2 text-sm font-medium mt-3.5">
                      Pogledaj uslugu <span className="arrow-fx">→</span>
                    </div>
                  </Link>
                )
              })}
            </div>

            <div className="mt-16 pt-12 border-t border-ink-border" data-rv="up">
              {/* Statičan red umesto beskonačne trake: sa samo četiri logotipa traka
                  je na širokom ekranu prikazivala iste logotipe dvaput jedan do drugog. */}
              <ClientLogos />
            </div>
          </div>
        </section>

        {/* ── BROJEVI ── */}
        <Metrics metrike={metrike} />

        {/* ── NAŠ PROCES ── */}
        <section id="proces" className="py-20 px-6 md:px-12">
          <div className="max-w-7xl mx-auto">
            <AnimatedSection className="max-w-2xl mb-14">
              <div className="font-mono text-xs uppercase tracking-[0.12em] text-wine-text mb-4">
                Kako radimo
              </div>
              <PotezRazdelnik className="mb-4" />
              <h2 className="font-display font-medium text-3xl md:text-5xl text-ink-text tracking-tight mb-5">
                Naš proces
              </h2>
              <p className="text-ink-muted text-lg leading-relaxed">
                Isti redosled za sve tri usluge, od prvog poziva do prvog izveštaja.
              </p>
            </AnimatedSection>

            {/* Linija koja povezuje korake se crta kako posetilac skroluje.
                Vodi oko kroz korake umesto da ih baci sve odjednom. */}
            {/* Na telefonu: krug od 40 px u istom redu sa naslovom, linija ispod
                kruga vezuje korake (P3 nalaz 2: broj se čitao kao kraj prethodnog
                koraka). Od md naviše raspored je isti kao ranije. */}
            <div className="relative grid gap-10 md:gap-5" data-steps>
              <div
                aria-hidden="true"
                className="absolute left-[19px] md:left-[27px] top-3 bottom-3 w-0.5 bg-ink-border"
              />
              <div
                aria-hidden="true"
                data-steps-fill
                className="absolute left-[19px] md:left-[27px] top-3 w-0.5 bg-gradient-to-b from-wine-text to-wine"
                style={{ height: 'calc(100% - 1.5rem)' }}
              />
              {koraci.map((item, i) => (
                <div
                  key={item.n}
                  data-step
                  data-rv="left"
                  data-rv-delay={i * 90}
                  className="relative grid grid-cols-[40px_1fr] md:grid-cols-[56px_1fr] gap-4 md:gap-5 items-start"
                >
                  <div className="step-dot w-10 h-10 md:w-14 md:h-14 rounded-full bg-ink-bg border-2 border-ink-border grid place-items-center font-display text-base md:text-lg text-ink-muted relative z-10">
                    {item.n}
                  </div>
                  <div className="pt-1.5 md:pt-2">
                    <h3 className="font-display font-medium text-lg text-ink-text mb-2">{item.t}</h3>
                    {/* 16px na telefonu, 15px od md nadalje kao i do sada. */}
                    <p className="text-ink-muted text-base md:text-[15px] leading-relaxed max-w-[34em] text-pretty">
                      {item.d}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── RECENZIJE ── */}
        <Testimonials recenzije={recenzije} />

        {/* ── CENE ── */}
        <section id="cene" className="py-20 px-6 md:px-12 bg-ink-surface text-ink-text">
          <div className="max-w-5xl mx-auto text-center">
            <AnimatedSection smer="zoom">
              <div className="font-mono text-xs uppercase tracking-[0.12em] text-wine-text mb-4">Cene</div>
              <PotezRazdelnik className="mb-4 mx-auto" />
              <h2 className="font-display font-medium text-3xl md:text-5xl tracking-tight mb-6 text-balance">
                Koliko košta Google Ads, Google profil i izrada sajta
              </h2>
              <p className="text-ink-muted text-lg max-w-2xl mx-auto mb-8">
                Sve cene su na jednoj stranici, a cenu sajta računa kalkulator.
              </p>
              <span data-magnetic className="inline-block">
                <Link
                  href="/cene"
                  className="btn-fx block bg-wine hover:bg-wine-bright text-ink-text px-8 py-4 rounded-xl font-medium"
                >
                  <span>Pogledaj cenovnik</span>
                </Link>
              </span>
            </AnimatedSection>
          </div>
        </section>

        {/* ── O NAMA ── */}
        <section id="o-nama" className="py-20 px-6 md:px-12 text-ink-text">
          <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
            {/* Ovde je ranije stajala ista fotografija kao u hero sekciji, drugi
                put učitana. Zamenjena je sertifikatima — oni su dokaz za tvrdnju
                „sertifikovana agencija“ koja se ponavlja kroz ceo sajt, a do sada
                su se videli samo na stranici O nama. Prikazani kao tamne kartice sa
                bedžom umesto sirovih belih screenshotova (dizajn-kritičar, 2026-09-27):
                bela pozadina originalnih slika je bila najsvetlija površina na sajtu. */}
            <AnimatedSection className="grid grid-cols-2 gap-4 order-2 md:order-1" smer="left">
              <a
                href="/img/nikola-stankovic-slika-sertifikata.png"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-ink-surface border border-ink-border rounded-2xl p-6 flex flex-col gap-3 hover:border-wine transition-colors"
              >
                <div className="w-12 h-12 rounded-full bg-wine/15 border border-wine flex items-center justify-center">
                  <span className="font-mono text-wine-text text-xs font-semibold tracking-wide">GA</span>
                </div>
                <div>
                  <p className="font-medium">Nikola Stanković</p>
                  <p className="text-ink-muted text-sm">Google Ads sertifikat</p>
                </div>
              </a>
              <a
                href="/img/andjela-slika-sertifikata.png"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-ink-surface border border-ink-border rounded-2xl p-6 flex flex-col gap-3 hover:border-wine transition-colors"
              >
                <div className="w-12 h-12 rounded-full bg-wine/15 border border-wine flex items-center justify-center">
                  <span className="font-mono text-wine-text text-xs font-semibold tracking-wide">GA</span>
                </div>
                <div>
                  <p className="font-medium">Anđela Stanković</p>
                  <p className="text-ink-muted text-sm">Google Ads sertifikat</p>
                </div>
              </a>
            </AnimatedSection>
            {/* Na telefonu tekst ide pre kartica sertifikata (vizuelna provera P3, nalaz 10). */}
            <AnimatedSection delay={100} smer="right" className="order-1 md:order-2">
              <div className="font-mono text-xs uppercase tracking-[0.12em] text-wine-text mb-4">O nama</div>
              <PotezRazdelnik className="mb-4" />
              <h2 className="font-display font-medium text-3xl md:text-4xl tracking-tight mb-4 text-balance">
                Nikola i Anđela, ko radi na vašem nalogu
              </h2>
              <p className="text-ink-muted leading-relaxed mb-6">
                Kampanje i profile vodi Nikola, a Anđela radi analizu, prikuplja podatke i piše tekstove. Vaš nalog ne ide nikome trećem. Klijenti su nam iz Borče i Kaluđerice, a primamo ih u Sremčici, svakog dana od {SAT_OD} do {SAT_DO}, ili dolazimo kod njih.
              </p>
              {/* Meta za dodir: izmereno 25px na 390px (vidi i „Pogledaj rezultate
                  klijenata" u hero sekciji — isti obrazac). */}
              <Link
                href="/o-nama"
                className="inline-flex items-center min-h-[44px] text-ink-text hover:text-wine-text transition-colors font-medium"
              >
                <span className="border-b border-ink-border pb-1">
                  Upoznajte nas <span className="arrow-fx">→</span>
                </span>
              </Link>
            </AnimatedSection>
          </div>
        </section>

        {/* ── FAQ ── */}
        <section id="pitanja" className="py-20 px-6 md:px-12 bg-ink-surface">
          <div className="max-w-4xl mx-auto">
            <AnimatedSection>
              <PotezRazdelnik className="mb-4 mx-auto" />
              <h2 className="font-display font-medium text-3xl md:text-5xl text-ink-text text-center mb-12">
                Česta pitanja
              </h2>
              <FaqAccordion />
            </AnimatedSection>
          </div>
        </section>

        {/* ── IZ BLOGA ──
            Do 2026-08-19 početna nije linkovala nijedan tekst, samo `/blog`.
            Search Console je pokazao posledicu: `/blog` i tri posta stajali su
            kao „Otkrivena, trenutno nije indeksirana“, jer su tekstovi visili
            iza čvorišta koje ni samo nije indeksirano. Ova sekcija im daje
            direktan link sa stranice koja jeste indeksirana i ima najviše
            unutrašnjih linkova. */}
        <section id="iz-bloga" className="py-20 px-6 md:px-12 text-ink-text">
          <div className="max-w-7xl mx-auto">
            <AnimatedSection>
              <div className="flex flex-wrap items-end justify-between gap-4 mb-12">
                <div>
                  <div className="font-mono text-xs uppercase tracking-[0.12em] text-wine-text mb-4">
                    Iz bloga
                  </div>
                  <PotezRazdelnik className="mb-4" />
                  <h2 className="font-display font-medium text-3xl md:text-5xl tracking-tight">
                    Marketing bez filtera
                  </h2>
                </div>
                {/* Meta za dodir: izmereno 29px na 390px. */}
                <Link
                  href="/blog"
                  className="inline-flex items-center min-h-[44px] text-ink-text hover:text-wine-text transition-colors font-medium"
                >
                  <span className="border-b border-ink-border pb-1">
                    Svi tekstovi <span className="arrow-fx">→</span>
                  </span>
                </Link>
              </div>
            </AnimatedSection>

            {/* Dve kartice u redu od md, tri od lg; na md treća ide preko cele
                širine sa slikom levo (vizuelna provera P3, nalaz 12: tri kartice
                od ~207 px lomile su meta red i naslove u 4 do 5 redova). */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {blogPosts.slice(0, 3).map((post, i) => {
                const siroka = i === 2
                return (
                <AnimatedSection key={post.slug} delay={i * 100} className={siroka ? 'md:col-span-2 lg:col-span-1' : ''}>
                  <Link
                    href={`/blog/${post.slug}`}
                    className={`group bg-ink-surface hover:bg-ink-surface-hover border border-ink-border hover:border-wine rounded-2xl overflow-hidden flex flex-col h-full transition-colors ${
                      siroka ? 'md:flex-row lg:flex-col' : ''
                    }`}
                  >
                    <div className={`h-44 relative overflow-hidden ${siroka ? 'md:h-auto md:w-2/5 md:shrink-0 lg:h-44 lg:w-auto' : ''}`}>
                      <Image
                        src={post.img}
                        unoptimized
                        alt={post.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                      <span className="absolute top-4 left-4 bg-wine text-ink-text text-[10px] font-mono uppercase px-3 py-1.5 rounded-full tracking-widest">
                        {post.tag}
                      </span>
                    </div>
                    <div className="p-6 flex-1 flex flex-col">
                      <div className="flex items-center gap-3 font-mono text-ink-muted text-xs uppercase tracking-widest mb-3 whitespace-nowrap">
                        <span>{post.date}</span>
                        <span>·</span>
                        <span>{post.readTime} čitanja</span>
                      </div>
                      <h3 className="font-display font-medium text-lg mb-3 leading-snug">{post.title}</h3>
                      {/* 16px na telefonu, 14px od md nadalje kao i do sada. */}
                      <p className="text-ink-muted text-base md:text-sm leading-relaxed flex-1">
                        {post.excerpt}
                      </p>
                      <span className="text-sm font-medium flex items-center gap-2 mt-5">
                        Pročitaj više <span className="arrow-fx">→</span>
                      </span>
                    </div>
                  </Link>
                </AnimatedSection>
                )
              })}
            </div>
          </div>
        </section>

      </main>
      <StickyCta />
      <Footer containerClassName="max-w-7xl" />
    </>
  )
}
