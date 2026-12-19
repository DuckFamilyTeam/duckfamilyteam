import Link from 'next/link'
import Cifre from '@/components/cene/Cifre'
import Sat from '@/components/cene/Sat'
import { formatEvra, linkZaFormu, planoviOdrzavanja } from '@/lib/cenaPodaci'

/** Dva mesečna plana održavanja (vlasnik, 2026-12-16), odvojena od izrade sajta. */
export default function OdrzavanjeSajta() {
  return (
    <div className="planovi">
      {planoviOdrzavanja.map((p) => (
        <article key={p.id} aria-labelledby={p.id} className="ploca">
          <div className="pl-vrh">
            <h3 id={p.id}>{p.naziv}</h3>
            <Sat sati={Number(p.sati.match(/\d+/)?.[0] ?? 1)} />
          </div>
          <p className="pk-cena">
            <Cifre tekst={formatEvra(p.cena)} /> <small>mesečno</small>
          </p>
          <p className="pk-rok">{p.sati.charAt(0).toUpperCase() + p.sati.slice(1)}</p>
          <ul className="lista">
            {p.stavke.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          <Link href={linkZaFormu(p.id)} className="z-dugme z-tamno">
            Izaberi za {formatEvra(p.cena)}
          </Link>
        </article>
      ))}
    </div>
  )
}
