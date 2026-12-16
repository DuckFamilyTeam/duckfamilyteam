'use client'

import { Suspense, useCallback, useEffect, useId, useState } from 'react'
import Link from 'next/link'
import { usePathname, useSearchParams } from 'next/navigation'
import { TELEFON, TELEFON_PRIKAZ } from '@/lib/firma'
import { proveriKontakt } from '@/lib/validacijaKlijent'
import { trackLead } from '@/lib/analytics'
import { jeIzborId, nazivIzbora, type IzborId } from '@/lib/cenaPodaci'
import Turnstile, { turnstileUkljucen } from '@/components/Turnstile'

type Status = 'idle' | 'sending' | 'success' | 'error'

// text-base (16px) na telefonu: iOS Safari uvećava (zumira) stranu kad je font
// polja manji od 16px pri fokusu. Na desktopu ostaje text-sm, gde to ne smeta.
const fieldClass =
  'w-full p-4 md:p-5 bg-ink-bg border border-ink-border-strong rounded-xl outline-none focus:ring-2 focus:ring-wine-text focus:border-wine-text aria-[invalid=true]:border-wine-text aria-[invalid=true]:border-2 text-ink-text placeholder:text-ink-muted text-base md:text-sm transition-colors'

// #117: oznaka bliža svom polju nego prethodnom (unutra najviše pola razmaka oko polja, mereno po slovima).
const labelClass = 'block font-mono text-[11px] uppercase tracking-widest text-ink-muted mb-1'

/**
 * Čita `?paket=` iz adrese (dugmad u cenovniku, `linkZaFormu`). Odvojena je i u
 * `Suspense`, jer bi `useSearchParams` u samoj formi izbacio formu iz statičkog HTML-a.
 */
function IzborIzAdrese({ onIzbor }: { onIzbor: (izbor: IzborId | null) => void }) {
  const vrednost = useSearchParams().get('paket')
  useEffect(() => {
    onIzbor(jeIzborId(vrednost) ? vrednost : null)
  }, [vrednost, onIzbor])
  return null
}

export default function ContactForm() {
  // Id-jevi su ranije bili hardkodovani (id('ime'), id('telefon')…).
  // Dok je forma bila jedna po stranici to je prolazilo, ali footer je takođe
  // renderuje — pa su na /kontakt postojale dve forme sa istim id-jevima.
  // Posledica nije bila samo nevalidan HTML: klik na labelu u donjoj formi
  // fokusirao je polje u gornjoj, jer `htmlFor` uvek pogađa prvi id u dokumentu.
  // `useId` daje svakoj instanci sopstveni prefiks, pa se to više ne može desiti.
  const uid = useId()
  const id = (polje: string) => `${uid}-${polje}`
  const [status, setStatus] = useState<Status>('idle')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [formError, setFormError] = useState('')
  const pathname = usePathname()
  // Šta je posetilac izabrao u cenovniku; `null` kad je došao bez izbora.
  const [izbor, setIzbor] = useState<IzborId | null>(null)
  const primiIzbor = useCallback((v: IzborId | null) => setIzbor(v), [])
  // Trenutak prikaza forme — ruta odbacuje slanje brže od ljudskog (vidi validation.ts).
  const [prikazanaU] = useState(() => Date.now())
  // Turnstile token (prazan dok provera traje ili ako je isključena) i signal za nov token posle slanja.
  const [turnstileToken, setTurnstileToken] = useState('')
  const [turnstileReset, setTurnstileReset] = useState(0)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = {
      name: (form.elements.namedItem('name') as HTMLInputElement)?.value ?? '',
      phone: (form.elements.namedItem('phone') as HTMLInputElement)?.value ?? '',
      website: (form.elements.namedItem('website') as HTMLInputElement)?.value ?? '',
      message: (form.elements.namedItem('message') as HTMLTextAreaElement)?.value ?? '',
      company: (form.elements.namedItem('company') as HTMLInputElement)?.value ?? '',
      source: pathname,
      paket: izbor ?? '',
      elapsed: Date.now() - prikazanaU,
      turnstileToken,
    }

    // Brza provera u browseru; merodavna je Zod schema na serveru (vidi lib/validacijaKlijent.ts).
    const parsed = proveriKontakt(data)
    if (!parsed.success) {
      const fieldErrors = parsed.errors
      setErrors(fieldErrors)
      setFormError('')
      setStatus('error')
      // Fokus na prvo polje sa greškom, da korisnik tastature ne traži gde je pukla forma.
      const firstInvalid = Object.keys(fieldErrors)[0]
      if (firstInvalid) {
        const el = form.elements.namedItem(firstInvalid)
        if (el instanceof HTMLElement) el.focus()
      }
      return
    }

    if (turnstileUkljucen && !turnstileToken) {
      setFormError(
        `Automatska provera još traje. Sačekajte sekundu i pošaljite ponovo, ili nas pozovite na ${TELEFON_PRIKAZ}.`,
      )
      setStatus('error')
      return
    }

    setErrors({})
    setFormError('')
    setStatus('sending')

    try {
      const res = await fetch('/api/kontakt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed.data),
      })
      const json = await res.json()

      if (res.ok && json.ok) {
        trackLead('kontakt_forma', { form_page: pathname, paket: izbor ?? undefined })
        form.reset()
        setStatus('success')
      } else {
        setErrors(json.errors ?? {})
        setFormError(json.errors?.form ?? 'Slanje nije uspelo. Pokušajte ponovo.')
        setStatus('error')
      }
    } catch {
      setFormError('Došlo je do greške. Pozovite nas ili pokušajte ponovo.')
      setStatus('error')
    } finally {
      // Token važi za jedno slanje.
      setTurnstileReset((n) => n + 1)
    }
  }

  if (status === 'success') {
    return (
      <div className="py-16 text-center space-y-4" role="status" aria-live="polite">
        <p className="font-display font-medium text-3xl text-wine-text">Poruka poslata!</p>
        <p className="text-ink-muted text-sm">Hvala na poverenju. Javljamo se u roku od 24 sata.</p>
        <p className="text-ink-muted text-sm">
          Ako vam se žuri, pozovite{' '}
          <a href={`tel:${TELEFON}`} className="whitespace-nowrap text-wine-text hover:text-ink-text transition">
            {TELEFON_PRIKAZ}
          </a>
          .
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="relative space-y-5 md:space-y-6">
      <Suspense fallback={null}>
        <IzborIzAdrese onIzbor={primiIzbor} />
      </Suspense>
      {izbor && (
        <div className="flex items-center justify-between gap-3 rounded-xl border border-wine bg-wine/15 py-2 pl-4 pr-2">
          <p role="status">
            <span className="block font-mono text-[11px] uppercase tracking-widest text-wine-text">Izabrali ste</span>
            <span className="font-medium">{nazivIzbora(izbor)}</span>
          </p>
          <button
            type="button"
            onClick={() => setIzbor(null)}
            aria-label={`Ukloni izbor: ${nazivIzbora(izbor)}`}
            className="press grid h-11 w-11 shrink-0 place-items-center rounded-full text-ink-muted transition-colors hover:text-ink-text"
          >
            <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true" focusable="false">
              <path d="M2 2l8 8M10 2l-8 8" />
            </svg>
          </button>
        </div>
      )}
      <div className="grid md:grid-cols-2 gap-5 md:gap-6">
        <div>
          <label htmlFor={id('ime')} className={labelClass}>
            Ime i prezime
          </label>
          <input
            id={id('ime')}
            type="text"
            name="name"
            required
            autoComplete="name"
            placeholder="Vaše ime"
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? id('ime-greska') : undefined}
            className={fieldClass}
          />
          {errors.name && (
            <p id={id('ime-greska')} className="text-wine-text text-xs mt-1.5">
              {errors.name}
            </p>
          )}
        </div>
        <div>
          <label htmlFor={id('telefon')} className={labelClass}>
            Telefon
          </label>
          <input
            id={id('telefon')}
            type="tel"
            name="phone"
            required
            autoComplete="tel"
            inputMode="tel"
            placeholder="06x xxx xxxx"
            aria-invalid={errors.phone ? true : undefined}
            aria-describedby={errors.phone ? id('telefon-greska') : undefined}
            className={fieldClass}
          />
          {errors.phone && (
            <p id={id('telefon-greska')} className="text-wine-text text-xs mt-1.5">
              {errors.phone}
            </p>
          )}
        </div>
      </div>
      <div>
        <label htmlFor={id('sajt')} className={labelClass}>
          Vaš sajt <span className="normal-case tracking-normal">(opciono)</span>
        </label>
        <input
          id={id('sajt')}
          type="url"
          name="website"
          autoComplete="url"
          inputMode="url"
          placeholder="https://vasadresa.rs"
          aria-invalid={errors.website ? true : undefined}
          aria-describedby={errors.website ? id('sajt-greska') : undefined}
          className={fieldClass}
        />
        {errors.website && (
          <p id={id('sajt-greska')} className="text-wine-text text-xs mt-1.5">
            {errors.website}
          </p>
        )}
      </div>
      <div>
        <label htmlFor={id('poruka')} className={labelClass}>
          Šta vam treba? <span className="normal-case tracking-normal">(opciono)</span>
        </label>
        <textarea
          id={id('poruka')}
          name="message"
          rows={4}
          placeholder="Ukratko, šta biste želeli da postignete"
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? id('poruka-greska') : undefined}
          className={`${fieldClass} resize-none`}
        />
        {errors.message && (
          <p id={id('poruka-greska')} className="text-wine-text text-xs mt-1.5">
            {errors.message}
          </p>
        )}
      </div>

      {/* Honeypot — sakriveno od ljudi i od čitača ekrana, vidljivo samo botovima. */}
      <div aria-hidden="true" className="absolute w-px h-px -m-px overflow-hidden opacity-0">
        <label htmlFor={id('company')}>Ne popunjavajte ovo polje</label>
        <input id={id('company')} type="text" name="company" tabIndex={-1} autoComplete="off" />
      </div>

      <Turnstile onToken={setTurnstileToken} resetSignal={turnstileReset} />

      <button
        type="submit"
        disabled={status === 'sending'}
        className="w-full bg-wine hover:bg-wine-bright text-ink-text px-5 py-5 rounded-xl font-medium text-base md:text-lg transition-colors disabled:opacity-60"
      >
        {status === 'sending' ? 'Slanje…' : 'Zakažite besplatnu konsultaciju'}
      </button>
      <p className="text-ink-muted text-xs text-center leading-relaxed">
        Slanjem prihvatate{' '}
        {/*
          `underline` je obavezan, ne stilski izbor. Vinski link na sivom tekstu ima kontrast
          1.16:1, a WCAG traži 3:1 da bi se link razlikovao od okolnog teksta samo bojom. Bez
          podvlačenja link je nevidljiv daltonistima. Nalaz Lighthouse audita `link-in-text-block`,
          2026-08-19.
        */}
        {/*
          Link namerno ostaje inline, bez 44px mete za dodir. WCAG 2.2 (2.5.8, Target Size)
          izričito izuzima mete koje su unutar rečenice i ograničene visinom reda. Probali
          smo `inline-flex min-h-[44px]`: na 390px razvlači red usred rečenice i pravi
          vidljivu rupu između dva reda ovog pasusa.
        */}
        <Link href="/politika-privatnosti" className="text-wine-text underline hover:text-ink-text transition">
          politiku privatnosti
        </Link>
        . Podatke koristimo isključivo da vam odgovorimo na upit.
      </p>
      {/* #104: prazan pasus ne sme da dodaje razmak na dnu kartice; element ostaje zbog čitača ekrana. */}
      <p role="alert" aria-live="assertive" className="empty:!mt-0 text-wine-text text-sm font-medium text-center">
        {formError}
      </p>
    </form>
  )
}
