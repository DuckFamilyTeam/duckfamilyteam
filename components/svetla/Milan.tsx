import type { CSSProperties } from 'react'
import { crtezi } from '@/components/zum/prizori'

/** Crteži za studiju slučaja Mobilni Vulkanizer Milan. Pokret je u voznja.css. */

/** Kombi sa strane, u koordinatama -160..160 x 180..364, vozi nadesno. */
function Kombi({ boja = '#fff' }: { boja?: string }) {
  return (
    <>
      <path d="M-154 336V208a20 20 0 0 1 20-20H34q12 0 20 9l46 52 38 9a20 20 0 0 1 16 20V336Z" fill={boja} />
      <path d="M-154 290H154V336H-154Z" fill="#FF6B4A" />
      <path d="M22 206H36q6 0 10 5l36 41H22Z" fill="#8CCBC6" />
      <path d="M-154 336H154V344H-154Z" fill="#0B2A4A" />
      <circle cx="-66" cy="240" r="30" fill="#0B2A4A" />
      <circle cx="-66" cy="240" r="15" fill="#E3F1F0" />
      <circle cx="-66" cy="240" r="5" fill="#0B2A4A" />
      <path d="M140 272h14v14h-14z" fill="#FFD98A" />
      {[-92, 92].map((x) => (
        <g key={x} transform={`translate(${x} 340)`}>
          <g className="ml-tocak">
            <circle r="32" fill="#02101F" />
            <circle r="15" fill="#C8DAD9" />
            <path d="M0-14V14M-14 0H14" stroke="#02101F" strokeWidth="4" />
          </g>
        </g>
      ))}
    </>
  )
}

/** Kombi koji vozi kroz grad. Grad je isti kao na početku zuma. */
export function KombiScena({ opis }: { opis: string }) {
  return (
    <svg className="ml-scena" viewBox="-430 -390 860 860" role="img" aria-label={opis} focusable="false">
      <clipPath id="ml-okvir">
        <rect x="-430" y="-390" width="860" height="860" rx="56" />
      </clipPath>
      <g clipPath="url(#ml-okvir)">
        <rect x="-430" y="-390" width="860" height="860" fill="#BFE6E3" />
        <g className="ml-grad" dangerouslySetInnerHTML={{ __html: crtezi[0] }} />
        <rect x="-430" y="316" width="860" height="160" fill="#0B2A4A" />
        <path className="ml-crte" d="M-640 428H700" stroke="#FFD98A" strokeWidth="11" strokeDasharray="96 64" />
        <g className="ml-vozi">
          <g className="ml-truckanje" transform="translate(0 26)">
            <Kombi />
          </g>
        </g>
      </g>
    </svg>
  )
}

/** Jedan klijent dnevno pre saradnje, oko šest u maju: isti broj kombija. */
export function KombijiDnevno({ redovi }: { redovi: { naziv: string; broj: number; opis: string }[] }) {
  let redni = -1
  return (
    <ul className="ml-kombiji">
      {redovi.map((r) => (
        <li key={r.naziv}>
          <p>
            <b>{r.naziv}</b> {r.opis}
          </p>
          <div aria-hidden="true">
            {Array.from({ length: r.broj }, (_, i) => {
              redni++
              return (
                <svg key={i} className="ml-ulazi" viewBox="-164 182 328 194" focusable="false" style={{ '--i': redni } as CSSProperties}>
                  <Kombi boja={i % 2 ? '#FFE9B8' : '#fff'} />
                </svg>
              )
            })}
          </div>
        </li>
      ))}
    </ul>
  )
}

/** Svaki poziv je jedna tačka, a obojene su pozivi koji su postali teren. */
export function Tacke({ ukupno, oboje }: { ukupno: number; oboje: number }) {
  const kolona = 48
  const deo = (n: number) => `M0 0H${kolona * 20}V${Math.floor(n / kolona) * 20}H${(n % kolona) * 20}${n % kolona ? `V${(Math.floor(n / kolona) + 1) * 20}` : ''}H0Z`
  return (
    <svg className="ml-tacke" viewBox={`0 0 ${kolona * 20} ${Math.ceil(ukupno / kolona) * 20}`} aria-hidden="true" focusable="false">
      <defs>
        {(
          [
            ['ml-siva', '#3C6E9F'],
            ['ml-puna', '#FF6B4A'],
          ] as const
        ).map(([id, boja]) => (
          <pattern key={id} id={id} width="20" height="20" patternUnits="userSpaceOnUse">
            <circle cx="10" cy="10" r="7" fill={boja} />
          </pattern>
        ))}
      </defs>
      <path className="tc-sve" d={deo(ukupno)} fill="url(#ml-siva)" />
      <path className="tc-tereni" d={deo(oboje)} fill="url(#ml-puna)" />
    </svg>
  )
}
