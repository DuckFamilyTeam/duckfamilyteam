import type { Metadata } from 'next'
import Zaglavlje from '@/components/zum/Zaglavlje'
import Podnozje from '@/components/zum/Podnozje'
import Voznja, { type Smer } from '@/components/svetla/Voznja'
import { Heroj, Redovi, Traka } from '@/components/svetla/delovi'
import Image from 'next/image'
import Link from 'next/link'
import { sajtRok } from '@/lib/cenaPodaci'
import { ORGANIZACIJA_ID, RADNO_VREME } from '@/lib/firma'
import { OG_SLIKE } from '@/lib/og'

// P4-7 (2026-12-01): tekst po odobrenom nacrtu iz tekstovi.md (N-053), sa podacima vlasnika
// (P-13): šest klijenata, bez godine početka rada, ime od porodičnog nadimka Pače.
const OPIS =
  'Duck Family Team su Nikola i Anđela Stanković iz Beograda. Sami vodimo Google Ads i Google Business profile i pravimo sajtove za lokalne firme, bez ugovora.'

export const metadata: Metadata = {
  title: { absolute: 'O nama: Nikola i Anđela Stanković, Duck Family Team' },
  description: OPIS,
  alternates: {
    canonical: 'https://www.duckfamilyteam.online/o-nama',
  },
  openGraph: {
    images: OG_SLIKE,
    title: 'O nama: Nikola i Anđela Stanković, Duck Family Team',
    description: OPIS,
    url: 'https://www.duckfamilyteam.online/o-nama',
    type: 'profile',
  },
}

const aboutPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  name: 'O nama',
  url: 'https://www.duckfamilyteam.online/o-nama',
  // Ista organizacija kao u app/layout.tsx, preko `@id`; ovde joj se samo
  // dodaju osnivači.
  mainEntity: {
    '@id': ORGANIZACIJA_ID,
    founder: [
      { '@type': 'Person', name: 'Nikola Stanković' },
      { '@type': 'Person', name: 'Anđela Stanković' },
    ],
  },
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Početna', item: 'https://www.duckfamilyteam.online' },
    { '@type': 'ListItem', position: 2, name: 'O nama', item: 'https://www.duckfamilyteam.online/o-nama' },
  ],
}

const koraci = [
  {
    title: 'Poziv ili poruka',
    desc: 'Javite se telefonom, mejlom ili preko forme. Konsultacija je besplatna, traje 15 minuta i ne obavezuje vas ni na šta.',
  },
  {
    title: 'Predlog i cena',
    desc: 'Anđela pregleda vašu firmu i konkurenciju, a vi dobijete predlog i cenu unapred, po cenovniku sa sajta.',
  },
  {
    title: 'Radimo',
    desc: `Nikola postavlja kampanju ili profil. Sajt je gotov za ${sajtRok}.`,
  },
  {
    title: 'Izveštaj',
    desc: 'Za Google Ads jednom mesečno dobijate izveštaj u PDF-⁠u: potrošnja, broj poziva i konverzija, cena po kliku i cena po klijentu.',
  },
]

const sertifikati = [
  { ime: 'Nikola Stanković', opis: 'Google Ads Measurement, važi do 24. marta 2027.', slika: '/img/nikola-stankovic-slika-sertifikata.png' },
  { ime: 'Anđela Stanković', opis: 'Google Ads Search, važi do 28. marta 2027.', slika: '/img/andjela-slika-sertifikata.png' },
]

/** Kud kamera ide posle svake sekcije. */
const PUT: Smer[] = ['desno', 'dole']

export default function ONamaPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutPageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Zaglavlje />
      <main id="glavni-sadrzaj" className="pod">
        <Voznja put={PUT}>
        <Heroj
          boja="breskva"
          mrvice={[{ naziv: 'O nama' }]}
          natpis="Upoznajte tim"
          naslov="Nikola i Anđela, tim iza Duck Family Team"
          desno={
            // Cela fotografija, bez sečenja (odluka vlasnika).
            <Image
              className="hj-foto"
              src="/img/andjela-i-nikola-u-radnoj-sobi-1.png"
              alt="Anđela i Nikola Stanković rade zajedno u radnoj sobi, beleške i analitika na laptopu, Duck Family Team"
              width={1085}
              height={1449}
              sizes="(min-width: 821px) 42vw, 92vw"
              priority
            />
          }
        >
          <p>
            Duck Family Team smo nas dvoje, Nikola i Anđela Stanković. Ime dolazi od porodičnog nadimka Pače, koji je Nikola nasledio od oca.
          </p>
          <p>
            Kampanje i Google Business profile vodi Nikola, a Anđela radi analizu, prikuplja podatke i piše tekstove. Vaš nalog ne prosleđujemo nikome, ni drugom timu ni saradnicima.
          </p>
          <p>
            Do sada smo radili za šest firmi. Brojke za dve od njih, Mobilnog vulkanizera Milana i Specijaltehnik, pokazujemo na stranici{' '}
            <Link href="/rezultati">Rezultati</Link>
            . Radili smo i za Tepih Servis Jevtić, Diviana Beauty Studio, Shara Mara Nails i jednu prodavnicu igračaka, za koju smo vodili Display i Shopping kampanje.
          </p>
          <p>
            Radimo bez ugovora: ako vam saradnja ne odgovara, prekidamo odmah, bez otkaznog roka. Primamo vas u Sremčici, svakog dana od {RADNO_VREME.otvara} do {RADNO_VREME.zatvara}, ili dolazimo kod vas. Sa firmama iz ostatka Srbije radimo telefonom i mejlom.
          </p>
        </Heroj>

        <Traka boja="plava" naslov="Kako radimo">
          <p>Isti tok za svakog klijenta, bez obzira na uslugu.</p>
          <Redovi stavke={koraci} koraci />
        </Traka>

        <Traka boja="menta" naslov="Sertifikati" dve>
          <ul className="sertifikati">
            {sertifikati.map((s) => (
              <li key={s.ime}>
                <a href={s.slika} target="_blank" rel="noopener noreferrer" className="sr-link">
                  <Image src={s.slika} alt="" width={1045} height={793} sizes="(min-width: 821px) 26vw, 92vw" />
                  <span className="sr-tekst">
                    <h3>{s.ime}</h3>
                    <span>{s.opis}</span>
                    <b>Pogledaj sertifikat</b>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Traka>
        </Voznja>
      </main>
      <Podnozje
        naslov="Upoznajmo se"
        opis="Razgovor traje 15 minuta, telefonom ili kod nas u Sremčici."
      />
    </>
  )
}
