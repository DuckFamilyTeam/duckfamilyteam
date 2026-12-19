'use client'

import { openCookieSettings } from './CookieConsent'

/** Otvara baner sa izborom o kolačićima iz bilo kog dela sajta. */
export default function CookieSettingsButton() {
  return (
    <button
      type="button"
      onClick={openCookieSettings}
      className="z-dugme"
    >
      Promeni izbor o kolačićima
    </button>
  )
}
