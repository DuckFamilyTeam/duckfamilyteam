import type { Metadata } from 'next'
import Zaglavlje from '@/components/zum/Zaglavlje'
import Podnozje from '@/components/zum/Podnozje'
import Voznja, { type Smer } from '@/components/svetla/Voznja'
import Crtez from '@/components/svetla/Crtez'
import { CeneRedovi, Dugmad, Heroj, Redovi, Traka } from '@/components/svetla/delovi'
import Link from 'next/link'
import FaqAccordion from '@/components/FaqAccordion'
import { ADRESA, ORGANIZACIJA_ID, RADNO_VREME } from '@/lib/firma'
import { gbpOsnovnaCena, gbpPostavkaCena, gbpDodatak, formatEvra } from '@/lib/cenaPodaci'
import { OG_SLIKE } from '@/lib/og'

/**
 * Tekst prepisan 2026-11-28 (P4-2, nalazi N-015 do N-018, N-022, N-024, N-030, N-040).
 * Podaci o tome ko vodi profile, izveštaju, fotografijama, recenzijama i ugovoru su
 * odgovori vlasnika na pitanje P-16 (2026-11-28). Raspored stranice se ne menja (P-8).
 */

// „od 9 do 22" iz jedinog izvora radnog vremena (lib/firma.ts).
const SAT_OD = Number(RADNO_VREME.otvara.slice(0, 2))
const SAT_DO = Number(RADNO_VREME.zatvara.slice(0, 2))

const OPIS = `Vodimo Google Business profil vaše firme: 2 objave i 1 fotografija nedeljno, odgovor na svaku recenziju, izveštaj u PDF-u. Bez ugovora, ${gbpOsnovnaCena} € mesečno.`

export const metadata: Metadata = {
  title: { absolute: 'Agencija za Google Business profil u Beogradu' },
  description: OPIS,
  alternates: {
    canonical: 'https://www.duckfamilyteam.online/usluge/google-business-profil',
  },
  openGraph: {
    images: OG_SLIKE,
    title: 'Agencija za Google Business profil u Beogradu',
    description: OPIS,
    url: 'https://www.duckfamilyteam.online/usluge/google-business-profil',
    type: 'website',
  },
}

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Vođenje Google Business profila',
  description: `Vođenje Google Business profila: 2 objave i 1 fotografija nedeljno, odgovor na svaku recenziju i mesečni izveštaj. Postavljanje i verifikacija profila ${gbpPostavkaCena} evra jednokratno, vođenje ${gbpOsnovnaCena} evra mesečno po profilu, bez ugovora.`,
  // Ista organizacija kao u app/layout.tsx, preko `@id`, ne nov entitet.
  provider: { '@id': ORGANIZACIJA_ID },
  areaServed: [
    { '@type': 'Country', name: 'Serbia' },
    { '@type': 'City', name: 'Beograd' },
  ],
  serviceType: 'Google Business Profile Management',
  offers: [
    {
      '@type': 'Offer',
      priceCurrency: 'EUR',
      price: String(gbpPostavkaCena),
      description: `Postavljanje i verifikacija profila, ${gbpPostavkaCena} evra jednokratno.`,
    },
    {
      '@type': 'Offer',
      priceCurrency: 'EUR',
      price: String(gbpOsnovnaCena),
      description: `Mesečno vođenje profila, ${gbpOsnovnaCena} evra mesečno po profilu.`,
    },
  ],
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Početna', item: 'https://www.duckfamilyteam.online' },
    { '@type': 'ListItem', position: 2, name: 'Google Business profil', item: 'https://www.duckfamilyteam.online/usluge/google-business-profil' },
  ],
}

// Pitanja za vidljivu sekciju FAQ. FAQPage markup je uklonjen 2026-11-27 (odluka
// vlasnika): Google ga od maja 2026 ne prikazuje (`znanje/08`).
const faqPitanja = [
  {
    question: 'Šta tačno radite svake nedelje?',
    answer: 'Napišemo i objavimo dve objave, postavimo jednu fotografiju i odgovorimo na svaku recenziju koja stigne. Jednom mesečno šaljemo izveštaj u PDF-u.',
  },
  {
    question: 'Ko piše objave i odakle su fotografije?',
    answer: 'Objave pišemo mi, o vašim uslugama i poslovima. Fotografije šaljete vi, sa terena, iz radionice ili iz radnje, a mi biramo koje idu na profil.',
  },
  {
    question: 'Da li odgovarate na recenzije u moje ime?',
    answer: 'Da. Odgovaramo čim recenzija stigne, u ime firme, i na dobre i na loše.',
  },
  {
    question: 'Da li potpisujemo ugovor?',
    answer: 'Ne. Radimo dok su obe strane zadovoljne. Kad poželite da prekinete, saradnja se završava istog trenutka.',
  },
  {
    question: 'Već imam profil. Da li plaćam postavljanje?',
    answer: `Ako je profil verifikovan i uredno popunjen, ne plaćate. Krećemo odmah od mesečnog vođenja, ${gbpOsnovnaCena} evra.`,
  },
  {
    question: 'Za koliko vremena profil počne da donosi pozive?',
    answer: 'To ne možemo da obećamo. Google ne objavljuje koliko objave i recenzije utiču na mesto na mapi, a broj poziva zavisi i od delatnosti i od konkurencije u vašem kraju.',
  },
]

const sta_radimo = [
  { title: 'Postavljanje i verifikacija', desc: 'Jednom, na početku. Otvaramo i verifikujemo profil, biramo kategorije i upisujemo usluge, opis, radno vreme i atribute.' },
  { title: '2 objave nedeljno', desc: 'Pišemo ih mi, o vašim uslugama, ponudama i poslovima koje ste završili.' },
  { title: '1 fotografija nedeljno', desc: 'Slike sa terena, iz radionice ili radnje šaljete nam vi, a mi biramo koja ide na profil.' },
  { title: 'Odgovor na svaku recenziju', desc: 'Odmah po stizanju, u ime vaše firme. I na pohvalu i na pritužbu.' },
  { title: 'Mesečni izveštaj', desc: 'Jednom mesečno, kao PDF fajl.' },
]

// N-018: umesto opštih kartica „Zašto Duck Family Team", stvarni podaci (P-16).
const ko_vodi = [
  { title: 'Nikola Stanković, lično', desc: 'On piše objave i odgovara na recenzije, bez posrednika. Danas vodi naš profil i profil Mobilnog vulkanizera Milana.' },
  { title: 'Bez ugovora', desc: 'Saradnja traje dok ste zadovoljni. Ako niste, prekidamo odmah.' },
  { title: 'Sremčica ili kod vas', desc: `Klijente primamo u Sremčici, ${ADRESA.ulica}, svakog dana od ${SAT_OD} do ${SAT_DO}, a možemo i da dođemo kod vas.` },
]

/** Kud kamera ide posle svake sekcije. */
const PUT: Smer[] = ['desno', 'dole', 'desno', 'desno', 'dole', 'desno']

export default function GoogleBusinessProfilPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Zaglavlje />
      <main id="glavni-sadrzaj" className="pod">
        <Voznja put={PUT}>
        <Heroj
          boja="menta"
          mrvice={[{ naziv: 'Google Business profil' }]}
          natpis="Vođenje profila i objave"
          naslov="Agencija za Google Business profil za lokalne firme"
          desno={<Crtez prizor="profil" opis="Google Business profil firme sa mapom, pet zvezdica i dugmetom za poziv" />}
        >
          <p>
            Kao agencija za Google Business profil preuzimamo objave, fotografije i odgovore na recenzije. Postavljanje {gbpPostavkaCena} evra, vođenje {gbpOsnovnaCena} evra mesečno.
          </p>
          <Dugmad>
            <Link href="#kontakt" className="z-dugme">Zakažite besplatnu konsultaciju</Link>
            <Link href="#cena" className="z-linija">Pogledaj cenu</Link>
          </Dugmad>
        </Heroj>

        <Traka boja="bela" naslov="Šta radi agencija za Google Business profil" dve>
          <p>
            Na Google mapi klijent bira firmu po onome što vidi na profilu: ocenama, odgovorima vlasnika, fotografijama i radnom vremenu. Profil je besplatan, ali traži posao svake nedelje. Taj posao preuzimamo: pišemo objave, objavljujemo fotografije koje nam pošaljete i odgovaramo na recenzije čim stignu.
          </p>
          <p>
            Google ne tvrdi da objave i fotografije podižu profil na mapi. Radimo ih zbog klijenta koji pre poziva otvori vaš profil i gleda da li firma radi i kako se ophodi prema ljudima.
          </p>
          <p>
            Za neke delatnosti važe i dodatna pravila. Apoteke, na primer, na profilu ne smeju da oglašavaju lekove na recept; šta sme da se objavi opisali smo u tekstu{' '}
            <Link href="/blog/google-business-profil-za-apoteke">Google Business profil za apoteke</Link>.
          </p>
        </Traka>

        <Traka boja="plava" naslov="Šta je uključeno u vođenje profila">
          <Redovi stavke={sta_radimo} />
        </Traka>

        <Traka boja="zuta" naslov="Koliko plaćate" id="cena" dve>
          <p>
            Cena ima dve stavke, jer su i poslovi dva. Postavljanje i verifikacija profila plaćaju se jednom, {gbpPostavkaCena} evra. Mesečno vođenje je {gbpOsnovnaCena} evra po profilu. Šta ulazi u cenu kod drugih i kako da uporedite ponude objasnili smo u tekstu o tome{' '}
            <Link href="/blog/cena-vodjenja-google-business-profila">koliko košta vođenje Google Business profila</Link>.
          </p>
          <CeneRedovi
            stavke={[
              {
                naziv: 'Postavljanje i verifikacija profila',
                opis: 'Otvaranje i verifikacija, kategorije, usluge, opis, radno vreme i atributi.',
                cena: `${formatEvra(gbpPostavkaCena)} / jednokratno`,
              },
              {
                naziv: 'Mesečno vođenje profila',
                opis: '2 objave i 1 fotografija nedeljno, odgovor na svaku recenziju, izveštaj u PDF-u.',
                cena: `${formatEvra(gbpOsnovnaCena)} / mesečno`,
              },
            ]}
          />
          <ul className="lista">
            <li>Više lokacija: svaka poslovnica ima svoj profil, pa je svaki sledeći profil još {gbpOsnovnaCena} evra mesečno. Kako se takvi profili vode bez duplikata pročitajte u tekstu o <Link href="/blog/google-business-profil-vise-lokacija">Google Business profilima za firme sa više lokacija</Link>.</li>
            <li>Pojačano objavljivanje: 4 objave i 2 fotografije nedeljno, za još {gbpDodatak.cena} evra mesečno.</li>
            <li>Ako je profil već verifikovan i uredan, postavljanje ne plaćate i krećemo od mesečnog vođenja.</li>
          </ul>
          <p>
            Ne radimo na ugovor. Saradnja traje dok su obe strane zadovoljne, a prekinuti je možete kad kažete, bez otkaznog roka. Za besplatnu konsultaciju dovoljno je 15 minuta: pogledamo vaš profil i kažemo šta mu fali. Sve naše cene su u{' '}
            <Link href="/cene">opštem cenovniku</Link>
            , a kako profil radi i šta Google o njemu piše je u{' '}
            <Link href="/blog/google-business-profil">vodiču za Google Business profil</Link>.
          </p>
        </Traka>

        <Traka boja="breskva" naslov="Ko vodi vaš profil" dve>
          <Redovi stavke={ko_vodi} />
        </Traka>

        {/* N-015: jedan stvaran profil, bez brojki koje nemamo. */}
        <Traka boja="pesak" naslov="Profil koji vodimo: Mobilni vulkanizer Milan" dve>
          <p>
            Za Mobilnog vulkanizera Milana vodimo Google Business profil, Google Ads kampanje i sajt. Brojke u studiji slučaja odnose se na kampanje; za sam profil ih ne objavljujemo odvojeno. Ako uz profil želite i oglase, pogledajte šta radimo kao{' '}
            <Link href="/usluge/google-ads">Google Ads agencija</Link>.
          </p>
          <Link href="/rezultati/mobilni-vulkanizer-milan" className="z-dugme z-tamno">Pogledaj studiju slučaja</Link>
        </Traka>

        <Traka boja="bela" naslov="Pitanja o Google Business profilu" dve>
          <FaqAccordion pitanja={faqPitanja} />
        </Traka>
        </Voznja>
      </main>
      <Podnozje
        naslov="Neka vas ljudi u okolini pronađu"
        opis="Pogledamo vaš profil na mapi i kažemo šta mu fali."
      />
    </>
  )
}
