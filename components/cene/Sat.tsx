import type { CSSProperties } from 'react'

/** Sat koji uz skrol pređe onoliko sati koliko plan sadrži (1 ili 3). */
export default function Sat({ sati }: { sati: number }) {
  const ugao = (sati / 12) * 2 * Math.PI
  const x = 60 + 42 * Math.sin(ugao)
  const y = 60 - 42 * Math.cos(ugao)
  return (
    <svg className="pk-sat" viewBox="0 0 120 120" aria-hidden="true" focusable="false" style={{ '--sati': sati } as CSSProperties}>
      <circle cx="60" cy="60" r="54" fill="#E3F1F0" stroke="#0B2A4A" strokeWidth="6" />
      <path className="st-deo" d={`M60 60V18A42 42 0 0 1 ${x.toFixed(2)} ${y.toFixed(2)}Z`} fill="#FF6B4A" />
      {Array.from({ length: 12 }, (_, i) => (
        <path key={i} d="M60 13V19" stroke="#0B2A4A" strokeWidth="4" strokeLinecap="round" transform={`rotate(${i * 30} 60 60)`} />
      ))}
      <path className="st-veliki" d="M60 60V24" stroke="#0B2A4A" strokeWidth="5" strokeLinecap="round" />
      <path className="st-mali" d="M60 60V36" stroke="#16487A" strokeWidth="8" strokeLinecap="round" />
      <circle cx="60" cy="60" r="6" fill="#0B2A4A" />
    </svg>
  )
}
