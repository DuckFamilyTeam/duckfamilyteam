import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import FaqAccordion from '@/components/FaqAccordion'
import CenaKalkulator from '@/components/cene/CenaKalkulator'
import { adsVodjenjeCena } from '@/lib/cenaPodaci'
import PodvucenaRec from '@/components/PodvucenaRec'
import PotezRazdelnik from '@/components/PotezRazdelnik'

export const metadata: Metadata = {
  title: 'Kalkulator cena',
  description:
    'Izračunajte cenu za izradu sajta, Google Ads vođenje i Google Business profil na osnovu vašeg tipa biznisa i potreba. Pun, transparentan cenovnik.',
  keywords: ['kalkulator cena sajta', 'cena izrade sajta', 'Google Ads kampanje cena', 'cena vođenja Google Business profila', 'Duck Family Team'],
  alternates: {
    canonical: 'https://www.duckfamilyteam.online/cene',
  },
  openGraph: {
    title: 'Kalkulator cena | Duck Family Team',
    description: 'Izračunajte cenu za izradu sajta, Google Ads i Google Business profil, prilagođeno vašem biznisu.',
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
      name: 'Šta je uključeno u mesečno vođenje Google Ads kampanja?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: `Vođenje Google Ads kampanja, ${adsVodjenjeCena} evra mesečno. U to spada svakodnevno praćenje, podešavanje ponuda i mesečni izveštaj sa konkretnim brojkama.`,
      },
    },
    {
      '@type': 'Question',
      name: 'Da li cena uključuje budžet za same Google oglase?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Ne. Navedena cena je naša naknada za vođenje kampanje. Budžet koji ide direktno Google-u za prikazivanje oglasa je poseban i dogovara se prema vašim ciljevima.',
      },
    },
    {
      '@type': 'Question',
      name: 'Šta ako mi treba samo jedna usluga, ne sve zajedno?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Svaka usluga, Google Ads, Google Business profil i izrada sajta, naplaćuje se pojedinačno. Izaberite odgovarajući tab u kalkulatoru. Paket „Sve na jednom mestu“ je opcija za one koji žele kompletno vođenje na jednom mestu.',
      },
    },
    {
      '@type': 'Question',
      name: 'Da li su cene iz kalkulatora fiksne?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Cena za izradu sajta zavisi od tipa biznisa, izabranih dodataka i roka, i kalkulator je prikazuje kao jedan iznos. Google Ads i Google Business profil su fiksne, standardne cene.',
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
              Kalkulator cena
            </div>
            <h1 className="font-display font-medium text-4xl md:text-6xl leading-[1.1] tracking-tight mb-6 max-w-3xl text-balance">
              Koliko <PodvucenaRec>košta</PodvucenaRec> Google Ads, GBP i izrada sajta
            </h1>
            <p className="text-lg text-ink-muted leading-relaxed max-w-2xl">
              Izaberite uslugu, tip biznisa i dodatke. Cena se računa odmah, bez skrivenih troškova.
            </p>
          </section>

          {/* ── KALKULATOR ── */}
          <section className="mb-16">
            <CenaKalkulator />
            <p className="text-sm text-ink-muted mt-6">Sve prikazane cene su konačne.</p>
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
        ctaHeading="Nije sigurno šta vam treba?"
        ctaDescription="Besplatna konsultacija, pregledamo vaš biznis i predlažemo tačno ono što vam treba, ništa više."
      />
    </>
  )
}
