/**
 * Jedan izvor podataka firme (naziv, adresa, telefon, mejl, radno vreme, mapa).
 *
 * Ranije su ovi podaci bili prepisani ručno na 14 mesta (futer, /kontakt,
 * schema u layout-u i na stranicama usluga, forma, navigacija, stranice
 * greške). Vrednosti se nisu razlikovale, ali bi svaka buduća promena morala
 * da pogodi sva mesta. Google poredi podatke sa sajta i sa Google Business
 * profila, pa sve ovde mora znak po znak da odgovara profilu.
 *
 * Fajl je namerno bez ijednog importa: čitaju ga i `app/error.tsx` i
 * `app/global-error.tsx`, koji moraju da rade i kad ostatak aplikacije padne.
 */

export const SITE_URL = 'https://www.duckfamilyteam.online'

/** Isti `@id` koji nosi organizacija u `app/layout.tsx`. */
export const ORGANIZACIJA_ID = `${SITE_URL}/#organizacija`

/** Naziv mora biti identičan nazivu na Google Business profilu (od 2026-08-20). */
export const NAZIV = 'Duck Family Team'

/** Telefon u E.164 obliku, za `tel:` linkove i schemu. */
export const TELEFON = '+381643877524'
/** Jedini prikazni oblik telefona na sajtu. */
export const TELEFON_PRIKAZ = '+381 64 387 7524'

export const MEJL = 'stankovic.s.nikola@gmail.com'

export const ADRESA = {
  ulica: 'Porodice Josipović 2',
  mesto: 'Sremčica',
  grad: 'Beograd',
  postanskiBroj: '11253',
  drzava: 'RS',
} as const

/** Adresa kako se prikazuje posetiocu (futer, /kontakt, okvir mape). */
export const ADRESA_PRIKAZ = `${ADRESA.ulica}, ${ADRESA.mesto}, ${ADRESA.grad}`

/** Radno vreme kao na profilu: svih sedam dana, isto vreme. */
export const RADNO_VREME = { otvara: '09:00', zatvara: '22:00' } as const
/** Bez srednje crte (U+2013): pravilo pisanja sajta. */
export const RADNO_VREME_PRIKAZ = `Svaki dan, ${RADNO_VREME.otvara} do ${RADNO_VREME.zatvara}`

/** Customer ID profila na Google mapama. */
export const MAPA_CID = '13771670212645560743'
export const MAPA_URL = `https://www.google.com/maps?cid=${MAPA_CID}`
