import PotezRazdelnik from '@/components/PotezRazdelnik'
import { MAPA_URL } from '@/lib/firma'
import { googleOcena, recenzije } from '@/lib/recenzije'

function inicijali(ime: string): string {
  return ime
    .split(/\s+/)
    .slice(0, 2)
    .map((deo) => deo.charAt(0).toUpperCase())
    .join('')
}

// `role="img"` je obavezan: `aria-label` na golom elementu čitači ekrana preskaču
// (Lighthouse `aria-prohibited-attr`, 2026-08-19).
function Zvezdice({ className }: { className: string }) {
  return (
    <span className="flex items-center gap-1" role="img" aria-label="Ocena 5 od 5">
      {[1, 2, 3, 4, 5].map((z) => (
        <svg key={z} className={`${className} text-wine-text`} viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" focusable="false">
          <path d="M10 15.27 16.18 19l-1.64-7.03L20 7.24l-7.19-.61L10 0 7.19 6.63 0 7.24l5.46 4.73L3.82 19z" />
        </svg>
      ))}
    </span>
  )
}

/**
 * „Zadovoljni klijenti“ na početnoj (vlasnik, 2026-12-16). Ocena i tekstovi su ručno
 * preneti sa Google profila, vidi pravila u lib/recenzije.ts. Na lg ocena stoji uz
 * kartice dok se skroluje.
 */
export default function Testimonials() {
  return (
    <section id="recenzije" className="py-20 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid gap-12 lg:grid-cols-[19rem_minmax(0,1fr)] lg:gap-10 xl:grid-cols-[minmax(0,0.8fr)_minmax(0,2fr)] xl:gap-16 lg:items-start">
        <div className="lg:sticky lg:top-28">
          <div className="font-mono text-xs uppercase tracking-[0.12em] text-wine-text mb-4">Recenzije</div>
          <PotezRazdelnik className="mb-4" />
          <h2 className="font-display font-medium text-3xl md:text-5xl text-ink-text tracking-tight mb-8 text-balance">
            Zadovoljni klijenti
          </h2>
          <div className="flex items-center gap-5">
            <span className="font-display font-medium text-7xl leading-none tracking-tight text-ink-text tabular-nums">
              {googleOcena.ocena.toFixed(1).replace('.', ',')}
            </span>
            <span className="space-y-2">
              <Zvezdice className="h-5 w-5" />
              <span className="block text-ink-muted">{googleOcena.broj} recenzija na Google-⁠u</span>
            </span>
          </div>
          <p className="mt-6 max-w-[26em] text-sm leading-relaxed text-ink-muted text-pretty">
            Ocena i tekstovi su preneti sa našeg Google profila {googleOcena.stanje} Možete da ih proverite tamo.
          </p>
          <a
            href={MAPA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="press mt-6 inline-flex min-h-[48px] items-center whitespace-nowrap gap-2 rounded-full border border-ink-border-strong px-6 font-medium transition-colors hover:border-wine-text"
          >
            Sve recenzije na Google-⁠u <span aria-hidden="true">→</span>
          </a>
        </div>

        <ul className="md:columns-2 gap-5">
          {recenzije.map((r) => (
            <li
              key={r.autor}
              className="mb-5 flex break-inside-avoid flex-col gap-5 rounded-2xl border border-ink-border bg-ink-surface p-7"
            >
              <Zvezdice className="h-4 w-4" />
              <blockquote className="whitespace-pre-line leading-relaxed text-ink-text">{r.tekst}</blockquote>
              <div className="flex items-center gap-3 border-t border-ink-border pt-5">
                <span
                  aria-hidden="true"
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-wine text-sm font-semibold text-ink-text"
                >
                  {inicijali(r.autor)}
                </span>
                <span>
                  <span className="block text-sm font-medium text-ink-text">{r.autor}</span>
                  <span className="block text-sm text-ink-muted">{r.usluga}</span>
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
