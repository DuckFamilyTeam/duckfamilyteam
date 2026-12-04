import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import NewsletterForm from '@/components/NewsletterForm'
import Potpis from '@/components/Potpis'
import { adsStavke, adsVodjenjeCena } from '@/lib/cenaPodaci'

const adsPostavkaCena = adsStavke.find((s) => s.id === 'postavka')?.cena ?? 70

// Gornja granica potrošnje u mesecu je 30,4 puta prosečan dnevni budžet (pravilo je objašnjeno niže u tekstu).
const primeriBudzeta = [5, 10, 20].map((dnevni) => {
  const googleMesecno = Math.round(dnevni * 30.4)
  return { dnevni, googleMesecno, ukupno: googleMesecno + adsVodjenjeCena }
})

const NASLOV = 'Google oglašavanje cena: kako se računa budžet'
const OPIS =
  'Google oglašavanje cena u Srbiji: dnevni budžet od 10 evra je najviše 304 evra mesečno. Kako se računa budžet, cena klika i šta se plaća agenciji.'

// Isto kao članci iz P4-1 i P4-2: red do ~66 znakova (em, ne ch), naslovi sa
// text-balance, kratka reč ne ostaje sama u poslednjem redu.
const H2 = 'font-display font-medium text-2xl md:text-3xl lg:text-4xl text-ink-text leading-tight text-balance'
const P = 'leading-relaxed max-w-[32em] text-pretty'

export const metadata: Metadata = {
  // P4-3 (2026-11-29): CTR eksperiment iz stavke 78 zatvoren (47 dana pre izmene 2026-10-05:
  // 137 prikaza, 3 klika; 47 dana posle: 263 prikaza, 1 klik), pa naslov nosi primarnu reč
  // „Google oglašavanje cena" iz mape (N-043).
  title: { absolute: 'Google oglašavanje cena: koliko košta Google Ads' },
  description: OPIS,
  alternates: {
    canonical: 'https://www.duckfamilyteam.online/blog/koliko-kosta-google-ads',
  },
  openGraph: {
    title: 'Google oglašavanje cena: koliko košta Google Ads',
    description: OPIS,
    url: 'https://www.duckfamilyteam.online/blog/koliko-kosta-google-ads',
    type: 'article',
    publishedTime: '2026-08-19',
    modifiedTime: '2026-11-29',
    authors: ['Duck Family Team'],
    images: [
      {
        url: 'https://www.duckfamilyteam.online/img/blog/koliko-kosta-google-ads.jpg',
        width: 1200,
        height: 630,
        alt: 'Raspodela mesečnog budžeta za Google Ads kampanju',
      },
    ],
  },
}

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: NASLOV,
  description: OPIS,
  image: 'https://www.duckfamilyteam.online/img/blog/koliko-kosta-google-ads.jpg',
  datePublished: '2026-08-19',
  dateModified: '2026-11-29',
  wordCount: 1835,
  author: {
    '@type': 'Organization',
    name: 'Duck Family Team',
    url: 'https://www.duckfamilyteam.online',
  },
  publisher: {
    '@type': 'Organization',
    name: 'Duck Family Team',
    logo: {
      '@type': 'ImageObject',
      url: 'https://www.duckfamilyteam.online/img/logo-za-nasu-agenciju.png',
    },
  },
  mainEntityOfPage: {
    '@type': 'WebPage',
    '@id': 'https://www.duckfamilyteam.online/blog/koliko-kosta-google-ads',
  },
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Početna', item: 'https://www.duckfamilyteam.online' },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.duckfamilyteam.online/blog' },
    { '@type': 'ListItem', position: 3, name: 'Google oglašavanje cena', item: 'https://www.duckfamilyteam.online/blog/koliko-kosta-google-ads' },
  ],
}

/**
 * Pitanja i odgovori za vidljivu sekciju na dnu teksta. FAQPage markup je uklonjen
 * 2026-11-27 (odluka vlasnika): Google ga od maja 2026 ne prikazuje (`znanje/08`).
 */
const faqs: { q: string; a: string }[] = [
  {
    q: 'Da li Google Ads ima minimalni budžet?',
    a: 'Google ne propisuje fiksnu cenu ni mesečnu pretplatu. Vi zadajete prosečan dnevni budžet i menjate ga u svakom trenutku. Pravo pitanje je koliko klikova mesečno vam treba da biste dobili dovoljno poziva za odluku.',
  },
  {
    q: 'Koliko je prosečna cena klika u Srbiji?',
    a: 'Jedinstvena prosečna cena klika za Srbiju ne postoji, jer se cena formira po aukciji za svaku pojedinačnu pretragu i razlikuje se po delatnosti, gradu, uređaju i dobu dana. Svoju procenu izvlačite iz Keyword Planner-⁠a, iz kolona sa procenom ponude za vrh stranice.',
  },
  {
    q: 'Da li dnevni budžet može da se prekorači?',
    a: 'Na pojedinačan dan potrošnja može da ide do dvostrukog prosečnog dnevnog budžeta, ali u obračunskom periodu Google neće naplatiti više od 30,4 puta prosečan dnevni budžet. Broj 30,4 je prosečan broj dana u mesecu, 365 podeljeno sa 12.',
  },
  {
    q: 'Koliko košta vođenje Google Ads kampanja u agenciji?',
    a: `Kod nas mesečno vođenje kampanja košta ${adsVodjenjeCena} evra, a jednokratna postavka kampanje bez mesečnog vođenja ${adsPostavkaCena} evra po kampanji. To je odvojeno od budžeta koji plaćate Google-⁠u.`,
  },
]


export default function KolikoKostaGoogleAdsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <Navbar />
      <main id="glavni-sadrzaj" className="bg-ink-bg text-ink-text pt-28 md:pt-40 pb-20 px-4 md:px-6">
        <article className="max-w-4xl mx-auto">
          {/* Breadcrumb */}
          <nav className="mb-8 font-mono text-xs uppercase tracking-widest text-ink-muted flex items-center gap-2" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-ink-text transition">Početna</Link>
            <span>/</span>
            <Link href="/blog" className="hover:text-ink-text transition">Blog</Link>
            <span>/</span>
            <span className="text-ink-text">Google oglašavanje cena</span>
          </nav>

          {/* Header */}
          <div className="text-center mb-16 md:mb-20">
            <span className="bg-wine text-ink-text text-[10px] md:text-[11px] font-mono uppercase px-4 py-1.5 md:px-5 md:py-2 rounded-full tracking-widest">
              Google Ads · cena
            </span>
            <h1 className="font-display font-medium text-[2rem] md:text-4xl lg:text-5xl text-ink-text mt-6 mb-6 md:mb-8 leading-tight px-2 text-balance">
              {NASLOV}
            </h1>
            <Potpis className="mx-auto -mt-1 mb-6 md:mb-7" />
            <p className="text-lg md:text-2xl text-ink-muted max-w-2xl mx-auto leading-relaxed">
              Prosečna cena klika za Srbiju ne postoji. Svaka cifra koju vidite kao „prosek za naše tržište“ je neko lepo zaokružio. Evo kako da izvučete svoju.
            </p>
            {/* Razdelnik "·" grupisan UZ sledecu stavku (ne sopstveni flex
                child): na uskom ekranu se lomi zajedno s njom, pa ne ostaje
                da visi sam na kraju reda (vizuelna provera, krug 7,
                ispravka 4b). */}
            {/* Autor u svom redu ispod 640 px, pa datum i vreme čitanja zajedno u jednom.
                Ranije je razdelnik „·" završavao ili počinjao red na telefonu
                (vizuelna provera, krugovi 10 i 12, ispravka 3d). */}
            <div className="mt-6 font-mono text-[11px] text-ink-muted uppercase tracking-widest text-center leading-relaxed">
              <span className="block sm:inline">Duck Family Team</span>
              <span className="hidden sm:inline"> · </span>
              <span className="block sm:inline whitespace-nowrap">
                <time dateTime="2026-08-19">19. avgust 2026.</time> · 10 min čitanja
              </span>
              {/* Datum izmene, isto kao u P4-1 i P4-2. Isti datum je dateModified. */}
              <span className="block mt-1">
                Ažurirano <time dateTime="2026-11-29">29. novembra 2026.</time>
              </span>
            </div>
          </div>

          {/* .svg, ne .jpg: usklađeno sa jezikom ostalih ilustracija na
              blogu — jedan predmet (kalkulator), parchment linija, wine
              akcenti, bez brojki u slici (vizuelna provera, krug 8).
              OG/schema slika ispod (metadata) ostaje .jpg jer društvene mreže
              nepouzdano prikazuju SVG kao og:image. */}
          <Image
            src="/img/blog/koliko-kosta-google-ads.svg"
            unoptimized
            alt="Kalkulator budžeta za Google Ads, Duck Family Team"
            width={1200}
            height={630}
            className="w-full h-[250px] md:h-[500px] object-cover rounded-2xl mb-12 md:mb-16 border border-ink-border"
            priority
          />

          {/* Content */}
          <div className="bg-ink-surface border border-ink-border rounded-2xl p-6 md:p-12 lg:p-16 space-y-10 md:space-y-12 text-ink-muted text-base md:text-xl">
            {/* #47 (P4-3): uvod u jednoj grupi, razmak kao među ostalim pasusima. */}
            <div className="space-y-4 md:space-y-6">
            <p className={P}>
              Ko pretraži „google oglašavanje cena“, obično traži jedan broj. Pitanje nam stigne skoro uvek u istom obliku:{' '}
              <em className="text-ink-text not-italic font-medium">„Koliko mi treba mesečno za Google oglase?“</em>{' '}
              Mi na to pitanje ne možemo pošteno da odgovorimo jednim brojem, i nijedna agencija ne može, a da ne pogađa.
            </p>
            <p className={P}>
              Ali to ne znači da je odgovor magla. Postoji postupak kojim se za konkretnu delatnost i konkretan grad dolazi do cifre koja drži vodu, i taj postupak možete da odradite sami, za dvadesetak minuta, pre nego što bilo kome date novac. U ovom tekstu ga razlažemo korak po korak.
            </p>
            </div>

            <div className="space-y-4 md:space-y-6">
              <h2 className={H2}>
                Google oglašavanje cena: orijentir za mesec
              </h2>
              <p className={P}>
                Cena Google oglašavanja zavisi pre svega od budžeta koji sami zadate. Google za mesec ne naplaćuje više od 30,4 puta prosečan dnevni budžet, pa se gornja granica računa odmah. Vođenje kampanje kod nas se plaća odvojeno.
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm md:text-base border border-ink-border rounded-xl overflow-hidden">
                  <thead className="bg-ink-surface text-ink-text">
                    <tr>
                      <th className="p-3 md:p-4 font-medium">Dnevni budžet</th>
                      <th className="p-3 md:p-4 font-medium">Najviše Google-⁠u mesečno</th>
                      <th className="p-3 md:p-4 font-medium">Uz vođenje kod nas ({adsVodjenjeCena} evra)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {primeriBudzeta.map((r) => (
                      <tr key={r.dnevni} className="border-t border-ink-border">
                        <td className="p-3 md:p-4">{r.dnevni} evra</td>
                        <td className="p-3 md:p-4">{r.googleMesecno} evra</td>
                        <td className="p-3 md:p-4">{r.ukupno} evra</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className={P}>
                Ovo je gornja granica potrošnje po Google-⁠ovom pravilu, ne preporuka budžeta i ne cena klika. Koliko klikova taj novac kupuje zavisi od delatnosti i grada, a kako da to procenite pokazujemo niže.
              </p>
            </div>

            <div className="space-y-4 md:space-y-6">
              <h2 className={H2}>
                Tri različita troška koja ljudi zovu istim imenom
              </h2>
              <p className={P}>
                Najveći deo zabune oko cene dolazi odatle što se tri odvojene stavke guraju pod jednu reč. Kad neko kaže „Google Ads me košta 300 evra“, to može da znači bilo koju od njih.
              </p>
              <div className="relative">
                <span aria-hidden="true" className="absolute left-[15px] top-2 bottom-2 w-px bg-ink-border" />
                {[
                  {
                    n: '1',
                    t: 'Budžet koji ide Google-⁠u',
                    d: 'Novac za same klikove. Ide direktno Google-⁠u sa vaše kartice, vi ga zadajete i menjate kad hoćete. Ovo je jedini deo koji zaista kupuje posetioce.',
                  },
                  {
                    n: '2',
                    t: 'Rad na kampanji',
                    d: `Ono što plaćate čoveku ili agenciji koja kampanju postavlja i vodi. Kod nas je to ${adsVodjenjeCena} evra mesečno za vođenje, ili ${adsPostavkaCena} evra po kampanji za jednokratnu postavku bez vođenja. Odvojeno od budžeta i nikad se ne uzima kao procenat potrošnje.`,
                  },
                  {
                    n: '3',
                    t: 'Ono na šta klik sleće',
                    d: 'Stranica, merenje, telefon koji neko diže. Ovo je jednokratno i najčešće se preskoči, pa onda budžet iz stavke 1 curi u stranicu koja ne ume da pretvori posetioca u poziv.',
                  },
                ].map((item, i, niz) => (
                  <div key={item.n} className={`relative grid grid-cols-[32px_1fr] gap-4 md:gap-6 ${i < niz.length - 1 ? 'pb-8' : ''}`}>
                    <span className="relative z-10 flex h-8 w-8 items-center justify-center rounded-full border border-ink-border-strong bg-ink-surface font-mono text-xs text-wine-text">
                      {item.n.padStart(2, '0')}
                    </span>
                    <div className="pt-0.5">
                      <h3 className="font-display font-medium text-lg md:text-xl text-ink-text mb-1">{item.t}</h3>
                      <p className={`${P} m-0`}>{item.d}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="bg-ink-bg p-5 md:p-8 border-l-4 border-wine rounded-r-xl shadow-sm">
                <p className="text-ink-text m-0 max-w-[32em] text-pretty">
                  <strong className="text-wine-text uppercase text-xs md:text-sm tracking-widest block mb-2">
                    Praktično
                  </strong>
                  Kad tražite ponudu, tražite je razloženu na ove tri stavke. Ponuda koja ih spaja u jedan iznos vam ne dozvoljava da uporedite dve agencije, a ni da posle vidite gde novac curi.
                </p>
              </div>
            </div>

            <div className="space-y-4 md:space-y-6">
              <h2 className={H2}>
                Kako Google zapravo naplaćuje klik
              </h2>
              <p className={P}>
                Google Ads{' '}
                <strong className="text-ink-text font-medium">nema fiksnu cenu ni mesečnu pretplatu</strong>. Zadate prosečan dnevni budžet i menjate ga kad hoćete.
              </p>
              <p className={P}>
                Cena se formira aukcijski, i to za svaku pojedinačnu pretragu iznova. Ono što je važno, a retko se kaže naglas: vi po pravilu plaćate{' '}
                <strong className="text-ink-text font-medium">manje od svoje maksimalne ponude</strong>. Google naplaćuje najmanji iznos koji je bio potreban da pređete prag i pretečete oglašivača neposredno ispod vas. Ako iza vas nema nikoga, plaćate rezervnu cenu.
              </p>
              <p className={P}>
                Posledica je konkretna. Vaša stvarna cena klika ne zavisi samo od toga koliko ste spremni da date, nego i od toga koliko je oglašivača u vašoj niši i koliko su relevantni njihovi oglasi. Dobro napisan oglas sa dobrom stranicom plaća{' '}
                <strong className="text-ink-text font-medium">jeftiniji klik za istu poziciju</strong> od lošeg oglasa sa istom ponudom.
              </p>
            </div>

            <div className="space-y-4 md:space-y-6">
              <h2 className={H2}>
                Dnevni budžet nije dnevni limit
              </h2>
              <p className={P}>
                Ovo iznenadi skoro svakoga ko prvi put otvori nalog i sledećeg jutra vidi da je potrošeno više nego što je zadao.
              </p>
              <p className={P}>
                Google prosečan dnevni budžet tretira kao prosek, ne kao plafon. Na dan sa jakim saobraćajem kampanja može da potroši{' '}
                <strong className="text-ink-text font-medium">do dvostrukog dnevnog budžeta</strong>, da nadoknadi dane kad je saobraćaja bilo manje. Plafon postoji, ali je mesečni: u obračunskom periodu ne može vam biti naplaćeno više od{' '}
                <strong className="text-ink-text font-medium">30,4 puta prosečan dnevni budžet</strong>. Broj 30,4 je prosečan broj dana u mesecu, 365 podeljeno sa 12.
              </p>
              <div className="bg-ink-bg p-5 md:p-8 border-l-4 border-ink-border rounded-r-xl shadow-sm">
                <p className="text-ink-text m-0 max-w-[32em] text-pretty">
                  <strong className="text-ink-muted uppercase text-xs md:text-sm tracking-widest block mb-2">
                    Računica u jednom redu
                  </strong>
                  Hoćete da mesečno na klikove date najviše 304 evra? Dnevni budžet postavite na 10 evra. Ne na 304 podeljeno sa 31.
                </p>
              </div>
            </div>

            <div className="space-y-4 md:space-y-6">
              <h2 className={H2}>
                Zašto „prosečna cena klika za Srbiju“ ne postoji
              </h2>
              <p className={P}>
                Pošto se cena formira po aukciji, ona se menja po delatnosti, po gradu, po uređaju, po dobu dana i po tome ko je taj mesec odlučio da pojača oglašavanje. Klik za hitnu intervenciju vodoinstalatera i klik za prodaju sadnica nisu isti proizvod i nemaju razloga da koštaju slično.
              </p>
              <p className={P}>
                Zato tekstove koji vam nude jedan broj kao „prosek za srpsko tržište“ tretirajte kao dekoraciju. Nije da je broj nužno pogrešan, nego{' '}
                <strong className="text-ink-text font-medium">ne odnosi se ni na šta što vi prodajete</strong>. Vaš broj postoji, samo ga treba izvući.
              </p>
            </div>

            <div className="space-y-4 md:space-y-6">
              <h2 className={H2}>
                Kako da izvučete svoju procenu iz Keyword Planner-⁠a
              </h2>
              <p className={P}>
                Keyword Planner je Google-⁠ov besplatan alat unutar Ads naloga. Za ovo ne morate imati aktivnu kampanju, dovoljno je da nalog postoji.
              </p>
              <div className="relative">
                <span aria-hidden="true" className="absolute left-[15px] top-2 bottom-2 w-px bg-ink-border" />
                {[
                  {
                    n: '1',
                    t: 'Otvorite alat i unesite prave fraze',
                    d: 'Ne unosite naziv svoje delatnosti, nego ono što kupac stvarno kuca. „Vulkanizer non stop Novi Sad“, ne „vulkanizerske usluge“. Deset do dvadeset fraza je sasvim dovoljno za prvu procenu.',
                  },
                  {
                    n: '2',
                    t: 'Podesite lokaciju i jezik pre nego što pogledate ijedan broj',
                    d: 'Procene se računaju za lokaciju i mrežu koje ste zadali. Ako ostane podrazumevana lokacija, gledate tuđe tržište. Ovo je najčešća greška u ovom koraku.',
                  },
                  {
                    n: '3',
                    t: 'Gledajte dve kolone sa procenom ponude za vrh stranice',
                    d: 'Niži raspon je približno 20. percentil onoga što su oglašivači istorijski plaćali za vrh stranice, viši raspon približno 80. percentil. To nisu prosek i maksimum, nego dve tačke iste raspodele. Podaci se odnose na poslednjih 30 dana.',
                  },
                  {
                    n: '4',
                    t: 'Za planiranje uzmite viši raspon',
                    d: 'Niži raspon je scenario u kom vam sve ide na ruku. Ako budžet postavite po njemu, prvi mesec će vas demantovati. Kod fraza sa malo istorije procena zna i da izostane, tu se planira grubo i ispravlja posle prvih stvarnih podataka.',
                  },
                ].map((item, i, niz) => (
                  <div key={item.n} className={`relative grid grid-cols-[32px_1fr] gap-4 md:gap-6 ${i < niz.length - 1 ? 'pb-8' : ''}`}>
                    <span className="relative z-10 flex h-8 w-8 items-center justify-center rounded-full border border-ink-border-strong bg-ink-surface font-mono text-xs text-wine-text">
                      {item.n.padStart(2, '0')}
                    </span>
                    <div className="pt-0.5">
                      <h3 className="font-display font-medium text-lg md:text-xl text-ink-text mb-1">{item.t}</h3>
                      <p className={`${P} m-0`}>{item.d}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4 md:space-y-6">
              <h2 className={H2}>
                Od cene klika do mesečnog budžeta
              </h2>
              <p className={P}>
                Sad imate procenu cene klika. Pretvaranje te cifre u mesečni budžet ide unazad, od posla koji hoćete da dobijete, a ne unapred od para koje vam se ne čini strašno da date.
              </p>
              <ul className="space-y-3 pl-6 list-none leading-relaxed max-w-[32em] text-pretty">
                {[
                  { e: 'Koliko vredi jedan klijent', d: 'Ne cena jedne usluge, nego koliko taj čovek ostavi kod vas prvi put, i da li se vraća. Servis koji od klijenta ima 40 evra godišnje i onaj koji ima 400 ne smeju da imaju isti budžet.' },
                  { e: 'Koliko poziva pretvorite u posao', d: 'Ako od deset poziva zaključite tri, to je vaš procenat. Ne procenjujte ga naviše, ovo je jedini broj koji već znate iz sopstvenog posla.' },
                  { e: 'Koliko klikova daje jedan poziv', d: 'Ovo je jedina nepoznata na početku. Za planiranje se uzima gruba pretpostavka, pa se ispravlja čim stignu prvi stvarni podaci, obično posle dve do tri nedelje.' },
                  { e: 'Pomnožite unazad', d: 'Klikovi po pozivu puta cena klika daje cenu jednog poziva. Puta broj poziva koji vam mesečno treba, dobijate budžet. Ako ta cifra ispadne veća od onoga što klijent vredi, kampanja nema smisla i to je vredan nalaz, ne loša vest.' },
                ].map((item) => (
                  <li key={item.e} className="flex items-start gap-3">
                    <span className="text-wine-text font-bold text-xl leading-none shrink-0 mt-1 w-5 text-center" aria-hidden="true">✓</span>
                    <span><strong className="text-ink-text">{item.e}</strong>: {item.d}</span>
                  </li>
                ))}
              </ul>
              <p className={P}>
                Postoji i donja granica ispod koje računica nema smisla, i ona nije Google-⁠ova nego statistička. Budžet koji mesečno kupi deset klikova ne daje dovoljno podataka da se iz njih bilo šta zaključi. Prva dva do tri meseca kampanje niste kupili samo posetioce, nego i{' '}
                <strong className="text-ink-text font-medium">saznanje šta u vašoj niši radi</strong>. Ko taj period preskoči, gasi kampanju tačno u trenutku kad je počela da uči.
              </p>
            </div>

            <div className="space-y-4 md:space-y-6">
              <h2 className={H2}>
                Dva slučaja iz naše prakse
              </h2>
              <p className={P}>
                Portfolio sa deset logotipa nemamo i nećemo ga izmišljati. Brojkama o zaradi smemo da pokažemo jedan slučaj, mobilni vulkanizer.
              </p>
              {/* #50 (P4-3 krug 2): pločice 2 × 2 na svim širinama; u četiri kolone
                  krupne brojke nisu stajale na 768 i 1440. Brojka se ne lomi. */}
              <div className="grid grid-cols-2 gap-3 md:gap-4">
                {[
                  { k: '7.150 €', v: 'uloženo' },
                  { k: '5 meseci', v: 'trajanje' },
                  { k: '21.850 €', v: 'neto zarada' },
                  { k: '306%', v: 'povraćaj' },
                ].map((item) => (
                  <div key={item.v} className="bg-ink-bg rounded-xl p-4 text-center">
                    <div className="font-display font-medium text-2xl md:text-4xl text-wine-text mb-1 whitespace-nowrap">{item.k}</div>
                    <div className="text-xs md:text-sm text-ink-muted leading-snug">{item.v}</div>
                  </div>
                ))}
              </div>
              <p className={P}>
                Neto zarada je posle svih troškova. Povraćaj od 306 odsto je{' '}
                <strong className="text-ink-text font-medium">naš obračun na osnovu brojki koje je klijent dao usmeno</strong>, ne nezavisno verifikovan podatak, i tako ga i predstavljamo. Isto tako, jedan slučaj je jedan slučaj. On pokazuje da se ovako nešto dešava, ne da će se desiti vama.
              </p>
              <p className={P}>
                Drugi slučaj, Specijaltehnik, nema brojke o zaradi, ali pokazuje šta se dešava sa budžetom kad kampanja počne da troši na pogrešne pretrage. Opisali smo ga u tekstu{' '}
                <Link href="/blog/google-ads-servis-bele-tehnike-pogresne-pretrage" className="text-wine-text underline hover:no-underline">Google Ads za servis bele tehnike</Link>.
              </p>
            </div>

            <div className="space-y-4 md:space-y-6">
              <h2 className={H2}>
                Kad Google Ads nije pravo mesto za vaš novac
              </h2>
              <p className={P}>
                Ovo je deo koji agencije obično preskoče, pa ga pišemo prvi.
              </p>
              <ul className="space-y-3 pl-6 list-none leading-relaxed max-w-[32em] text-pretty">
                <li className="flex items-start gap-3">
                  <span className="text-wine-text font-bold text-xl leading-none shrink-0 mt-1 w-5 text-center" aria-hidden="true">✗</span>
                  <span className="text-ink-muted">Niko vašu uslugu ne traži pretragom. Ako ljudi ne kucaju to što prodajete, oglas nema gde da se pojavi. Tu pre Ads-a idu{' '}
                    <Link href="/usluge/google-business-profil" className="text-wine-text underline hover:no-underline">Google Business profil</Link> i sadržaj.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-wine-text font-bold text-xl leading-none shrink-0 mt-1 w-5 text-center" aria-hidden="true">✗</span>
                  <span className="text-ink-muted">Zarada po klijentu je premala da pokrije cenu poziva. Računica iz prethodne sekcije to pokaže za deset minuta, pre nego što potrošite prvi dinar.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-wine-text font-bold text-xl leading-none shrink-0 mt-1 w-5 text-center" aria-hidden="true">✗</span>
                  <span className="text-ink-muted">Nema ko da se javi na telefon. Kampanja koja radi znači pozive u toku radnog dana. Neodgovoren poziv je plaćen klik bačen u celosti.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-wine-text font-bold text-xl leading-none shrink-0 mt-1 w-5 text-center" aria-hidden="true">✗</span>
                  <span className="text-ink-muted">Budžet stiže samo za jedan mesec probe. Jedan mesec je prekratko da kampanja izađe iz faze učenja, a taman dovoljno da zaključite pogrešnu stvar.</span>
                </li>
              </ul>
            </div>

            <div className="space-y-4 md:space-y-6">
              <h2 className={H2}>
                Kratak rezime
              </h2>
              <p className={P}>
                Trošak Google Ads kampanje razložite na budžet za Google, rad na kampanji i stranicu na koju klik sleće. Google nema fiksnu cenu, naplaćuje aukcijski i po pravilu manje od vaše maksimalne ponude, a dnevni budžet je prosek sa mesečnim plafonom od 30,4 puta dnevni iznos.
              </p>
              <p className={P}>
                Prosečnu cenu klika za Srbiju nemojte tražiti jer je nema. Izvucite svoju iz Keyword Planner-⁠a, uzmite viši raspon, pa unazad od vrednosti klijenta izračunajte budžet. Ako brojke ne izlaze, to ste saznali besplatno.
              </p>
            </div>

            <div className="space-y-4 md:space-y-6">
              <h2 className={H2}>
                Česta pitanja
              </h2>
              <div className="space-y-4">
                {faqs.map((f) => (
                  <div key={f.q} className="bg-ink-bg rounded-xl p-4 sm:p-5 md:p-6">
                    <h3 className="font-medium text-ink-text mb-2 text-balance">{f.q}</h3>
                    <p className="text-ink-muted leading-relaxed m-0 max-w-[32em] text-pretty">{f.a}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Izvori */}
            <div className="bg-ink-bg p-4 md:p-8 rounded-xl border border-ink-border">
              <strong className="text-ink-muted uppercase text-xs md:text-sm tracking-widest block mb-3">
                Izvori za tvrdnje o naplati i budžetu
              </strong>
              <ul className="space-y-2 text-sm m-0 list-none pl-0 max-w-[32em] lista-meta">
                <li>
                  <a
                    href="https://support.google.com/google-ads/answer/1704443"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-ink-muted hover:text-wine-text focus-visible:text-wine-text underline decoration-ink-border underline-offset-4 transition-colors"
                  >
                    Google Ads Help: mesečni plafon od 30,4 puta →
                  </a>
                </li>
                <li>
                  <a
                    href="https://support.google.com/google-ads/answer/10486637"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-ink-muted hover:text-wine-text focus-visible:text-wine-text underline decoration-ink-border underline-offset-4 transition-colors"
                  >
                    Google Ads Help: dnevna potrošnja do dvostrukog budžeta →
                  </a>
                </li>
                <li>
                  <a
                    href="https://support.google.com/google-ads/answer/6297"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-ink-muted hover:text-wine-text focus-visible:text-wine-text underline decoration-ink-border underline-offset-4 transition-colors"
                  >
                    Google Ads Help: stvarna cena po kliku →
                  </a>
                </li>
                <li>
                  <a
                    href="https://support.google.com/google-ads/answer/3022575"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-ink-muted hover:text-wine-text focus-visible:text-wine-text underline decoration-ink-border underline-offset-4 transition-colors"
                  >
                    Google Ads Help: raspon ponude u Keyword Planner-⁠u →
                  </a>
                </li>
                <li>
                  <a
                    href="https://business.google.com/us/resources/articles/how-much-google-ads-cost/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-ink-muted hover:text-wine-text focus-visible:text-wine-text underline decoration-ink-border underline-offset-4 transition-colors"
                  >
                    Google: koliko košta Google Ads →
                  </a>
                </li>
              </ul>
            </div>

            <hr className="border-ink-border my-8 md:my-12" />

            {/* CTA */}
            <div className="text-center py-4 md:py-6">
              <h3 className="font-display font-medium text-2xl md:text-3xl lg:text-4xl text-ink-text mb-6 leading-tight text-balance">
                Da izračunamo vašu cifru zajedno?
              </h3>
              <p className="mb-8 md:mb-10 text-ink-muted text-lg md:text-xl max-w-[28em] mx-auto text-pretty">
                Prođemo kroz vaše fraze, vaš grad i vrednost jednog klijenta, pa dobijete raspon budžeta i procenu da li se kampanja uopšte isplati. Ako se ne isplati, to ćemo vam i reći.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Link
                  href="/kontakt"
                  className="bg-wine hover:bg-wine-bright text-ink-text px-8 py-5 md:px-10 md:py-6 rounded-xl font-medium inline-block transition-colors text-sm md:text-base"
                >
                  Zakažite besplatnu konsultaciju
                </Link>
                <Link
                  href="/cene"
                  className="border border-ink-border-strong hover:border-wine text-ink-text px-8 py-5 md:px-10 md:py-6 rounded-xl font-medium inline-block transition-colors text-sm md:text-base"
                >
                  Pogledaj cenovnik
                </Link>
              </div>
            </div>
          </div>

          {/* Related links */}
          {/* Tekst u osi sa člankom (P4-1, #29). */}
          <div className="mt-12 px-6 py-6 md:px-12 md:py-8 lg:px-16 bg-ink-surface border border-ink-border rounded-2xl">
            <h3 className="font-display font-medium text-xl md:text-2xl text-ink-text mb-4">Povezani tekstovi</h3>
            <ul className="space-y-2 lista-meta">
              <li><Link href="/blog/google-ads-trosak" className="text-wine-text hover:text-ink-text font-medium">Zašto Google Ads troši novac bez konverzija →</Link></li>
              <li><Link href="/blog/ga4-vodic" className="text-wine-text hover:text-ink-text font-medium">GA4 vodič za preduzetnike →</Link></li>
              <li><Link href="/usluge/google-ads" className="text-wine-text hover:text-ink-text font-medium">Vođenje Google Ads kampanja, naša usluga →</Link></li>
            </ul>
          </div>

          {/* Newsletter — traka od jednog reda, ne još jedna CTA kutija sa
              velikim naslovom. Ranije je ovde stajao pun boks odmah iznad
              "Nazad na sve blogove" i Footer-ovog "Vreme je da pobedite.",
              pa je članak imao tri poziva na akciju zaredom (vizuelna
              provera, krug 7, ispravka 3). Prijava ide preko sopstvene
              /api/newsletter rute. */}
          <div className="mt-12 py-8 border-t border-b border-ink-border flex flex-col md:flex-row items-center md:items-start justify-between gap-6 text-center md:text-left">
            <div className="md:max-w-xs">
              <p className="font-mono text-xs uppercase tracking-widest text-wine-text mb-1">
                Newsletter
              </p>
              <p className="text-ink-muted text-sm">
                Jedna analiza tržišta mesečno, bez spama.
              </p>
            </div>
            <div className="w-full md:w-auto md:flex-1 md:max-w-md">
              <NewsletterForm />
            </div>
          </div>

          {/* Back to blog */}
          <div className="mt-12 text-center">
            <Link
              href="/blog"
              className="text-wine-text font-medium hover:text-ink-text transition text-sm md:text-base flex items-center justify-center gap-2 min-h-[44px]"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l-4-4m0 0l4-4m-4 4h18" />
              </svg>
              Nazad na sve blogove
            </Link>
          </div>
        </article>
      </main>
      <Footer containerClassName="max-w-4xl" />
    </>
  )
}
