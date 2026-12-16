'use client'

import type { ComponentProps } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

type Props = Omit<ComponentProps<typeof Link>, 'href'> & { href: string }

/**
 * Link koji radi i kad je posetilac već na stranici na koju vodi.
 *
 * Običan `Link` ka istoj adresi ne pomera stranicu, pa klik na logo sa dna početne
 * ili na „Cene“ sa dna cenovnika nije radio ništa (prijavio vlasnik, 2026-12-16).
 * Koriste ga logo, glavni meni i donji red podnožja. Brzina skrola dolazi iz
 * `scroll-behavior` u globals.css: glatko, a trenutno uz `prefers-reduced-motion`.
 */
export default function LinkNaVrh({ href, onClick, ...ostalo }: Props) {
  const pathname = usePathname()

  return (
    <Link
      {...ostalo}
      href={href}
      onClick={(e) => {
        onClick?.(e)
        // Ctrl, Cmd i Shift otvaraju novi tab ili prozor, tada ova strana stoji.
        if (pathname !== href || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return
        // Sledeći frejm: do tada se otvoren mobilni meni zatvori i vrati skrol stranici.
        requestAnimationFrame(() => window.scrollTo({ top: 0 }))
      }}
    />
  )
}
