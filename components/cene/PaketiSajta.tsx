import Link from 'next/link'
import Cifre from '@/components/cene/Cifre'
import Strane from '@/components/cene/Strane'
import { formatEvra, linkZaFormu, paketiSajta, redizajn, sajtRok } from '@/lib/cenaPodaci'

/**
 * Tri paketa izrade sajta i redizajn po dogovoru (vlasnik, 2026-12-16).
 *
 * Serverska komponenta: cene i stavke su u HTML-u od prvog bajta. Od 1024 px redovi tri
 * kartice dele istu mrežu (`.paketi`, subgrid u globals.css), pa cena, spisak i dugme
 * stoje u istoj liniji bez obzira na dužinu teksta.
 */
export default function PaketiSajta() {
  return (
    <div>
      <div className="paketi">
        {paketiSajta.map((p) => (
          <article key={p.id} aria-labelledby={`paket-${p.id}`} className={`paket ploca ${p.istaknut ? 'paket-istaknut' : ''}`}>
            <div className="pk-vrh">
              <h3 id={`paket-${p.id}`}>{p.naziv}</h3>
              {p.istaknut && <span>Preporuka</span>}
            </div>
            <Strane paket={p.id} />
            <p>{p.zaKoga}</p>
            <p className="pk-cena"><Cifre tekst={formatEvra(p.cena)} /></p>
            <ul className="lista">
              {p.stavke.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
            <p className="pk-rok">Rok {sajtRok}</p>
            <Link href={linkZaFormu(p.id)} className={`z-dugme ${p.istaknut ? '' : 'z-tamno'}`}>
              Izaberi {p.naziv}
            </Link>
          </article>
        ))}
      </div>

      <div className="ploca pk-redizajn">
        <div>
          <h3>
            {redizajn.naziv}: cena {redizajn.cenaTekst}
          </h3>
          <p>{redizajn.opis}</p>
        </div>
        <Link href={linkZaFormu(redizajn.id)} className="z-dugme z-tamno">
          Dogovorite redizajn
        </Link>
      </div>
    </div>
  )
}
