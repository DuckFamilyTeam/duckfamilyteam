/**
 * Crteži devet prizora, kao SVG tekst. Uvozi se samo na serveru (components/zum/Zum.tsx),
 * pa crteži stižu u HTML-u i ne troše JavaScript. Koordinatni početak je sredina prizora,
 * a vidljivo polje je oko 760 x 850 jedinica.
 *
 * `data-z="..."` označava delove koje pomera ZumKamera.tsx. Slike imaju `data-slika`
 * umesto `href`: učitavaju se tek kad posetilac krene da skroluje.
 */
const r = (x: number, y: number, w: number, h: number, boja: string, q = 0, o = '') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}"${q ? ` rx="${q}"` : ''} fill="${boja}" ${o}/>`
const p = (d: string, boja: string, o = '') => `<path d="${d}" fill="${boja}" ${o}/>`
const t = (x: number, y: number, vel: number, boja: string, tekst: string, o = '') =>
  `<text x="${x}" y="${y}" font-size="${vel}" fill="${boja}" font-weight="800" ${o}>${tekst}</text>`
const c = (x: number, y: number, q: number, boja: string, o = '') =>
  `<circle cx="${x}" cy="${y}" r="${q}" fill="${boja}" ${o}/>`
const SREDINA = 'text-anchor="middle"'

const TAMNA = '#0B2A4A'
const PLAVA = '#16487A'
const TIRKIZ = '#16807F'
const KORAL = '#FF6B4A'

/** Zgrada sa prozorima, senkom i krovom. */
const zgrada = (x: number, h: number, w: number, boja: string, senka: string, seme: number) => {
  let o = r(x, 300 - h, w, h + 6, boja) + r(x + w * 0.68, 300 - h, w * 0.32, h + 6, senka) + r(x - 5, 291 - h, w + 10, 11, senka)
  for (let i = 0; i < Math.floor((h - 40) / 44); i++)
    for (let j = 0; j < 3; j++)
      o += r(
        Math.round((x + w * 0.1 + j * w * 0.3) * 10) / 10,
        322 - h + i * 44,
        Math.round(w * 1.8) / 10,
        23,
        (i * 3 + j + seme) % 4 ? '#F7FBFB' : '#FFD98A',
        2,
      )
  return o
}
const drvo = (x: number, q = 1) =>
  `<g transform="translate(${x} 300) scale(${q})">${r(-5, -40, 10, 44, '#7A4B36')}${c(0, -74, 40, '#2E9C86')}${p('M6-113A40 40 0 0 1 6-35A58 58 0 0 0 6-113Z', '#1F7D6D')}</g>`
const oblak = (x: number, y: number, q: number) =>
  `<g data-z="oblak" data-q="${q}"><path transform="translate(${x} ${y}) scale(${q})" d="M-90 20A30 30 0 0 1-60-12A44 44 0 0 1 22-28A34 34 0 0 1 84-6A16 16 0 0 1 90 20Z" fill="#fff"/></g>`
const prozor = (w: number, h: number, boja: string, traka: string) =>
  r(-w / 2 + 10, -h / 2 + 14, w, h, '#02101f2e', 18) +
  r(-w / 2, -h / 2, w, h, boja, 16) +
  p(`M${-w / 2} ${-h / 2 + 44}V${-h / 2 + 16}a16 16 0 0 1 16-16H${w / 2 - 16}a16 16 0 0 1 16 16V${-h / 2 + 44}Z`, traka)

const grad = () =>
  c(330, -300, 62, '#FFD98A') +
  oblak(-210, -330, 1) + oblak(250, -200, 0.7) + oblak(-520, -240, 0.8) +
  p('M-2400 300C-1500 60-900 170-500 130S300-20 800 120 1800 150 2400 90V320H-2400Z', '#93D0CB') +
  zgrada(-420, 300, 120, PLAVA, '#0F3961', 1) +
  zgrada(-286, 210, 112, '#FF8E73', '#E6705A', 2) +
  zgrada(-158, 390, 96, '#E9F1F0', '#C8DAD9', 0) +
  zgrada(70, 320, 104, '#4D86B8', '#356C9D', 3) +
  zgrada(190, 430, 120, TIRKIZ, '#0F6665', 1) +
  zgrada(326, 250, 110, '#FFD3C4', '#EEB09B', 2) +
  zgrada(560, 300, 130, PLAVA, '#0F3961', 0) +
  zgrada(720, 200, 130, '#E9F1F0', '#C8DAD9', 2) +
  drvo(-110, 0.8) + drvo(118, 0.95) + drvo(460) + drvo(-520, 0.9) +
  r(-2600, 300, 5200, 1800, TAMNA) + r(-2600, 300, 5200, 16, '#DDE9E9') +
  [-900, -660, -420, -180, 60, 300, 540, 780].map((x) => r(x, 376, 120, 9, '#FFD98A')).join('') +
  `<g data-z="kombi" transform="translate(-330 0)">${r(-100, 322, 120, 52, '#fff', 10)}${p('M20 336H44L62 354V374H20Z', KORAL)}${r(26, 341, 16, 14, '#BFE6E3', 3)}${[-66, 34].map((x) => c(x, 376, 13, '#02101f') + c(x, 376, 5, '#C8DAD9')).join('')}</g>`

const tenda = () => {
  let o = ''
  for (let i = 0; i < 8; i++) {
    const x = -344 + i * 86
    o +=
      p(`M${x} -116H${x + 86}V-20A43 34 0 0 1 ${x} -20Z`, i % 2 ? '#fff' : KORAL) +
      p(`M${x} -48H${x + 86}V-20A43 34 0 0 1 ${x} -20Z`, i % 2 ? '#DDE4EA' : '#DE5335')
  }
  return o
}
const radnja = () =>
  r(-320, -300, 640, 670, '#F6EFE6') + r(-320, -300, 640, 26, '#DCCFBF') + r(262, -274, 58, 644, '#E5D9CA') +
  r(-286, -236, 572, 104, TAMNA, 10) + t(0, -165, 62, '#fff', 'Vaša firma', SREDINA) +
  r(-262, 30, 178, 340, '#0F6665', 8) + r(-244, 48, 142, 222, '#BFE6E3', 4) +
  p('M-244 190L-102 60V48H-190L-244 98Z', '#D8F1EF') + c(-110, 296, 9, '#FFD98A') +
  r(-40, 10, 304, 242, '#0F6665', 8) + r(-26, 24, 276, 214, '#FFE9B8', 3) + r(-26, 204, 276, 34, '#E9BC6C') +
  p('M-10 204V120A34 34 0 0 1 58 120V204Z', '#FF8E73') +
  r(176, 150, 52, 54, TIRKIZ, 8) + p('M202 150C180 120 190 100 202 88C214 100 224 120 202 150Z', '#2E9C86') +
  r(-40, 252, 304, 118, '#E5D9CA') + tenda() + r(-420, 370, 840, 20, TAMNA)

const telefon = () =>
  r(-166, -346, 356, 724, '#7c2a1855', 54) + r(-180, -362, 360, 724, TAMNA, 52) + r(-164, -346, 328, 692, '#fff', 38) +
  r(-46, -334, 92, 20, TAMNA, 10) + r(-144, -290, 288, 54, '#EEF2F4', 27) +
  c(-116, -263, 9, 'none', `stroke="${TAMNA}" stroke-width="4"`) +
  p('M-110-257L-102-249', 'none', `stroke="${TAMNA}" stroke-width="4" stroke-linecap="round"`) +
  t(-90, -256, 21, TAMNA, 'vulkanizer beograd') +
  `<g data-z="oglas">${r(-148, -216, 296, 176, '#FFD3C4', 20)}${t(-128, -186, 15, '#7A2512', 'Sponzorisano')}${t(-128, -152, 24, TAMNA, 'Vaša firma,')}${t(-128, -124, 24, TAMNA, 'dolazak na adresu')}${r(-128, -102, 120, 44, KORAL, 22)}${t(-68, -73, 19, '#2A0B04', 'Pozovi', SREDINA)}</g>` +
  r(-144, -22, 200, 12, '#DCE4E8', 6) + r(-144, 0, 256, 12, '#DCE4E8', 6) + r(-148, 36, 296, 290, '#E6F4F3', 20)

const profil = () =>
  r(-330, -366, 676, 756, '#0c5c5b3d', 34) + r(-342, -380, 684, 756, '#fff', 32) +
  p('M-342-110V-348a32 32 0 0 1 32-32H310a32 32 0 0 1 32 32V-110Z', '#CDEBE8') +
  p('M-342-250C-200-300-60-210 80-260S260-330 342-300V-240C240-270 200-200 80-200S-190-240-342-190Z', '#8CCBC6') +
  p('M-120-380C-90-300-160-220-100-110H-50C-110-220-40-300-70-380Z', '#fff') +
  `<g data-z="igla"><ellipse cx="60" cy="-146" rx="34" ry="9" fill="#0c5c5b66"/>${p('M60-146C10-212-14-240-14-282A74 74 0 0 1 134-282C134-240 110-212 60-146Z', KORAL)}${p('M60-146C110-212 134-240 134-282A74 74 0 0 0 72-355C120-300 100-220 60-146Z', '#DE5335')}${c(60, -282, 32, '#fff')}</g>` +
  t(-300, -40, 58, TAMNA, 'Vaša firma') +
  [0, 1, 2, 3, 4].map((i) => p(`M${-282 + i * 46} -6l7 14 16 2-12 11 3 16-14-8-14 8 3-16-12-11 16-2Z`, '#FFB12E', 'data-z="zvezda"')).join('') +
  r(-300, 70, 200, 60, TIRKIZ, 30) + t(-200, 110, 27, '#fff', 'Pozovite', SREDINA) +
  r(-300, 156, 200, 60, '#E6F4F3', 30) + t(-200, 196, 27, TAMNA, 'Putanja', SREDINA) +
  r(-300, 262, 250, 16, '#DDE9E9', 8) + r(-300, 292, 180, 16, '#DDE9E9', 8)

const stariSajt = () =>
  prozor(720, 560, '#FBF7EC', '#B8AD98') +
  [0, 1, 2].map((i) => c(-330 + i * 26, -258, 8, '#FBF7EC')).join('') +
  '<text x="-330" y="-176" font-size="34" font-weight="700" fill="#2A2AA8" text-decoration="underline" style="font-family:Georgia,serif">Dobrodošli na naš sajt!!!</text>' +
  r(-330, -146, 660, 8, '#C9B98F') +
  [280, 250, 290, 220, 270, 286, 190, 240].map((w, i) => r(-330, -112 + i * 34, w, 12, '#BFB6A3')).join('') +
  r(-20, -112, 372, 352, '#B8AD98') + r(-10, -102, 352, 332, TIRKIZ) +
  r(-330, 180, 150, 44, '#CFC7B4') + r(-330, 180, 150, 5, '#fff')

const noviSajt = () =>
  prozor(720, 560, '#1B0A0C', '#EAF1F1') +
  [KORAL, '#FFD98A', TIRKIZ].map((b, i) => c(-336 + i * 24, -258, 8, b)).join('') +
  r(-278, -272, 480, 28, '#fff', 14) + t(-240, -251, 18, TAMNA, 'mobilnivulkanizermilan.com') +
  '<image data-slika="/img/milan-vulkanizer-sajt-screenshot.webp" x="-360" y="-236" width="720" height="455.7"/>' +
  `<g data-z="mobilni">${r(188, 20, 196, 390, '#02101f', 30)}<clipPath id="zum-mob"><rect x="196" y="28" width="180" height="374" rx="23"/></clipPath><image data-slika="/img/milan-vulkanizer-sajt-mobilni.webp" x="192" y="28" width="188" height="374" clip-path="url(#zum-mob)" preserveAspectRatio="xMidYMin slice"/></g>`

const katanac = () =>
  `<g data-z="luk">${p('M-150-40V-170A150 150 0 0 1 150-170V-40', 'none', 'stroke="#C9D6DF" stroke-width="62"')}${p('M-168-40V-170A168 168 0 0 1 0-338', 'none', 'stroke="#fff" stroke-width="14" stroke-linecap="round"')}</g>` +
  r(-250, -76, 500, 420, TIRKIZ, 46) + p('M120-76H204a46 46 0 0 1 46 46V298a46 46 0 0 1-46 46H120Z', '#0F6665') +
  r(-250, -76, 500, 16, '#2FA19F', 8) + p('M-38 70A46 46 0 1 1 38 70L58 230H-58Z', '#FFC2AF')

/**
 * Samo procenat i odnos, bez iznosa (odluka vlasnika, 2026-12-18). Širine traka su u
 * odnosu 7.150 : 21.850, izvor je lib/slucajMilan.ts.
 */
const rezultat = () =>
  `<g>${([['3', -280], ['0', -108], ['6', 72], ['%', 272]] as const).map(([v, x]) => `<text data-z="cifra" x="${x}" y="-38" font-size="315" font-weight="900" fill="${PLAVA}" ${SREDINA}>${v}</text>`).join('')}</g>` +
  t(-372, 60, 30, TAMNA, 'Uloženo') + r(-372, 80, 744, 62, '#F0A48D', 12) + `<g data-z="traka">${r(-372, 80, 243, 62, TAMNA, 12)}</g>` +
  t(-372, 206, 30, TAMNA, 'Neto zarada') + r(-372, 226, 744, 62, '#F0A48D', 12) + `<g data-z="traka">${r(-372, 226, 744, 62, TIRKIZ, 12)}</g>`

const logo = () => '<image data-slika="/img/logo-za-nasu-agenciju.webp" x="-340" y="-340" width="680" height="680"/>'

export const crtezi = [grad, radnja, telefon, profil, stariSajt, noviSajt, katanac, rezultat, logo].map((f) => f())
