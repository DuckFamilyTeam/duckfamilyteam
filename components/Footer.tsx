'use client'

import Link from 'next/link'
import LinkNaVrh from '@/components/LinkNaVrh'
import { usePathname } from 'next/navigation'
import ContactForm from './ContactForm'
import MapEmbed from './MapEmbed'
import { openCookieSettings } from './CookieConsent'
import { trackEmailClick, trackPhoneClick, trackReviewClick } from '@/lib/analytics'
import { TELEFON, TELEFON_PRIKAZ, MEJL, ADRESA_PRIKAZ, RADNO_VREME_PRIKAZ, MAPA_URL } from '@/lib/firma'

const googleMapsUrl = MAPA_URL
const googleReviewUrl = 'https://g.page/r/CachkcwXzR6_EBM/review'

interface FooterProps {
  // Svaka podstranica je ranije imala sopstvenu CTA kutiju ("Pokrenite kampanju...",
  // "Želite sličan rezultat?"...) odmah iznad ovog bloka — dva poziva na akciju
  // zaredom (vizuelna provera, krug 4, stavka Hijerarhija). Sad postoji samo JEDAN
  // CTA blok po stranici: stranica prosledi svoju poruku ovamo, umesto da pravi
  // drugu kutiju. Bez prop-a ostaje generičan naslov za početnu i ostale stranice.
  ctaHeading?: string
  ctaDescription?: string
  // Kontejner završnog bloka i mape mora da prati kontejner GLAVNOG sadržaja
  // stranice koja poziva Footer — sadržaj nije iste širine na svim stranicama
  // (početna i blog lista koriste max-w-7xl, članci max-w-4xl, sve ostale
  // podstranice max-w-5xl). Podrazumevano max-w-5xl jer to koristi većina
  // podstranica; početna, blog lista i članci ga eksplicitno menjaju.
  // (vizuelna provera krug 8: max-w-5xl svuda je popravio podstranice ali
  // pokvario početnu i blog listu, gde je sadržaj širi.)
  containerClassName?: string
}

export default function Footer({
  ctaHeading,
  ctaDescription,
  containerClassName = 'max-w-5xl',
}: FooterProps = {}) {
  const godina = new Date().getFullYear()
  const pathname = usePathname()

  // Stranica /kontakt ima sopstvenu formu u glavnom sadržaju. Footer se
  // renderuje na svakoj stranici, pa su se tamo pojavljivale dve identične
  // forme jedna ispod druge — posetilac ne zna koja je „prava“, a i sam upit
  // deluje kao da se traži dvaput.
  //
  // Provera ide preko putanje, a ne preko propa, da se ne bi zaboravila kad se
  // jednog dana doda još neka stranica sa sopstvenom formom.
  const prikaziFormu = pathname !== '/kontakt'

  return (
    <footer
      id="kontakt"
      className="bg-ink-bg pt-20 pb-12 px-6 md:px-12 text-ink-text border-t border-ink-border"
    >
      {prikaziFormu && (
      <div className={`${containerClassName} mx-auto grid gap-12 md:gap-16 lg:grid-cols-2`}>
        {/* Left: Contact info. Razmak ispod naslova i opisa je dvostruko veći od razmaka
            naslov → opis (prag znanje/14 § 8 br. 9, nalaz #119 (c), P4-10 krug 2). */}
        <div className="space-y-12">
          <div className="space-y-3">
            {/* Naslov završnog bloka je namerno JEDAN korak ispod H1 stranice
                (clamp, ne text-6xl): zatvaranje ne sme da nadjača otvaranje,
                vizuelna provera krug 7, ispravka 1. Odnos prema najmanjem H1
                na sajtu (md:text-5xl = 48px) ostaje ≥ 1,3:1 na svim širinama. */}
            <h2 className="font-display font-medium text-[clamp(2rem,3.2vw,2.75rem)] leading-[1.15] tracking-tight text-balance">
              {ctaHeading ?? 'Recite nam šta vam treba'}
            </h2>
            <p className="text-ink-muted text-base md:text-lg max-w-md text-pretty">
              {ctaDescription ?? 'Pozovite ili pošaljite formu. Na poruku odgovaramo u roku od 24 sata.'}
            </p>
          </div>
          {/* Oznaka uz svoju vrednost (4 px), stavke međusobno 28 px, isto kao na
              /kontakt (vizuelna provera P3, nalaz 6: oznake su lebdele između dve
              vrednosti). */}
          <div className="space-y-7">
            <div>
            <p className="font-mono text-ink-muted text-xs uppercase tracking-widest mb-1">
              Direktna linija
            </p>
            <a
              href={`tel:${TELEFON}`}
              onClick={() => trackPhoneClick('futer')}
              // flex + min-h 44px umesto `block`: izmereno 32px na 390px.
              className="flex items-center min-h-[44px] -my-1.5 md:-my-0.5 font-display font-medium text-2xl md:text-4xl hover:text-wine-text transition tracking-tight"
            >
              {TELEFON_PRIKAZ}
            </a>
            </div>
            <div>
            <p className="font-mono text-ink-muted text-xs uppercase tracking-widest mb-1">Email</p>
            <a
              href={`mailto:${MEJL}`}
              onClick={() => trackEmailClick('futer')}
              // flex + min-h 44px umesto `block`: izmereno 28px na 390px.
              className="flex items-center min-h-[44px] -my-2 md:-my-1.5 text-lg md:text-2xl font-medium hover:text-wine-text transition break-all"
            >
              {MEJL}
            </a>
            </div>
            <div>
            <p className="font-mono text-ink-muted text-xs uppercase tracking-widest mb-1">
              Adresa
            </p>
            <p className="text-lg md:text-xl font-medium text-ink-text">
              {ADRESA_PRIKAZ}
            </p>
            {/* #109: kraći tekst prvog linka, da oba stanu u red i na 360 px; -mt-1 ih
                približava adresi (unutra najviše pola razmaka oko bloka). Meta ostaje 44 px. */}
            <div className="flex flex-wrap gap-x-6 gap-y-0 -mt-1">
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center min-h-[44px] gap-2 text-wine-text hover:text-ink-text transition font-medium text-sm"
              >
                Google mapa
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </a>
              <a
                href={googleReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={trackReviewClick}
                className="inline-flex items-center min-h-[44px] gap-2 text-wine-text hover:text-ink-text transition font-medium text-sm"
              >
                Ostavite recenziju
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </a>
            </div>
            {/* Radno vreme mora znak za znak da odgovara Google Business profilu
                (vrednost iz lib/firma.ts) — posetilac koji vidi jedno vreme na
                mapi a drugo na sajtu ne zna kad da pozove. Stoji ispod adresnog
                bloka, a ne između adrese i njenih linkova za mapu, da ti linkovi
                ne bi izgledali kao da pripadaju radnom vremenu. */}
            </div>
            <div>
            <p className="font-mono text-ink-muted text-xs uppercase tracking-widest mb-1">
              Radno vreme
            </p>
            <p className="text-lg md:text-xl font-medium text-ink-text">
              {RADNO_VREME_PRIKAZ}
            </p>
            </div>
          </div>
        </div>

        {/* Right: Contact form */}
          <div className="bg-ink-surface border border-ink-border p-8 md:p-14 rounded-2xl relative mt-8 lg:mt-0">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-wine text-ink-text px-6 py-2 rounded-full text-[10px] font-mono uppercase tracking-widest whitespace-nowrap">
              Ostavite poruku
            </div>
            <ContactForm />
          </div>
      </div>
      )}

      {/* Isti kontejner kao glavni sadržaj stranice (vidi containerClassName
          gore) — ranije je ovde bilo fiksno max-w-7xl ili max-w-5xl, pa je
          leva ivica skakala u odnosu na sadržaj na nekim stranicama
          (vizuelna provera krug 7 ispravka 2, krug 8 regresija). */}
      <div
        className={`${containerClassName} mx-auto rounded-2xl overflow-hidden border border-ink-border ${
          prikaziFormu ? 'mt-16' : ''
        }`}
      >
        <MapEmbed />
      </div>

      {/* Na 768 (md do lg) oba reda levo, jedan ispod drugog (vizuelna provera
          P3, nalaz 13); red tek od lg, kad sve staje u jednu liniju. */}
      <div className="max-w-7xl mx-auto mt-20 pt-10 border-t border-ink-border flex flex-col lg:flex-row justify-between items-center md:items-start lg:items-center gap-6 text-ink-muted text-xs font-mono uppercase tracking-widest text-center md:text-left">
        <p>© {godina} Nikola Stanković, Duck Family Team. Sva prava zadržana.</p>
        <div className="flex flex-wrap justify-center md:justify-start gap-x-8 gap-y-3">
          {/* Svih šest stavki donjeg reda je na 390px merilo 16px visine.
              `inline-flex items-center min-h-[44px]` im daje metu za dodir po
              WCAG 2.2, bez promene tipografije i rasporeda. */}
          <LinkNaVrh href="/" className="inline-flex items-center min-h-[44px] hover:text-ink-text transition">
            Početna
          </LinkNaVrh>
          <LinkNaVrh href="/blog" className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] -mx-[6.4px] hover:text-ink-text transition">
            Blog
          </LinkNaVrh>
          <LinkNaVrh
            href="/politika-privatnosti"
            className="inline-flex items-center min-h-[44px] hover:text-ink-text transition"
          >
            Privatnost
          </LinkNaVrh>
          <LinkNaVrh
            href="/politika-kolacica"
            className="inline-flex items-center min-h-[44px] hover:text-ink-text transition"
          >
            Kolačići
          </LinkNaVrh>
          <button
            type="button"
            onClick={openCookieSettings}
            className="inline-flex items-center min-h-[44px] uppercase tracking-widest hover:text-ink-text transition"
          >
            Podešavanja kolačića
          </button>
          <a
            href="https://www.instagram.com/duckfamilyteam/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center min-h-[44px] hover:text-ink-text transition"
          >
            Instagram
          </a>
        </div>
      </div>
    </footer>
  )
}
