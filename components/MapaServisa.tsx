/**
 * Šematska mapa Beograda za heroj stranice /usluge/google-ads-za-servise (P5, demo 11b
 * odobren 2026-12-03). Crtana rukom, ne prati Google mapu ni njene podatke.
 *
 * Borča je polazna tačka oba servisa; popunjene zone su područje Specijaltehnika (Borča i
 * Zemun), isprekidana granica je Milanovo šire područje, bez imenovanih delova grada (tekst
 * kaže samo „delove Beograda u kojima radi"). Natpisi su HTML preko SVG-a, pa im veličinu
 * drži CSS, a ne razmera crteža. Stil i odsecanje: globals.css, odeljak ⑮.
 */
const LINIJA_ST = '#B03A47'
const LINIJA_MI = '#D9707C'

export default function MapaServisa({ opisId }: { opisId: string }) {
  return (
    <div className="karta-servisi">
      <svg viewBox="0 0 800 560" role="img" aria-labelledby={opisId} focusable="false">
        <defs>
          <pattern id="karta-mreza" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M40 0H0V40" fill="none" stroke="#2E2622" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="800" height="560" fill="url(#karta-mreza)" opacity="0.7" />

        {/* Dunav i Sava */}
        <path d="M335,-10 C360,110 440,250 520,330 C600,300 700,250 820,250" fill="none" stroke="rgba(166,154,143,0.16)" strokeWidth="18" strokeLinecap="round" />
        <path d="M-10,500 C150,470 330,440 520,330" fill="none" stroke="rgba(166,154,143,0.16)" strokeWidth="12" strokeLinecap="round" />

        {/* Milan: šire područje */}
        <path
          d="M250,120 C330,70 520,60 680,95 C770,120 790,260 760,360 C730,460 600,500 470,495 C340,490 240,440 225,330 C212,240 200,160 250,120Z"
          fill="rgba(217,112,124,0.05)"
          stroke={LINIJA_MI}
          strokeWidth="1.5"
          strokeDasharray="6 7"
          opacity="0.85"
        />

        {/* Specijaltehnik: Borča i Zemun */}
        <path d="M545,150 C550,105 640,95 680,125 C715,150 700,215 650,228 C600,240 540,205 545,150Z" fill="rgba(176,58,71,0.28)" stroke={LINIJA_ST} strokeWidth="1.5" />
        <path d="M290,205 C292,165 350,150 390,170 C420,186 415,250 370,262 C325,272 288,245 290,205Z" fill="rgba(176,58,71,0.28)" stroke={LINIJA_ST} strokeWidth="1.5" />

        {/* Trase iz Borče */}
        <path className="trasa" pathLength={1} d="M610,165 C540,110 420,130 362,200" fill="none" stroke={LINIJA_ST} strokeWidth="2.5" strokeLinecap="round" />
        <path className="trasa t2" pathLength={1} d="M610,165 C650,250 610,370 540,440" fill="none" stroke={LINIJA_MI} strokeWidth="1.5" strokeLinecap="round" opacity="0.85" />
        <path className="trasa t3" pathLength={1} d="M610,165 C690,215 735,290 725,365" fill="none" stroke={LINIJA_MI} strokeWidth="1.5" strokeLinecap="round" opacity="0.85" />
        <path className="trasa t4" pathLength={1} d="M610,165 C530,240 400,300 300,370" fill="none" stroke={LINIJA_MI} strokeWidth="1.5" strokeLinecap="round" opacity="0.85" />
        <g className="trasa-kraj">
          <circle cx="362" cy="200" r="5" fill={LINIJA_ST} />
          <circle cx="540" cy="440" r="4" fill={LINIJA_MI} />
          <circle cx="725" cy="365" r="4" fill={LINIJA_MI} />
          <circle cx="300" cy="370" r="4" fill={LINIJA_MI} />
        </g>

        {/* Borča, polazna tačka */}
        <circle cx="610" cy="165" r="22" fill="none" stroke={LINIJA_MI} strokeWidth="1.5" opacity="0.5" />
        <circle cx="610" cy="165" r="9" fill={LINIJA_ST} stroke="#14100E" strokeWidth="3" />
      </svg>
      <span className="karta-natpis polaziste" style={{ left: '76.25%', top: '29.46%' }} aria-hidden="true">Borča</span>
      <span className="karta-natpis mesto" style={{ left: '42.5%', top: '51.8%' }} aria-hidden="true">Zemun</span>
      <span className="karta-natpis reka" style={{ left: '49.4%', top: '6.8%' }} aria-hidden="true">Dunav</span>
      <span className="karta-natpis reka" style={{ left: '48.75%', top: '75.9%' }} aria-hidden="true">Sava</span>
    </div>
  )
}
