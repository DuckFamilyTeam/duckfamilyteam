import type { Metadata } from 'next'
import Zaglavlje from '@/components/zum/Zaglavlje'
import Podnozje from '@/components/zum/Podnozje'
import Voznja, { type Smer } from '@/components/svetla/Voznja'
import TelefonVeliki from '@/components/svetla/TelefonVeliki'
import { Heroj } from '@/components/svetla/delovi'
import ContactForm from '@/components/ContactForm'
import { ORGANIZACIJA_ID, MEJL, ADRESA_PRIKAZ, RADNO_VREME, RADNO_VREME_PRIKAZ } from '@/lib/firma'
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

/** Kud kamera ide posle svake sekcije. */
const PUT: Smer[] = ['desno']

export default function KontaktPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Zaglavlje />
      <main id="glavni-sadrzaj" className="pod">
        <Voznja put={PUT} samoSiroko>
        <Heroj
          boja="menta"
          mrvice={[{ naziv: 'Kontakt' }]}
          natpis="Besplatna konsultacija"
          naslov="Zakažite besplatnu konsultaciju"
          className="heroj-forma"
          desno={
            // Cilj dugmadi iz cenovnika (`linkZaFormu`).
            <div id="forma" className="ploca kt-forma">
              <ContactForm />
            </div>
          }
        >
          <p>
            Pozovite, pišite na mejl ili pošaljite formu. Na poruku odgovaramo u roku od 24 sata.
          </p>
          <p>
            Razgovor traje 15 minuta. Da bude koristan, recite nam čime se bavite i u kom kraju tražite klijente.
          </p>
        </Heroj>

        <section className="traka b-tirkiz">
          <TelefonVeliki location="kontakt" />
          {/* Isto radno vreme kao na Google Business profilu i u podnožju. */}
          <dl className="kn-podaci">
            <div>
              <dt>Email</dt>
              <dd><a href={`mailto:${MEJL}`}>{MEJL}</a></dd>
            </div>
            <div>
              <dt>Adresa</dt>
              <dd>
                {ADRESA_PRIKAZ}
                <p>
                  Dođite u radnom vremenu, i bez najave. Ako vam je lakše, dolazimo mi kod vas. Firmama van Beograda sve završavamo telefonom i mejlom.
                </p>
              </dd>
            </div>
            <div>
              <dt>Radno vreme</dt>
              <dd>{RADNO_VREME_PRIKAZ}</dd>
            </div>
          </dl>
        </section>
        </Voznja>
      </main>
      <Podnozje />
    </>
  )
}
