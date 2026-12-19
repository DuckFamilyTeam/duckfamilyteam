import type { CSSProperties } from 'react'

/**
 * Broj kao brojčanik, na primer „1.200“ ili „306%“. Pravi tekst je u `sr-only`, za čitače
 * ekrana i pretragu; cifre koje se vrte crta CSS, pa u stranici nikad ne stoji pogrešan broj.
 */
export default function Cifre({ tekst }: { tekst: string }) {
  const znaci = tekst.split('')
  const ukupno = znaci.filter((z) => /\d/.test(z)).length
  let i = -1
  return (
    <>
      <span className="sr-only">{tekst}</span>
      <span className="cifre" aria-hidden="true">
        {znaci.map((z, k) => {
          if (!/\d/.test(z)) return <i key={k} data-z={z === ' ' ? '\u00a0' : z} />
          i++
          return <i key={k} data-c={z} style={{ '--c': 10 + Number(z), '--i': i, '--ost': ukupno - 1 - i } as CSSProperties} />
        })}
      </span>
    </>
  )
}
