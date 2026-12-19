import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import Zum from '@/components/zum/Zum'
import Zaglavlje from '@/components/zum/Zaglavlje'
import Podnozje from '@/components/zum/Podnozje'
import Voznja, { type Smer } from '@/components/svetla/Voznja'
import { googleOcena, recenzije } from '@/lib/recenzije'
import { blogPosts } from '@/lib/blogPosts'
import FaqAccordion from '@/components/FaqAccordion'
import {
  adsVodjenjeCena,
  formatBroj,
  formatEvra,
  gbpOsnovnaCena,
  gbpPostavkaCena,
  linkZaFormu,
  planoviOdrzavanja,
  redizajn,
  sajtCenaMax,
  sajtCenaMin,
  sajtRok,
} from '@/lib/cenaPodaci'
import { MAPA_URL, RADNO_VREME } from '@/lib/firma'
import './pocetna.css'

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

const cenovnik = [
  { naziv: 'Google Ads kampanje', cena: `${formatEvra(adsVodjenjeCena)} mesečno`, href: '/usluge/google-ads' },
  {
    naziv: 'Google Business profil',
    cena: `${formatEvra(gbpPostavkaCena)} postavka, ${formatEvra(gbpOsnovnaCena)} mesečno`,
    href: '/usluge/google-business-profil',
  },
  {
    naziv: 'Izrada sajtova',
    cena: `od ${formatBroj(sajtCenaMin)} do ${formatEvra(sajtCenaMax)}`,
    href: '/usluge/izrada-sajtova',
  },
  {
    naziv: 'Održavanje sajta',
    cena: `${planoviOdrzavanja.map((p) => p.cena).join(' ili ')} € mesečno`,
    href: '/cene#odrzavanje',
  },
  { naziv: redizajn.naziv, cena: redizajn.cenaTekst, href: linkZaFormu('redizajn') },
]

const koraci = [
  {
    t: 'Besplatna konsultacija',
    d: 'Petnaest minuta, telefonom ili kod nas u Sremčici. Pogledamo vaš sajt, profil ili kampanju i kažemo šta prvo treba uraditi.',
  },
  {
    t: 'Ponuda bez ugovora',
    d: 'Cenu računamo po cenovniku koji vidite na stranici Cene. Ugovora nema, a saradnju prekidate kad hoćete.',
  },
  {
    t: 'Postavka',
    d: `Anđela prikupi podatke o vašoj firmi i konkurenciji, a Nikola postavlja kampanju ili profil. Sajt pravimo za ${sajtRok}.`,
  },
  {
    t: 'Mesečni izveštaj',
    d: 'Jednom mesečno šaljemo PDF. Za kampanje u njemu su potrošnja, pozivi, konverzije i cena po klijentu, i po njemu menjamo ono što ne radi.',
  },
]

const sertifikati = [
  { ime: 'Nikola Stanković', slika: '/img/nikola-stankovic-slika-sertifikata.png' },
  { ime: 'Anđela Stanković', slika: '/img/andjela-slika-sertifikata.png' },
]

/** Ispod zuma: kud kamera ide posle svake sekcije. */
const PUT: Smer[] = ['desno', 'dole', 'desno', 'desno', 'desno']

export default function Home() {
  return (
    <>
      <Zaglavlje prekoZuma />
      <main id="glavni-sadrzaj">
        <Zum />

        <Voznja put={PUT}>

        <section className="traka tk-cene" id="cene">
          <h2 className="raste">Usluge i cene naše marketing agencije u Beogradu</h2>
          <ul className="cn-lista">
            {cenovnik.map((s) => (
              <li key={s.naziv}>
                <Link href={s.href}>
                  <span className="cn-naziv">{s.naziv}</span>
                  <span className="cn-cena">{s.cena}</span>
                  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                    <path d="M4 12h15M13 6l6 6-6 6" />
                  </svg>
                </Link>
              </li>
            ))}
          </ul>
          <div className="cn-dno">
            <p>Svaka usluga ima svoju cenu i uzimate samo ono što vam treba.</p>
            <Link className="z-dugme z-tamno" href="/cene">
              Pogledajte ceo cenovnik
            </Link>
          </div>
        </section>

        <section className="traka tk-proces" id="proces">
          <h2 className="raste">Od prvog poziva do prvog izveštaja</h2>
          <ol>
            {koraci.map((k) => (
              <li key={k.t}>
                <h3>{k.t}</h3>
                <p>{k.d}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="traka tk-onama" id="o-nama">
          <div className="on-slika">
            <Image
              src="/img/andjela-i-nikola-u-radnoj-sobi-1.png"
              alt="Anđela i Nikola Stanković rade za laptopom"
              width={1085}
              height={1449}
              sizes="(min-width: 821px) 50vw, 100vw"
            />
          </div>
          <div>
            <h2>Vaš nalog ne ide nikome trećem</h2>
            <p>
              Kampanje i profile vodi Nikola, a Anđela radi analizu, prikuplja podatke i piše tekstove. Klijenti su nam
              iz Borče i Kaluđerice, a primamo ih u Sremčici, svakog dana od {SAT_OD} do {SAT_DO}, ili dolazimo kod njih.
            </p>
            <ul className="on-sert">
              {sertifikati.map((s) => (
                <li key={s.ime}>
                  <a href={s.slika} target="_blank" rel="noopener noreferrer">
                    <b>{s.ime}</b>
                    <span>Google Ads sertifikat</span>
                  </a>
                </li>
              ))}
            </ul>
            <Link className="z-link" href="/o-nama">
              Upoznajte nas
            </Link>
          </div>
        </section>

        <section className="traka tk-recenzije" id="recenzije">
          <div className="rc-vrh">
            <h2 className="raste">Zadovoljni klijenti</h2>
            <p>
              <b>{googleOcena.ocena.toFixed(1).replace('.', ',')}</b> na Google-u iz {googleOcena.broj} recenzija, stanje{' '}
              {googleOcena.stanje}{' '}
              <a className="z-link" href={MAPA_URL} target="_blank" rel="noopener noreferrer">
                Sve recenzije na Google-u
              </a>
            </p>
          </div>
          <div className="rc-lista">
            {recenzije.map((r) => (
              <figure key={r.autor}>
                <blockquote>{r.tekst}</blockquote>
                <figcaption>
                  <b>{r.autor}</b>
                  {r.usluga}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="traka b-bela dve" id="pitanja">
          <h2>Česta pitanja</h2>
          <FaqAccordion prvoOtvoreno />
        </section>

        <section className="traka tk-blog" id="blog">
          <h2 className="raste">Iz bloga</h2>
          <ul>
            {blogPosts.slice(0, 3).map((b) => (
              <li key={b.slug}>
                <Link href={`/blog/${b.slug}`}>
                  <Image src={b.img} unoptimized alt="" width={1200} height={630} />
                  <span className="bl-tag">
                    {b.tag}, {b.readTime} čitanja
                  </span>
                  <h3>{b.title}</h3>
                  <p>{b.excerpt}</p>
                </Link>
              </li>
            ))}
          </ul>
          <Link className="z-link" href="/blog">
            Svi tekstovi
          </Link>
        </section>
        </Voznja>
      </main>
      <Podnozje />
    </>
  )
}
