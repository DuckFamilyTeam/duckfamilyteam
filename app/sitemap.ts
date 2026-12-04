import { MetadataRoute } from 'next'

const baseUrl = 'https://www.duckfamilyteam.online'

/**
 * `lastModified` se piše kao fiksan datum, nikad kao `new Date()`.
 *
 * `new Date()` se izračunava u trenutku build-a, pa je svaki deploy sajtu upisivao nov
 * `lastmod` i za stranice koje se nisu promenile. Provereno 2026-08-19: početna je u
 * sitemap-u imala `2026-08-19T18:56:54.732Z`, tačno vreme build-a, iako je poslednja
 * izmena sadržaja bila znatno ranije.
 *
 * Google uzima `lastmod` u obzir samo dok mu veruje, a datum koji se menja bez izmene
 * sadržaja je upravo signal zbog kog prestane da ga koristi. Kad se stranica stvarno
 * promeni, ovde se ručno upiše nov datum.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: baseUrl,
      lastModified: new Date('2026-11-27'),
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: `${baseUrl}/usluge/google-ads`,
      // 2026-12-03: link na /usluge/google-ads-za-servise (P5).
      lastModified: new Date('2026-12-03'),
      changeFrequency: 'monthly',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/usluge/izrada-sajtova`,
      lastModified: new Date('2026-11-27'),
      changeFrequency: 'monthly',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/usluge/google-business-profil`,
      lastModified: new Date('2026-11-27'),
      changeFrequency: 'monthly',
      priority: 0.95,
    },
    {
      // Nova stranica P5 (2026-12-03), podstranica usluge Google Ads.
      url: `${baseUrl}/usluge/google-ads-za-servise`,
      lastModified: new Date('2026-12-03'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/rezultati`,
      lastModified: new Date('2026-10-09'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/rezultati/mobilni-vulkanizer-milan`,
      // 2026-12-03: link na /usluge/google-ads-za-servise (P5).
      lastModified: new Date('2026-12-03'),
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/cene`,
      lastModified: new Date('2026-11-27'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/o-nama`,
      lastModified: new Date('2026-09-28'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/kontakt`,
      lastModified: new Date('2026-11-27'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog`,
      // Datum poslednjeg objavljenog teksta. Menja se kad izađe nov post.
      // 2026-11-27: ispravljena vremena čitanja u listi (bez novog teksta).
      lastModified: new Date('2026-11-27'),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/google-ads-servis-bele-tehnike-pogresne-pretrage`,
      lastModified: new Date('2026-11-20'),
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/blog/koliko-kosta-izrada-sajta`,
      lastModified: new Date('2026-10-08'),
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/blog/google-business-profil-za-apoteke`,
      lastModified: new Date('2026-10-05'),
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/blog/google-business-profil-vise-lokacija`,
      lastModified: new Date('2026-10-05'),
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/blog/cena-vodjenja-google-business-profila`,
      lastModified: new Date('2026-11-17'),
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/blog/koliko-kosta-google-ads`,
      lastModified: new Date('2026-11-17'),
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/blog/google-business-profil`,
      lastModified: new Date('2026-11-17'),
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/blog/astro-sajtovi`,
      lastModified: new Date('2026-10-08'),
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/blog/google-ads-trosak`,
      lastModified: new Date('2026-09-27'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog/seo-2026`,
      lastModified: new Date('2026-10-05'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog/ga4-vodic`,
      lastModified: new Date('2026-09-27'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    // Pravne stranice — indeksiraju se, ali sa niskim prioritetom, da ne
    // preuzimaju crawl budžet od stranica koje donose upite.
    {
      url: `${baseUrl}/politika-privatnosti`,
      lastModified: new Date('2026-09-27'),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/politika-kolacica`,
      lastModified: new Date('2026-09-27'),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ]
}
