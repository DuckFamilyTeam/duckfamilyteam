import localFont from 'next/font/local'

// Gabarito (SIL OFL 1.1, app/fonts/Gabarito-OFL.txt): jedan promenljiv fajl 400 do 900,
// plus mali fajl samo sa č ć š ž đ. Isti sistem kao za fontove u app/layout.tsx.
// Ime konstante mora biti isto kao `font-family` u `declarations`: next/font u promenljivu
// upisuje ime konstante.
const gabarito = localFont({
  src: '../../app/fonts/gabarito-latin.woff2',
  weight: '400 900',
  style: 'normal',
  variable: '--font-zum',
  display: 'swap',
  preload: true,
  adjustFontFallback: 'Arial',
  declarations: [
    { prop: 'font-family', value: 'gabarito' },
    { prop: 'unicode-range', value: 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD' },
  ],
})
const gabaritoSr = localFont({
  src: '../../app/fonts/gabarito-sr-latin.woff2',
  weight: '400 900',
  style: 'normal',
  variable: '--font-zum-sr',
  display: 'swap',
  preload: true,
  adjustFontFallback: false,
  declarations: [
    { prop: 'font-family', value: 'gabarito' },
    { prop: 'unicode-range', value: 'U+0106-0107, U+010C-010D, U+0110-0111, U+0160-0161, U+017D-017E' },
  ],
})

export const fontZum = `${gabarito.variable} ${gabaritoSr.variable}`
