import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import FaqAccordion from '@/components/FaqAccordion'
import CenaKalkulator from '@/components/cene/CenaKalkulator'
import PaketiSajta from '@/components/cene/PaketiSajta'
import OdrzavanjeSajta from '@/components/cene/OdrzavanjeSajta'
import {
  adsVodjenjeCena,
  formatBroj,
  gbpOsnovnaCena,
  napomenaODomenu,
  napomenaOHostingu,
  odrzavanjeCenaMax,
  odrzavanjeCenaMin,
  sajtCenaMax,
  sajtCenaMin,
  sajtRok,
} from '@/lib/cenaPodaci'
import PodvucenaRec from '@/components/PodvucenaRec'
import PotezRazdelnik from '@/components/PotezRazdelnik'
import { OG_SLIKE } from '@/lib/og'

// P4-8 (2026-12-02): tekst po odobrenom nacrtu iz tekstovi.md (N-055). Iznosi se čitaju iz
// lib/cenaPodaci.ts.
const OPIS = `Cenovnik: izrada sajta od ${sajtCenaMin} do ${formatBroj(sajtCenaMax)} evra, održavanje od ${odrzavanjeCenaMin} evra, vođenje Google Ads-a ${adsVodjenjeCena} i Google profila ${gbpOsnovnaCena} evra mesečno.`

// Skok na svaku uslugu. Usluge su odvojene, bez zajedničkog paketa (vlasnik, 2026-12-16).
const usluge = [
  { href: '#izrada-sajta', naziv: 'Izrada sajta' },
  { href: '#odrzavanje', naziv: 'Održavanje sajta' },
  { href: '#oglasi-i-profil', naziv: 'Google Ads i Google profil' },
]

const tekstoviOCenama = [
  { href: '/blog/koliko-kosta-izrada-sajta', naziv: 'Izrada sajta: šta ulazi u cenu' },
  { href: '/blog/koliko-kosta-google-ads', naziv: 'Google Ads: budžet za klikove i naša naknada' },
  { href: '/blog/cena-vodjenja-google-business-profila', naziv: 'Google profil: postavka i mesečno vođenje' },
]

export const metadata: Metadata = {
  title: 'Cenovnik: sajtovi, Google Ads i Google profil',
  description: OPIS,
  keywords: ['cena izrade sajta', 'cena održavanja sajta', 'Google Ads kampanje cena', 'cena vođenja Google Business profila', 'Duck Family Team'],
  alternates: {
    canonical: 'https://www.duckfamilyteam.online/cene',
  },
  openGraph: {
    images: OG_SLIKE,
    title: 'Cenovnik: sajtovi, Google Ads i Google profil | Duck Family Team',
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
        text: 'Uzmite samo nju. Svaka usluga ima svoju cenu i naplaćuje se posebno. Kasnije možete da dodate drugu ili da prekinete jednu, a ostale teku dalje.',
      },
    },
    {
      '@type': 'Question',
      name: 'Da li su cene fiksne?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Jesu, za ono što piše u paketu ili planu. Redizajn postojećeg sajta je po dogovoru, jer zavisi od vaših želja, veličine posla i hitnosti. Ako vam uz sajt treba nešto čega u paketu nema, na primer logo ili tekstovi koje pišemo mi, cenu kažemo pre početka rada.',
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
              Cenovnik u kom svaka usluga ima <PodvucenaRec>svoju cenu</PodvucenaRec>
            </h1>
            <p className="text-lg text-ink-muted leading-relaxed max-w-[34em] text-pretty">
              Izrada i održavanje sajta, vođenje Google Ads-⁠a i Google profila. Uzimate samo ono što vam treba.
            </p>
            <ul className="mt-8 flex flex-wrap gap-2.5">
              {usluge.map((u) => (
                <li key={u.href}>
                  <a
                    href={u.href}
                    className="press inline-flex min-h-[44px] items-center rounded-full border border-ink-border-strong px-5 text-sm font-medium transition-colors hover:border-wine-text"
                  >
                    {u.naziv}
                  </a>
                </li>
              ))}
            </ul>
          </section>

          {/* ── IZRADA SAJTA ── */}
          <section id="izrada-sajta" className="mb-24">
            <PotezRazdelnik className="mb-4" />
            <h2 className="font-display font-medium text-3xl md:text-4xl tracking-tight mb-4 text-balance">
              Izrada sajta
            </h2>
            <p className="text-lg text-ink-muted leading-relaxed mb-10 max-w-[34em] text-pretty">
              Plaćate jednom. Sajt je gotov za {sajtRok} od kad imamo vaše tekstove i fotografije.
            </p>
            <PaketiSajta />
          </section>

          {/* ── ODRŽAVANJE ── */}
          <section id="odrzavanje" className="mb-24">
            <PotezRazdelnik className="mb-4" />
            <h2 className="font-display font-medium text-3xl md:text-4xl tracking-tight mb-4 text-balance">
              Održavanje sajta
            </h2>
            <p className="text-lg text-ink-muted leading-relaxed mb-10 max-w-[34em] text-pretty">
              Nije obavezno i ne ulazi u cenu izrade. Izaberite prema tome koliko često menjate sajt.
            </p>
            <OdrzavanjeSajta />
            <div className="mt-6 space-y-2 text-sm text-ink-muted [&>p]:max-w-[44em] [&>p]:text-pretty">
              <p>{napomenaOHostingu}</p>
              <p>{napomenaODomenu}</p>
            </div>
          </section>

          {/* ── GOOGLE ADS I GOOGLE PROFIL ── */}
          <section id="oglasi-i-profil" className="mb-24">
            <PotezRazdelnik className="mb-4" />
            <h2 className="font-display font-medium text-3xl md:text-4xl tracking-tight mb-4 text-balance">
              Google Ads i Google Business profil
            </h2>
            <p className="text-lg text-ink-muted leading-relaxed mb-10 max-w-[34em] text-pretty">
              Dve odvojene usluge. Uključite ono što vam treba, a iznos se menja odmah.
            </p>
            <CenaKalkulator />
            <p className="text-sm text-ink-muted mt-6 max-w-[34em] text-pretty">
              Cene su konačne za naš rad. Budžet za oglase plaćate vi, direktno Google-⁠u.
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
