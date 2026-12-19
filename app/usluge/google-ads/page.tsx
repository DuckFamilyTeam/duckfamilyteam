import type { Metadata } from 'next'
import Zaglavlje from '@/components/zum/Zaglavlje'
import Podnozje from '@/components/zum/Podnozje'
import Voznja, { type Smer } from '@/components/svetla/Voznja'
import Crtez from '@/components/svetla/Crtez'
import { Brojke, CeneRedovi, Dugmad, Heroj, Redovi, Traka } from '@/components/svetla/delovi'
import Link from 'next/link'
import FaqAccordion from '@/components/FaqAccordion'
import { ORGANIZACIJA_ID } from '@/lib/firma'
import { adsVodjenjeCena, adsStavke, analizaOpcije, formatEvra } from '@/lib/cenaPodaci'
import { OG_SLIKE } from '@/lib/og'

/**
 * Tekst prepisan 2026-11-29 (P4-3, nalazi N-022, N-024, N-028, N-034, N-043).
 * Primarna reč „Google Ads agencija" (P-5). Podaci o Milanovom prvom mesecu (maj 2026)
 * su iz `01_Klijent_Mobilni_Vulkanizer` (konverzije iz panela; poslovi i zarada usmeno
 * od klijenta, uz ogradu), uz dozvolu vlasnika. Raspored stranice se ne menja (P-8).
 */

const adsPostavkaCena = adsStavke.find((s) => s.id === 'postavka')!.cena
const adsGa4Cena = adsStavke.find((s) => s.id === 'ga4-konekcija')!.cena
const adsGbpCena = adsStavke.find((s) => s.id === 'gbp-konekcija')!.cena
const analizaPuna = analizaOpcije.find((a) => a.id === 'puna')!.cena
const analizaAktivne = analizaOpcije.find((a) => a.id === 'aktivne')!.cena

const NASLOV = 'Google Ads agencija u Beogradu: vođenje kampanja'
const OPIS = `Google Ads agencija za lokalne firme u Beogradu: Search kampanje koje mere pozive, mesečni izveštaj u PDF-u, bez ugovora. Vođenje ${adsVodjenjeCena} € mesečno.`

export const metadata: Metadata = {
  title: { absolute: NASLOV },
  description: OPIS,
  alternates: {
    canonical: 'https://www.duckfamilyteam.online/usluge/google-ads',
  },
  openGraph: {
    images: OG_SLIKE,
    title: NASLOV,
    description: OPIS,
    url: 'https://www.duckfamilyteam.online/usluge/google-ads',
    type: 'website',
  },
}

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Vođenje Google Ads kampanja',
  description: `Vođenje Google Ads kampanja za lokalne firme: Search, Performance Max, Shopping, Display i remarketing, uz merenje poziva i mesečni izveštaj. Vođenje ${adsVodjenjeCena} evra mesečno, bez ugovora.`,
  // Ista organizacija kao u app/layout.tsx, preko `@id`, ne nov entitet.
  provider: { '@id': ORGANIZACIJA_ID },
  areaServed: [
    { '@type': 'Country', name: 'Serbia' },
    { '@type': 'City', name: 'Beograd' },
  ],
  serviceType: 'Google Ads PPC',
  offers: {
    '@type': 'Offer',
    priceCurrency: 'EUR',
    price: String(adsVodjenjeCena),
    description: `Mesečno vođenje Google Ads kampanja, ${adsVodjenjeCena} evra mesečno.`,
  },
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Početna', item: 'https://www.duckfamilyteam.online' },
    { '@type': 'ListItem', position: 2, name: 'Google Ads', item: 'https://www.duckfamilyteam.online/usluge/google-ads' },
  ],
}

// Pitanja za vidljivu sekciju FAQ. FAQPage markup je uklonjen 2026-11-27 (odluka
// vlasnika): Google ga od maja 2026 ne prikazuje (`znanje/08`).
const faqPitanja = [
  {
    question: 'Koliko košta vođenje Google Ads kampanja?',
    answer: `Mesečno vođenje je ${adsVodjenjeCena} evra. U to ulazi svakodnevno praćenje kampanje, izmene ključnih i negativnih reči i mesečni izveštaj u PDF-u. Jednokratna postavka kampanje, bez vođenja, je ${adsPostavkaCena} evra po kampanji. Budžet za klikove plaćate Google-⁠u odvojeno.`,
  },
  {
    question: 'Za koliko se vide prvi rezultati?',
    answer: 'Kod Mobilnog vulkanizera Milana već u prvom mesecu, u maju 2026. Google Ads je zabeležio 210 konverzija, a Milan je prijavio 126 obavljenih poslova i oko 5.210 evra čiste zarade. Poslove i zaradu naveo je on; mi ih nismo merili.',
  },
  {
    question: 'Šta piše u mesečnom izveštaju?',
    answer: 'Koliko je potrošeno, koliko je bilo poziva i konverzija, koliko je ljudi videlo oglase, prosečna cena klika i cena po klijentu, i da li kampanje rade kako treba. Šaljemo ga kao PDF.',
  },
  {
    question: 'Moram li da potpišem ugovor na godinu dana?',
    answer: 'Ne. Ugovora nema, a saradnju prekidate kad odlučite, bez otkaznog roka.',
  },
  {
    question: 'Da li garantujete prvo mesto?',
    answer: 'Ne. Mesto oglasa zavisi od aukcije: od ponude, kvaliteta oglasa i stranice i od konkurencije. Kod Specijaltehnika je početkom novembra 2026. oglas bio prvi u 68% prikaza, ali to je merenje, a ne obećanje.',
  },
]

// N-028: svaka vrsta ima stvaran primer ili jasan uslov (odgovor vlasnika, 2026-11-29).
const kampanje = [
  {
    title: 'Search kampanje',
    desc: 'Oglas u rezultatima pretrage, za ljude koji traže vašu uslugu. Ovako vodimo Mobilnog vulkanizera Milana i Specijaltehnik.',
  },
  {
    title: 'Performance Max',
    desc: 'Google sam raspoređuje oglase na pretragu, mapu, YouTube i druge svoje mreže. Specijaltehnik ga je imao pre nas, bez rezultata, pa smo ga prebacili na Search.',
  },
  {
    title: 'Shopping kampanje',
    desc: 'Proizvod sa slikom i cenom u pretrazi, za online prodavnice. Vodili smo ih za jednu prodavnicu igračaka.',
  },
  {
    title: 'Display mreža',
    desc: 'Baneri na sajtovima i u aplikacijama. Radili smo ih za istu prodavnicu igračaka.',
  },
  {
    title: 'Remarketing',
    desc: 'Oglasi za ljude koji su već bili na vašem sajtu. Uvodimo ga kad sajt već ima redovne posete.',
  },
  {
    title: 'Lokalno ciljanje',
    desc: 'Oglas samo tamo gde izlazite na teren. Za Specijaltehnik su to Borča i Zemun, a za Milana delovi Beograda u kojima radi.',
  },
]

const proces = [
  {
    title: 'Analiza tržišta i konkurencije',
    desc: 'Pre pokretanja gledamo ko se već oglašava, šta nudi i koje fraze ljudi stvarno kucaju. Specijaltehniku smo tako našli ponudu koju malo ko ima: besplatan dolazak u Borči.',
  },
  {
    title: 'Grupe oglasa i ključne reči',
    desc: 'Reči delimo u grupe po onome što ljudi traže. Kod Specijaltehnika su to Bosch, Siemens i hitne intervencije.',
  },
  {
    title: 'Oglasi',
    desc: 'Pišemo oglase koji vode na poziv ili formu. Ako stranica na koju oglas vodi koči poziv, predlažemo izmene.',
  },
  {
    title: 'Merenje',
    desc: 'Podešavamo da se klik na broj telefona beleži kao konverzija, pa se vidi koje reči i oglasi dovode do poziva.',
  },
  {
    title: 'Praćenje i izmene',
    desc: 'Čitamo izveštaj termina pretrage, dodajemo negativne reči i gasimo ono što troši bez poziva.',
  },
  {
    title: 'Mesečni izveštaj',
    desc: 'Jednom mesečno, u PDF-u: potrošnja, pozivi, konverzije, broj prikaza, prosečna cena klika, cena po klijentu i da li kampanje rade kako treba.',
  },
]

/** Kud kamera ide posle svake sekcije. */
const PUT: Smer[] = ['desno', 'dole', 'desno', 'dole', 'desno']

export default function GoogleAdsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Zaglavlje />
      <main id="glavni-sadrzaj" className="pod">
        <Voznja put={PUT}>
        <Heroj
          boja="koral"
          mrvice={[{ naziv: 'Google Ads' }]}
          natpis="Google Ads"
          naslov="Google Ads agencija za firme koje žive od poziva"
          desno={<Crtez prizor="telefon" opis="Google Ads: oglas u pretrazi sa dugmetom za poziv" />}
        >
          <p>
            Kao Google Ads agencija vodimo Search kampanje za lokalne firme i merimo pozive koje donose. Mesečno vođenje {adsVodjenjeCena} evra, bez ugovora.
          </p>
          <Dugmad>
            <Link href="#kontakt" className="z-dugme z-tamno">Zakažite besplatnu konsultaciju</Link>
            <Link href="#cena" className="z-linija">Pogledaj cenu</Link>
          </Dugmad>
        </Heroj>

        <Traka boja="bela" naslov="Zašto Google Ads" dve>
          <p>
            Google u Srbiji ima 96% pretraga (StatCounter, oktobar 2026). Kad neko traži hitnu uslugu, traži je tamo, a oglas se pojavi baš u tom trenutku. Organski rezultat za istu pretragu gradi se mesecima.
          </p>
          <p>
            Plaćate klik, ne prikaz oglasa. Budžet, sate u kojima se oglas prikazuje i područje zadajete vi, od jednog naselja do cele Srbije.
          </p>
          <Brojke
            stavke={[
              { broj: '96,1%', opis: 'Google udeo u pretrazi u Srbiji (StatCounter, oktobar 2026)' },
              { broj: '126', opis: 'poslova u prvom mesecu, Mobilni vulkanizer Milan, maj 2026 (podatak klijenta)', href: '/rezultati/mobilni-vulkanizer-milan' },
              { broj: '306%', opis: 'Povraćaj na uloženo, Mobilni Vulkanizer Milan, 5 meseci (naš obračun)', href: '/rezultati/mobilni-vulkanizer-milan' },
            ]}
          />
        </Traka>

        <Traka boja="plava" naslov="Vrste kampanja koje vodimo">
          <p>
            Za lokalne servise skoro uvek počinjemo od Search kampanje, jer ona prikazuje oglas onome ko u tom trenutku traži uslugu. Ostale vrste uvodimo kad za njih postoji razlog.
          </p>
          <Redovi stavke={kampanje} />
          {/* N-034: drugi stvaran slučaj, ranije bez dolaznog linka sa usluge. */}
          <p>
            Kako smo Specijaltehniku popravili kampanju koja je počela da troši na pogrešne pozive opisali smo u tekstu{' '}
            <Link href="/blog/google-ads-servis-bele-tehnike-pogresne-pretrage">Google Ads za servis bele tehnike</Link>. Kako kampanju podešavamo za servise koji izlaze na teren piše na stranici{' '}
            <Link href="/usluge/google-ads-za-servise">Google Ads za servise</Link>.
          </p>
        </Traka>

        <Traka boja="menta" naslov={<>Kako radimo kao Google&nbsp;Ads agencija</>} dve>
          <Redovi stavke={proces} koraci />
        </Traka>

        {/* N-043: cenovne upite nosi tekst o ceni, ova sekcija daje našu cenu. */}
        <Traka boja="zuta" naslov="Cena vođenja kod nas" id="cena">
          <CeneRedovi
            stavke={[
              { naziv: 'Mesečno vođenje Google Ads kampanja', cena: `${formatEvra(adsVodjenjeCena)} / mesečno` },
              { naziv: 'Jednokratna postavka kampanje, bez mesečnog vođenja', cena: `${formatEvra(adsPostavkaCena)} / kampanja` },
              { naziv: 'Detaljna analiza naloga, sa istorijom kampanja i proverom konverzija', cena: formatEvra(analizaPuna) },
              { naziv: 'Detaljna analiza naloga, samo trenutne aktivne kampanje', cena: formatEvra(analizaAktivne) },
              { naziv: 'Povezivanje GA4 sa Google Ads nalogom', cena: formatEvra(adsGa4Cena) },
              { naziv: 'Povezivanje Google Business profila sa Google Ads nalogom', cena: formatEvra(adsGbpCena) },
            ]}
          />
          <p>
            Kampanje lično vodi Nikola Stanković. Ugovora nema, a saradnja traje dok su obe strane zadovoljne. Ovo je cena našeg rada; koliko ide Google-⁠u i kako da izračunate budžet objasnili smo u tekstu{' '}
            <Link href="/blog/koliko-kosta-google-ads">Google oglašavanje cena</Link>
            . Uz kampanju Milanu vodimo i profil na mapi, a šta tu radimo piše na stranici{' '}
            <Link href="/usluge/google-business-profil">agencija za Google Business profil</Link>.
          </p>
        </Traka>

        <Traka boja="bela" naslov="Pitanja o Google Ads oglašavanju" dve>
          <FaqAccordion pitanja={faqPitanja} />
        </Traka>
        </Voznja>
      </main>
      <Podnozje
        naslov="Da vidimo da li vam se oglasi isplate"
        opis="Pogledamo šta ljudi u vašem kraju traže i procenimo budžet pre nego što bilo šta platite."
      />
    </>
  )
}
