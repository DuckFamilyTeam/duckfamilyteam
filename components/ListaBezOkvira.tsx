/**
 * Lista bez kartica, za stranice usluga.
 *
 * Uvedena 2026-11-28 (vizuelna provera P3, nalaz 4): na stranicama usluga su dve
 * mreže uokvirenih kartica stajale jedna za drugom, pa je telefon pokazivao
 * ~2.000 px istih pravougaonika. Jedna od dve liste na svakoj stranici sada
 * koristi ovaj oblik.
 *
 * - `linije`: red = naslov levo, opis desno, tanka linija između redova.
 * - `koraci`: broj u mono fontu i vertikalna linija koja vezuje korake.
 *
 * 2026-11-29 (vizuelna provera P4-3, #45; ranije P4-2 #40, #41): opis je iste veličine
 * kao telo stranice, najviše ~66 znakova u redu (34em) i bez jedne reči u poslednjem redu.
 * Ranije je na >= 768 bio sitniji (text-sm) i do 87 znakova u redu.
 */
type Stavka = { title: string; desc: string; step?: string }

export default function ListaBezOkvira({
  stavke,
  oblik = 'linije',
}: {
  stavke: Stavka[]
  oblik?: 'linije' | 'koraci'
}) {
  if (oblik === 'koraci') {
    return (
      <ol className="relative">
        <span aria-hidden="true" className="absolute left-[15px] top-2 bottom-2 w-px bg-ink-border" />
        {stavke.map((item, i) => (
          <li key={item.title} className={`relative grid grid-cols-[32px_1fr] gap-4 md:gap-6 ${i < stavke.length - 1 ? 'pb-8' : ''}`}>
            <span className="relative z-10 flex h-8 w-8 items-center justify-center rounded-full border border-ink-border-strong bg-ink-bg font-mono text-xs text-wine-text">
              {item.step ?? String(i + 1).padStart(2, '0')}
            </span>
            <div className="pt-0.5">
              <h3 className="font-display font-medium text-lg mb-1">{item.title}</h3>
              <p className="text-ink-muted text-base leading-relaxed max-w-[34em] text-pretty">{item.desc}</p>
            </div>
          </li>
        ))}
      </ol>
    )
  }

  return (
    <dl className="border-b border-ink-border">
      {stavke.map((item) => (
        <div
          key={item.title}
          className="grid gap-1.5 md:grid-cols-[minmax(0,15rem)_1fr] md:gap-10 border-t border-ink-border py-5"
        >
          <dt className="font-display font-medium text-lg text-ink-text">{item.title}</dt>
          <dd className="text-ink-muted text-base leading-relaxed max-w-[34em] text-pretty">{item.desc}</dd>
        </div>
      ))}
    </dl>
  )
}
