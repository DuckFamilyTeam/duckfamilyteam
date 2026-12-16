/**
 * Podaci i tipovi za cenovnik (/cene) i za sve stranice koje navode cenu.
 *
 * Sve cene su u evrima, jednokratne osim gde je izričito naznačeno "mesečno".
 * Ovo je jedino mesto gde se brojevi menjaju, komponente samo čitaju odavde.
 *
 * 2026-10-25: Google Ads vođenje 200 -> 150 evra. Google Business profil
 * razdvojen na jednokratnu postavku sa verifikacijom (100) i mesečno vođenje
 * (100 -> 50), uz manji obim.
 *
 * 2026-12-16 (odluka vlasnika): izrada sajta više nema cenu po tipu biznisa,
 * dodatke i množilac roka, nego tri paketa (Basic, Medium, Pro). Redizajn je po
 * dogovoru. Održavanje ima dva plana (30 i 60). Paket „Sve na jednom mestu“
 * (180 evra) je ukinut, svaka usluga se prodaje posebno.
 */

// ── Izrada sajta ────────────────────────────────────────────────────────────

export type PaketSajta = {
  /** Ide u adresu forme (`/kontakt?paket=<id>`) i u upit. */
  id: 'basic' | 'medium' | 'pro'
  naziv: string
  cena: number
  zaKoga: string
  stavke: string[]
  istaknut?: boolean
}

export const paketiSajta: PaketSajta[] = [
  {
    id: 'basic',
    naziv: 'Basic',
    cena: 300,
    zaKoga: 'Za majstore, salone i male firme kojima treba jasna prezentacija.',
    stavke: [
      'Sajt na jednoj stranici, do 6 sekcija',
      'Dizajn prilagođen telefonu',
      'Kontakt forma i Google mapa',
      'Osnovni SEO: naslovi, opisi i mapa sajta',
      'Merenje poseta u GA4',
    ],
  },
  {
    id: 'medium',
    naziv: 'Medium',
    cena: 650,
    zaKoga: 'Za firme sa više usluga, koje sadržaj žele da menjaju same.',
    stavke: [
      'Sve iz Basic paketa',
      'Do 8 stranica',
      'Dizajn koji odobrite pre izrade',
      'Sami menjate tekstove i slike',
      'Podešen Google Search Console',
      'Obuka za korišćenje sajta',
    ],
    istaknut: true,
  },
  {
    id: 'pro',
    naziv: 'Pro',
    cena: 1200,
    zaKoga: 'Za veće projekte, više jezika i posebne funkcije.',
    stavke: [
      'Sve iz Medium paketa',
      'Do 15 stranica',
      'Klikabilan prototip pre izrade',
      'Sajt na više jezika',
      'Rezervacije, kalkulatori ili prikaz podataka',
      'Napredni i lokalni SEO',
      'Prioritetna podrška',
    ],
  },
]

/** Rok izrade za sva tri paketa (vlasnik, 2026-12-16; ranije 14 dana). */
export const sajtRok = '7 do 10 dana'

/** Izvedeno iz paketa, da metapodaci, schema i tekst ne mogu da odu u drugu cenu. */
export const sajtCenaMin = Math.min(...paketiSajta.map((p) => p.cena))
export const sajtCenaMax = Math.max(...paketiSajta.map((p) => p.cena))

export const redizajn = {
  id: 'redizajn',
  naziv: 'Redizajn sajta',
  cenaTekst: 'po dogovoru',
  opis: 'Već imate sajt, a treba mu nov izgled ili nova struktura. Cena zavisi od vaših želja, veličine posla i hitnosti.',
} as const

// ── Održavanje sajta ────────────────────────────────────────────────────────

export type PlanOdrzavanja = {
  id: 'odrzavanje-30' | 'odrzavanje-60'
  naziv: string
  /** Mesečno, u evrima. */
  cena: number
  sati: string
  stavke: string[]
}

export const planoviOdrzavanja: PlanOdrzavanja[] = [
  {
    id: 'odrzavanje-30',
    naziv: 'Osnovno održavanje',
    cena: 30,
    sati: 'do 1 sat rada mesečno',
    stavke: ['Bezbednost', 'Rezervne kopije sajta'],
  },
  {
    id: 'odrzavanje-60',
    naziv: 'Prošireno održavanje',
    cena: 60,
    sati: 'do 3 sata rada mesečno',
    stavke: [
      'Mesečni izveštaj o poseti sajta',
      'Prioritetan rad',
      'Rezervna kopija sajta',
      'Bezbednost i redovna ažuriranja',
    ],
  },
]

export const odrzavanjeCenaMin = Math.min(...planoviOdrzavanja.map((p) => p.cena))
export const odrzavanjeCenaMax = Math.max(...planoviOdrzavanja.map((p) => p.cena))

/** Domen kupuje i plaća klijent (vlasnik, 2026-12-02). */
export const napomenaODomenu =
  'Domen kupujete i plaćate vi, i registruje se na vaš biznis. Osmišljavanje imena i povezivanje je besplatno.'

/**
 * Hosting nije naša stavka: plaća ga klijent direktno provajderu. Do 2026-10-25 je na
 * pet mesta pisalo „hosting i održavanje“, što je čitaocu govorilo da je hosting uračunat.
 */
export const napomenaOHostingu =
  'Hosting plaćate vi, direktno provajderu. Mi naplaćujemo samo održavanje sajta.'

// ── Izbor koji cenovnik prosleđuje formi ────────────────────────────────────

/** Sve što dugme u cenovniku može da pošalje formi na /kontakt. */
export const IZBOR_ID = [
  'basic',
  'medium',
  'pro',
  'redizajn',
  'odrzavanje-30',
  'odrzavanje-60',
] as const
export type IzborId = (typeof IZBOR_ID)[number]

export function jeIzborId(v: string | null | undefined): v is IzborId {
  return (IZBOR_ID as readonly string[]).includes(v ?? '')
}

export function linkZaFormu(id: IzborId): string {
  return `/kontakt?paket=${id}#forma`
}

/** Čitljiv naziv izbora, za formu i za mejl sa upitom. */
export function nazivIzbora(id: IzborId): string {
  const paket = paketiSajta.find((p) => p.id === id)
  if (paket) return `${paket.naziv} sajt, ${formatEvra(paket.cena)}`
  const plan = planoviOdrzavanja.find((p) => p.id === id)
  if (plan) return `${plan.naziv}, ${formatEvra(plan.cena)} mesečno`
  return `${redizajn.naziv}, cena ${redizajn.cenaTekst}`
}

// ── Google Ads ──────────────────────────────────────────────────────────────

export type AdsStavka = {
  id: string
  naziv: string
  cena: number
  ucestalost: 'mesecno' | 'jednokratno'
  /** Podrazumevano uključeno pri otvaranju kalkulatora. */
  podrazumevano?: boolean
  /** Ima brojač količine (npr. broj kampanja) umesto prostog uključi/isključi. */
  brojac?: boolean
}

export const adsStavke: AdsStavka[] = [
  { id: 'vodjenje', naziv: 'Mesečno vođenje Google Ads kampanja', cena: 150, ucestalost: 'mesecno', podrazumevano: true },
  { id: 'postavka', naziv: 'Jednokratna postavka kampanje (bez mesečnog vođenja)', cena: 70, ucestalost: 'jednokratno', brojac: true },
  { id: 'ga4-konekcija', naziv: 'Povezivanje GA4 sa Ads nalogom', cena: 50, ucestalost: 'jednokratno' },
  { id: 'gbp-konekcija', naziv: 'Povezivanje Google Business profila sa Ads nalogom', cena: 50, ucestalost: 'jednokratno' },
]

/**
 * Mesečno vođenje Google Ads kampanja, izvedeno iz `adsStavke`.
 * Isti razlog kao `sajtCenaMin`/`sajtCenaMax`: da schema i vidljiv tekst ne mogu da odu
 * u različite brojeve kad se cenovnik promeni.
 */
export const adsVodjenjeCena =
  adsStavke.find((s) => s.id === 'vodjenje')?.cena ?? 150

export type AnalizaOpcija = {
  id: 'bez' | 'puna' | 'aktivne'
  naziv: string
  cena: number
}

export const analizaOpcije: AnalizaOpcija[] = [
  { id: 'bez', naziv: 'Bez analize naloga', cena: 0 },
  { id: 'puna', naziv: 'Sa istorijom kampanja i proverom konverzija', cena: 200 },
  { id: 'aktivne', naziv: 'Samo trenutne aktivne kampanje', cena: 100 },
]

// ── Google Business Profil ──────────────────────────────────────────────────

/** Jednokratno, na početku saradnje. Naplaćuje se i bez mesečnog vođenja. */
export const gbpPostavkaCena = 100
export const gbpPostavkaOpis =
  'Postavljanje i verifikacija profila, kategorije, usluge, opis, radno vreme i atributi'

/** Mesečno vođenje jednog profila. Za više lokacija se računa po profilu. */
export const gbpOsnovnaCena = 50
export const gbpOsnovniOpis =
  '2 objave i 1 fotografija nedeljno, odgovaranje na sve recenzije'

export const gbpDodatak = {
  naziv: 'Pojačano objavljivanje (4 objave i 2 fotografije nedeljno)',
  cena: 50,
}

// ── Ispis ───────────────────────────────────────────────────────────────────

/** 1200 -> „1.200“, za iznos unutar rečenice. */
export function formatBroj(iznos: number): string {
  return Math.round(iznos).toLocaleString('sr-RS')
}

export function formatEvra(iznos: number): string {
  return `${formatBroj(iznos)} €`
}
