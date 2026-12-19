import type { CSSProperties } from 'react'
import type { Metadata } from 'next'
import Zaglavlje from '@/components/zum/Zaglavlje'
import Podnozje from '@/components/zum/Podnozje'
import Voznja, { type Smer } from '@/components/svetla/Voznja'
import { Brojke, Heroj, Traka } from '@/components/svetla/delovi'
import Link from 'next/link'
import Image from 'next/image'
import BrowserFrame from '@/components/BrowserFrame'
import Cifre from '@/components/cene/Cifre'
import Crtez from '@/components/svetla/Crtez'
import { KombijiDnevno, KombiScena, Tacke } from '@/components/svetla/Milan'
import { OG_SLIKE } from '@/lib/og'

export const metadata: Metadata = {
  title: 'Slučaj: Mobilni Vulkanizer Milan',
  description:
    'Milan je za prvih pet meseci saradnje uložio 7.150 evra u Google Ads kampanju i sajt. Neto zarada je bila 21.850 evra, 306 odsto povraćaja po našem obračunu.',
  alternates: {
    canonical: 'https://www.duckfamilyteam.online/rezultati/mobilni-vulkanizer-milan',
  },
  openGraph: {
    images: OG_SLIKE,
    title: 'Slučaj: Mobilni Vulkanizer Milan | Duck Family Team',
    description: '306 odsto povraćaja na uloženo za pet meseci, po našem obračunu na osnovu brojki klijenta.',
    url: 'https://www.duckfamilyteam.online/rezultati/mobilni-vulkanizer-milan',
    type: 'article',
  },
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Početna', item: 'https://www.duckfamilyteam.online' },
    { '@type': 'ListItem', position: 2, name: 'Rezultati', item: 'https://www.duckfamilyteam.online/rezultati' },
    {
      '@type': 'ListItem',
      position: 3,
      name: 'Mobilni Vulkanizer Milan',
      item: 'https://www.duckfamilyteam.online/rezultati/mobilni-vulkanizer-milan',
    },
  ],
}

/** Odnos uloženog i neto zarade, za dužinu traka. */
const ULOZENO = 7150
const ZARADA = 21850

/** Kud kamera ide posle svake sekcije. */
const PUT: Smer[] = ['desno', 'dole', 'desno', 'desno', 'dole', 'desno', 'gore']

export default function MilanCaseStudyPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Zaglavlje />
      <main id="glavni-sadrzaj" className="pod">
        <Voznja put={PUT}>
        <Heroj
          boja="plava"
          mrvice={[{ naziv: 'Rezultati', href: '/rezultati' }, { naziv: 'Mobilni Vulkanizer Milan' }]}
          natpis="Google Ads, Google profil i sajt, mobilni servis za gume"
          naslov={<>Mobilni Vulkanizer Milan: 306&nbsp;odsto povraćaja za pet meseci</>}
          desno={<KombiScena opis="Crtež: kombi mobilnog vulkanizera vozi kroz grad" />}
        >
          <p>
            Milan vozi mobilni servis za gume iz Borče, po celom Beogradu. Sarađujemo od maja 2026, a kampanja se i dalje vodi.
          </p>
        </Heroj>

        {/* Milanove fotografije (vlasnik, 2026-12-19). Prolaznici su isečeni, a tablica
            mušterije zamućena. */}
        <Traka boja="koral" naslov="Na terenu, danju i noću">
          <ul className="ml-teren">
            <li className="ml-foto">
              <Image
                src="/img/milan-teren-kombi-nocu.webp"
                alt="Kombi Mobilnog vulkanizera Milana na noćnoj intervenciji, sa gumama u zadnjem delu"
                width={1055}
                height={670}
                sizes="(min-width: 821px) 44vw, 92vw"
              />
            </li>
            <li className="ml-foto">
              <Image
                src="/img/milan-teren-centar.webp"
                alt="Noćna intervencija na ulici: kombi pored automobila kom su skinuti točkovi"
                width={1200}
                height={1200}
                sizes="(min-width: 821px) 26vw, 46vw"
              />
            </li>
            <li className="ml-foto">
              <Image
                src="/img/milan-teren-guma.webp"
                alt="Provera pritiska u gumi pored kombija sa mašinom za montažu"
                width={1200}
                height={1500}
                sizes="(min-width: 821px) 26vw, 46vw"
              />
            </li>
          </ul>
        </Traka>

        <Traka boja="breskva" naslov="Od jednog do oko šest klijenata dnevno">
          <KombijiDnevno
            redovi={[
              { naziv: 'Pre saradnje', broj: 1, opis: 'oko jednog klijenta dnevno' },
              { naziv: 'Maj 2026', broj: 6, opis: 'oko šest klijenata dnevno' },
            ]}
          />
          <p>Ove brojke su Milanove, mi ih nismo merili.</p>
        </Traka>

        {/* P4-5: izveštaj o stanju kampanje za maj 2026; poslovi i zarada usmeno od klijenta,
            uz ogradu; dozvola vlasnika 2026-11-29. */}
        <Traka boja="bela" naslov="Prvi mesec, maj 2026" className="ml-mesec">
          <Brojke
            stavke={[
              { broj: '210', opis: 'konverzija, zabeležio Google Ads' },
              { broj: '126', opis: 'obavljenih poslova, prijavio Milan' },
              { broj: '5.210 €', opis: 'oko toliko čiste zarade, prijavio Milan' },
            ]}
          />
          <p>
            Prvih 30 dana kampanja je bila Search. Planirani dnevni budžet bio je 5.000{' '}dinara, ali klikova je bilo oko 50 dnevno, pa smo dodali i rezervnu kampanju za večernje sate, kada su intervencije skuplje.
          </p>
          <div className="ml-foto">
            <Image
              src="/img/milan-teren-tocak.webp"
              alt="Majstor postavlja točak na terensko vozilo podignuto dizalicom"
              width={1200}
              height={1240}
              sizes="(min-width: 821px) 36vw, 92vw"
            />
          </div>
        </Traka>

        <Traka boja="tamna" naslov="Svaka tačka je jedan poziv" dve>
          <Tacke ukupno={1109} oboje={706} />
          <Brojke
            stavke={[
              { broj: '1.109', opis: 'primljenih poziva, od maja do septembra 2026' },
              { broj: '706', opis: 'potvrđenih terena, obojene tačke' },
            ]}
          />
        </Traka>

        <Traka boja="zuta" naslov="Pet meseci, uloženo i zarađeno">
          <div className="ml-novac">
            <div className="ml-trake" style={{ '--odnos': ULOZENO / ZARADA } as CSSProperties}>
              <p>Uloženo u kampanju i sajt</p>
              <div className="mt-red mt-ulog">
                <i aria-hidden="true" />
                <b className="brojka"><Cifre tekst="7.150 €" /></b>
              </div>
              <p>Neto zarada, kada su plaćeni svi troškovi, radnici i popravke</p>
              <div className="mt-red mt-zarada">
                <i aria-hidden="true" />
                <b className="brojka"><Cifre tekst="21.850 €" /></b>
              </div>
            </div>
            <div className="iznos">
              <b><Cifre tekst="306%" /></b> povraćaja na uloženo
            </div>
          </div>
          <p>
            Povraćaj je naš obračun na osnovu ovih brojki. Uloženo je dato u dinarima (839.000 RSD) i preračunato u evre po srednjem kursu NBS iz oktobra 2026 (oko 117,3 RSD za 1 €).
          </p>
        </Traka>

        <Traka boja="menta" naslov="Šta trenutno vodimo za Milana">
          <ul className="ml-usluge">
            <li className="ploca">
              <Crtez prizor="profil" />
              <p>
                <Link href="/usluge/google-business-profil">Google Business profil</Link>: objave, fotografije i odgovor na svaku recenziju.
              </p>
            </li>
            <li className="ploca">
              <Crtez prizor="telefon" />
              <p>
                <Link href="/usluge/google-ads">Google Ads kampanje</Link>, svakodnevno pratimo i optimizujemo kampanju, budžet i ključne reči. Šta se za servise na terenu podešava drugačije piše na stranici{' '}
                <Link href="/usluge/google-ads-za-servise">Google Ads za servise</Link>.
              </p>
            </li>
            <li className="ploca">
              <Crtez prizor="katanac" />
              <p>
                <strong>Održavanje sajta</strong>, redovno ažuriranje sadržaja, cena i tehnička podrška.
              </p>
            </li>
          </ul>
        </Traka>

        {/* Snimak sajta stoji ovde, a ne uz brojke: dokazuje da sajt postoji, ne 306%. */}
        <Traka boja="pesak" naslov="Nov sajt, napravljen za pozive sa telefona" dve>
          <p className="natpis">Izrada sajta</p>
          <p>
            Pored kampanje i profila, izradili smo Milanu nov sajt. Na telefonu su dugme za poziv, WhatsApp i Viber odmah na prvom ekranu, a naslov kaže šta radi i gde: mobilni vulkanizer u Beogradu, 24h non-stop. Sajt ima osnovni SEO: naslove, opise i strukturisane podatke. Posebnu optimizaciju za AI asistente ne prodajemo, jer Google piše da za AI pretragu važi isti SEO.
          </p>
          <a href="https://www.mobilnivulkanizermilan.com" target="_blank" rel="noopener noreferrer" className="z-dugme">
            Posetite sajt
          </a>
          <div className="ml-snimci">
            <BrowserFrame
              url="mobilnivulkanizermilan.com"
              caption="mobilnivulkanizermilan.com, sajt koji smo izradili, snimak septembar 2026."
            >
              <Image
                src="/img/milan-vulkanizer-sajt-screenshot.webp"
                alt="Naslovna strana sajta mobilnivulkanizermilan.com koji smo izradili za Milana"
                width={1264}
                height={800}
                sizes="(min-width: 821px) 50vw, 92vw"
              />
            </BrowserFrame>
            <Image
              className="ml-telefon"
              src="/img/milan-vulkanizer-sajt-mobilni.webp"
              alt="Mobilni prikaz sajta mobilnivulkanizermilan.com koji smo izradili za Milana"
              width={382}
              height={760}
              sizes="230px"
            />
          </div>
        </Traka>
        </Voznja>
      </main>
      <Podnozje
        naslov="Želite sličan rezultat?"
        opis="Rezultat ne obećavamo. Pogledamo vašu firmu i kažemo šta je realno da očekujete."
      />
    </>
  )
}
