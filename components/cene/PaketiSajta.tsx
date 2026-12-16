import Link from 'next/link'
import { formatBroj, linkZaFormu, paketiSajta, redizajn, sajtRok } from '@/lib/cenaPodaci'

function Kvacica() {
  return (
    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-wine/25 text-wine-text">
      <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" fill="none" aria-hidden="true" focusable="false">
        <path d="M2 6.4 4.8 9 10 3.4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  )
}

/**
 * Tri paketa izrade sajta i redizajn po dogovoru (vlasnik, 2026-12-16).
 *
 * Serverska komponenta: cene i stavke su u HTML-u od prvog bajta. Od lg naviše redovi
 * tri kartice dele istu mrežu (`.paketi`, subgrid u globals.css), pa cena, spisak i dugme
 * stoje u istoj liniji bez obzira na dužinu teksta.
 */
export default function PaketiSajta() {
  return (
    <div>
      <div className="paketi">
        {paketiSajta.map((p) => (
          <article
            key={p.id}
            data-tilt
            aria-labelledby={`paket-${p.id}`}
            className={`paket rounded-3xl border p-7 md:p-8 ${
              p.istaknut ? 'paket-istaknut border-wine' : 'border-ink-border bg-ink-surface'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 id={`paket-${p.id}`} className="font-display font-medium text-3xl md:text-4xl lg:text-3xl xl:text-4xl tracking-tight">
                {p.naziv}
              </h3>
              {p.istaknut && (
                <span className="rounded-full bg-wine px-3 py-1.5 font-mono text-[11px] uppercase tracking-widest text-ink-text">
                  Preporuka
                </span>
              )}
            </div>
            <p className="text-ink-muted leading-relaxed text-pretty">{p.zaKoga}</p>
            <p className="font-display font-medium leading-none tracking-tight border-b border-ink-border pb-7">
              <span className={`paket-cena whitespace-nowrap ${p.istaknut ? 'paket-cena-istaknuta' : ''}`}>
                {formatBroj(p.cena)}&nbsp;€
              </span>
            </p>
            <ul className="space-y-3.5">
              {p.stavke.map((s) => (
                <li key={s} className="flex items-start gap-3 leading-snug">
                  <Kvacica />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
            <p className="border-t border-ink-border pt-5 font-mono text-xs uppercase tracking-widest text-ink-muted">
              Rok {sajtRok}
            </p>
            <Link
              href={linkZaFormu(p.id)}
              className={`btn-fx flex min-h-[56px] items-center justify-center rounded-xl px-6 py-4 text-center font-semibold ${
                p.istaknut
                  ? 'bg-ink-text text-ink-bg hover:bg-white'
                  : 'border border-ink-border-strong hover:border-wine-text'
              }`}
            >
              <span>Izaberi {p.naziv}</span>
            </Link>
          </article>
        ))}
      </div>

      <div className="mt-5 grid gap-6 rounded-3xl border border-ink-border p-7 md:p-8 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-12">
        <div>
          <h3 className="mb-2 font-display text-2xl font-medium tracking-tight md:text-3xl">
            {redizajn.naziv}: cena {redizajn.cenaTekst}
          </h3>
          <p className="max-w-[40em] leading-relaxed text-ink-muted text-pretty">{redizajn.opis}</p>
        </div>
        <Link
          href={linkZaFormu(redizajn.id)}
          className="btn-fx flex min-h-[56px] items-center justify-center rounded-xl border border-ink-border-strong px-8 py-4 text-center font-semibold hover:border-wine-text"
        >
          <span>Dogovorite redizajn</span>
        </Link>
      </div>
    </div>
  )
}
