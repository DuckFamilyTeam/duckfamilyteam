'use client'

import { useMemo, useState } from 'react'
import {
  gbpPostavkaCena,
  gbpPostavkaOpis,
  gbpOsnovnaCena,
  gbpOsnovniOpis,
  gbpDodatak,
  formatEvra,
} from '@/lib/cenaPodaci'
import { Prekidac } from './deljeno'

export default function KalkulatorGbp() {
  // Postavka je uključena po podrazumevanom, jer je većini klijenata profil
  // neverifikovan ili nikad nije bio podešen. Isključuje je onaj ko već ima
  // uredan profil i hoće samo vođenje.
  const [postavka, setPostavka] = useState(true)
  const [pojacano, setPojacano] = useState(false)

  const mesecno = useMemo(
    () => gbpOsnovnaCena + (pojacano ? gbpDodatak.cena : 0),
    [pojacano]
  )
  const jednokratno = postavka ? gbpPostavkaCena : 0

  return (
    <div>
      <div className="border-t-[3px] border-ink-text mb-8">
        <Prekidac
          id="gbp-postavka"
          naziv="Postavljanje i verifikacija profila"
          opis={gbpPostavkaOpis}
          cena={gbpPostavkaCena}
          ucestalost="jednokratno"
          cenaIspod
          ukljucen={postavka}
          onChange={setPostavka}
        />
        <div className="flex items-center justify-between gap-4 py-5 border-b-[3px] border-ink-text">
          <span>
            <span className="block text-ink-text">Mesečno vođenje profila</span>
            <span className="block text-ink-muted mt-1">{gbpOsnovniOpis}</span>
            <span className="block sm:hidden font-bold whitespace-nowrap mt-1">
              {formatEvra(gbpOsnovnaCena)} /mes
            </span>
          </span>
          {/* #92: ista veličina i ista osa kao cene pored prekidača (48 px prekidač + 16 px razmak). */}
          <span className="hidden sm:inline sm:mr-16 font-bold whitespace-nowrap shrink-0">
            {formatEvra(gbpOsnovnaCena)} /mes
          </span>
        </div>
        <Prekidac
          id="gbp-pojacano"
          naziv={gbpDodatak.naziv}
          cena={gbpDodatak.cena}
          ucestalost="mesecno"
          cenaIspod
          ukljucen={pojacano}
          onChange={setPojacano}
        />
      </div>

      <div className="grid sm:grid-cols-2 gap-4" aria-live="polite">
        <div className="kl-zbir">
          <div className="font-bold mb-1">Jednokratno</div>
          <div className="kl-iznos">
            {formatEvra(jednokratno)}
          </div>
        </div>
        <div className="kl-zbir kl-glavni">
          <div className="font-bold mb-1">Mesečno</div>
          <div className="kl-iznos">
            {formatEvra(mesecno)}
          </div>
        </div>
      </div>
      <p className="mt-6 text-pretty">
        Postavljanje i verifikacija se plaćaju jednom, na početku. Mesečno vođenje je po profilu,
        pa pet poslovnica znači pet profila.
      </p>
    </div>
  )
}
