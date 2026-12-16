import Link from 'next/link'
import { formatEvra, linkZaFormu, planoviOdrzavanja } from '@/lib/cenaPodaci'

/** Dva mesečna plana održavanja (vlasnik, 2026-12-16), odvojena od izrade sajta. */
export default function OdrzavanjeSajta() {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {planoviOdrzavanja.map((p) => (
        <article
          key={p.id}
          data-tilt
          aria-labelledby={p.id}
          className="flex flex-col rounded-3xl border border-ink-border bg-ink-surface p-7 md:p-8"
        >
          <h3 id={p.id} className="font-display text-2xl font-medium tracking-tight">
            {p.naziv}
          </h3>
          <p className="mt-4 font-display text-4xl font-medium tracking-tight md:text-5xl">
            <span className="whitespace-nowrap">{formatEvra(p.cena)}</span>{' '}
            <span className="font-sans text-base font-normal tracking-normal text-ink-muted">mesečno</span>
          </p>
          <p className="mt-5 border-y border-ink-border py-4 font-medium">{p.sati.charAt(0).toUpperCase() + p.sati.slice(1)}</p>
          <ul className="mb-8 mt-5 space-y-3 text-ink-muted">
            {p.stavke.map((s) => (
              <li key={s} className="flex items-start gap-3 leading-snug">
                <span aria-hidden="true" className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-wine-text" />
                <span>{s}</span>
              </li>
            ))}
          </ul>
          <Link
            href={linkZaFormu(p.id)}
            className="btn-fx mt-auto flex min-h-[56px] items-center justify-center rounded-xl border border-ink-border-strong px-6 py-4 text-center font-semibold hover:border-wine-text"
          >
            <span>Izaberi za {formatEvra(p.cena)}</span>
          </Link>
        </article>
      ))}
    </div>
  )
}
