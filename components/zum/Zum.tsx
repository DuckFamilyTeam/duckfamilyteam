import type { CSSProperties, ReactNode } from 'react'
import Link from 'next/link'
import PhoneCta from '@/components/PhoneCta'
import ZumKamera from '@/components/zum/ZumKamera'
import { kadrovi, polozaji } from '@/components/zum/kamera'
import { crtezi } from '@/components/zum/prizori'
import {
  adsVodjenjeCena,
  formatEvra as formatEvraBaza,
  gbpOsnovnaCena,
  gbpPostavkaCena,
  linkZaFormu,
  paketiSajta,
  planoviOdrzavanja,
  redizajn,
  sajtCenaMin,
  sajtRok,
} from '@/lib/cenaPodaci'
import { slucajMilanHref } from '@/lib/slucajMilan'

/** Broj i znak € ostaju u istom redu. */
const formatEvra = (iznos: number) => formatEvraBaza(iznos).replace(' ', '\u00a0')

const klijenti = [
  'Mobilni Vulkanizer Milan',
  'Diviana Beauty Studio',
  'Shara Mara Nails',
  'Tepih Servis Jevtić',
  'Specijaltehnik',
]
const [planMali, planVeliki] = planoviOdrzavanja

type Opis = { id?: string; svetao?: boolean; sadrzaj: ReactNode }

/** Opisi, istim redom kao `kadrovi`. Tekst je u HTML-u, crtež je samo ukras. */
const opisi: Opis[] = [
  {
    id: 'vrh',
    sadrzaj: (
      <>
        <h1>Klijenti koji zovu, ne klikovi koji nestaju.</h1>
        <p>
          Marketing agencija iz Beograda za lokalne firme: vodimo Google Ads kampanje i Google Business profil, a sajt
          pravimo za {sajtRok}.
        </p>
        <div className="z-dugmad">
          <a className="z-dugme" href="#kontakt">
            Zakažite besplatnu konsultaciju
          </a>
          <PhoneCta location="pocetna_hero" className="z-linija" />
        </div>
      </>
    ),
  },
  {
    svetao: true,
    sadrzaj: (
      <>
        <h2>Radimo za firme iz vašeg kraja</h2>
        <ul>
          {klijenti.map((ime) => (
            <li key={ime}>{ime}</li>
          ))}
        </ul>
      </>
    ),
  },
  {
    id: 'usluge',
    sadrzaj: (
      <>
        <h2>Google Ads kampanje</h2>
        <p>
          Oglas vidi onaj ko u tom trenutku traži vašu uslugu. Jednom mesečno stiže izveštaj u PDF-⁠u. Prvi mesec kod
          Milana: 126 poslova, po njegovim rečima.
        </p>
        <p className="z-cena">{formatEvra(adsVodjenjeCena)} mesečno</p>
        <Link className="z-link" href="/usluge/google-ads">
          Kako vodimo Google Ads
        </Link>
      </>
    ),
  },
  {
    sadrzaj: (
      <>
        <h2>Google Business profil</h2>
        <p>
          Dve objave i jedna fotografija nedeljno, i odgovor na svaku recenziju. Profil sređujemo jednom, a onda ga
          vodimo svakog meseca.
        </p>
        <p className="z-cena">
          {formatEvra(gbpPostavkaCena)} postavka, {formatEvra(gbpOsnovnaCena)} mesečno
        </p>
        <Link className="z-link" href="/usluge/google-business-profil">
          Kako vodimo profil
        </Link>
      </>
    ),
  },
  {
    sadrzaj: (
      <>
        <h2>{redizajn.naziv}</h2>
        <p>
          Već imate sajt, ali izgleda staro ili ne donosi pozive. Cena zavisi od vaših želja, veličine posla i
          hitnosti, i znate je pre početka rada.
        </p>
        <p className="z-cena">cena {redizajn.cenaTekst}</p>
        <Link className="z-link" href={linkZaFormu('redizajn')}>
          Dogovorite redizajn
        </Link>
      </>
    ),
  },
  {
    svetao: true,
    sadrzaj: (
      <>
        <h2>Izrada sajtova</h2>
        <p>
          Sajt koji se brzo otvara na telefonu i vodi posetioca do poziva. Tri paketa:{' '}
          {paketiSajta.map((p) => `${p.naziv} ${formatEvra(p.cena)}`).join(', ')}. Gotov je za {sajtRok}.
        </p>
        <p className="z-cena">od {formatEvra(sajtCenaMin)}</p>
        <Link className="z-link" href="/usluge/izrada-sajtova">
          Kako pravimo sajtove
        </Link>
      </>
    ),
  },
  {
    svetao: true,
    sadrzaj: (
      <>
        <h2>Održavanje sajta</h2>
        <p>
          Pazimo da sajt radi i da postoji rezervna kopija. Za {formatEvra(planMali.cena)} dobijate {planMali.sati}, a
          za {formatEvra(planVeliki.cena)} {planVeliki.sati} i izveštaj o poseti.
        </p>
        <p className="z-cena">
          {planMali.cena} ili {formatEvra(planVeliki.cena)} mesečno
        </p>
        <Link className="z-link" href="/cene#odrzavanje">
          Uporedite dva plana
        </Link>
      </>
    ),
  },
  {
    id: 'rezultat',
    sadrzaj: (
      <>
        <h2>306% povraćaja za pet meseci</h2>
        <p>Mobilni Vulkanizer Milan, Google Ads i sajt. Naš obračun na osnovu brojki koje je dao klijent.</p>
        <Link className="z-dugme" href={slucajMilanHref}>
          Pročitajte ceo slučaj
        </Link>
      </>
    ),
  },
  {
    sadrzaj: (
      <>
        <h2>Vaš tim za siguran rast</h2>
        <p>
          Svaka usluga ima svoju cenu i uzimate samo ono što vam treba. Saradnju prekidate kad hoćete, jer ugovora
          nema.
        </p>
        <a className="z-dugme" href="#kontakt">
          Zakažite konsultaciju
        </a>
      </>
    ),
  },
]

// Prvi prikaz stiže sa servera, pre JavaScript-a: grad, i u njemu radnja i telefon.
const prviPrikaz = polozaji(0, 0)
const polozajStil = (k: number): CSSProperties => {
  const m = prviPrikaz[k]
  if (!m) return { visibility: 'hidden' }
  return { transform: `translate(calc(var(--u) * ${m.x}), calc(var(--u) * ${m.y})) scale(${m.s.toFixed(5)})` }
}

export default function Zum() {
  return (
    <section className="zum" data-zum aria-label="Usluge i rezultati">
      <div className="zum-scena" data-zum-scena>
        <div className="zum-svet" aria-hidden="true">
          <div className="zum-merilo" data-zum-merilo />
          {kadrovi.map((k, i) => (
            <div key={i} className="zum-par">
              <div className="zum-podloga" data-zum-podloga style={{ background: k.boja, opacity: i ? 0 : 1 }} />
              <div className="zum-sloj" data-zum-sloj style={polozajStil(i)}>
                <svg viewBox="0 0 100 100" focusable="false" dangerouslySetInnerHTML={{ __html: crtezi[i] }} />
              </div>
            </div>
          ))}
        </div>
        {opisi.map((o, i) => (
          <div
            key={i}
            id={o.id}
            className={`zum-opis${o.svetao ? ' zum-svetao' : ''}${i ? '' : ' zum-prvi'}`}
            data-zum-opis
            data-aktivan={i ? 'ne' : 'da'}
            style={{ '--boja': kadrovi[i].boja } as CSSProperties}
          >
            {o.sadrzaj}
          </div>
        ))}
        <a className="zum-preskoci" data-zum-preskoci href="#cene">
          Preskoči na cene
        </a>
      </div>
      <ZumKamera />
    </section>
  )
}
