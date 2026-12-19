'use client'

import { useLayoutEffect, useRef, type ReactNode } from 'react'

/**
 * Vožnja: sekcije strane su table u jednom svetu, a skrol pomera kameru od table do
 * table (desno, dole, gore) dok se strelica iz logotipa crta i vodi. Po primeru
 * „strelica“ (vlasnik, 2026-12-19).
 *
 * Tabla viša od ekrana prvo se pročita do dna, pa kamera ide dalje. Zato nijedan tekst
 * nije skraćen ni na telefonu. Bez JavaScript-a i uz smanjen pokret strana je običan
 * niz sekcija, jedna ispod druge.
 */
export type Smer = 'desno' | 'dole' | 'gore'

const og = (x: number, a: number, b: number) => Math.max(0, Math.min(1, (x - a) / (b - a)))
const meko = (x: number) => x * x * (3 - 2 * x)
/** Kamera krene i stane meko, ali nikad ne stoji dok posetilac skroluje. */
const vozi = (f: number) => f - (Math.sin(2 * Math.PI * f) / (2 * Math.PI)) * 0.82

/**
 * Šta se pokreće i kako; pokret je u voznja.css, ovde se upisuje samo napredak: `--m` za
 * sam element (ne nasleđuje se, pa pregledač ne računa stil za sve unutar njega), a `--p`
 * za crteže i brojeve, gde ga čitaju delovi unutra.
 */
const DELOVI: [string, string][] = [
  ['h1, .traka > h2', 'm-naslov'],
  ['.bt-naslov, .rc-vrh > h2, .tk-onama h2', 'm-naslov'],
  ['.paket, .planovi > article', 'm-paket'],
  ['.ml-usluge > li, .ml-teren > li, .ml-mesec .ml-foto, .sertifikati > li, .blog-lista > li, .rc-lista figure, .tk-blog li', 'm-karta'],
  ['.crtez, .prozor, .hj-foto, .karta-servisi, .cl-slika, .on-slika img, .ml-foto img, .ml-scena', 'm-slika'],
  ['.pk-cena, .brojke b, .iznos b, .brojka', 'm-cena'],
  ['.pk-strane, .pk-sat, .ml-tacke, .ml-trake, .ml-kombiji > li', 'm-strane'],
  ['.kalkulator, .kt-forma', 'm-ploca'],
  [
    '.redovi > li, .cene-redovi > li, .cn-lista > li, .tk-proces li, .pitanja details, .lista > li, .pk-redizajn, .brojke li, .kn-podaci > div, .on-sert > li',
    'm-red',
  ],
  [
    '.tk-telo > p, .tk-telo > :is(.z-link, .z-dugme), .hj-tekst > p, .hj-tekst > .z-dugmad, .rz-red > div, .cl-uvod, .cl-podaci, .cn-dno, .tk-onama p, .bilten form',
    'm-tekst',
  ],
  ['.cl-telo .cl-h2, .cl-povezani h3', 'm-cl'],
]

type Tabla = { e: HTMLElement; x: number; y: number; w: number; h: number; visak: number; od: number; do_: number; boja: string; koral: boolean }
type Deo = { e: HTMLElement; t: number; x: number; y: number; w: number; h: number; p: number; cena: boolean; put: number; putX: number; ime: string; v: number; paralaksa: boolean; scena: boolean }
type Faza = { s0: number; s1: number; l0: number; l1: number }

export default function Voznja({
  put,
  samoSiroko = false,
  children,
}: {
  put: Smer[]
  /** Na telefonu ostaje običan skrol (strana sa formom na prvom ekranu). */
  samoSiroko?: boolean
  children: ReactNode
}) {
  const okvir = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const voz = okvir.current
    if (!voz || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (samoSiroko && window.innerWidth <= 820) return
    const scena = voz.querySelector<HTMLElement>('.voz-scena')!
    const podloga = voz.querySelector<HTMLElement>('.voz-podloga')!
    const svet = voz.querySelector<HTMLElement>('.voz-svet')!
    const platno = voz.querySelector<HTMLCanvasElement>('canvas')!
    const x = platno.getContext('2d')!
    const sekcije = Array.from(svet.querySelectorAll<HTMLElement>('.traka, .tabla'))

    // Boja se čita dok je još na sekciji; u vožnji je na podlozi, ispod strelice.
    const boje = sekcije.map((e) => getComputedStyle(e).backgroundColor)
    const delovi: Deo[] = []
    const klase: [HTMLElement, string][] = []
    sekcije.forEach((s, t) =>
      DELOVI.forEach(([bira, klasa]) =>
        s.querySelectorAll<HTMLElement>(bira).forEach((e) => {
          if (klase.some(([d]) => d === e)) return
          klase.push([e, klasa])
          delovi.push({ e, t, x: 0, y: 0, w: 0, h: 0, p: -1, cena: klasa === 'm-cena', put: 1, putX: 1, ime: klasa === 'm-cena' || klasa === 'm-strane' ? '--p' : '--m', v: 9, paralaksa: klasa === 'm-naslov' || klasa === 'm-slika', scena: e.classList.contains('ml-scena') })
        }),
      ),
    )
    klase.forEach(([e, k]) => e.classList.add(k))
    voz.classList.add('voz-radi')

    let W = 0
    let H = 0
    let vrh = 0
    let table: Tabla[] = []
    let P: [number, number][] = []
    let D: number[] = []
    let faze: Faza[] = []
    let debljina = 24
    /** Za svaku tačku putanje, tabla na kojoj je. */
    let cija: number[] = []
    const naTabli = (i: number) => cija[Math.min(i, cija.length - 1)]
    let s = 0
    let raf = 0
    let proslo = 0

    const izmeri = () => {
      W = scena.clientWidth
      H = scena.clientHeight
      const usko = W <= 820
      const ivica = parseFloat(getComputedStyle(sekcije[0]).paddingLeft)
      debljina = usko ? 13 : Math.max(20, Math.min(W * 0.021, H * 0.036))
      voz.classList.add('voz-meri')

      // 1. Raspored tabli i skrol koji svaka troši.
      table = []
      let kx = 0
      let ky = 0
      let skrol = 0
      sekcije.forEach((e) => {
        // Kad tabla za malo ne staje na ekran, uzmi od praznog prostora pri dnu.
        e.style.paddingBottom = ''
        const viska = e.offsetHeight - H
        const dno = parseFloat(getComputedStyle(e).paddingBottom)
        if (viska > 0 && viska <= dno - 78) e.style.paddingBottom = `${dno - viska}px`
      })
      sekcije.forEach((e, i) => {
        const h = Math.max(H, e.offsetHeight)
        const visak = Math.max(0, h - H)
        let smer: Smer = i ? (put[i - 1] ?? 'desno') : 'desno'
        const pre = table[i - 1]
        // Nagore samo kad cela tabla staje na ekran i kad iznad nema druge table.
        if (smer === 'gore' && (visak > 0 || pre.visak > 0 || put[i - 2] === 'dole')) smer = 'desno'
        if (i) {
          if (smer === 'desno') kx += W
          else ky += smer === 'dole' ? H : -H
          skrol += H * 1.15
        }
        const od = skrol
        skrol += visak + H * (i ? 0.12 : 0.02)
        table.push({ e, x: kx, y: ky, w: W, h, visak, od, do_: skrol, boja: boje[i], koral: e.classList.contains('b-koral') })
        ky += visak
      })
      voz.style.height = `${skrol + H}px`
      vrh = voz.getBoundingClientRect().top + window.scrollY
      podloga.replaceChildren(
        ...table.map((t) => {
          const d = document.createElement('i')
          d.style.cssText = `left:${t.x}px;top:${t.y}px;width:${t.w + 1}px;height:${t.h + 1}px;background:${t.boja}`
          return d
        }),
      )
      table.forEach((t) => {
        t.e.style.left = `${t.x}px`
        t.e.style.top = `${t.y}px`
      })

      // 2. Mesta delova, bez pokreta.
      const s0 = svet.getBoundingClientRect()
      delovi.forEach((d) => {
        const r = d.e.getBoundingClientRect()
        const t = table[d.t]
        const y = r.top - s0.top
        // Deo pri dnu ili uz desnu ivicu mora da završi pokret čim tabla stane, inače bi
        // broj ostao na pola okreta.
        const put = Math.max(40, Math.min(H * (d.cena ? 0.24 : 0.42), (t.y + t.h - y) * 0.9))
        const px = r.left - s0.left
        const putX = Math.max(30, Math.min(W * 0.5, r.width * 0.4 + W * 0.2, (t.x + W - px) * 0.85))
        Object.assign(d, { putX, x: px, y, w: r.width, h: r.height, p: -1, put })
      })

      // 3. Putanja strelice: kroz prazan prostor ispod sadržaja, a na visokoj tabli uz levu ivicu.
      P = []
      D = []
      cija = []
      faze = []
      let L = 0
      let trenutna = 0
      const dodaj = (px: number, py: number) => {
        const b = P[P.length - 1]
        if (b) L += Math.hypot(px - b[0], py - b[1])
        P.push([px, py])
        D.push(L)
        cija.push(trenutna)
      }
      const desna = W - ivica / 2
      const leva = ivica / 2
      table.forEach((t, i) => {
        trenutna = i
        const sled = table[i + 1]
        const r = t.e.getBoundingClientRect()
        let dno = 0
        t.e.querySelectorAll<HTMLElement>('h1, h2, h3, p, a, li, summary, svg, img, figure, form, input, .ploca').forEach((e) => {
          const q = e.getBoundingClientRect()
          if (q.height) dno = Math.max(dno, q.bottom - r.top)
        })
        const gore_ = Math.min(t.h - 70, dno + debljina * 1.7)
        const dole_ = t.h - debljina * 1.6
        const sr = (gore_ + dole_) / 2
        const y = (f: number) => t.y + gore_ + (dole_ - gore_) * f
        const pocetak = L
        const ulazOdozgo = i > 0 && t.y > table[i - 1].y && t.x === table[i - 1].x
        const ulazOdozdo = i > 0 && t.y < table[i - 1].y
        const smer: Smer = !sled ? 'dole' : sled.x > t.x ? 'desno' : sled.y > t.y ? 'dole' : 'gore'

        if (!i) dodaj(t.x + ivica, y(0.9))
        let uSkroluDo = L
        if (t.visak > 0) {
          // Uz levu ivicu nadole, dok se tabla čita.
          if (ulazOdozgo) dodaj(t.x + desna, t.y + 98 - debljina * 0.6), dodaj(t.x + leva, t.y + 98 - debljina * 0.6)
          else if (i) dodaj(t.x + leva, P[P.length - 1][1] + debljina)
          dodaj(t.x + leva, t.y + sr)
          uSkroluDo = L
        } else if (ulazOdozgo || ulazOdozdo) {
          dodaj(t.x + desna, y(0.04))
          dodaj(t.x + W * 0.26, y(0.36))
          dodaj(t.x + W * 0.36, y(0.96))
        } else if (i && P[P.length - 1][1] < y(0) - debljina * 0.4) {
          // Ulaz je u visini teksta: prvo uz ivicu do praznog prostora.
          dodaj(t.x + leva, P[P.length - 1][1] + debljina)
          dodaj(t.x + leva, y(0.5))
        }
        // Prazna leva kolona ispod naslova: strelica se tu popne, kao na grafikonu.
        const naslov = t.e.querySelector(':scope > h2')?.getBoundingClientRect()
        const prazno = naslov && t.e.classList.contains('dve') && !usko ? t.h - (naslov.bottom - r.top) : 0
        if (prazno > H * 0.34 && !ulazOdozgo && !ulazOdozdo && t.visak === 0) {
          const od = naslov!.bottom - r.top + debljina * 2.4
          const g = (f: number) => t.y + od + (dole_ - od) * f
          dodaj(t.x + W * 0.06, g(0.86))
          dodaj(t.x + W * 0.145, g(0.3))
          dodaj(t.x + W * 0.215, g(0.72))
          dodaj(t.x + W * 0.315, g(0.06))
          dodaj(t.x + W * 0.35, y(0.96))
        } else if (!ulazOdozgo && !ulazOdozdo) {
          dodaj(t.x + W * 0.2, y(0.08))
          dodaj(t.x + W * 0.31, y(0.94))
        }
        const nize = t.visak === 0 && (ulazOdozgo || ulazOdozdo)
        dodaj(t.x + W * 0.5, y(nize ? 0.5 : 0.14))
        dodaj(t.x + W * 0.6, y(nize ? 0.98 : 0.8))
        if (smer === 'desno') {
          dodaj(t.x + W * 0.84, y(nize ? 0.55 : 0.2))
          dodaj(t.x + W, Math.min(t.y + sr, t.y + t.h - debljina * 2.2))
        } else {
          dodaj(t.x + desna, y(nize ? 0.62 : smer === 'gore' ? 0.7 : 0.1))
          // Poslednja tabla: vrh izlazi ispod ekrana, a nastavak je u podnožju.
          dodaj(t.x + desna, smer === 'gore' ? t.y : t.y + t.h + (sled ? 0 : debljina * 3))
        }

        const ulaz = i ? (table[i - 1].do_ + t.od) / 2 : 0
        const izlaz = sled ? (t.do_ + sled.od) / 2 : t.do_ + H * 0.02
        if (t.visak > 0) {
          const spoj = Math.max(ulaz + 1, t.do_ - H * 0.34)
          faze.push({ s0: ulaz, s1: spoj, l0: pocetak, l1: uSkroluDo }, { s0: spoj, s1: izlaz, l0: uSkroluDo, l1: L })
        } else faze.push({ s0: ulaz, s1: izlaz, l0: i ? pocetak : (L - pocetak) * 0.36, l1: L })
      })
      voz.classList.remove('voz-meri')

      const d = Math.min(window.devicePixelRatio || 1, 2)
      platno.width = W * d
      platno.height = H * d
      x.setTransform(d, 0, 0, d, 0, 0)
    }

    const kamera = (s: number): [number, number, number] => {
      let i = 0
      while (i < table.length - 1 && table[i + 1].od <= s) i++
      const t = table[i]
      const n = table[i + 1]
      const yy = t.y + Math.min(t.visak, Math.max(0, s - t.od))
      if (!n || s <= t.do_) return [t.x, yy, i]
      const f = vozi(og(s, t.do_, n.od))
      return [t.x + (n.x - t.x) * f, yy + (n.y - yy) * f, i + f]
    }

    const naDuzini = (l: number): [number, number, number] => {
      let i = 1
      while (i < D.length - 1 && D[i] < l) i++
      const f = D[i] > D[i - 1] ? (l - D[i - 1]) / (D[i] - D[i - 1]) : 1
      return [P[i - 1][0] + (P[i][0] - P[i - 1][0]) * f, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * f, i]
    }

    const spremne = new Set<HTMLElement>()
    const crtaj = () => {
      const [X, Y, u] = kamera(s)
      svet.style.transform = podloga.style.transform = `translate3d(${-X}px,${-Y}px,0)`
      table.forEach((t, i) => {
        // Stalne animacije rade samo na tablama koje se vide.
        t.e.classList.toggle('tu', Math.abs(u - i) < 1)
        // Scena seče sadržaj, pa bi lenje slike krenule tek kad tabla već uđe u ekran.
        if (Math.abs(u - i) < 1.6 && !spremne.has(t.e)) {
          spremne.add(t.e)
          t.e.querySelectorAll<HTMLImageElement>('img[loading="lazy"]').forEach((e) => (e.loading = 'eager'))
        }
      })

      delovi.forEach((d) => {
        if (d.paralaksa) {
          const v = Math.max(-1, Math.min(1, u - d.t))
          if (Math.abs(v - d.v) > 0.001) {
            d.v = v
            d.e.style.setProperty('--v', v.toFixed(3))
            if (d.scena) d.e.style.setProperty('--vs', v.toFixed(3))
          }
        }
        if (Math.abs(u - d.t) > 1.01) return
        // Koliko je deo ušao u ekran, zdesna ili odozdo. Iznad i levo od ekrana je gotov.
        const p = meko(Math.min(og(W - (d.x - X), 0, d.putX), og(H - (d.y - Y), 0, d.put), u < d.t ? og(u, d.t - 0.82, d.t - 0.02) : 1))
        if (Math.abs(p - d.p) < 0.001) return
        d.p = p
        d.e.style.setProperty(d.ime, p.toFixed(3))
        if (d.scena) d.e.style.setProperty('--p', p.toFixed(3))
      })

      // Strelica.
      let l = 0
      for (const f of faze) if (s >= f.s0) l = f.l0 + (f.l1 - f.l0) * og(s, f.s0, f.s1)
      const b = debljina
      const [tx, ty, n] = naDuzini(Math.max(l, 1))
      const a = naDuzini(Math.max(l - b * 1.6, 0))
      const ugao = Math.atan2(ty - a[1], tx - a[0])
      x.clearRect(0, 0, W, H)
      x.lineWidth = b
      x.lineCap = 'round'
      for (let i = 1; i <= n; i++) {
        const p = P[i - 1]
        const q = i === n ? [tx - Math.cos(ugao) * b * 0.5, ty - Math.sin(ugao) * b * 0.5] : P[i]
        if (Math.max(p[0], q[0]) < X - b || Math.min(p[0], q[0]) > X + W + b) continue
        if (Math.max(p[1], q[1]) < Y - b || Math.min(p[1], q[1]) > Y + H + b) continue
        const koral = table[naTabli(i)].koral
        x.strokeStyle = koral ? (i % 2 ? '#0B2A4A' : '#16487A') : i % 2 ? '#FF6B4A' : '#DE5335'
        x.beginPath()
        x.moveTo(p[0] - X, p[1] - Y)
        x.lineTo(q[0] - X, q[1] - Y)
        x.stroke()
      }
      x.save()
      x.translate(tx - X, ty - Y)
      x.rotate(ugao)
      x.fillStyle = table[naTabli(n)].koral ? '#0B2A4A' : '#FF6B4A'
      x.beginPath()
      x.moveTo(b * 1.7, 0)
      x.lineTo(-b * 0.9, -b * 1.55)
      x.lineTo(-b * 0.45, 0)
      x.lineTo(-b * 0.9, b * 1.55)
      x.closePath()
      x.fill()
      x.restore()
    }

    // Kraj puta: u podnožju strelica silazi uz desnu ivicu i pokazuje na broj telefona.
    const podnozje = document.querySelector<HTMLElement>('footer.traka')
    const broj = podnozje?.querySelector<HTMLElement>('.kt-tel')
    const kraj = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    kraj.setAttribute('class', 'voz-kraj')
    kraj.setAttribute('aria-hidden', 'true')
    kraj.innerHTML = '<path fill="none" stroke="#FF6B4A" stroke-linecap="round"/><path fill="#FF6B4A"/>'
    if (broj) podnozje!.prepend(kraj)
    const crtajKraj = () => {
      if (!broj || !podnozje) return
      const f = podnozje.getBoundingClientRect()
      if (f.top > window.innerHeight) return
      const ivica = parseFloat(getComputedStyle(podnozje).paddingLeft)
      const b = debljina
      const kx = f.width - ivica / 2
      // Merenje bez uvećanja koje broj ima dok ulazi u ekran.
      const meta = broj.offsetTop + broj.offsetHeight / 2
      const l = Math.max(b, Math.min(meta, window.innerHeight * 0.72 - f.top))
      const stigla = og(window.innerHeight * 0.72 - f.top, meta, meta + 60)
      const [linija, vrh_] = Array.from(kraj.children)
      linija.setAttribute('stroke-width', String(b))
      linija.setAttribute('d', `M${kx} ${-b}V${l - b * 0.4}`)
      vrh_.setAttribute('d', `M${b * 1.7} 0L${-b * 0.9} ${-b * 1.55}L${-b * 0.45} 0L${-b * 0.9} ${b * 1.55}Z`)
      vrh_.setAttribute('transform', `translate(${kx} ${l}) rotate(${90 + 90 * meko(stigla)})`)
    }

    const cilj = () => Math.max(0, Math.min(voz.offsetHeight - H, window.scrollY - vrh))
    const petlja = (sada: number) => {
      const dt = Math.max(0, Math.min(50, sada - proslo))
      proslo = sada
      const c = cilj()
      s += (c - s) * (1 - Math.exp(-dt / 85))
      if (Math.abs(c - s) < 0.3) s = c
      crtaj()
      raf = s === c ? 0 : requestAnimationFrame(petlja)
    }
    const kreni = () => {
      crtajKraj()
      if (raf) return
      proslo = performance.now()
      raf = requestAnimationFrame(petlja)
    }

    /** Skrol na kom se tačka sveta vidi ispod zaglavlja. */
    const skrolZa = (i: number, yy: number) => {
      const t = table[i]
      return vrh + t.od + Math.min(t.visak, Math.max(0, yy - t.y - 110)) + 1
    }
    let fokus = 0
    const idiNa = (e: Element, meko_ = false) => {
      const i = sekcije.findIndex((t) => t.contains(e))
      if (i < 0) return false
      fokus = performance.now()
      const yy = sekcije[i] === e ? table[i].y : e.getBoundingClientRect().top - svet.getBoundingClientRect().top
      window.scrollTo({ top: skrolZa(i, yy), behavior: meko_ ? 'smooth' : 'instant' })
      return true
    }
    const naHash = () => {
      const e = window.location.hash.length > 1 && document.getElementById(decodeURIComponent(window.location.hash.slice(1)))
      if (e) idiNa(e)
    }
    const naKlik = (d: MouseEvent) => {
      const a = (d.target as Element).closest?.<HTMLAnchorElement>('a[href^="#"]')
      const e = a && document.getElementById(a.getAttribute('href')!.slice(1))
      if (!e || d.ctrlKey || d.metaKey || d.shiftKey) return
      const i = sekcije.findIndex((t) => t.contains(e))
      if (i < 0) return
      d.preventDefault()
      idiNa(e, true)
      const meta = e.querySelector<HTMLElement>('h2') ?? (e as HTMLElement)
      meta.setAttribute('tabindex', '-1')
      meta.focus({ preventScroll: true })
    }
    // Tab i pretraga na strani (Ctrl+F) skroluju scenu iznutra: prevedi u skrol prozora.
    const naUnutrasnjiSkrol = () => {
      const dx = scena.scrollLeft
      const dy = scena.scrollTop
      if (!dx && !dy) return
      scena.scrollLeft = scena.scrollTop = 0
      // Za Tab i sidra je mesto već nađeno u idiNa.
      if (performance.now() - fokus < 250) return
      const [X, Y] = kamera(s)
      const cx = X + dx + W / 2
      const cy = Y + dy + H / 2
      const i = table.findIndex((t) => cx >= t.x && cx <= t.x + t.w && cy >= t.y && cy <= t.y + t.h)
      if (i >= 0) window.scrollTo({ top: skrolZa(i, cy - H / 2 + 110), behavior: 'instant' })
    }
    const naFokus = (d: FocusEvent) => {
      const e = d.target as HTMLElement
      if (!e.matches(':focus-visible') || e.getAttribute('tabindex') === '-1') return
      const r = e.getBoundingClientRect()
      if (r.left < 0 || r.right > W || r.top < 90 || r.bottom > H - 20) {
        idiNa(e)
      }
    }

    let sirina = 0
    let visina = 0
    let visine = ''
    const naVelicinu = () => {
      // Adresna traka na telefonu menja visinu; svh se ne menja, pa se ne računa ponovo.
      if (scena.clientWidth === sirina && scena.clientHeight === visina) return
      const deo = voz.offsetHeight > H && H ? cilj() / (voz.offsetHeight - H) : 0
      sirina = scena.clientWidth
      visina = scena.clientHeight
      izmeri()
      visine = sekcije.map((e) => e.offsetHeight).join()
      if (deo && window.scrollY > vrh && window.scrollY < vrh + voz.offsetHeight - H) window.scrollTo({ top: vrh + deo * (voz.offsetHeight - H), behavior: 'instant' })
      s = cilj()
      crtaj()
    }
    const posmatrac = new ResizeObserver(() => {
      if (sekcije.map((e) => e.offsetHeight).join() === visine) return
      // Ako se tabla iznad produži (font, otvoreno pitanje), posetilac ostaje gde je bio.
      const sada = cilj()
      let i = 0
      while (i < table.length - 1 && table[i + 1].od <= sada + 1) i++
      const pre = table[i].od
      izmeri()
      visine = sekcije.map((e) => e.offsetHeight).join()
      const pomak = table[i].od - pre
      if (pomak && window.scrollY > vrh) {
        window.scrollTo({ top: window.scrollY + pomak, behavior: 'instant' })
        s += pomak
      }
      crtaj()
    })

    naVelicinu()
    sekcije.forEach((e) => posmatrac.observe(e))
    naHash()
    // Next posle prelaska sam skroluje na sidro; tada ga dovedi na pravo mesto.
    const kasnije = window.setTimeout(naHash, 60)
    window.addEventListener('scroll', kreni, { passive: true })
    window.addEventListener('resize', naVelicinu)
    window.addEventListener('hashchange', naHash)
    scena.addEventListener('scroll', naUnutrasnjiSkrol)
    svet.addEventListener('focusin', naFokus)
    document.addEventListener('click', naKlik)
    return () => {
      window.clearTimeout(kasnije)
      cancelAnimationFrame(raf)
      posmatrac.disconnect()
      window.removeEventListener('scroll', kreni)
      window.removeEventListener('resize', naVelicinu)
      window.removeEventListener('hashchange', naHash)
      scena.removeEventListener('scroll', naUnutrasnjiSkrol)
      svet.removeEventListener('focusin', naFokus)
      document.removeEventListener('click', naKlik)
      voz.classList.remove('voz-radi')
      voz.style.height = ''
      podloga.replaceChildren()
      kraj.remove()
      klase.forEach(([e, k]) => {
        e.classList.remove(k)
        for (const v of ['--p', '--m', '--v', '--vs']) e.style.removeProperty(v)
      })
      svet.style.transform = ''
      sekcije.forEach((e) => {
        e.style.left = e.style.top = e.style.paddingBottom = ''
        e.classList.remove('tu')
      })
    }
  }, [put, samoSiroko])

  return (
    <div className={samoSiroko ? 'voz voz-siroko' : 'voz'} ref={okvir}>
      <div className="voz-scena">
        <div className="voz-podloga" aria-hidden="true" />
        <canvas className="voz-platno" aria-hidden="true" />
        <div className="voz-svet">{children}</div>
      </div>
    </div>
  )
}
