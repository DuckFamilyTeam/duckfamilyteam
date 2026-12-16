import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import ContactForm from '@/components/ContactForm'
import PodvucenaRec from '@/components/PodvucenaRec'
import { ORGANIZACIJA_ID, TELEFON, TELEFON_PRIKAZ, MEJL, ADRESA_PRIKAZ, RADNO_VREME, RADNO_VREME_PRIKAZ } from '@/lib/firma'
import { OG_SLIKE } from '@/lib/og'

// P4-8 (2026-12-02): tekst po odobrenom nacrtu iz tekstovi.md (N-054, N-024). Rok od 24 sata
// i prijem bez najave: odgovori vlasnika (P-14, P-2).
const OPIS = `Kontakt za Duck Family Team: telefon, mejl ili forma, odgovor u roku od 24 sata. Primamo vas u Sremčici svakog dana od ${RADNO_VREME.otvara} do ${RADNO_VREME.zatvara} ili dolazimo kod vas.`

export const metadata: Metadata = {
  title: { absolute: 'Kontakt: Duck Family Team, Sremčica, Beograd' },
  description: OPIS,
  keywords: ['Google Ads agencija kontakt', 'Duck Family Team kontakt', 'zakazivanje konsultacije'],
  alternates: {
    canonical: 'https://www.duckfamilyteam.online/kontakt',
  },
  openGraph: {
    images: OG_SLIKE,
    title: 'Kontakt: Duck Family Team, Sremčica, Beograd',
    description: OPIS,
    url: 'https://www.duckfamilyteam.online/kontakt',
    type: 'website',
  },
}

const contactPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  name: 'Kontakt',
  url: 'https://www.duckfamilyteam.online/kontakt',
  // Ista organizacija kao u app/layout.tsx (telefon, adresa i radno vreme su tamo).
  about: { '@id': ORGANIZACIJA_ID },
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Početna', item: 'https://www.duckfamilyteam.online' },
    { '@type': 'ListItem', position: 2, name: 'Kontakt', item: 'https://www.duckfamilyteam.online/kontakt' },
  ],
}

export default function KontaktPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Navbar />
      <main id="glavni-sadrzaj" className="bg-ink-bg text-ink-text pt-28 md:pt-40 pb-20 px-6 md:px-12">
        <div className="max-w-5xl mx-auto">

          {/* ── BREADCRUMB ── */}
          <nav className="mb-8 font-mono text-xs text-ink-muted flex items-center gap-2 uppercase tracking-widest" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-ink-text transition">Početna</Link>
            <span>/</span>
            <span className="text-ink-text">Kontakt</span>
          </nav>

          {/* ── HERO ── */}
          <section className="mb-16">
            <div className="font-mono text-xs uppercase tracking-[0.12em] text-wine-text mb-4">
              Besplatna konsultacija
            </div>
            <h1 className="font-display font-medium text-4xl md:text-6xl leading-[1.1] tracking-tight mb-6 max-w-2xl text-balance">
              Zakažite <PodvucenaRec>besplatnu</PodvucenaRec> konsultaciju
            </h1>
            <div className="space-y-4">
              <p className="text-lg text-ink-muted leading-relaxed max-w-[34em] text-pretty">
                Pozovite, pišite na mejl ili pošaljite formu. Na poruku odgovaramo u roku od 24 sata.
              </p>
              <p className="text-lg text-ink-muted leading-relaxed max-w-[34em] text-pretty">
                Razgovor traje 15 minuta. Da bude koristan, recite nam čime se bavite i u kom kraju tražite klijente.
              </p>
            </div>
          </section>

          {/* ── KONTAKT INFO + FORMA ── */}
          <section className="grid lg:grid-cols-2 gap-12 items-start">
            {/* #117: isti razmaci kao blok kontakta u futeru. */}
            <div className="space-y-7">
              <div>
                <p className="font-mono text-ink-muted text-xs uppercase tracking-widest mb-1">Direktna linija</p>
                <a href={`tel:${TELEFON}`} className="flex items-center min-h-[44px] -my-1 font-display font-medium text-3xl hover:text-wine-text transition">
                  {TELEFON_PRIKAZ}
                </a>
              </div>
              <div>
                <p className="font-mono text-ink-muted text-xs uppercase tracking-widest mb-1">Email</p>
                <a href={`mailto:${MEJL}`} className="flex items-center min-h-[44px] -my-2 text-xl font-medium hover:text-wine-text transition break-all">
                  {MEJL}
                </a>
              </div>
              <div>
                <p className="font-mono text-ink-muted text-xs uppercase tracking-widest mb-1">Adresa</p>
                <p className="text-xl font-medium">{ADRESA_PRIKAZ}</p>
                <p className="text-ink-muted leading-relaxed mt-1 max-w-[34em] text-pretty">
                  Dođite u radnom vremenu, i bez najave. Ako vam je lakše, dolazimo mi kod vas. Firmama van Beograda sve završavamo telefonom i mejlom.
                </p>
              </div>
              {/* Isto radno vreme kao na Google Business profilu i u futeru. */}
              <div>
                <p className="font-mono text-ink-muted text-xs uppercase tracking-widest mb-1">Radno vreme</p>
                <p className="text-xl font-medium">{RADNO_VREME_PRIKAZ}</p>
              </div>
            </div>

            {/* Cilj dugmadi iz cenovnika (`linkZaFormu`). */}
            <div id="forma" className="bg-ink-surface border border-ink-border rounded-2xl p-6 sm:p-8">
              <ContactForm />
            </div>
          </section>

        </div>
      </main>
      <Footer />
    </>
  )
}
