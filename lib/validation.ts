import { z } from 'zod'
import { IZBOR_ID } from '@/lib/cenaPodaci'

// Zod 4 pri prvoj validaciji proba `new Function` da bi ubrzao parsiranje. Naš CSP
// ne dozvoljava eval, pa je ta proba na svakoj stranici sa formom ostavljala
// CSP prijavu u konzoli (Lighthouse „inspector-issues“, 2026-09-27). Forme su
// male, JIT ovde ne donosi ništa merljivo, pa se isključuje.
z.config({ jitless: true })

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Unesite ime, najmanje 2 slova.')
    .max(100, 'Ime je predugačko.'),
  phone: z
    .string()
    .trim()
    .min(6, 'Unesite validan broj telefona.')
    .max(30, 'Broj telefona je predugačak.')
    .regex(/^[0-9+()\s-]+$/, 'Telefon sme da sadrži samo brojeve i znake + ( ) -.'),
  website: z
    .string()
    .trim()
    .max(200, 'Adresa sajta je predugačka.')
    .optional()
    .or(z.literal(''))
    .refine(
      (value) => !value || /^https?:\/\/.+\..+/.test(value),
      'Unesite validnu adresu sajta, sa http:// ili https://.'
    ),
  message: z
    .string()
    .trim()
    .max(2000, 'Poruka je predugačka.')
    .optional()
    .or(z.literal('')),
  /**
   * Honeypot. Polje je sakriveno od ljudi, pa svaka vrednost u njemu znači bot.
   * Zove se "company" jer automati popunjavaju polja po imenu atributa.
   *
   * Schema ga namerno propušta umesto da ga odbije: odluku donosi ruta, koja
   * botu vraća lažni uspeh da skripta ne nauči šta je zapelo. Da ovde stoji
   * `.max(0)`, parsiranje bi puklo pre toga i bot bi dobio 400 sa porukom.
   */
  company: z.string().max(200).optional(),
  /** Sa koje stranice je upit poslat — da se u inboxu zna odakle je stigao. */
  source: z.string().trim().max(200).optional().or(z.literal('')),
  /** Paket ili plan izabran u cenovniku. Prima se samo poznat id, ne slobodan tekst. */
  paket: z.enum(IZBOR_ID).optional().or(z.literal('')),
  /**
   * Koliko je milisekundi prošlo od prikaza forme do slanja. Čovek ne popuni
   * ime i telefon za manje od ~3 sekunde; skripta to radi odmah. Kao i kod
   * honeypot-a, odluku donosi ruta (lažni uspeh), ne schema.
   */
  elapsed: z.number().int().min(0).max(86_400_000).optional(),
  /**
   * Cloudflare Turnstile token, kad je provera uključena (lib/turnstile.ts).
   * Bez ovog polja Zod bi token tiho izbacio kao nepoznat ključ.
   */
  turnstileToken: z.string().max(2048).optional(),
})

export type ContactFormData = z.infer<typeof contactSchema>

export const newsletterSchema = z.object({
  email: z
    .string()
    .trim()
    .min(5, 'Unesite email adresu.')
    .max(200, 'Email adresa je predugačka.')
    .regex(/^[^@\s]+@[^@\s]+\.[^@\s]+$/, 'Unesite validnu email adresu.'),
  consent: z.literal(true, {
    message: 'Potrebna je saglasnost za prijem email poruka.',
  }),
  /** Honeypot — vidi objašnjenje uz isto polje u contactSchema. */
  company: z.string().max(200).optional(),
  /** Vreme od prikaza forme do slanja, u ms — vidi isto polje u contactSchema. */
  elapsed: z.number().int().min(0).max(86_400_000).optional(),
  /** Turnstile token — vidi isto polje u contactSchema. */
  turnstileToken: z.string().max(2048).optional(),
})

export type NewsletterFormData = z.infer<typeof newsletterSchema>
