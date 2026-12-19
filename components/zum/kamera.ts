/**
 * Putanja kamere na početnoj: svaki prizor stoji umanjen unutar prethodnog.
 *
 * `boja`   pozadina prizora (i podloga opisa na telefonu)
 * `portal` tačka u prizoru, u njegovim jedinicama, u kojoj stoji sledeći prizor
 * `odnos`  koliko puta je sledeći prizor manji
 *
 * Crteži su u `prizori.ts` (samo server), da ne ulaze u JavaScript stranice.
 */
export type Kadar = { boja: string; portal: [number, number]; odnos: number }

export const kadrovi: Kadar[] = [
  { boja: '#BFE6E3', portal: [0, 238], odnos: 7 }, // grad
  { boja: '#16487A', portal: [112, 128], odnos: 9.5 }, // radnja
  { boja: '#FF8467', portal: [0, 206], odnos: 3.6 }, // telefon, Google Ads
  { boja: '#A8DAD6', portal: [143, 150], odnos: 4.6 }, // Google Business profil
  { boja: '#E5DCCB', portal: [166, 64], odnos: 4.9 }, // stari sajt, redizajn
  { boja: '#16807F', portal: [-262, -258], odnos: 18 }, // novi sajt
  { boja: '#0B2A4A', portal: [0, 78], odnos: 13 }, // katanac, održavanje
  { boja: '#FFC2AF', portal: [-108, -143], odnos: 13.5 }, // 306%
  { boja: '#FFFFFF', portal: [0, 0], odnos: 6 }, // logo
]

/** Tačka koja pri uvećanju miruje, pa kamera ide pravo u portal. */
const fiksna = (k: Kadar): [number, number] => [
  (k.portal[0] * k.odnos) / (k.odnos - 1),
  (k.portal[1] * k.odnos) / (k.odnos - 1),
]

export type Polozaj = { x: number; y: number; s: number }

/**
 * Položaj prizora `i`, `i+1` i `i+2` za dubinu `i + t` (t od 0 do 1).
 * Isti račun koriste server (prvi prikaz) i pregledač (skrol).
 */
export function polozaji(i: number, t: number): Polozaj[] {
  const s = Math.pow(kadrovi[i].odnos, t)
  const f = fiksna(kadrovi[i])
  let a = s
  let x = f[0] * (1 - s)
  let y = f[1] * (1 - s)
  const izlaz: Polozaj[] = [{ x, y, s: a }]
  for (let k = i + 1; k <= i + 2 && k < kadrovi.length; k++) {
    const spolja = kadrovi[k - 1]
    x += a * spolja.portal[0]
    y += a * spolja.portal[1]
    a /= spolja.odnos
    izlaz.push({ x, y, s: a })
  }
  return izlaz
}
