/** @type {import('tailwindcss').Config} */
module.exports = {
  // `hover:` i `group-hover:` važe samo na uređajima koji stvarno imaju hover
  // (`@media (hover: hover)`). Bez ovoga ostaju „zalepljeni“ posle dodira na
  // telefonu (provera interakcija 12c, provera 2).
  future: { hoverOnlyWhenSupported: true },
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // Vrednosti boja su u app/globals.css (`--k-*`), da isti delovi (forma, mapa,
      // baner za kolačiće) stoje na jednom mestu.
      colors: {
        // `wine` je od 2026-12-19 koralna (naziv je ostao iz stare teme, da se ne dira
        // svaki fajl). wine.DEFAULT i wine.bright su pozadine dugmadi, sa tamnim tekstom;
        // za tekst i linkove na svetloj podlozi je wine.text (5,9:1 na beloj).
        wine: {
          DEFAULT: 'rgb(var(--k-wine) / <alpha-value>)',
          bright: 'rgb(var(--k-wine-bright) / <alpha-value>)',
          text: 'rgb(var(--k-wine-text) / <alpha-value>)',
        },
        ink: {
          bg: 'rgb(var(--k-ink-bg) / <alpha-value>)',
          surface: 'rgb(var(--k-ink-surface) / <alpha-value>)',
          'surface-hover': 'rgb(var(--k-ink-surface-hover) / <alpha-value>)',
          text: 'rgb(var(--k-ink-text) / <alpha-value>)',
          muted: 'rgb(var(--k-ink-muted) / <alpha-value>)',
          // border je dekorativna ivica kartica; border-strong ispunjava
          // WCAG 1.4.11 (3:1) i ide na polja forme i interaktivne granice.
          border: 'rgb(var(--k-ink-border) / <alpha-value>)',
          'border-strong': 'rgb(var(--k-ink-border-strong) / <alpha-value>)',
        },
      },
      // Jedan font na celom sajtu (Gabarito, components/zum/font.ts). `font-mono` ostaje
      // samo za kod i nazive događaja u člancima.
      fontFamily: {
        display: ['var(--font-zum)', 'var(--font-zum-sr)', 'system-ui', 'sans-serif'],
        sans: ['var(--font-zum)', 'var(--font-zum-sr)', 'system-ui', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', '"Liberation Mono"', 'monospace'],
      },
      fontWeight: { naslov: '850' },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
        '6xl': '3rem',
      },
    },
  },
  plugins: [],
}
