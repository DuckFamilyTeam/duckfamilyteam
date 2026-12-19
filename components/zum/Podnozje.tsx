'use client'

import Image from 'next/image'
import { usePathname } from 'next/navigation'
import ContactForm from '@/components/ContactForm'
import LinkNaVrh from '@/components/LinkNaVrh'
import MapEmbed from '@/components/MapEmbed'
import { openCookieSettings } from '@/components/CookieConsent'
import TelefonVeliki from '@/components/svetla/TelefonVeliki'
import { trackEmailClick, trackReviewClick } from '@/lib/analytics'
import { ADRESA_PRIKAZ, MAPA_URL, MEJL, RADNO_VREME_PRIKAZ } from '@/lib/firma'

const recenzijaUrl = 'https://g.page/r/CachkcwXzR6_EBM/review'

function Dno() {
  return (
    <div className="kt-dno">
      <p>© {new Date().getFullYear()} Nikola Stanković, Duck Family Team. Sva prava zadržana.</p>
      <nav aria-label="Podnožje">
        <LinkNaVrh href="/">Početna</LinkNaVrh>
        <LinkNaVrh href="/blog">Blog</LinkNaVrh>
        <LinkNaVrh href="/politika-privatnosti">Privatnost</LinkNaVrh>
        <LinkNaVrh href="/politika-kolacica">Kolačići</LinkNaVrh>
        <button type="button" onClick={openCookieSettings}>
          Podešavanja kolačića
        </button>
        <a href="https://www.instagram.com/duckfamilyteam/" target="_blank" rel="noopener noreferrer">
          Instagram
        </a>
      </nav>
    </div>
  )
}

/**
 * Završni blok i podnožje. Stranica može da prosledi svoj naslov i opis; jedan poziv na
 * akciju po stranici. /kontakt ima formu u glavnom sadržaju, pa tamo ostaju samo mapa i
 * donji red.
 */
export default function Podnozje({
  naslov = 'Petnaest minuta, besplatno.',
  opis = 'Pozovite ili pošaljite formu. Na poruku odgovaramo u roku od 24 sata.',
}: {
  naslov?: string
  opis?: string
} = {}) {
  const pathname = usePathname()
  if (pathname === '/kontakt') {
    return (
      <footer className="traka tk-kontakt kt-kratko">
        <div className="kt-mapa">
          <MapEmbed />
        </div>
        <Dno />
      </footer>
    )
  }

  return (
    <footer className="traka tk-kontakt" id="kontakt">
      <div className="kt-vrh">
        <h2 className="raste">{naslov}</h2>
        <Image src="/img/logo-za-nasu-agenciju.webp" alt="" width={290} height={290} sizes="(max-width: 820px) 110px, 240px" />
      </div>
      <TelefonVeliki location="futer" />

      <div className="kt-red">
        <div className="kt-podaci">
          <p className="kt-uvod">{opis}</p>
          <dl>
            <div>
              <dt>Mejl</dt>
              <dd>
                <a href={`mailto:${MEJL}`} onClick={() => trackEmailClick('futer')}>
                  {MEJL}
                </a>
              </dd>
            </div>
            <div>
              <dt>Adresa</dt>
              <dd>{ADRESA_PRIKAZ}</dd>
            </div>
            <div>
              <dt>Radno vreme</dt>
              <dd>{RADNO_VREME_PRIKAZ}</dd>
            </div>
          </dl>
          <p className="kt-linkovi">
            <a href={MAPA_URL} target="_blank" rel="noopener noreferrer">
              Google mapa
            </a>
            <a href={recenzijaUrl} target="_blank" rel="noopener noreferrer" onClick={trackReviewClick}>
              Ostavite recenziju
            </a>
          </p>
        </div>
        <div className="kt-forma">
          <h3>Recite nam šta vam treba</h3>
          <ContactForm />
        </div>
        {/* Na telefonu forma ide pre mape; na širem ekranu mapa stoji ispod podataka. */}
        <div className="kt-mapa">
          <MapEmbed />
        </div>
      </div>

      <Dno />
    </footer>
  )
}
