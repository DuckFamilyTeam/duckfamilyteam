import type { ReactNode } from 'react'
import Link from 'next/link'
import Cifre from '@/components/cene/Cifre'

/** Boje sekcija (izgled.css). Na plavoj, tirkiznoj i tamnoj tekst je beo. */
export type Boja = 'zuta' | 'plava' | 'tirkiz' | 'koral' | 'breskva' | 'menta' | 'pesak' | 'bela' | 'tamna'

export type Mrvica = { naziv: string; href?: string }

/** Putanja do strane. Poslednja stavka je trenutna strana, bez linka. */
export function Mrvice({ stavke }: { stavke: Mrvica[] }) {
  return (
    <nav className="mrvice" aria-label="Breadcrumb">
      {[{ naziv: 'Početna', href: '/' }, ...stavke].map((m, i) => (
        <span key={m.naziv}>
          {i > 0 && <span aria-hidden="true">/</span>}
          {m.href ? (
            <Link href={m.href}>{m.naziv}</Link>
          ) : (
            <span aria-current={i === stavke.length ? 'page' : undefined}>{m.naziv}</span>
          )}
        </span>
      ))}
    </nav>
  )
}

/** Prvi ekran podstranice: tekst levo, crtež ili drugi sadržaj desno. */
export function Heroj({
  boja,
  mrvice,
  natpis,
  naslov,
  children,
  desno,
  className = '',
}: {
  boja: Boja
  mrvice: Mrvica[]
  natpis?: ReactNode
  naslov: ReactNode
  children?: ReactNode
  desno?: ReactNode
  className?: string
}) {
  return (
    <section className={`traka heroj b-${boja} ${className}`}>
      <Mrvice stavke={mrvice} />
      <div className={desno ? 'hj-red' : undefined}>
        <div className="hj-tekst">
          {natpis && <p className="natpis">{natpis}</p>}
          <h1>{naslov}</h1>
          {children}
        </div>
        {desno && <div className="hj-desno">{desno}</div>}
      </div>
    </section>
  )
}

/**
 * Obojena sekcija preko cele širine. `dve`: naslov levo, sadržaj desno (na telefonu jedno
 * ispod drugog). Bez toga sadržaj ide ispod naslova, punom širinom.
 */
export function Traka({
  boja,
  naslov,
  id,
  dve = false,
  className = '',
  children,
}: {
  boja: Boja
  naslov: ReactNode
  id?: string
  dve?: boolean
  className?: string
  children: ReactNode
}) {
  return (
    <section className={`traka b-${boja} ${dve ? 'dve' : ''} ${className}`} id={id}>
      <h2>{naslov}</h2>
      <div className="tk-telo">{children}</div>
    </section>
  )
}

/** Krupni redovi sa debelom linijom: naslov levo, opis desno. */
export function Redovi({
  stavke,
  koraci = false,
}: {
  stavke: { title: string; desc: ReactNode }[]
  /** Redosled je bitan, pa je lista numerisana za čitače ekrana. */
  koraci?: boolean
}) {
  const Lista = koraci ? 'ol' : 'ul'
  return (
    <Lista className="redovi">
      {stavke.map((s) => (
        <li key={s.title}>
          <h3>{s.title}</h3>
          <p>{s.desc}</p>
        </li>
      ))}
    </Lista>
  )
}

/** Stavka i cena u redu. */
export function CeneRedovi({ stavke }: { stavke: { naziv: string; cena: string; opis?: string }[] }) {
  return (
    <ul className="cene-redovi">
      {stavke.map((s) => (
        <li key={s.naziv}>
          <div>
            <h3>{s.naziv}</h3>
            {s.opis && <p>{s.opis}</p>}
          </div>
          <b>{s.cena}</b>
        </li>
      ))}
    </ul>
  )
}

/** Krupne brojke u redu; sa `href` je cela brojka link. */
export function Brojke({
  stavke,
}: {
  stavke: { broj: string; jedinica?: string; opis: ReactNode; href?: string }[]
}) {
  return (
    <ul className="brojke">
      {stavke.map((s) => {
        const telo = (
          <>
            <b>
              <Cifre tekst={s.broj} />
              {s.jedinica && <small> {s.jedinica}</small>}
            </b>
            <span>{s.opis}</span>
          </>
        )
        return <li key={s.broj}>{s.href ? <Link href={s.href}>{telo}</Link> : telo}</li>
      })}
    </ul>
  )
}

/** Dva dugmeta ispod uvoda. */
export function Dugmad({ children }: { children: ReactNode }) {
  return <div className="z-dugmad">{children}</div>
}

/** Krupni linkovi u redovima, sa strelicom. */
export function VezeRedovi({ stavke }: { stavke: { href: string; naziv: string }[] }) {
  return (
    <ul className="cn-lista veze">
      {stavke.map((s) => (
        <li key={s.href}>
          <Link href={s.href}>
            <span className="cn-naziv">{s.naziv}</span>
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M4 12h15M13 6l6 6-6 6" />
            </svg>
          </Link>
        </li>
      ))}
    </ul>
  )
}
