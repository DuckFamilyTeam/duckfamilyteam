import type { Metadata } from 'next'
import Zaglavlje from '@/components/zum/Zaglavlje'
import Podnozje from '@/components/zum/Podnozje'
import Voznja, { type Smer } from '@/components/svetla/Voznja'
import { Heroj, Traka, VezeRedovi } from '@/components/svetla/delovi'
import FaqAccordion from '@/components/FaqAccordion'
import CenaKalkulator from '@/components/cene/CenaKalkulator'
import PaketiSajta from '@/components/cene/PaketiSajta'
import OdrzavanjeSajta from '@/components/cene/OdrzavanjeSajta'
import {
  adsVodjenjeCena,
  formatBroj,
  gbpOsnovnaCena,
  napomenaODomenu,
  napomenaOHostingu,
  odrzavanjeCenaMax,
  odrzavanjeCenaMin,
  sajtCenaMax,
  sajtCenaMin,
  sajtRok,
} from '@/lib/cenaPodaci'
import { OG_SLIKE } from '@/lib/og'

// P4-8 (2026-12-02): tekst po odobrenom nacrtu iz tekstovi.md (N-055). Iznosi se čitaju iz
// lib/cenaPodaci.ts.
const OPIS = `Cenovnik: izrada sajta od ${sajtCenaMin} do ${formatBroj(sajtCenaMax)} evra, održavanje od ${odrzavanjeCenaMin} evra, vođenje Google Ads-a ${adsVodjenjeCena} i Google profila ${gbpOsnovnaCena} evra mesečno.`

// Skok na svaku uslugu. Usluge su odvojene, bez zajedničkog paketa (vlasnik, 2026-12-16).
const usluge = [
  { href: '#izrada-sajta', naziv: 'Izrada sajta' },
  { href: '#odrzavanje', naziv: 'Održavanje sajta' },
  { href: '#oglasi-i-profil', naziv: 'Google Ads i Google profil' },
]

const tekstoviOCenama = [
  { href: '/blog/koliko-kosta-izrada-sajta', naziv: 'Izrada sajta: šta ulazi u cenu' },
  { href: '/blog/koliko-kosta-google-ads', naziv: 'Google Ads: budžet za klikove i naša naknada' },
  { href: '/blog/cena-vodjenja-google-business-profila', naziv: 'Google profil: postavka i mesečno vođenje' },
]

export const metadata: Metadata = {
  title: 'Cenovnik: sajtovi, Google Ads i Google profil',
  description: OPIS,
  keywords: ['cena izrade sajta', 'cena održavanja sajta', 'Google Ads kampanje cena', 'cena vođenja Google Business profila', 'Duck Family Team'],
  alternates: {
    canonical: 'https://www.duckfamilyteam.online/cene',
  },
  openGraph: {
    images: OG_SLIKE,
    title: 'Cenovnik: sajtovi, Google Ads i Google profil | Duck Family Team',
    description: OPIS,
    url: 'https://www.duckfamilyteam.online/cene',
    type: 'website',
  },
}

// Pitanja za vidljivu sekciju FAQ. FAQPage markup je uklonjen 2026-11-27 (odluka
// vlasnika): Google ga od maja 2026 ne prikazuje (`znanje/08`).
const faqPitanja = {
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Šta dobijam za mesečno vođenje Google Ads kampanja?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: `Za ${adsVodjenjeCena} evra mesečno kampanju pratimo svakog dana, menjamo ključne i negativne reči i jednom mesečno šaljemo PDF sa potrošnjom, pozivima i cenom po klijentu.`,
      },
    },
    {
      '@type': 'Question',
      name: 'Da li cena uključuje budžet za same Google oglase?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Ne. Klikove plaćate direktno Google-⁠u, a dnevni budžet određujete vi. Iznos u kalkulatoru je samo naš rad.',
      },
    },
    {
      '@type': 'Question',
      name: 'Šta ako mi treba samo jedna usluga, ne sve zajedno?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Uzmite samo nju. Svaka usluga ima svoju cenu i naplaćuje se posebno. Kasnije možete da dodate drugu ili da prekinete jednu, a ostale teku dalje.',
      },
    },
    {
      '@type': 'Question',
      name: 'Da li su cene fiksne?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Jesu, za ono što piše u paketu ili planu. Redizajn postojećeg sajta je po dogovoru, jer zavisi od vaših želja, veličine posla i hitnosti. Ako vam uz sajt treba nešto čega u paketu nema, na primer logo ili tekstovi koje pišemo mi, cenu kažemo pre početka rada.',
      },
    },
  ],
}

/** Kud kamera ide posle svake sekcije. */
const PUT: Smer[] = ['dole', 'desno', 'desno', 'dole', 'desno']

export default function CenePage() {
  return (
    <>
      <Zaglavlje />
      <main id="glavni-sadrzaj" className="pod">
        <Voznja put={PUT}>
        <Heroj
          boja="zuta"
          mrvice={[{ naziv: 'Cene' }]}
          natpis="Cene u evrima"
          naslov="Cenovnik u kom svaka usluga ima svoju cenu"
          className="heroj-siroko"
        >
          <p>
            Izrada i održavanje sajta, vođenje Google Ads-⁠a i Google profila. Uzimate samo ono što vam treba.
          </p>
          <ul className="z-dugmad">
            {usluge.map((u) => (
              <li key={u.href}>
                <a href={u.href} className="z-linija">{u.naziv}</a>
              </li>
            ))}
          </ul>
        </Heroj>

        <Traka boja="plava" naslov="Izrada sajta" id="izrada-sajta">
          <p>
            Plaćate jednom. Sajt je gotov za {sajtRok} od kad imamo vaše tekstove i fotografije.
          </p>
          <PaketiSajta />
        </Traka>

        <Traka boja="menta" naslov="Održavanje sajta" id="odrzavanje">
          <p>
            Nije obavezno i ne ulazi u cenu izrade. Izaberite prema tome koliko često menjate sajt.
          </p>
          <OdrzavanjeSajta />
          <p>{napomenaOHostingu}</p>
          <p>{napomenaODomenu}</p>
        </Traka>

        <Traka boja="breskva" naslov="Google Ads i Google Business profil" id="oglasi-i-profil">
          <p>
            Dve odvojene usluge. Uključite ono što vam treba, a iznos se menja odmah.
          </p>
          <CenaKalkulator />
          <p>
            Cene su konačne za naš rad. Budžet za oglase plaćate vi, direktno Google-⁠u.
          </p>
        </Traka>

        <Traka boja="pesak" naslov="Šta stoji iza ovog cenovnika" dve>
          <p>
            Za svaku uslugu smo posebno opisali šta plaćate i šta u cenu ne ulazi.
          </p>
          <VezeRedovi stavke={tekstoviOCenama} />
        </Traka>

        <Traka boja="bela" naslov="Pitanja o cenama" dve>
          <FaqAccordion
            pitanja={faqPitanja.mainEntity.map((item) => ({
              question: item.name,
              answer: item.acceptedAnswer.text,
            }))}
          />
        </Traka>
        </Voznja>
      </main>
      <Podnozje
        naslov="Niste sigurni šta vam treba?"
        opis="Recite nam čime se bavite, pa ćemo reći koja vam usluga treba, a koju možete da preskočite."
      />
    </>
  )
}
