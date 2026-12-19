import type { ReactNode } from 'react'

/** Okvir pretraživača (tačke i adresa) oko snimka sajta koji smo izradili klijentu. */
export default function BrowserFrame({
  url,
  children,
  caption,
  className = '',
}: {
  url: string
  children: ReactNode
  caption?: string
  className?: string
}) {
  return (
    <figure className={`prozor ${className}`}>
      <div className="pz-okvir">
        <div className="pz-traka">
          <i aria-hidden="true" />
          <i aria-hidden="true" />
          <i aria-hidden="true" />
          <span>{url}</span>
        </div>
        {children}
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  )
}
