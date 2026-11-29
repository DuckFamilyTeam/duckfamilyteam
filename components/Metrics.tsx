import Link from 'next/link'
import PotezRazdelnik from '@/components/PotezRazdelnik'
import { slucajMilanBrojke } from '@/lib/slucajMilan'

export type Metrika = {
  /** Konačna vrednost. Server je ispisuje kao tekst, JS je samo animira do nje. */
  broj: number
  decimale?: number
  sufiks?: string
  opis: string
  href?: string
}

function formatiraj(m: Metrika): string {
  return m.broj.toFixed(m.decimale ?? 0).replace('.', ',') + (m.sufiks ?? '')
}

/**
 * Traka sa merljivim rezultatima.
 *
 * Brojevi se ispisuju na serveru u konačnom obliku — animacija odbrojavanja je
 * čisto vizuelna nadgradnja. Bez JavaScripta, i za Googlebot, ovde stoji tačan
 * broj, ne nula.
 *
 * Svaka metrika prima samo proverive vrednosti. Ako neku ne možeš da potkrepiš,
 * bolje je izbaciti je nego zaokružiti naviše.
 */
export default function Metrics({ metrike }: { metrike: Metrika[] }) {
  if (metrike.length === 0) return null

  return (
    <section className="py-20 px-6 md:px-12 bg-ink-surface">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-12" data-rv="up">
          <div className="font-mono text-xs uppercase tracking-[0.12em] text-wine-text mb-4">
            Brojevi
          </div>
          <PotezRazdelnik className="mb-4" />
          <h2 className="font-display font-medium text-3xl md:text-5xl text-ink-text tracking-tight text-balance">
            Brojke koje možemo da dokažemo
          </h2>
        </div>

        {metrike.length === 1 ? (
          <Traka m={metrike[0]} />
        ) : (
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {metrike.map((m, i) => {
            const sadrzaj = (
              <>
                <span
                  className="block font-display font-medium text-5xl text-wine-text leading-none tabular-nums"
                  data-count={m.broj}
                  data-decimals={m.decimale ?? 0}
                  data-suffix={m.sufiks ?? ''}
                >
                  {formatiraj(m)}
                </span>
                <span className="block text-sm text-ink-muted mt-4 leading-relaxed">{m.opis}</span>
                <span
                  aria-hidden="true"
                  className="metric-line absolute left-0 right-0 bottom-0 h-[2px] bg-gradient-to-r from-wine to-wine-text"
                />
              </>
            )

            return (
              <li key={m.opis} data-rv="up" data-rv-delay={i * 80}>
                {m.href ? (
                  <Link
                    href={m.href}
                    className="lift relative block h-full bg-ink-bg border border-ink-border hover:border-ink-border-strong rounded-2xl p-7 overflow-hidden"
                  >
                    {sadrzaj}
                  </Link>
                ) : (
                  <div className="lift relative h-full bg-ink-bg border border-ink-border rounded-2xl p-7 overflow-hidden">
                    {sadrzaj}
                  </div>
                )}
              </li>
            )
          })}
        </ul>
        )}
      </div>
    </section>
  )
}

/**
 * Jedan dokaz kao široka traka preko cele mreže (vizuelna provera P3, nalaz 1):
 * dok Places API ne vraća ocenu, ostaje samo jedna metrika, a kartica od
 * četvrtine širine je ostavljala tri četvrtine trake praznim i samo ponavljala
 * broj iz heroja. Traka dodaje brojke iz kojih je povraćaj izračunat.
 */
function Traka({ m }: { m: Metrika }) {
  const brojke = slucajMilanBrojke.filter((b) => b.label !== 'Povraćaj')
  const sadrzaj = (
    <div className="grid gap-8 lg:grid-cols-[auto_1fr] lg:gap-16 lg:items-center">
      <div>
        <span
          className="block font-display font-medium text-7xl md:text-8xl text-wine-text leading-none tabular-nums"
          data-count={m.broj}
          data-decimals={m.decimale ?? 0}
          data-suffix={m.sufiks ?? ''}
        >
          {formatiraj(m)}
        </span>
      </div>
      <div>
        <p className="text-base md:text-lg text-ink-muted leading-relaxed max-w-[50ch] mb-6">{m.opis}</p>
        <dl className="grid grid-cols-3 gap-4 border-t border-ink-border pt-5 max-w-xl">
          {brojke.map((b) => (
            <div key={b.label}>
              <dt className="font-mono text-[11px] uppercase tracking-widest text-ink-muted mb-1">{b.label}</dt>
              <dd className="font-display font-medium text-xl md:text-2xl text-ink-text whitespace-nowrap">{b.value}</dd>
            </div>
          ))}
        </dl>
        {m.href && (
          <span className="inline-flex items-center gap-2 text-sm font-medium text-ink-text mt-6">
            Pročitaj ceo slučaj <span className="arrow-fx">→</span>
          </span>
        )}
      </div>
      <span
        aria-hidden="true"
        className="metric-line absolute left-0 right-0 bottom-0 h-[2px] bg-gradient-to-r from-wine to-wine-text"
      />
    </div>
  )
  const klase = 'lift relative block bg-ink-bg border border-ink-border rounded-2xl p-7 md:p-10 overflow-hidden'
  return (
    <div data-rv="up">
      {m.href ? (
        <Link href={m.href} className={`${klase} hover:border-ink-border-strong group`}>
          {sadrzaj}
        </Link>
      ) : (
        <div className={klase}>{sadrzaj}</div>
      )}
    </div>
  )
}
