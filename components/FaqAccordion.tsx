import { homeFaqs } from '@/lib/faqs'

/**
 * Nativni <details>/<summary>: radi bez JavaScript-a i za čitače ekrana. `data-faq`
 * uključuje animirano otvaranje preko `::details-content` (globals.css). Ista komponenta
 * na svim stranicama; bez `pitanja` prikazuje pitanja sa početne.
 */
export default function FaqAccordion({
  pitanja = homeFaqs,
  prvoOtvoreno = false,
}: {
  pitanja?: { question: string; answer: string }[]
  prvoOtvoreno?: boolean
} = {}) {
  return (
    <div className="pitanja">
      {pitanja.map((f, i) => (
        <details key={f.question} data-faq open={prvoOtvoreno && i === 0}>
          <summary>{f.question}</summary>
          <p>{f.answer}</p>
        </details>
      ))}
    </div>
  )
}
