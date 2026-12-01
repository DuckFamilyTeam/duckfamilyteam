import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import ContactForm from '@/components/ContactForm'
import PodvucenaRec from '@/components/PodvucenaRec'
import { ORGANIZACIJA_ID, TELEFON, TELEFON_PRIKAZ, MEJL, ADRESA_PRIKAZ, RADNO_VREME_PRIKAZ } from '@/lib/firma'

export const metadata: Metadata = {
  title: 'Kontakt',
  description:
    'Zakažite besplatnu konsultaciju sa Duck Family Team. Telefon, email, adresa i kontakt forma za Google Ads, Google Business profil i izradu sajta.',
  keywords: ['Google Ads agencija kontakt', 'Duck Family Team kontakt', 'zakazivanje konsultacije'],
  alternates: {
    canonical: 'https://www.duckfamilyteam.online/kontakt',
  },
  openGraph: {
    title: 'Kontakt | Duck Family Team',
    description: 'Zakažite besplatnu konsultaciju, telefon, email i kontakt forma.',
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
            <p className="text-lg text-ink-muted leading-relaxed max-w-2xl">
              Javite se telefonom, mejlom ili preko forme. Odgovaramo u najkraćem roku.
            </p>
          </section>

          {/* ── KONTAKT INFO + FORMA ── */}
          <section className="grid lg:grid-cols-2 gap-12 items-start">
            <div className="space-y-6">
              <div>
                <p className="font-mono text-ink-muted text-xs uppercase tracking-widest mb-2">Direktna linija</p>
                <a href={`tel:${TELEFON}`} className="flex items-center min-h-[44px] font-display font-medium text-3xl hover:text-wine-text transition">
                  {TELEFON_PRIKAZ}
                </a>
              </div>
              <div>
                <p className="font-mono text-ink-muted text-xs uppercase tracking-widest mb-2">Email</p>
                <a href={`mailto:${MEJL}`} className="flex items-center min-h-[44px] text-xl font-medium hover:text-wine-text transition break-all">
                  {MEJL}
                </a>
              </div>
              <div>
                <p className="font-mono text-ink-muted text-xs uppercase tracking-widest mb-2">Adresa</p>
                <p className="text-xl font-medium">{ADRESA_PRIKAZ}</p>
              </div>
              {/* Isto radno vreme kao na Google Business profilu i u futeru. */}
              <div>
                <p className="font-mono text-ink-muted text-xs uppercase tracking-widest mb-2">Radno vreme</p>
                <p className="text-xl font-medium">{RADNO_VREME_PRIKAZ}</p>
              </div>
            </div>

            <div className="bg-ink-surface border border-ink-border rounded-2xl p-8">
              <ContactForm />
            </div>
          </section>

        </div>
      </main>
      <Footer />
    </>
  )
}
