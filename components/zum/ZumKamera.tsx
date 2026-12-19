'use client'

import { useEffect } from 'react'
import { kadrovi, polozaji } from '@/components/zum/kamera'

const N = kadrovi.length
const og = (x: number, a: number, b: number) => Math.max(0, Math.min(1, (x - a) / (b - a)))
const meko = (x: number) => x * x * (3 - 2 * x)
const prebaci = (x: number) => 1 + 3.6 * Math.pow(x - 1, 3) + 2.6 * Math.pow(x - 1, 2)
const odskok = (x: number) => {
  const n = 7.5625
  const d = 2.75
  if (x < 1 / d) return n * x * x
  if (x < 2 / d) return n * (x -= 1.5 / d) * x + 0.75
  if (x < 2.5 / d) return n * (x -= 2.25 / d) * x + 0.9375
  return n * (x -= 2.625 / d) * x + 0.984375
}

/**
 * Kamera početne strane. Skrol menja jedan broj (dubinu `q`, od 0 do 8), a iz njega se
 * računa sve ostalo. Crteži i opisi su u HTML-u sa servera (Zum.tsx); ovde se samo
 * upisuju `transform` i `opacity`. Petlja radi dok kamera sustiže skrol, pa se gasi.
 */
export default function ZumKamera() {
  useEffect(() => {
    const let_ = document.querySelector<HTMLElement>('[data-zum]')
    if (!let_) return
    const sve = <T extends Element>(s: string) => Array.from(let_.querySelectorAll<T>(s))
    const scena = let_.querySelector<HTMLElement>('[data-zum-scena]')!
    const merilo = let_.querySelector<HTMLElement>('[data-zum-merilo]')!
    const slojevi = sve<HTMLElement>('[data-zum-sloj]')
    const podloge = sve<HTMLElement>('[data-zum-podloga]')
    const opisi = sve<HTMLElement>('[data-zum-opis]')
    const preskoci = let_.querySelector<HTMLElement>('[data-zum-preskoci]')
    const zaglavlje = document.querySelector<HTMLElement>('[data-zaglavlje]')
    const z = (ime: string) => sve<SVGElement>(`[data-z="${ime}"]`)
    const [oblaci, zvezde, trake, cifre] = ['oblak', 'zvezda', 'traka', 'cifra'].map(z)
    const [kombi, oglas, igla, mobilni, luk] = ['kombi', 'oglas', 'igla', 'mobilni', 'luk'].map((i) => z(i)[0])
    const pomeri = (e: Element, v: string) => e.setAttribute('transform', v)

    const mqMirno = window.matchMedia('(prefers-reduced-motion: reduce)')
    const mqUsko = window.matchMedia('(max-width: 820px)')
    let u = 1
    let pocetak = 0
    let duzina = 1
    let q = 0
    let raf = 0
    let proslo = 0

    const izmeri = () => {
      u = merilo.getBoundingClientRect().width / 100
      pocetak = let_.getBoundingClientRect().top + window.scrollY
      duzina = Math.max(1, let_.offsetHeight - scena.offsetHeight)
    }
    const cilj = () => og(window.scrollY, pocetak, pocetak + duzina) * (N - 1)

    const crtaj = () => {
      const mirno = mqMirno.matches
      const usko = mqUsko.matches
      const ceo = Math.min(N - 1, Math.floor(q + 1e-6))
      const f = q - ceo
      // Dubina usporava oko svakog prizora, ali nikad ne staje.
      const dubina = mirno ? Math.round(q) : ceo + f - (Math.sin(2 * Math.PI * f) / (2 * Math.PI)) * 0.78
      const i = Math.min(N - 1, Math.floor(dubina + 1e-6))
      const t = dubina - i
      const mesta = polozaji(i, t)
      slojevi.forEach((e, k) => {
        const m = mesta[k - i]
        podloge[k].style.opacity = String(k <= i ? 1 : k === i + 1 ? meko(og(t, 0.42, 0.8)) : 0)
        if (!m) {
          e.style.visibility = 'hidden'
          return
        }
        e.style.visibility = 'visible'
        e.style.transform = `translate(${m.x * u}px,${m.y * u}px) scale(${m.s})`
      })
      // Na telefonu su prizori gušći, pa opis duže ostaje čitljiv.
      const [od, do_] = usko ? [0.34, 0.47] : [0.26, 0.4]
      opisi.forEach((e, k) => {
        const d = q - k
        const v = mirno ? (Math.round(q) === k ? 1 : 0) : 1 - og(Math.abs(d), od, do_)
        e.style.opacity = String(v)
        e.dataset.aktivan = v > 0.5 ? 'da' : 'ne'
        e.style.transform = mirno || usko ? 'none' : `translateY(${-d * 150}px)`
      })
      if (mirno) return
      const ulaz = (k: number) => og(q, k - 0.55, k + 0.12)
      if (q < 2.2) {
        oblaci.forEach((e) => pomeri(e, `translate(${q * 260 * Number((e as SVGElement).dataset.q)} 0)`))
        pomeri(kombi, `translate(${-330 + q * 900} 0)`)
      }
      const a = 0.8 + 0.2 * prebaci(ulaz(2))
      pomeri(oglas, `translate(0 ${-128 * (1 - a)}) scale(${a})`)
      pomeri(igla, `translate(0 ${-240 * (1 - odskok(ulaz(3)))})`)
      zvezde.forEach((e, j) => e.setAttribute('opacity', String(og(q, 2.62 + j * 0.06, 2.72 + j * 0.06) * 0.85 + 0.15)))
      const m = 1 - meko(ulaz(5))
      pomeri(mobilni, `translate(${m * 140} ${m * 190 - og(q, 5, 5.6) * 60})`)
      pomeri(luk, `translate(0 ${-74 * (1 - og(q, 5.75, 6.05))})`)
      trake.forEach((e, j) => {
        const w = meko(og(q, 6.5 + j * 0.1, 6.86 + j * 0.1))
        pomeri(e, `translate(${-372 * (1 - w)} 0) scale(${Math.max(w, 0.001)} 1)`)
      })
      const broj = String(Math.round(306 * meko(og(q, 6.4, 6.93)))).padStart(3, '0')
      for (let j = 0; j < 3; j++) if (cifre[j].textContent !== broj[j]) cifre[j].textContent = broj[j]
    }

    const korak = (sad: number) => {
      // Vreme frejma ume da bude starije od trenutka pokretanja (dug frejm), pa je donja
      // granica obavezna: negativan korak bi izbacio dubinu van opsega.
      const dt = Math.max(0, Math.min(50, sad - proslo))
      proslo = sad
      const c = cilj()
      q += (c - q) * (1 - Math.exp(-dt / 85))
      const gotovo = Math.abs(c - q) < 0.0006
      if (gotovo) q = c
      crtaj()
      raf = gotovo ? 0 : requestAnimationFrame(korak)
    }
    const kreni = () => {
      if (raf) return
      proslo = performance.now() - 16
      raf = requestAnimationFrame(korak)
    }

    let slike = false
    const ucitajSlike = () => {
      if (slike) return
      slike = true
      sve<SVGImageElement>('[data-slika]').forEach((e) => e.setAttribute('href', e.dataset.slika!))
    }

    const proveriIvice = () => {
      const prosao = window.scrollY > pocetak + duzina + scena.offsetHeight - 80
      if (zaglavlje) zaglavlje.dataset.traka = prosao ? 'da' : 'ne'
      if (preskoci) preskoci.dataset.sklonjen = cilj() > N - 1.6 ? 'da' : 'ne'
    }
    const naSkrol = () => {
      if (window.scrollY > 4) ucitajSlike()
      proveriIvice()
      if (window.scrollY > pocetak + duzina + scena.offsetHeight * 1.2 && q === N - 1) return
      kreni()
    }
    const naVelicinu = () => {
      izmeri()
      q = cilj()
      crtaj()
      proveriIvice()
    }

    /** Skok na prizor `k`, bez animacije kroz ceo zum. */
    const idiNa = (k: number) => {
      window.scrollTo({ top: pocetak + (duzina * k) / (N - 1), behavior: 'instant' })
      q = k
      ucitajSlike()
      crtaj()
    }
    const opisZaSidro = (sidro: string) => (sidro.length > 1 ? opisi.findIndex((e) => e.id === sidro.slice(1)) : -1)

    const naKlik = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href^="#"]')
      if (!a || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return
      const sidro = a.getAttribute('href')!
      const meta = document.getElementById(sidro.slice(1))
      if (!meta) return
      // Skok bez unosa u istoriju: za unos koji napravi sam pregledač Next ne zna, pa
      // dugme „nazad“ posle prelaska na drugu stranicu ne bi vratilo početnu.
      e.preventDefault()
      const k = opisZaSidro(sidro)
      if (k >= 0) idiNa(k)
      else meta.scrollIntoView({ behavior: 'instant', block: 'start' })
      // Sledeći Tab kreće od mesta skoka, ne od linka na koji je kliknuto.
      if (!meta.hasAttribute('tabindex')) meta.setAttribute('tabindex', '-1')
      meta.focus({ preventScroll: true })
    }
    const naSidro = () => {
      const k = opisZaSidro(window.location.hash)
      if (k >= 0) idiNa(k)
    }
    // Linkovi u opisima su stalno u redosledu Tab-a: kamera ode na prizor čiji je link
    // dobio fokus, pa fokus nikad nije na nevidljivom elementu.
    const naFokus = (e: FocusEvent) => {
      const opis = (e.target as Element).closest<HTMLElement>('[data-zum-opis]')
      const k = opis ? opisi.indexOf(opis) : -1
      if (k >= 0 && Math.round(cilj()) !== k) idiNa(k)
    }

    naVelicinu()
    naSidro()
    if (window.scrollY > 4) ucitajSlike()

    // Veličina scene se menja i kad se baner za kolačiće zatvori (Zum.css, `--pokriveno`).
    const ro = new ResizeObserver(naVelicinu)
    ro.observe(merilo)
    ro.observe(let_)
    window.addEventListener('scroll', naSkrol, { passive: true })
    mqMirno.addEventListener('change', naVelicinu)
    document.addEventListener('click', naKlik)
    window.addEventListener('hashchange', naSidro)
    let_.addEventListener('focusin', naFokus)
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      window.removeEventListener('scroll', naSkrol)
      mqMirno.removeEventListener('change', naVelicinu)
      document.removeEventListener('click', naKlik)
      window.removeEventListener('hashchange', naSidro)
      let_.removeEventListener('focusin', naFokus)
    }
  }, [])

  return null
}
