'use client'

import { TELEFON, TELEFON_PRIKAZ } from '@/lib/firma'

/**
 * Poslednja linija odbrane: greška u samom root layoutu. Tada ne radi ni
 * globals.css, pa su stilovi ovde namerno inline i minimalni.
 */
export default function GlobalnaGreska({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="sr-Latn-RS">
      <body style={{ margin: 0, background: '#E5DCCB', color: '#0B2A4A', fontFamily: 'system-ui, sans-serif' }}>
        <main style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: 24, textAlign: 'center' }}>
          <div>
            <h1 style={{ fontSize: 28, fontWeight: 800, marginBottom: 12 }}>Nešto nije u redu</h1>
            <p style={{ color: '#0B2A4A', marginBottom: 24 }}>
              Sajt trenutno ne može da se prikaže. Pozovite nas na{' '}
              <a href={`tel:${TELEFON}`} style={{ color: '#0B2A4A' }}>{TELEFON_PRIKAZ}</a>.
            </p>
            <button
              type="button"
              onClick={reset}
              style={{ background: '#FF6B4A', color: '#2A0B04', fontWeight: 700, border: 0, borderRadius: 99, padding: '14px 28px', fontSize: 16, cursor: 'pointer' }}
            >
              Pokušaj ponovo
            </button>
          </div>
        </main>
      </body>
    </html>
  )
}
