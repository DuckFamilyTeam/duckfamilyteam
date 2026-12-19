import type { Metadata } from 'next'
import Zaglavlje from '@/components/zum/Zaglavlje'
import Podnozje from '@/components/zum/Podnozje'
import Voznja, { type Smer } from '@/components/svetla/Voznja'
import Cifre from '@/components/cene/Cifre'
import { Brojke, Dugmad, Heroj, Redovi, Traka } from '@/components/svetla/delovi'
import Link from 'next/link'
import PhoneCta from '@/components/PhoneCta'
import MapaServisa from '@/components/MapaServisa'
import { ORGANIZACIJA_ID, SITE_URL } from '@/lib/firma'
import { adsVodjenjeCena } from '@/lib/cenaPodaci'
import { OG_SLIKE } from '@/lib/og'

/**
 * Nova stranica P5 (run „SEO prepravka, fokus Beograd"). Tekst odobren 2026-12-03
 * („Odobravam"), demo 11b odobren 2026-12-03 („Odobravam demo"). Raspored i oblici sekcija:
 * `04_SEO_Analitika/arhitektura-sajta.md` (H12, D4, U1, D3, cena, F1, futer). Namerno bez
 * mreže kartica, liste koraka sa krugovima, cene u okviru i FAQ harmonike, koje imaju
 * ostale stranice usluga. Sve brojke su već objavljene na `/rezultati/mobilni-vulkanizer-milan`,
 * `/blog/google-ads-servis-bele-tehnike-pogresne-pretrage` i `/usluge/google-ads`.
 */

const PUTANJA = '/usluge/google-ads-za-servise'
const URL_STRANE = `${SITE_URL}${PUTANJA}`
const NASLOV = 'Google Ads za servise: oglas samo tamo gde izlazite'
const OPIS =
  'Google Ads za servise koji idu kod kupca: oglas samo u delovima grada gde radite, u vašem radnom vremenu, uz dva primera iz Beograda i cenu vođenja.'

export const metadata: Metadata = {
  title: { absolute: NASLOV },
  description: OPIS,
  alternates: { canonical: URL_STRANE },
  openGraph: { images: OG_SLIKE, title: NASLOV, description: OPIS, url: URL_STRANE, type: 'website' },
}

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Google Ads za servise',
  serviceType: 'Google Ads za servise',
  description: `Vođenje Google Ads kampanja za servise koji idu kod kupca: oglas u delovima grada gde servis radi, u radnom vremenu servisa, sa grupama oglasa po vrsti popravke i negativnim rečima. Vođenje ${adsVodjenjeCena} evra mesečno, bez ugovora.`,
  // Ista organizacija kao u app/layout.tsx, preko `@id`, ne nov entitet.
  provider: { '@id': ORGANIZACIJA_ID },
  // Beograd prvi; rad i sa celom Srbijom (odluka vlasnika 2026-11-25).
  areaServed: [
    { '@type': 'City', name: 'Beograd' },
    { '@type': 'Country', name: 'Serbia' },
  ],
  offers: {
    '@type': 'Offer',
    priceCurrency: 'EUR',
    price: String(adsVodjenjeCena),
    description: `Mesečno vođenje Google Ads kampanja, ${adsVodjenjeCena} evra mesečno.`,
  },
}

// `/usluge` nema svoju stranicu, pa je u mrvici „Usluge" tekst bez linka, a lista ima tri stavke.
const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Početna', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'Google Ads', item: `${SITE_URL}/usluge/google-ads` },
    { '@type': 'ListItem', position: 3, name: 'Servisi na terenu', item: URL_STRANE },
  ],
}

// JSON-LD bez `<` u sadržaju (node_modules/next/dist/docs/01-app/02-guides/json-ld.md).
const ld = (o: object) => JSON.stringify(o).replace(/</g, '\\u003c')

const milan = [
  { broj: '7.150', jedinica: 'evra', opis: 'uloženo u kampanju i sajt' },
  { broj: '1.109', opis: 'poziva' },
  { broj: '706', opis: 'potvrđenih terena' },
  { broj: '21.850', jedinica: 'evra', opis: 'neto zarade' },
]

const podesavanja = [
  {
    title: 'Područje, ne ceo grad',
    desc: 'Oglas ide samo u delove grada do kojih stižete. Specijaltehnik se prikazuje u Borči i Zemunu. Posle šest meseci pozivi su stizali i sa adresa van tog područja. To je bila jedna od grešaka koje smo ispravili.',
  },
  {
    title: 'Sati kad radite',
    desc: 'Oglas se vrti u vašem pravom radnom vremenu. Milanu smo već u prvom mesecu dodali rezervnu kampanju za večernje sate, kada su intervencije skuplje.',
  },
  {
    title: 'Grupe po onome što popravljate',
    desc: 'Specijaltehnik ima tri grupe oglasa: Bosch, Siemens i hitne intervencije. Tako tekst oglasa odgovara onome što je čovek ukucao.',
  },
  {
    title: 'Pretrage koje ne donose posao',
    desc: 'Negativne reči sklanjaju upite koji liče na vaš posao, a nisu. Kod Specijaltehnika su se pojavili kupovina motora, auto hladnjaci, Beko mašine i Xiaomi usisivači.',
  },
]

// Pitanja bez harmonike i bez FAQPage markupa (Google ga od maja 2026 ne prikazuje, znanje/08).
const pitanja = [
  {
    title: 'Radite li samo sa servisima iz Beograda?',
    desc: 'Oba servisa sa ove stranice su iz Borče, i Beograd nam je na prvom mestu. Radimo i sa servisima iz drugih gradova u Srbiji.',
  },
  {
    title: 'Koliki budžet za oglase treba?',
    desc: 'Zavisi od toga koliko ljudi u vašem području traži uslugu i koliko tamo košta klik. Milanov planirani dnevni budžet na početku bio je 5.000 dinara, a Specijaltehniku smo ga podigli sa 1.200 na 2.000 dinara dnevno. Na konsultaciji vam kažemo od čega bismo krenuli kod vas.',
  },
  {
    title: 'Već sam prihvatao Google-ove predloge. Da li je to problem?',
    desc: 'Ne mora da bude. Procenat uz predlog je ocena naloga, a ne zarada, pa gledamo šta se tačno promenilo u kampanji. Pregled naloga je besplatan.',
  },
  {
    title: 'Ko vodi kampanju?',
    desc: 'Kampanju vodi Nikola, a Anđela radi analizu i podatke. Na upit odgovaramo u roku od 24 sata.',
  },
]

/** Kud kamera ide posle svake sekcije. */
const PUT: Smer[] = ['desno', 'dole', 'desno', 'desno', 'gore']

export default function GoogleAdsZaServisePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld(breadcrumbSchema) }} />
      <Zaglavlje />
      <main id="glavni-sadrzaj" className="pod">
        <Voznja put={PUT}>
        <Heroj
          boja="menta"
          mrvice={[{ naziv: 'Usluge' }, { naziv: 'Google Ads', href: '/usluge/google-ads' }, { naziv: 'Servisi na terenu' }]}
          natpis="Usluga, servisi na terenu"
          naslov="Google Ads za servise koji idu kod kupca"
          className="heroj-mapa"
          desno={
            <figure>
              <MapaServisa opisId="mapa-opis" />
              <figcaption>
                <div className="karta-legenda" aria-hidden="true">
                  <span><i />Specijaltehnik</span>
                  <span><i />Milan</span>
                </div>
                <p id="mapa-opis">
                  Borča: odatle na teren kreću oba servisa sa ove stranice. Specijaltehnik se oglašava za Borču i Zemun, a Milan za delove Beograda u kojima radi.
                </p>
              </figcaption>
            </figure>
          }
        >
          <p>
            Google Ads za servise radi kad se oglas prikazuje samo tamo gde izlazite, dok radite, i ljudima kojima treba vaša popravka.
          </p>
          <Dugmad>
            <Link href="#kontakt" className="z-dugme">Zakažite besplatnu konsultaciju</Link>
            <PhoneCta location="servisi_hero" className="z-linija" />
          </Dugmad>
        </Heroj>

        <Traka boja="tamna" naslov="Mobilni vulkanizer: pet meseci kampanje">
          <p className="natpis">Mobilni Vulkanizer Milan, od maja do septembra 2026.</p>
          <Brojke stavke={milan} />
          <p>
            Brojke su Milanove, a račun povraćaja je naš. Ceo slučaj, mesec po mesec, je{' '}
            <Link href="/rezultati/mobilni-vulkanizer-milan">na stranici o Milanu</Link>
            .
          </p>
        </Traka>

        <Traka boja="bela" naslov="Šta Google Ads za servise podešava drugačije">
          <p>
            Servis koji dolazi kod kupca ne prodaje isto što i radnja. Kupac je kod kuće, sa kvarom, i traži nekoga ko može da stigne. Zato se kampanja gradi oko četiri stvari.
          </p>
          <Redovi stavke={podesavanja} />
        </Traka>

        <Traka boja="plava" naslov={<>Servis bele tehnike: kad&nbsp;počnu da zovu pogrešni ljudi</>} dve>
          <Redovi
            koraci
            stavke={[
              { title: 'Problem', desc: 'Specijaltehnik je posle šest meseci dobre kampanje počeo da dobija pozive za kvarove koje ne popravlja. Nekoliko puta je prihvatio Google-ove predloge za poboljšanje naloga i sam ograničio cenu klika.' },
              { title: 'Šta smo uradili', desc: 'Ispravili smo greške i ostavili mu kratko uputstvo, pa kampanju sada održava sam, a nas zove kad zapne.' },
              { title: 'Rezultat', desc: 'Ponovo zovu ljudi sa pravim kvarom. Početkom novembra 2026. oglas je bio prvi u 68% prikaza.' },
            ]}
          />
          <Link href="/blog/google-ads-servis-bele-tehnike-pogresne-pretrage" className="z-link">
            Pročitajte ceo slučaj Specijaltehnik
          </Link>
        </Traka>

        <Traka boja="zuta" naslov="Koliko košta" dve>
          <p className="iznos">
            <b><Cifre tekst={`${adsVodjenjeCena} evra`} /></b> mesečno
          </p>
          <p>
            Vođenje Google Ads kampanja košta isto kao za svaku drugu delatnost. Budžet za oglase plaćate direktno Google-⁠u i sami odlučujete koliki je. Ugovora i otkaznog roka nema.
          </p>
          <Link href="/cene" className="z-dugme z-tamno">Pogledajte sve cene</Link>
        </Traka>

        {/* Pitanja bez harmonike, pitanje pa odgovor. */}
        <Traka boja="breskva" naslov="Pitanja servisa" dve>
          <Redovi stavke={pitanja} />
        </Traka>
        </Voznja>
      </main>
      <Podnozje
        naslov="Imate servis koji ide kod kupca?"
        opis="Recite nam gde izlazite i šta popravljate. Za 15 minuta vam kažemo kako bi kampanja izgledala kod vas."
      />
    </>
  )
}
