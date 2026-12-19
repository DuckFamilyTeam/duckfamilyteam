import type { CSSProperties } from 'react'

/** Crtež obima paketa: jedna stranica sa šest sekcija, ili 8, odnosno 15 stranica. */
const RASPORED: Record<string, { kolona: number; redova: number }> = {
  medium: { kolona: 4, redova: 2 },
  pro: { kolona: 5, redova: 3 },
}
const VRH = ['#FF6B4A', '#16807F', '#FFD98A', '#4D86B8']
const W = 300
const H = 132

export default function Strane({ paket }: { paket: string }) {
  const r = RASPORED[paket]
  return (
    <svg className="pk-strane" viewBox={`0 0 ${W} ${H}`} aria-hidden="true" focusable="false">
      {r ? (
        Array.from({ length: r.kolona * r.redova }, (_, i) => {
          const razmak = 10
          const w = (W - razmak * (r.kolona - 1)) / r.kolona
          const h = (H - razmak * (r.redova - 1)) / r.redova
          const x = (i % r.kolona) * (w + razmak)
          const y = Math.floor(i / r.kolona) * (h + razmak)
          const stil = { '--i': i, '--dx': `${W / 2 - x - w / 2}px`, '--dy': `${H / 2 - y - h / 2}px`, '--dr': `${((i * 37) % 30) - 15}deg` } as CSSProperties
          return (
            <g key={i} style={stil}>
              <rect x={x} y={y} width={w} height={h} rx="6" fill="#E3F1F0" stroke="#0B2A4A" strokeWidth="2.5" />
              <path d={`M${x} ${y + h * 0.3}V${y + 6}a6 6 0 0 1 6-6H${x + w - 6}a6 6 0 0 1 6 6V${y + h * 0.3}Z`} fill={VRH[i % 4]} stroke="#0B2A4A" strokeWidth="2.5" />
              <path d={`M${x + 8} ${y + h * 0.52}H${x + w - 8}M${x + 8} ${y + h * 0.76}H${x + w * 0.6}`} stroke="#0B2A4A" strokeWidth="3" strokeLinecap="round" opacity="0.45" />
            </g>
          )
        })
      ) : (
        <>
          <rect x="60" y="1.5" width="180" height={H - 3} rx="10" fill="#E3F1F0" stroke="#0B2A4A" strokeWidth="2.5" />
          {[
            [72, 12, 156, 30, VRH[0]],
            [72, 50, 74, 18, VRH[1]],
            [154, 50, 74, 18, VRH[2]],
            [72, 76, 156, 14, VRH[3]],
            [72, 98, 94, 22, VRH[2]],
            [174, 98, 54, 22, VRH[1]],
          ].map(([x, y, w, h, boja], i) => (
            <rect key={i} className="blok" x={x} y={y} width={w} height={h} rx="5" fill={String(boja)} style={{ '--i': i } as CSSProperties} />
          ))}
        </>
      )}
    </svg>
  )
}
