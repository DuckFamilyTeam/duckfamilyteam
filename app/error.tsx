'use client'

import Link from 'next/link'
import { TELEFON, TELEFON_PRIKAZ } from '@/lib/firma'

/**
 * Greška pri renderovanju stranice. Posetilac nikad ne vidi tehničku poruku ni
 * stack trace, samo objašnjenje i put nazad (skills/10, „Greške i logovanje“).
 * Navbar i futer su u stranicama, ne u layoutu, pa ih ovde nema.
 */
export default function Greska({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main
      id="glavni-sadrzaj"
      className="b-pesak min-h-screen flex items-center justify-center px-6"
    >
      <div className="text-center max-w-md">
        <h1 className="text-5xl mb-4">Nešto nije u redu</h1>
        <p className="mb-8">
          Stranica trenutno ne može da se prikaže. Pokušajte ponovo ili nas pozovite na{' '}
          <a href={`tel:${TELEFON}`} className="font-bold whitespace-nowrap underline underline-offset-4">
            {TELEFON_PRIKAZ}
          </a>
          .
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            type="button"
            onClick={reset}
            className="z-dugme"
          >
            Pokušaj ponovo
          </button>
          <Link
            href="/"
            className="z-linija"
          >
            Nazad na početnu
          </Link>
        </div>
      </div>
    </main>
  )
}
