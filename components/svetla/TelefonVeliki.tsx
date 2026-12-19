'use client'

import { trackPhoneClick } from '@/lib/analytics'
import { TELEFON, TELEFON_PRIKAZ } from '@/lib/firma'

/** Broj telefona preko cele širine, sa merenjem klika. */
export default function TelefonVeliki({ location }: { location: string }) {
  return (
    <a className="kt-tel" href={`tel:${TELEFON}`} onClick={() => trackPhoneClick(location)}>
      {TELEFON_PRIKAZ}
    </a>
  )
}
