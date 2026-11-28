import { getImageProps } from 'next/image'

/**
 * Traka sa logotipima klijenata.
 *
 * Od 2026-11-28 (vizuelna provera P3, nalaz 5) svi logotipi su jednobojni, u
 * boji teksta, iste optičke visine i bez pločica: ranije su tri bila mali crni
 * kvadrati, Jevtić široka plava traka, a Specijaltehnik na svetloj pločici, pa
 * traka nije delovala kao jedna celina.
 *
 * Kako: slika se ne crta, nego služi kao CSS maska preko površine u boji teksta.
 * - `svetlina` (JPG i WebP sa crnom pozadinom): maska po svetlini, pa crna
 *   pozadina postaje providna, a svetao znak ostaje.
 * - `alfa` (Specijaltehnik, providan PNG/WebP): maska po providnosti.
 * `mix-blend-mode` ovde ne radi: `main` ima sopstveni sloj (`z-index`), pa
 * nema pozadine sa kojom bi se mešao.
 *
 * Slika i dalje ide kroz Next optimizaciju (`getImageProps`), u maloj veličini.
 * `visina` je optička visina: kvadratni logotipi imaju mnogo vazduha oko znaka
 * pa dobijaju više, široki natpisi manje.
 */
type Klijent = {
  naziv: string
  src: string
  width: number
  height: number
  visina: string
  maska: 'svetlina' | 'alfa'
}

const klijenti: Klijent[] = [
  { naziv: 'Mobilni Vulkanizer Milan', src: '/img/milan-vulkanizer-logo.webp', width: 200, height: 200, visina: 'h-11', maska: 'svetlina' },
  { naziv: 'Diviana Beauty Studio', src: '/img/diviana-beauty-studio-logo.jpg', width: 854, height: 854, visina: 'h-11', maska: 'svetlina' },
  { naziv: 'Shara Mara Nails', src: '/img/shara-mara-nails-logo.jpg', width: 500, height: 500, visina: 'h-11', maska: 'svetlina' },
  { naziv: 'Tepih Servis Jevtić', src: '/img/tepih-servis-jevtic-logo.jpg', width: 320, height: 107, visina: 'h-8', maska: 'svetlina' },
  { naziv: 'Specijaltehnik', src: '/img/specijaltehnik-logo.webp', width: 1100, height: 227, visina: 'h-6', maska: 'alfa' },
]

// Širina prikaza u px (pri visini iz `visina`); Next iz nje pravi 1x i 2x.
const SIRINA_PRIKAZA = 128

function maskaUrl(k: Klijent): string {
  const sirina = Math.min(SIRINA_PRIKAZA, k.width)
  const { props } = getImageProps({
    src: k.src,
    alt: '',
    width: sirina,
    height: Math.round((sirina * k.height) / k.width),
  })
  return props.src
}

export default function ClientLogos({ naslov = 'Naši klijenti' }: { naslov?: string }) {
  return (
    <div>
      <p className="font-mono text-xs uppercase tracking-widest text-ink-muted mb-6 text-center">
        {naslov}
      </p>
      {/* Na telefonu 3 + 2 (centrirano), od sm jedan red. */}
      <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-6 max-w-[20rem] mx-auto sm:max-w-none md:gap-x-14">
        {klijenti.map((k) => {
          const url = `url("${maskaUrl(k)}")`
          return (
            <li key={k.src} className="flex h-12 items-center">
              <span
                role="img"
                aria-label={k.naziv}
                className={`block ${k.visina} bg-ink-text opacity-70 hover:opacity-100 transition-opacity`}
                style={{
                  aspectRatio: `${k.width} / ${k.height}`,
                  maskImage: url,
                  WebkitMaskImage: url,
                  maskMode: k.maska === 'svetlina' ? 'luminance' : 'alpha',
                  maskSize: 'contain',
                  WebkitMaskSize: 'contain',
                  maskRepeat: 'no-repeat',
                  WebkitMaskRepeat: 'no-repeat',
                  maskPosition: 'center',
                  WebkitMaskPosition: 'center',
                }}
              />
            </li>
          )
        })}
      </ul>
    </div>
  )
}
