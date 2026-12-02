import { homeFaqs } from '@/lib/faqs'

/**
 * Nativni <details>/<summary> umesto ručnog akordiona.
 *
 * Prethodna verzija je sakrivala odgovore preko `max-height: 200px`, pa su duži
 * odgovori bili odsečeni, a čitač ekrana je čitao sve odgovore bez obzira na
 * `aria-expanded`. Stranice usluga ionako već koriste <details>, pa je ovo i
 * konzistentno sa ostatkom sajta — i radi bez JavaScripta.
 *
 * `data-faq` uključuje animirano otvaranje preko `::details-content` i
 * `interpolate-size: allow-keywords` (vidi globals.css). Visina do `auto` se
 * godinama nije mogla animirati bez JavaScripta; sada može, a element ostaje
 * potpuno funkcionalan i u browserima koji to još ne podržavaju.
 */
// Jedna FAQ komponenta za početnu, /cene i stranice usluga (vizuelna provera P3,
// nalaz 7: ranije dva izgleda, chevron i 15 px na početnoj, strelica „↓" i 18 px
// na ostalim stranicama). Bez `pitanja` prikazuje pitanja sa početne.
export default function FaqAccordion({
  pitanja = homeFaqs,
}: {
  pitanja?: { question: string; answer: string }[]
} = {}) {
  return (
    <div className="space-y-4">
      {pitanja.map((faq) => (
        <details
          key={faq.question}
          data-faq
          className="group border border-ink-border open:border-ink-border-strong rounded-2xl overflow-hidden transition-colors duration-300 open:bg-ink-surface/40"
        >
          <summary className="flex justify-between items-center gap-4 p-5 md:p-6 cursor-pointer font-medium text-ink-text text-base md:text-lg hover:bg-ink-surface-hover transition-colors list-none [&::-webkit-details-marker]:hidden">
            <span>{faq.question}</span>
            <svg
              className="w-5 h-5 text-wine-text flex-shrink-0"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </summary>
          {/* `text-base` umesto `text-sm md:text-base`: na telefonu je odgovor bio
              14px, a `md:` je i ranije bio 16px — od md nadalje se nista ne menja. */}
          {/* #89 (P4-8): mera reda kao u ostalim pasusima. Uvlake (3rem) se dodaju na 34em, da
              sam tekst ima 34em; kartica i strelica ostaju pune širine. */}
          <p className="px-5 md:px-6 pb-5 md:pb-6 text-ink-muted text-base leading-relaxed max-w-[calc(34em+3rem)] text-pretty">
            {faq.answer}
          </p>
        </details>
      ))}
    </div>
  )
}
