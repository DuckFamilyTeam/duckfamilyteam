import type { Metadata } from 'next'
import Zaglavlje from '@/components/zum/Zaglavlje'
import Podnozje from '@/components/zum/Podnozje'
import Voznja, { type Smer } from '@/components/svetla/Voznja'
import Crtez from '@/components/svetla/Crtez'
import { Brojke, Heroj, Traka } from '@/components/svetla/delovi'
import Link from 'next/link'
import Image from 'next/image'
import BrowserFrame from '@/components/BrowserFrame'
import { slucajMilanBrojke, slucajMilanHref } from '@/lib/slucajMilan'
import { OG_SLIKE } from '@/lib/og'

/**
 * Tekst prepisan 2026-11-29 (P4-4, nalazi N-051, N-034, N-027). Mesta klijenata: odgovor
 * vlasnika od 2026-11-29. Ostali klijenti se samo pominju, bez opisa saradnje (vlasnik,
 * 2026-11-29). Brojke Specijaltehnika su iz slučaja na blogu (Google Ads nalog, početak
 * novembra 2026).
 */


const specijaltehnikBrojke = [
  { value: '76%', label: 'gornji oglasi' },
  { value: '68%', label: 'prvi oglas' },
  { value: '100%', label: 'udeo u prikazima' },
]

// H1, pasus i opis: izbor vlasnika 2026-12-02. Prosek 4.370 = 21.850 / 5 meseci.
const OPIS =
  'Mobilni Vulkanizer Milan: 7.150 evra uloženo, 21.850 evra neto zarade za pet meseci, po našem obračunu. Specijaltehnik: oglas prvi u 68% prikaza.'

export const metadata: Metadata = {
  title: 'Rezultati klijenata',
  description: OPIS,
  alternates: {
    canonical: 'https://www.duckfamilyteam.online/rezultati',
  },
  openGraph: {
    images: OG_SLIKE,
    title: 'Rezultati klijenata | Duck Family Team',
    description: OPIS,
    url: 'https://www.duckfamilyteam.online/rezultati',
    type: 'website',
  },
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Početna', item: 'https://www.duckfamilyteam.online' },
    { '@type': 'ListItem', position: 2, name: 'Rezultati', item: 'https://www.duckfamilyteam.online/rezultati' },
  ],
}

/** Kud kamera ide posle svake sekcije. */
const PUT: Smer[] = ['desno', 'dole', 'desno']

export default function RezultatiPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Zaglavlje />
      <main id="glavni-sadrzaj" className="pod">
        <Voznja put={PUT}>
        <Heroj
          boja="breskva"
          mrvice={[{ naziv: 'Rezultati' }]}
          natpis="Ono što možemo da dokažemo"
          naslov="7.150 evra uloženo, 21.850 evra zarade"
          desno={<Crtez prizor="rezultat" />}
        >
          <p>
            To je Mobilni Vulkanizer Milan, za prvih pet meseci saradnje: u proseku 4.370 evra čiste zarade mesečno. Brojke je dao Milan, a obračun je naš. Za Specijaltehnik pokazujemo podatke iz Google Ads naloga. Žive Google recenzije su na našoj početnoj strani.
          </p>
        </Heroj>

        <Traka boja="tirkiz" naslov={<>Mobilni Vulkanizer Milan, 306&nbsp;odsto povraćaja za pet meseci</>}>
          <p className="natpis">Google Ads &amp; SEO</p>
          <Brojke stavke={slucajMilanBrojke.map((b) => ({ broj: b.value, opis: b.label }))} />
          <div className="rz-red">
            <div>
              <p>
                7.150 evra uloženo, 21.850 evra neto zarade posle svih troškova, u pet meseci. Povraćaj je naš obračun na osnovu brojki koje je dao klijent. Kampanja se i dalje vodi.
              </p>
              <Link href={slucajMilanHref} className="z-dugme">Pročitaj ceo slučaj</Link>
            </div>
            <BrowserFrame url="mobilnivulkanizermilan.com">
              <Image
                src="/img/milan-vulkanizer-sajt-screenshot.webp"
                alt="Naslovna strana sajta mobilnivulkanizermilan.com koji smo izradili za Milana"
                width={1264}
                height={800}
                sizes="(min-width: 821px) 50vw, 92vw"
              />
            </BrowserFrame>
          </div>
        </Traka>

        {/* N-051, N-034: podaci iz Google Ads naloga. */}
        <Traka boja="zuta" naslov="Specijaltehnik, kampanja vraćena na prave pozive">
          <p className="natpis">Google Ads</p>
          <Brojke stavke={specijaltehnikBrojke.map((b) => ({ broj: b.value, opis: b.label }))} />
          <p>Prikazi oglasa, početak novembra 2026, iz Google Ads naloga.</p>
          <p>
            Servis bele tehnike iz Borče. Kampanju smo prebacili sa Performance Max na Search i podelili na Bosch, Siemens i hitne intervencije. Posle šest meseci počela je da troši na pogrešne pretrage, pa smo je popravili.
          </p>
          <Link href="/blog/google-ads-servis-bele-tehnike-pogresne-pretrage" className="z-dugme z-tamno">Pročitaj ceo slučaj</Link>
        </Traka>

        {/* Samo pominjanje, bez opisa saradnje (vlasnik, 2026-11-29). */}
        <Traka boja="pesak" naslov="Ostali klijenti" dve>
          <p>
            Sarađivali smo i sa Tepih Servisom Jevtić, Diviana Beauty Studiom i Shara Mara Nails, a povremeno im pomažemo kad im zaškripi.
          </p>
        </Traka>
        </Voznja>
      </main>
      <Podnozje />
    </>
  )
}
