import type { Boja } from '@/components/svetla/delovi'

export type BlogPost = {
  slug: string
  img: string
  tag: string
  title: string
  excerpt: string
  /** GGGG-MM-DD */
  date: string
  readTime: string
  /** Boja naslovne slike i vrha članka (izgled.css). */
  boja: Boja
}

/**
 * Jedan izvor istine za listu blog postova.
 *
 * Koriste ga i `/blog` i sekcija „Iz bloga“ na početnoj. Ranije je lista
 * postojala samo u `app/blog/page.tsx`, pa početna nije linkovala nijedan
 * tekst — Search Console je 2026-08-19 pokazao posledicu: `/blog` i tri posta
 * stajali su kao „Otkrivena, trenutno nije indeksirana“, jer su tekstovi bili
 * dostupni samo preko čvorišta koje ni samo nije indeksirano.
 *
 * Redosled je hronološki, najnoviji prvi. Početna prikazuje prva tri.
 */
export const blogPosts: BlogPost[] = [
  {
    slug: 'google-ads-servis-bele-tehnike-pogresne-pretrage',
    img: '/img/blog/google-ads-servis-bele-tehnike-pogresne-pretrage.svg',
    tag: 'Google Ads',
    title: 'Google Ads za servis bele tehnike: pogrešni pozivi',
    excerpt:
      'Slučaj Specijaltehnik: šta se desilo posle šest meseci, šta znači procenat uz Google-⁠ov predlog i šta smo popravili.',
    date: '2026-11-20',
    readTime: '4 min',
    boja: 'koral',
  },
  {
    slug: 'koliko-kosta-izrada-sajta',
    img: '/img/blog/koliko-kosta-izrada-sajta.svg',
    tag: 'Izrada sajtova',
    title: 'Koliko košta izrada sajta u Srbiji, i šta ulazi u cenu',
    excerpt:
      'Četiri troška koja se zovu istim imenom, naše cene bez zaokruživanja i šest pitanja koja treba postaviti pre nego što potpišete bilo čiju ponudu.',
    date: '2026-10-08',
    readTime: '7 min',
    boja: 'tirkiz',
  },
  {
    slug: 'google-business-profil-za-apoteke',
    img: '/img/blog/gbp-za-apoteke.svg',
    tag: 'GBP',
    title: 'Google Business profile za apoteke',
    excerpt:
      'Kako se na profil unose dežurstva i praznici, i šta Zakon o lekovima i Google zabranjuju u objavama apoteke.',
    date: '2026-10-05',
    readTime: '5 min',
    boja: 'menta',
  },
  {
    slug: 'google-business-profil-vise-lokacija',
    img: '/img/blog/gbp-vise-lokacija.svg',
    tag: 'GBP',
    title: 'Google Business profile za više lokacija i lance',
    excerpt:
      'Jedan profil po poslovnici, isti naziv svuda i poređenje lokacija koje GA4 ne može da pokaže.',
    date: '2026-10-05',
    readTime: '5 min',
    boja: 'plava',
  },
  {
    slug: 'cena-vodjenja-google-business-profila',
    img: '/img/blog/gbp-objave-i-fotografije.svg',
    tag: 'GBP',
    title: 'Google Business profile cena: šta plaćate mesečno',
    excerpt:
      'Google Business Profile je besplatan alat, ali vođenje nije. Šta pomera mesečnu cenu, kada se isplati raditi sami, i koliko mi naplaćujemo.',
    date: '2026-08-31',
    readTime: '5 min',
    boja: 'breskva',
  },
  {
    slug: 'koliko-kosta-google-ads',
    img: '/img/blog/koliko-kosta-google-ads.svg',
    tag: 'Google Ads',
    title: 'Google oglašavanje cena: kako se računa budžet',
    excerpt:
      'Prosečna cena klika za Srbiju ne postoji. Kako da izvučete svoju iz Keyword Planner-a, i iz čega se sastoji mesečni trošak kampanje.',
    date: '2026-08-19',
    readTime: '10 min',
    boja: 'zuta',
  },
  {
    slug: 'google-business-profil',
    img: '/img/blog/google-business-profil.svg',
    tag: 'GBP',
    title: 'Google Business profil: vodič za lokalne firme',
    excerpt:
      'Klijent ga vidi pre vašeg sajta, a besplatan je. Šta Google piše o profilu i kako vodimo svoj.',
    date: '2026-07-23',
    readTime: '5 min',
    boja: 'tirkiz',
  },
  {
    slug: 'astro-sajtovi',
    img: '/img/blog/astro-sajtovi.svg',
    tag: 'Izrada sajtova',
    title: 'Astro sajt ili Next.js: kada šta izabrati?',
    excerpt:
      'Arhitektura ostrva i stranice bez JavaScript-⁠a: za koje sajtove je Astro prava odluka, a za koje je Next.js bolji.',
    date: '2026-05-09',
    readTime: '7 min',
    boja: 'tamna',
  },
  {
    slug: 'google-ads-trosak',
    img: '/img/blog/google-ads-trosak.svg',
    tag: 'Google Ads',
    title: 'Zašto Google Ads troši novac bez konverzija',
    excerpt:
      'Sedam razloga koje najčešće nađemo u nalozima, od pogrešnih pretraga do merenja, i šta možete sami da proverite.',
    date: '2026-04-01',
    readTime: '6 min',
    boja: 'breskva',
  },
  {
    slug: 'seo-2026',
    img: '/img/blog/seo-2026.svg',
    tag: 'SEO',
    title: 'SEO u 2026: šta Google zvanično kaže, a šta se samo prodaje',
    excerpt:
      'Šta ne utiče na rangiranje, kako se meri AI pretraga i šta smo proverili na svom sajtu. Izvori su na dnu teksta.',
    date: '2026-03-15',
    readTime: '8 min',
    boja: 'pesak',
  },
  {
    slug: 'ga4-vodic',
    img: '/img/blog/ga4-vodic.svg',
    tag: 'Analitika',
    title: 'GA4 vodič za preduzetnike: šta da merite',
    excerpt:
      'Podešavanje u šest koraka, pristanak na kolačiće, merenje poziva i formi i izveštaji koje gledamo svake nedelje.',
    date: '2026-02-28',
    readTime: '5 min',
    boja: 'menta',
  },
]

const MESECI = ['januar', 'februar', 'mart', 'april', 'maj', 'jun', 'jul', 'avgust', 'septembar', 'oktobar', 'novembar', 'decembar']

/** 2026-11-20 -> „20. novembar 2026“ */
export function datumTekst(datum: string): string {
  const [g, m, d] = datum.split('-').map(Number)
  return `${d}. ${MESECI[m - 1]} ${g}`
}

export function bojaClanka(slug: string): Boja {
  return blogPosts.find((p) => p.slug === slug)?.boja ?? 'pesak'
}
