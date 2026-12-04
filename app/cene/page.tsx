import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import FaqAccordion from '@/components/FaqAccordion'
import CenaKalkulator from '@/components/cene/CenaKalkulator'
import { adsVodjenjeCena, gbpOsnovnaCena, paketSveNaJednomMestu, sajtCenaMax, sajtCenaMin } from '@/lib/cenaPodaci'
import PodvucenaRec from '@/components/PodvucenaRec'
import PotezRazdelnik from '@/components/PotezRazdelnik'
import { OG_SLIKE } from '@/lib/og'

// P4-8 (2026-12-02): tekst po odobrenom nacrtu iz tekstovi.md (N-055). Iznosi se čitaju iz
// lib/cenaPodaci.ts.
const OPIS = `Cenovnik: vođenje Google Ads-a ${adsVodjenjeCena} evra mesečno, Google profila ${gbpOsnovnaCena} evra, izrada sajta od ${sajtCenaMin} do ${sajtCenaMax} evra. Izračunajte cenu za svoju firmu u kalkulatoru.`

// Tri linka stoje zajedno, a ne po jedan u svakom tabu: u HTML-u je samo otvoreni tab,
// pa bi pretraživač video samo jedan.
const tekstoviOCenama = [
  { href: '/blog/koliko-kosta-izrada-sajta', naziv: 'Izrada sajta: šta ulazi u cenu' },
  { href: '/blog/koliko-kosta-google-ads', naziv: 'Google Ads: budžet za klikove i naša naknada' },
  { href: '/blog/cena-vodjenja-google-business-profila', naziv: 'Google profil: postavka i mesečno vođenje' },
]

export const metadata: Metadata = {
  title: 'Cenovnik i kalkulator cena',
  description: OPIS,
  keywords: ['kalkulator cena sajta', 'cena izrade sajta', 'Google Ads kampanje cena', 'cena vođenja Google Business profila', 'Duck Family Team'],
  alternates: {
    canonical: 'https://www.duckfamilyteam.online/cene',
  },
  openGraph: {
    images: OG_SLIKE,
    title: 'Cenovnik i kalkulator cena | Duck Family Team',
    description: OPIS,
    url: 'https://www.duckfamilyteam.online/cene',
    type: 'website',
  },
}

// Pitanja za vidljivu sekciju FAQ. FAQPage markup je uklonjen 2026-11-27 (odluka
// vlasnika): Google ga od maja 2026 ne prikazuje (`znanje/08`).
const faqPitanja = {
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Šta dobijam za mesečno vođenje Google Ads kampanja?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: `Za ${adsVodjenjeCena} evra mesečno kampanju pratimo svakog dana, menjamo ključne i negativne reči i jednom mesečno šaljemo PDF sa potrošnjom, pozivima i cenom po klijentu.`,
      },
    },
    {
      '@type': 'Question',
      name: 'Da li cena uključuje budžet za same Google oglase?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Ne. Klikove plaćate direktno Google-⁠u, a dnevni budžet određujete vi. Iznos u kalkulatoru je samo naš rad.',
      },
    },
    {
      '@type': 'Question',
      name: 'Šta ako mi treba samo jedna usluga, ne sve zajedno?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: `Uzmite samo nju. Svaka se naplaćuje posebno i ima svoj deo u kalkulatoru. Paket od ${paketSveNaJednomMestu.cena} evra mesečno ima smisla ako vam trebaju sve tri: vođenje oglasa, vođenje profila i održavanje sajta.`,
      },
    },
    {
      '@type': 'Question',
      name: 'Da li su cene iz kalkulatora fiksne?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Za Google Ads i Google Business profil jesu. Cena sajta zavisi od tipa biznisa, dodataka i roka, a kalkulator ih sabere u jedan iznos. Ako vaš biznis nije na listi, cenu dogovaramo posebno.',
      },
    },
  ],
}

export default function CenePage() {
  return (
    <>
      <Navbar />
      <main id="glavni-sadrzaj" className="bg-ink-bg text-ink-text pt-28 md:pt-40 pb-20 px-6 md:px-12">
        <div className="max-w-5xl mx-auto">

          {/* ── BREADCRUMB ── */}
          <nav className="mb-8 font-mono text-xs text-ink-muted flex items-center gap-2 uppercase tracking-widest" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-ink-text transition">Početna</Link>
            <span>/</span>
            <span className="text-ink-text">Cene</span>
          </nav>

          {/* ── HERO ── */}
          <section className="mb-16">
            <div className="font-mono text-xs uppercase tracking-[0.12em] text-wine-text mb-4">
              Cene u evrima
            </div>
            <h1 className="font-display font-medium text-4xl md:text-6xl leading-[1.1] tracking-tight mb-6 max-w-3xl text-balance">
              Cenovnik <span className="whitespace-nowrap">i <PodvucenaRec>kalkulator</PodvucenaRec></span> za vašu firmu
            </h1>
            <p className="text-lg text-ink-muted leading-relaxed max-w-[34em] text-pretty">
              Cenovnik za sve tri usluge je ispod: izaberite uslugu i uključite ono što vam treba. Ukupan iznos se menja odmah, pre nego što nam se javite.
            </p>
          </section>

          {/* ── KALKULATOR ── */}
          <section className="mb-16">
            <CenaKalkulator />
            <p className="text-sm text-ink-muted mt-6 max-w-[34em] text-pretty">
              Cene su konačne za naš rad. Budžet za oglase, hosting i domen plaćate vi, odvojeno.
            </p>
          </section>

          {/* ── TEKSTOVI O CENAMA ── */}
          <section className="mb-16">
            <PotezRazdelnik className="mb-4" />
            <h2 className="font-display font-medium text-3xl md:text-4xl tracking-tight mb-4 text-balance">
              Šta stoji iza ovog cenovnika
            </h2>
            <p className="text-lg text-ink-muted leading-relaxed mb-6 max-w-[34em] text-pretty">
              Za svaku uslugu smo posebno opisali šta plaćate i šta u cenu ne ulazi.
            </p>
            <ul className="border-t border-ink-border">
              {tekstoviOCenama.map((t) => (
                <li key={t.href} className="border-b border-ink-border">
                  <Link href={t.href} className="flex items-center justify-between gap-4 min-h-[44px] py-4 text-wine-text hover:text-ink-text font-medium transition-colors">
                    <span className="text-pretty">{t.naziv}</span>
                    <span aria-hidden="true" className="shrink-0">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          {/* ── FAQ ── */}
          <section className="mb-16">
            <PotezRazdelnik className="mb-4" />
            <h2 className="font-display font-medium text-3xl md:text-4xl tracking-tight mb-10">
              Pitanja o cenama
            </h2>
            <FaqAccordion
              pitanja={faqPitanja.mainEntity.map((item) => ({
                question: item.name,
                answer: item.acceptedAnswer.text,
              }))}
            />
          </section>

        </div>
      </main>
      <Footer
        ctaHeading="Niste sigurni šta vam treba?"
        ctaDescription="Recite nam čime se bavite, pa ćemo reći koja vam usluga treba, a koju možete da preskočite."
      />
    </>
  )
}
