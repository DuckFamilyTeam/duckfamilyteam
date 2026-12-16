'use client'

import { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import LinkNaVrh from '@/components/LinkNaVrh'
import { trackPhoneClick } from '@/lib/analytics'
import { TELEFON, TELEFON_PRIKAZ } from '@/lib/firma'

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const pathname = usePathname()
  const servicesRef = useRef<HTMLDivElement>(null)
  const servicesButtonRef = useRef<HTMLButtonElement>(null)
  const hamburgerRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  // Otvoren mobilni meni (provera interakcija 12c, provera 8 i 2.4.11):
  // - Escape ga zatvara, a fokus se vraća na dugme koje ga je otvorilo;
  // - ostatak stranice je `inert` dok je meni otvoren, pa Tab ne izlazi iza
  //   panela menija (fokus na elementu koji je potpuno ispod menija).
  useEffect(() => {
    if (!mobileOpen) return

    const pozadina = Array.from(
      document.querySelectorAll<HTMLElement>('main, footer, [data-sticky-cta]'),
    )
    pozadina.forEach((el) => el.setAttribute('inert', ''))

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setMobileOpen(false)
        hamburgerRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      pozadina.forEach((el) => el.removeAttribute('inert'))
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [mobileOpen])

  // Dropdown se zatvara na Escape i na klik izvan njega — bez ovoga je na
  // tabletima u desktop rasporedu ostajao otvoren bez načina da se zatvori.
  useEffect(() => {
    if (!servicesOpen) return

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        // Fokus se vraća na okidač samo ako je bio u meniju; inače bi pao na body.
        const bioUnutra = servicesRef.current?.contains(document.activeElement)
        setServicesOpen(false)
        if (bioUnutra) servicesButtonRef.current?.focus()
      }
    }
    function onPointerDown(e: PointerEvent) {
      if (!servicesRef.current?.contains(e.target as Node)) setServicesOpen(false)
    }

    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [servicesOpen])

  // Zatvori sve pri promeni rute.
  useEffect(() => {
    setMobileOpen(false)
    setServicesOpen(false)
  }, [pathname])

  const closeMobile = () => setMobileOpen(false)

  const serviceLinks = [
    { label: 'Google Ads kampanje', href: '/usluge/google-ads' },
    { label: 'Izrada sajtova', href: '/usluge/izrada-sajtova' },
    { label: 'Google Business profil', href: '/usluge/google-business-profil' },
  ]

  const navLinks = [
    { label: 'Blog', href: '/blog' },
    { label: 'Rezultati', href: '/rezultati' },
    { label: 'Cene', href: '/cene' },
    { label: 'O nama', href: '/o-nama' },
    { label: 'Kontakt', href: '/kontakt' },
  ]

  return (
    // Traka je providnija na vrhu strane, a zgusne se čim se krene sa skrolom —
    // `data-stuck` postavlja MotionRuntime iz iste rAF petlje kao i sve ostalo,
    // pa ovde nema još jednog scroll listenera.
    <header
      data-header
      data-stuck="false"
      className="fixed w-full top-0 z-[100] bg-ink-bg/70 data-[stuck=true]:bg-ink-bg/95 backdrop-blur-xl border-b border-transparent data-[stuck=true]:border-ink-border"
    >
      {/* Preskoči na sadržaj — vidljiv tek kad dobije fokus. */}
      <a
        href="#glavni-sadrzaj"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-[200] focus:bg-wine focus:text-ink-text focus:px-5 focus:py-3 focus:rounded-xl focus:text-sm focus:font-medium"
      >
        Preskoči na sadržaj
      </a>

      <nav className="max-w-7xl mx-auto px-4 md:px-6 py-3">
        <div className="flex justify-between items-center">
          {/* min-h 44px: logo-link je merio 40px visine na 390px. Traka ne
              raste, jer je hamburger pored njega već 44px. */}
          <LinkNaVrh
            href="/"
            className="flex items-center gap-3 flex-shrink-0 group min-h-[44px]"
            onClick={closeMobile}
          >
            <span className="bg-ink-text rounded-xl p-1 flex-shrink-0 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105">
              <Image
                src="/img/logo-za-nasu-agenciju.png"
                alt="Duck Family Team logo"
                width={40}
                height={40}
                className="h-8 w-8 md:h-9 md:w-9"
                priority
              />
            </span>
            <span className="font-display font-medium text-lg md:text-xl text-ink-text tracking-tight whitespace-nowrap">
              Duck<span className="text-wine-text">Family</span>Team
            </span>
          </LinkNaVrh>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-8">
            <div
              className="relative"
              ref={servicesRef}
              data-dd={servicesOpen ? 'open' : 'closed'}
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
              // Tab koji izađe iz menija ga zatvara (inače ostaje otvoren iza fokusa).
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setServicesOpen(false)
              }}
            >
              <button
                ref={servicesButtonRef}
                type="button"
                onClick={() => setServicesOpen((v) => !v)}
                aria-expanded={servicesOpen}
                aria-haspopup="true"
                aria-controls="usluge-meni"
                className={`flex items-center gap-1 text-sm font-sans font-medium whitespace-nowrap transition-colors duration-200 ${
                  pathname.startsWith('/usluge')
                    ? 'text-ink-text'
                    : 'text-ink-muted hover:text-ink-text'
                }`}
              >
                Usluge
                <svg className="chev" width="10" height="6" viewBox="0 0 10 6" fill="none" aria-hidden="true">
                  <path
                    d="M1 1L5 5L9 1"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              {/* Panel se više ne uklanja iz DOM-a preko `hidden`, jer bi to
                  ubilo izlaznu animaciju. Umesto toga ide `visibility: hidden`
                  sa zakašnjenjem (globals.css), pa ni fokus ne može da uđe u
                  zatvoren meni. */}
              <div id="usluge-meni" className="absolute left-0 top-full pt-3">
                <div className="dd-panel bg-ink-surface border border-ink-border rounded-xl p-2 min-w-[240px] shadow-lg">
                  {serviceLinks.map((service) => (
                    <LinkNaVrh
                      key={service.href}
                      href={service.href}
                      onClick={() => setServicesOpen(false)}
                      tabIndex={servicesOpen ? undefined : -1}
                      className="block px-3 py-2.5 rounded-lg text-sm text-ink-muted hover:text-ink-text hover:bg-ink-surface-hover whitespace-nowrap"
                    >
                      {service.label}
                    </LinkNaVrh>
                  ))}
                </div>
              </div>
            </div>
            {navLinks.map((link) => (
              <LinkNaVrh
                key={link.label}
                href={link.href}
                className={`nav-underline text-sm font-sans font-medium whitespace-nowrap transition-colors duration-200 ${
                  pathname.startsWith(link.href) && link.href !== '/'
                    ? 'text-ink-text'
                    : 'text-ink-muted hover:text-ink-text'
                }`}
              >
                {link.label}
              </LinkNaVrh>
            ))}
            <a
              href={`tel:${TELEFON}`}
              onClick={() => trackPhoneClick('navbar_desktop')}
              // Bez data-magnetic (vizuelna provera): dugme je usko i blizu ivice
              // ekrana, pa je pomeraj mogao da ga odvuče ispod kursora i promaši klik.
              className="btn-fx inline-flex items-center gap-2 bg-wine hover:bg-wine-bright text-ink-text px-6 py-3 rounded-full text-sm font-sans font-semibold whitespace-nowrap"
            >
              <span>Pozovite nas</span>
            </a>
          </div>

          {/* Hamburger */}
          <button
            ref={hamburgerRef}
            onClick={() => setMobileOpen((v) => !v)}
            // min-h/min-w 44px: izmereno 26px visine na 390px, ispod WCAG 2.2
            // mete za dodir. Trake ostaju iste, samo dobijaju okvir oko sebe.
            className="lg:hidden text-2xl text-ink-text p-1 flex-shrink-0 rounded min-h-[44px] min-w-[44px] flex flex-col items-center justify-center"
            aria-label={mobileOpen ? 'Zatvori meni' : 'Otvori meni'}
            aria-expanded={mobileOpen}
            aria-controls="mobilni-meni"
          >
            {/* 200ms i samo `transform` — `transition-all duration-300` je i
                sporije nego što ikonica sme da bude, i animira svojstva koja se
                uopšte ne menjaju. */}
            <span
              className="block w-6 h-0.5 bg-ink-text mb-1.5 transition-transform duration-200 ease-out"
              style={mobileOpen ? { transform: 'rotate(45deg) translate(3px, 8px)' } : {}}
            />
            <span
              className="block w-6 h-0.5 bg-ink-text mb-1.5 transition-opacity duration-200 ease-out"
              style={mobileOpen ? { opacity: 0 } : {}}
            />
            <span
              className="block w-6 h-0.5 bg-ink-text transition-transform duration-200 ease-out"
              style={mobileOpen ? { transform: 'rotate(-45deg) translate(3px, -8px)' } : {}}
            />
          </button>
        </div>

        {/* Mobile menu — `hidden` kad je zatvoren, da linkovi ne ostanu u tab
            redosledu. Ranije ih je skrivao samo maxHeight, pa je korisnik
            tastature prolazio kroz devet nevidljivih linkova na svakoj stranici. */}
        <div
          id="mobilni-meni"
          hidden={!mobileOpen}
          className="lg:hidden overflow-y-auto"
          style={{ maxHeight: '90vh' }}
        >
          <div className="flex flex-col gap-1 mt-4 pb-4">
            <div className="font-mono text-xs uppercase tracking-widest text-ink-muted pt-2 pb-1">
              Usluge
            </div>
            {serviceLinks.map((service) => (
              <LinkNaVrh
                key={service.href}
                href={service.href}
                onClick={closeMobile}
                className="text-lg font-sans font-medium text-ink-muted border-b border-ink-border py-3 hover:text-ink-text transition-colors"
              >
                {service.label}
              </LinkNaVrh>
            ))}
            {navLinks.map((link) => (
              <LinkNaVrh
                key={link.label}
                href={link.href}
                onClick={closeMobile}
                className="text-lg font-sans font-medium text-ink-muted border-b border-ink-border py-3 hover:text-ink-text transition-colors"
              >
                {link.label}
              </LinkNaVrh>
            ))}
            <a
              href={`tel:${TELEFON}`}
              onClick={() => {
                trackPhoneClick('navbar_mobilni')
                closeMobile()
              }}
              className="press inline-flex items-center justify-center bg-wine hover:bg-wine-bright text-ink-text px-6 py-5 rounded-2xl text-center text-base font-sans font-semibold mt-4 transition-colors"
            >
              Pozovite nas: {TELEFON_PRIKAZ}
            </a>
          </div>
        </div>
      </nav>
    </header>
  )
}
