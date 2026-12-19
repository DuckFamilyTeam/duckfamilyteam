import NewsletterForm from '@/components/NewsletterForm'

/** Prijava na mejl, ispod liste tekstova i ispod svakog članka. */
export default function Bilten() {
  return (
    <section className="traka b-zuta bilten" aria-label="Newsletter">
      <div>
        <p className="bt-naslov">Newsletter</p>
        <p>Jedna analiza tržišta mesečno, bez spama.</p>
      </div>
      <NewsletterForm />
    </section>
  )
}
