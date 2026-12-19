'use client'

import { useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'

/**
 * Skrol pri prelasku na drugu stranicu.
 *
 * Next ume da vrati poziciju koju je ista putanja imala pri prethodnoj poseti u sesiji
 * (klik na „O nama“ vodio je na dno strane). Zato svaki klik ide na vrh, a dugme
 * nazad/napred zadržava staru poziciju. Link sa sidrom na drugoj ruti se ne dira.
 *
 * Do 2026-12-19 ovde su bili i ulazi sekcija, brojači, paralaksa i magnetna dugmad
 * tamne teme. U novom izgledu pokret uz skrol je čist CSS (izgled.css), a zum ima
 * svoju petlju (components/zum/ZumKamera.tsx).
 */
export default function MotionRuntime() {
  const pathname = usePathname()
  const nazadNapred = useRef(false)

  // Poseban efekat: `popstate` stiže pre nego što `usePathname()` prijavi novu putanju.
  useEffect(() => {
    const naPop = () => {
      nazadNapred.current = true
    }
    window.addEventListener('popstate', naPop)
    return () => window.removeEventListener('popstate', naPop)
  }, [])

  useEffect(() => {
    if (nazadNapred.current) nazadNapred.current = false
    else if (!window.location.hash) window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname])

  return null
}
