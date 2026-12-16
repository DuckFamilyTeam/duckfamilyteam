'use client'

import { useState } from 'react'

/**
 * Pokretna traka sa imenima klijenata (vlasnik, 2026-12-16, po njegovom snimku).
 *
 * Ranije je traka stajala jer su se sa četiri mala logotipa isti videli dvaput jedan do
 * drugog. Imena u krupnom slogu su šira od kontejnera stranice, pa se isto ime ne vidi
 * dvaput na ekranu. Pokret je čist CSS (`.marquee` u globals.css, samo `transform`).
 *
 * Dugme za pauzu je obavezno po WCAG 2.2.2 (pokret duži od 5 sekundi); pod smanjenim
 * pokretom traka stoji, imena se prelome u redove, a dugme se ne prikazuje.
 */
const klijenti = [
  'Mobilni Vulkanizer Milan',
  'Diviana Beauty Studio',
  'Shara Mara Nails',
  'Tepih Servis Jevtić',
  'Specijaltehnik',
]

function Red({ kopija = false }: { kopija?: boolean }) {
  return (
    <ul
      aria-hidden={kopija || undefined}
      className={`marquee-red flex shrink-0 items-center ${kopija ? 'marquee-kopija' : ''}`}
    >
      {klijenti.map((ime) => (
        <li
          key={ime}
          className="flex shrink-0 items-center whitespace-nowrap font-display text-2xl font-medium tracking-tight text-ink-muted md:text-4xl"
        >
          {ime}
          <span aria-hidden="true" className="marquee-tacka mx-8 h-1.5 w-1.5 rounded-full bg-wine-text md:mx-12" />
        </li>
      ))}
    </ul>
  )
}

export default function ClientLogos({ naslov = 'Naši klijenti' }: { naslov?: string }) {
  const [pauza, setPauza] = useState(false)

  return (
    <div>
      <div className="mb-5 flex items-center justify-center gap-1">
        <p className="font-mono text-xs uppercase tracking-widest text-ink-muted">{naslov}</p>
        <button
          type="button"
          onClick={() => setPauza((v) => !v)}
          aria-label={pauza ? 'Pokreni traku sa klijentima' : 'Zaustavi traku sa klijentima'}
          className="marquee-dugme press grid h-11 w-11 place-items-center rounded-full text-ink-muted transition-colors hover:text-ink-text"
        >
          <svg viewBox="0 0 12 12" className="h-3 w-3" fill="currentColor" aria-hidden="true" focusable="false">
            {pauza ? <path d="M3 1.5v9l7-4.5z" /> : <path d="M2.5 1.5h2.5v9H2.5zM7 1.5h2.5v9H7z" />}
          </svg>
        </button>
      </div>
      <div className="marquee" data-pauza={pauza || undefined}>
        <div className="marquee-track py-1">
          <Red />
          <Red kopija />
        </div>
      </div>
    </div>
  )
}
