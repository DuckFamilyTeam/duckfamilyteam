'use client'

import { useState } from 'react'
import { NAZIV, ADRESA_PRIKAZ, MAPA_CID, MAPA_URL } from '@/lib/firma'

// Mapa se traži preko `cid` profila, ne tekstualnim upitom po nazivu: upit je
// nosio stari naziv („... - Online Marketing“), a `cid` uvek pokazuje tačno ovaj
// profil. Provereno 2026-11-27 (curl): adresa sa `cid` i `output=embed` jednim
// skokom 301 vodi na `google.com/maps/embed?...`, koji odgovara 200 bez
// X-Frame-Options i nosi naziv i adresu profila. API ključ nije potreban.
const mapEmbedSrc = `https://www.google.com/maps?cid=${MAPA_CID}&output=embed`

/**
 * Google mapa se učitava tek na klik.
 *
 * Ranije se iframe učitavao na svakoj od 16 stranica, pre bilo kakvog pristanka
 * na kolačiće — što je slalo IP posetioca Google-u i postavljalo Google kolačiće
 * uprkos baneru na istoj stranici. Uz to je svaki dolazak do dna stranice
 * povlačio ceo Maps stack.
 */
export default function MapEmbed() {
  const [loaded, setLoaded] = useState(false)

  if (loaded) {
    return (
      <iframe
        src={mapEmbedSrc}
        width="100%"
        height="320"
        style={{ border: 0 }}
        loading="lazy"
        // Bez `sandbox` atributa, namerno: Google mapa u sandbox-u bez dozvole za
        // sopstveni origin ne učitava pločice (testirano 2026-09-27), a ta dozvola
        // uz dozvolu za skripte obara bezbednosnu proveru agencije. Rizik je ograničen drugačije: okvir
        // je sa drugog origin-a (google.com), CSP `frame-src` dozvoljava samo
        // google.com, a mapa se učitava tek na klik.
        referrerPolicy="strict-origin-when-cross-origin"
        title={`${NAZIV} na Google mapi`}
        className="grayscale-[40%] block"
      />
    )
  }

  return (
    <div className="min-h-[200px] md:min-h-[240px] py-8 bg-ink-surface flex flex-col items-center justify-center text-center gap-4 px-6">
      <p className="text-ink-text font-medium">{ADRESA_PRIKAZ}</p>
      <p className="text-ink-muted text-xs max-w-sm leading-relaxed">
        Mapu učitava Google. Klikom prihvatate da se vaša IP adresa prosledi Google-u i da Google
        postavi svoje kolačiće.
      </p>
      <button
        type="button"
        onClick={() => setLoaded(true)}
        className="bg-wine hover:bg-wine-bright text-ink-text px-6 py-3 rounded-xl text-sm font-medium transition-colors"
      >
        Prikaži mapu
      </button>
      <a
        href={MAPA_URL}
        target="_blank"
        rel="noopener noreferrer"
        // min-h 44px (izmereno 16px): meta za dodir, bez promene tipografije.
        className="inline-flex items-center min-h-[44px] text-wine-text hover:text-ink-text transition text-xs underline underline-offset-2"
      >
        Ili otvorite mapu u novom tabu
      </a>
    </div>
  )
}
