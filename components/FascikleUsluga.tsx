'use client'

import { useState, type CSSProperties, type MouseEvent, type ReactNode } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { flushSync } from 'react-dom'
import {
  adsVodjenjeCena,
  formatEvra as formatEvraRazmak,
  gbpOsnovnaCena,
  gbpPostavkaCena,
  linkZaFormu,
  odrzavanjeCenaMax,
  odrzavanjeCenaMin,
  paketiSajta,
  planoviOdrzavanja,
  redizajn,
  sajtCenaMin,
  sajtRok,
} from '@/lib/cenaPodaci'
import s from './FascikleUsluga.module.css'

/** Tvrd razmak, da „1.200 €“ na telefonu ne pređe u dva reda. */
const formatEvra = (iznos: number) => formatEvraRazmak(iznos).replace(' ', '\u00a0')

/**
 * Usluge kao fascikle, na početnoj (vlasnik, 2026-12-16, po odobrenom HTML primeru,
 * varijanta „boje brenda“). Zamenile su bento mrežu sa tri kartice.
 *
 * - Sav tekst i svi linkovi su u HTML-u sa servera. Bez JavaScripta su fascikle otvorene:
 *   zatvaranje važi samo pod klasom `js` na <html> (vidi modul CSS).
 * - Otvorena je najviše jedna, a naslov na koji je kliknuto ostaje na istom mestu na ekranu.
 * - Cene se čitaju iz lib/cenaPodaci.ts.
 */

function Ikona({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  )
}

const lupa = (
  <Ikona>
    <circle cx="11" cy="11" r="6.5" />
    <path d="M16 16l4.5 4.5" />
  </Ikona>
)
const igla = (
  <Ikona>
    <path d="M12 21s7-6.1 7-11.3A7 7 0 0 0 5 9.7C5 14.9 12 21 12 21z" />
    <circle cx="12" cy="9.8" r="2.4" />
  </Ikona>
)

function SlikaSajt() {
  return (
    <div className={s.prozor}>
      <div className={s.prozorTraka}>
        <i />
        <i />
        <i />
        <span>mobilnivulkanizermilan.com</span>
      </div>
      <div className={s.prozorSlika}>
        <Image
          src="/img/milan-vulkanizer-sajt-screenshot.webp"
          alt="Naslovna strana sajta mobilnivulkanizermilan.com koji smo izradili"
          fill
          sizes="(min-width: 1280px) 600px, (min-width: 821px) 50vw, 90vw"
        />
      </div>
    </div>
  )
}

function SlikaOdrzavanje() {
  const oba = 'oba plana'
  const veci = `plan od ${formatEvra(odrzavanjeCenaMax)}`
  const stavke = [
    ['Bezbednost', oba],
    ['Rezervna kopija', oba],
    ['Redovna ažuriranja', veci],
    ['Izveštaj o poseti', veci],
  ]
  return (
    <ul className={s.spisak}>
      {stavke.map(([naziv, plan], i) => (
        <li key={naziv} style={{ '--i': i } as CSSProperties}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
            <path pathLength={1} d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
          <b>{naziv}</b>
          <span>{plan}</span>
        </li>
      ))}
    </ul>
  )
}

/** Skica starog i novog izgleda; klizač radi mišem, prstom i strelicama. */
function SlikaRedizajn() {
  const [x, setX] = useState(36)
  const skica = (
    <>
      <u />
      <em />
      <em />
      <em className={s.dugme} />
      <div>
        <s />
        <s />
        <s />
      </div>
    </>
  )
  return (
    <div className={s.poredjenje} style={{ '--x': `${x}%` } as CSSProperties}>
      <div className={`${s.skica} ${s.staro}`} aria-hidden="true">{skica}</div>
      <div className={`${s.skica} ${s.novo}`} aria-hidden="true">{skica}</div>
      <span className={`${s.oznaka} ${s.pre}`}>Pre</span>
      <span className={`${s.oznaka} ${s.posle}`}>Posle</span>
      <input
        type="range"
        min={0}
        max={100}
        value={x}
        onChange={(e) => setX(Number(e.target.value))}
        aria-label="Poređenje izgleda pre i posle redizajna"
      />
      <span className={s.rucka} aria-hidden="true" />
    </div>
  )
}

function SlikaAds() {
  return (
    <div className={s.pretraga} role="img" aria-label="Skica pretrage: neko traži vulkanizera u Beogradu, a vaš oglas je na vrhu">
      <div className={s.polje}>
        {lupa}
        <span>vulkanizer beograd</span>
      </div>
      <div className={`${s.rezultat} ${s.oglas}`}>
        <small>Sponzorisano</small>
        <b>Vaša firma, dolazak na adresu</b>
        <span />
        <span className={s.kratko} />
        <div>
          <kbd>Pozovi</kbd>
          <kbd>Cenovnik</kbd>
        </div>
      </div>
      <div className={s.rezultat}>
        <span className={s.naslovRez} />
        <span />
      </div>
      <div className={s.rezultat}>
        <span className={s.naslovRez} />
        <span className={s.kratko} />
      </div>
    </div>
  )
}

function SlikaProfil() {
  return (
    <div className={s.mapa} role="img" aria-label="Skica mape: vaša firma obeležena iglom, sa dugmadima za poziv i putanju">
      <svg viewBox="0 0 600 380" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
        <rect width="600" height="380" fill="#E9E1D6" />
        <path d="M-10 300C120 250 200 330 330 280S520 200 620 230V400H-10z" fill="#B9D3D4" />
        <g stroke="#fff" strokeWidth="13" fill="none" strokeLinecap="round">
          <path d="M-10 90L610 150M120 -10L170 390M330 -10L300 290M480 -10L520 240M-10 200L320 190 610 60" />
        </g>
        <g fill="#D9CDBD">
          <rect x="190" y="30" width="90" height="46" rx="6" />
          <rect x="360" y="165" width="80" height="44" rx="6" />
          <rect x="30" y="118" width="80" height="50" rx="6" />
        </g>
      </svg>
      <span className={s.igla}>{igla}</span>
      <div className={s.kartica}>
        <b>Vaša firma</b>
        <span>Otvoreno do 20h</span>
        <div>
          <kbd>Pozovi</kbd>
          <kbd>Putanja</kbd>
          <kbd>Sajt</kbd>
        </div>
      </div>
    </div>
  )
}

const [planMali, planVeliki] = planoviOdrzavanja

const fascikle = [
  {
    id: 'sajt',
    jezicak: 'Sajtovi',
    ikona: (
      <Ikona>
        <rect x="3" y="4" width="18" height="16" rx="2.5" />
        <path d="M3 9h18M7 13h6M7 16h4" />
      </Ikona>
    ),
    naslov: 'Izrada sajtova',
    cena: `od ${formatEvra(sajtCenaMin)}`,
    opis: `Sajt koji se brzo otvara na telefonu i vodi posetioca do poziva. Tri paketa: ${paketiSajta
      .map((p) => `${p.naziv} ${formatEvra(p.cena)}`)
      .join(', ')}. Gotov je za ${sajtRok}.`,
    link: { href: '/usluge/izrada-sajtova', tekst: 'Pogledaj izradu sajtova' },
    slika: <SlikaSajt />,
  },
  {
    id: 'odrzavanje',
    jezicak: 'Održavanje',
    ikona: (
      <Ikona>
        <path d="M12 3l7 3v5c0 4.6-2.9 8-7 10-4.1-2-7-5.4-7-10V6z" />
        <path d="M9 12l2.2 2.2L15.4 10" />
      </Ikona>
    ),
    naslov: 'Održavanje sajta',
    cena: `od ${formatEvra(odrzavanjeCenaMin)} mesečno`,
    opis: `Pazimo da sajt radi i da postoji rezervna kopija. Za ${formatEvra(planMali.cena)} dobijate ${planMali.sati}, a za ${formatEvra(planVeliki.cena)} ${planVeliki.sati} i izveštaj o poseti.`,
    link: { href: '/cene#odrzavanje', tekst: 'Uporedi dva plana' },
    slika: <SlikaOdrzavanje />,
  },
  {
    id: 'redizajn',
    jezicak: 'Redizajn',
    ikona: (
      <Ikona>
        <path d="M4 20l4.5-1L20 7.5 16.5 4 5 15.5z" />
        <path d="M14 6.5L17.5 10" />
      </Ikona>
    ),
    naslov: redizajn.naziv,
    cena: redizajn.cenaTekst,
    opis: 'Već imate sajt, ali izgleda staro ili ne donosi pozive. Cena zavisi od vaših želja, veličine posla i hitnosti, i znate je pre početka rada.',
    link: { href: linkZaFormu('redizajn'), tekst: 'Dogovorite redizajn' },
    slika: <SlikaRedizajn />,
  },
  {
    id: 'ads',
    jezicak: 'Google Ads',
    ikona: lupa,
    naslov: 'Google Ads kampanje',
    cena: `${formatEvra(adsVodjenjeCena)} mesečno`,
    opis: 'Oglas vidi onaj ko u tom trenutku traži vašu uslugu. Jednom mesečno stiže izveštaj u PDF-u. Prvi mesec kod Milana: 126 poslova, po njegovim rečima.',
    link: { href: '/usluge/google-ads', tekst: 'Pogledaj Google Ads' },
    slika: <SlikaAds />,
  },
  {
    id: 'profil',
    jezicak: 'Google mapa',
    ikona: igla,
    naslov: 'Google Business profil',
    cena: `${formatEvra(gbpPostavkaCena)} postavka, ${formatEvra(gbpOsnovnaCena)} mesečno`,
    opis: 'Dve objave i jedna fotografija nedeljno, i odgovor na svaku recenziju. Profil sređujemo jednom, a onda ga vodimo svakog meseca.',
    link: { href: '/usluge/google-business-profil', tekst: 'Pogledaj vođenje profila' },
    slika: <SlikaProfil />,
  },
]

export default function FascikleUsluga() {
  // `odmah` je fascikla iznad kliknute koja se zatvara bez tranzicije.
  const [stanje, setStanje] = useState<{ otvorena: string | null; odmah: string | null }>({
    otvorena: null,
    odmah: null,
  })

  function klik(e: MouseEvent<HTMLButtonElement>, i: number) {
    const dugme = e.currentTarget
    const id = fascikle[i].id
    const y = dugme.getBoundingClientRect().top
    const ranija = fascikle.findIndex((f) => f.id === stanje.otvorena)

    // Fascikla iznad se zatvara odmah, a skrol se ispravlja pre sledećeg kadra, pa naslov
    // na koji je kliknuto ne odskoči. Praćenje kroz requestAnimationFrame je probano i na
    // usporenom telefonu je kasnilo.
    flushSync(() =>
      setStanje({
        otvorena: stanje.otvorena === id ? null : id,
        odmah: ranija >= 0 && ranija < i ? stanje.otvorena : null,
      }),
    )
    const pomeraj = dugme.getBoundingClientRect().top - y
    if (Math.abs(pomeraj) > 0.5) window.scrollBy({ top: pomeraj, behavior: 'instant' })
  }

  return (
    <div className={s.niz}>
      {fascikle.map((f, i) => {
        const otv = stanje.otvorena === f.id
        return (
          <article
            key={f.id}
            className={`${s.fascikla} ${i % 2 ? s.desno : ''} ${otv ? s.otvorena : ''} ${stanje.odmah === f.id ? s.odmah : ''}`}
            data-boja={i + 1}
          >
            <div className={s.jezicak} aria-hidden="true">
              <span className={s.jezicakTekst}>
                <b>0{i + 1}</b>
                {f.ikona}
                {f.jezicak}
              </span>
              <svg className={s.kosina} viewBox="0 0 46 42" preserveAspectRatio="none" focusable="false">
                <path d="M0 0C13 0 18 3 23 11L35 31C39 38 41 42 46 42L0 42Z" />
              </svg>
            </div>
            <div className={s.telo}>
              <h3>
                <button
                  type="button"
                  id={`fascikla-${f.id}`}
                  aria-expanded={otv}
                  aria-controls={`fascikla-${f.id}-sadrzaj`}
                  onClick={(e) => klik(e, i)}
                >
                  <span className={s.naslov}>{f.naslov}</span>
                  <span className={s.cena}>{f.cena}</span>
                  <i className={s.plus} aria-hidden="true" />
                </button>
              </h3>
              <div
                id={`fascikla-${f.id}-sadrzaj`}
                role="region"
                aria-labelledby={`fascikla-${f.id}`}
                className={s.omot}
              >
                <div className={s.unutra}>
                  <div className={s.sadrzaj}>
                    <div className={s.tekst}>
                      <p>{f.opis}</p>
                      <Link href={f.link.href}>
                        {f.link.tekst}
                        <Ikona>
                          <path d="M5 12h14M13 6l6 6-6 6" />
                        </Ikona>
                      </Link>
                    </div>
                    <div className={s.slika}>{f.slika}</div>
                  </div>
                </div>
              </div>
            </div>
          </article>
        )
      })}
    </div>
  )
}
