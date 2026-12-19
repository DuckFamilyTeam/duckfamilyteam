'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import LinkNaVrh from '@/components/LinkNaVrh'
import { trackPhoneClick } from '@/lib/analytics'
import { TELEFON, TELEFON_PRIKAZ } from '@/lib/firma'

const usluge = [
  { label: 'Google Ads kampanje', href: '/usluge/google-ads' },
  { label: 'Google Business profil', href: '/usluge/google-business-profil' },
  { label: 'Izrada sajtova', href: '/usluge/izrada-sajtova' },
]
const stranice = [
  { label: 'Rezultati', href: '/rezultati' },
  { label: 'Cene', href: '/cene' },
  { label: 'Blog', href: '/blog' },
  { label: 'O nama', href: '/o-nama' },
  { label: 'Kontakt', href: '/kontakt' },
]

/**
 * Zaglavlje novog izgleda: tri bele pilule preko zuma, a ispod zuma jedna bela traka, da
 * tekst stranice ne prolazi između pilula (`data-traka` upisuje ZumKamera). Na ostalim
 * stranicama je traka odmah puna.
 */
export default function Zaglavlje({ prekoZuma = false }: { prekoZuma?: boolean }) {
  const [otvoren, setOtvoren] = useState(false)
  const [uslugeOtvorene, setUslugeOtvorene] = useState(false)
  const pathname = usePathname()
  const uslugeRef = useRef<HTMLDivElement>(null)
  const uslugeDugme = useRef<HTMLButtonElement>(null)
  const dugme = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    setOtvoren(false)
    setUslugeOtvorene(false)
  }, [pathname])

  useEffect(() => {
    if (!otvoren) return
    document.body.style.overflow = 'hidden'
    const pozadina = Array.from(document.querySelectorAll<HTMLElement>('main, footer'))
    pozadina.forEach((el) => el.setAttribute('inert', ''))
    const naTaster = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOtvoren(false)
      dugme.current?.focus()
    }
    // Meni postoji samo ispod 1100 px; okretanje tableta ga zatvara.
    const mq = window.matchMedia('(min-width: 1100px)')
    const naSirinu = () => mq.matches && setOtvoren(false)
    document.addEventListener('keydown', naTaster)
    mq.addEventListener('change', naSirinu)
    return () => {
      document.body.style.overflow = ''
      pozadina.forEach((el) => el.removeAttribute('inert'))
      document.removeEventListener('keydown', naTaster)
      mq.removeEventListener('change', naSirinu)
    }
  }, [otvoren])

  useEffect(() => {
    if (!uslugeOtvorene) return
    const naTaster = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      const unutra = uslugeRef.current?.contains(document.activeElement)
      setUslugeOtvorene(false)
      if (unutra) uslugeDugme.current?.focus()
    }
    const naDodir = (e: PointerEvent) => {
      if (!uslugeRef.current?.contains(e.target as Node)) setUslugeOtvorene(false)
    }
    document.addEventListener('keydown', naTaster)
    document.addEventListener('pointerdown', naDodir)
    return () => {
      document.removeEventListener('keydown', naTaster)
      document.removeEventListener('pointerdown', naDodir)
    }
  }, [uslugeOtvorene])

  const aktivna = (href: string) => (pathname.startsWith(href) ? ('page' as const) : undefined)

  return (
    <header className="zg" data-zaglavlje data-traka={prekoZuma ? 'ne' : 'da'}>
      <a href="#glavni-sadrzaj" className="zg-preskoci">
        Preskoči na sadržaj
      </a>
      <div className="zg-red">
        <LinkNaVrh href="/" className="zg-logo" aria-label="DuckFamilyTeam, početna" onClick={() => setOtvoren(false)}>
          <Image src="/img/logo-za-nasu-agenciju.webp" alt="" width={50} height={50} priority />
          <span>
            DuckFamily<i>Team</i>
          </span>
        </LinkNaVrh>

        <nav className="zg-meni" aria-label="Glavni meni">
          <div
            ref={uslugeRef}
            className="zg-usluge"
            data-otvoren={uslugeOtvorene ? 'da' : 'ne'}
            onPointerEnter={(e) => e.pointerType === 'mouse' && setUslugeOtvorene(true)}
            onPointerLeave={(e) => e.pointerType === 'mouse' && setUslugeOtvorene(false)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setUslugeOtvorene(false)
            }}
          >
            <button
              ref={uslugeDugme}
              type="button"
              aria-expanded={uslugeOtvorene}
              aria-controls="zg-usluge"
              onClick={() => setUslugeOtvorene((v) => !v)}
            >
              Usluge
              <svg width="10" height="6" viewBox="0 0 10 6" fill="none" aria-hidden="true">
                <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <div id="zg-usluge" className="zg-panel">
              <div>
                {usluge.map((s) => (
                  <LinkNaVrh key={s.href} href={s.href}>
                    {s.label}
                  </LinkNaVrh>
                ))}
              </div>
            </div>
          </div>
          {stranice.map((s) => (
            <LinkNaVrh key={s.href} href={s.href} aria-current={aktivna(s.href)}>
              {s.label}
            </LinkNaVrh>
          ))}
        </nav>

        <div className="zg-desno">
          <a className="z-dugme zg-poziv" href={`tel:${TELEFON}`} onClick={() => trackPhoneClick('navbar')}>
            Pozovite<span className="zg-nas">&nbsp;nas</span>
          </a>
          <button
            ref={dugme}
            type="button"
            className="zg-dugme"
            aria-label={otvoren ? 'Zatvori meni' : 'Otvori meni'}
            aria-expanded={otvoren}
            aria-controls="zg-mobilni"
            onClick={() => setOtvoren((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      <nav id="zg-mobilni" className="zg-mobilni" aria-label="Meni" hidden={!otvoren}>
        {[...usluge, ...stranice].map((s) => (
          <LinkNaVrh key={s.href} href={s.href} aria-current={aktivna(s.href)} onClick={() => setOtvoren(false)}>
            {s.label}
          </LinkNaVrh>
        ))}
        <a
          className="z-dugme"
          href={`tel:${TELEFON}`}
          onClick={() => {
            trackPhoneClick('navbar_mobilni')
            setOtvoren(false)
          }}
        >
          {TELEFON_PRIKAZ}
        </a>
      </nav>
    </header>
  )
}
