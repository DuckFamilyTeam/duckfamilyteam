'use client'

import type { ReactNode } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

/**
 * Link ka početnoj koji radi i kad je posetilac već na njoj.
 *
 * Običan `Link` ka istoj adresi ne pomera stranicu, pa klik na logo sa dna početne
 * nije radio ništa (prijavio vlasnik, 2026-12-16). Brzina skrola dolazi iz
 * `scroll-behavior` u globals.css: glatko, a trenutno uz `prefers-reduced-motion`.
 */
export default function LinkPocetna({
  className,
  onClick,
  children,
}: {
  className?: string
  onClick?: () => void
  children: ReactNode
}) {
  const pathname = usePathname()

  return (
    <Link
      href="/"
      className={className}
      onClick={(e) => {
        onClick?.()
        // Ctrl, Cmd i Shift otvaraju novi tab ili prozor, tada ova strana stoji.
        if (pathname !== '/' || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return
        // Sledeći frejm: do tada se otvoren mobilni meni zatvori i vrati skrol stranici.
        requestAnimationFrame(() => window.scrollTo({ top: 0 }))
      }}
    >
      {children}
    </Link>
  )
}
