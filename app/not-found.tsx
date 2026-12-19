import type { Metadata } from 'next'
import Link from 'next/link'
import Zaglavlje from '@/components/zum/Zaglavlje'
import Podnozje from '@/components/zum/Podnozje'
import Crtez from '@/components/svetla/Crtez'

export const metadata: Metadata = {
  title: '404, stranica nije pronađena',
  description: 'Ova stranica ne postoji ili je premeštena.',
  // `null` briše `robots` nasleđen iz layouta (`index, follow`). Next za
  // not-found sam dodaje `noindex`, pa sa `null` ostaje tačno jedan robots tag.
  robots: null,
}

export default function NotFound() {
  return (
    <>
      <Zaglavlje />
      <main id="glavni-sadrzaj" className="pod">
        <section className="traka heroj b-pesak">
          <div className="hj-red">
            <div className="hj-tekst">
              <p className="natpis">404</p>
              <h1>Stranica nije pronađena</h1>
              <p>Ova stranica ne postoji ili je premeštena.</p>
              <div className="z-dugmad">
                <Link href="/" className="z-dugme">
                  Nazad na početnu
                </Link>
              </div>
            </div>
            <div className="hj-desno">
              <Crtez prizor="stariSajt" />
            </div>
          </div>
        </section>
      </main>
      <Podnozje />
    </>
  )
}
