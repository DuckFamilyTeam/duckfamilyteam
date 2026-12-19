import type { Metadata } from 'next'
import Zaglavlje from '@/components/zum/Zaglavlje'
import Podnozje from '@/components/zum/Podnozje'
import Voznja, { type Smer } from '@/components/svetla/Voznja'
import Bilten from '@/components/svetla/Bilten'
import { Heroj } from '@/components/svetla/delovi'
import Image from 'next/image'
import Link from 'next/link'
import { blogPosts, datumTekst } from '@/lib/blogPosts'
import { OG_SLIKE } from '@/lib/og'

// P4-9 (2026-12-02): N-048, tekst po odobrenom nacrtu iz tekstovi.md.
const NASLOV = 'Blog o Google Ads-u, Google profilu i sajtovima'
const OPIS =
  'Tekstovi o Google Ads-u, Google Business profilu i izradi sajtova za male firme: cene iz našeg cenovnika, slučajevi naših klijenata i Google-ova pravila.'

export const metadata: Metadata = {
  title: { absolute: NASLOV },
  description: OPIS,
  alternates: { canonical: 'https://www.duckfamilyteam.online/blog' },
  openGraph: {
    images: OG_SLIKE,
    title: NASLOV,
    description: OPIS,
    url: 'https://www.duckfamilyteam.online/blog',
  },
}

// Lista je preseljena u `lib/blogPosts.ts` da bi je koristila i pocetna strana.
const posts = blogPosts

/** Kud kamera ide posle svake sekcije. */
const PUT: Smer[] = ['desno', 'desno']

export default function BlogPage() {
  return (
    <>
      <Zaglavlje />
      <main id="glavni-sadrzaj" className="pod">
        <Voznja put={PUT}>
        <Heroj
          boja="pesak"
          mrvice={[{ naziv: 'Blog' }]}
          natpis="Cene, slučajevi, pravila"
          naslov="Blog o oglasima, Google profilu i sajtovima"
          className="heroj-siroko"
        >
          <p>
            Pišemo o cenama, Google profilu, sajtovima i kampanjama koje troše novac bez poziva. Cene su iz našeg cenovnika, a slučajevi su naših klijenata.
          </p>
        </Heroj>

        <section className="traka b-bela">
          <ul className="blog-lista">
            {posts.map((post, i) => (
              <li key={post.slug} className={i === 0 || (i === posts.length - 1 && i % 3 === 1) ? 'cela' : undefined}>
                <Link href={`/blog/${post.slug}`}>
                  <Image src={post.img} unoptimized alt="" width={1200} height={630} />
                  <span className="bl-tag">
                    {post.tag}, {datumTekst(post.date)}, {post.readTime} čitanja
                  </span>
                  <h2>
                    {/* Naziv usluge se ne lomi u kartici (P4-10 krug 3, nalaz #127). */}
                    {post.title.replace('Google Business profile', 'Google\u00a0Business\u00a0profile')}
                  </h2>
                  <p>{post.excerpt}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <Bilten />
        </Voznja>
      </main>
      <Podnozje />
    </>
  )
}
