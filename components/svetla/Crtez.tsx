import { crtezi } from '@/components/zum/prizori'
import { kadrovi } from '@/components/zum/kamera'

/** Prizori iz zuma sa početne, kao samostalne ilustracije na ostalim stranicama. */
const PRIZORI = {
  radnja: { i: 1, okvir: '-430 -310 870 712' },
  telefon: { i: 2, okvir: '-184 -366 380 750' },
  profil: { i: 3, okvir: '-346 -384 700 780' },
  stariSajt: { i: 4, okvir: '-364 -284 742 586' },
  noviSajt: { i: 5, okvir: '-364 -284 762 700' },
  katanac: { i: 6, okvir: '-254 -358 508 706' },
  rezultat: { i: 7, okvir: '-384 -280 800 576' },
} as const

export type Prizor = keyof typeof PRIZORI

/** U praznom mestu svakog prizora stoji umanjen sledeći, kao i u zumu. */
const sadrzaj = (i: number, dubina: number): string => {
  const { portal, odnos } = kadrovi[i]
  const unutra =
    dubina > 0 && i + 1 < crtezi.length
      ? `<g transform="translate(${portal[0]} ${portal[1]}) scale(${(1 / odnos).toFixed(5)})">${sadrzaj(i + 1, dubina - 1)}</g>`
      : ''
  return crtezi[i].replaceAll('data-slika=', 'href=') + unutra
}

export default function Crtez({ prizor, opis }: { prizor: Prizor; opis?: string }) {
  const { i, okvir } = PRIZORI[prizor]
  return (
    <svg
      className={`crtez crtez-${prizor}`}
      viewBox={okvir}
      role={opis ? 'img' : undefined}
      aria-label={opis}
      aria-hidden={opis ? undefined : true}
      focusable="false"
      dangerouslySetInnerHTML={{ __html: sadrzaj(i, prizor === 'radnja' ? 2 : 1) }}
    />
  )
}
