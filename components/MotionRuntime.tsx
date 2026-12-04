'use client'

import { useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'

/**
 * Jedina klijentska komponenta zadužena za kretanje na sajtu.
 *
 * Zašto jedna umesto komponente po efektu: svaki `AnimatedSection` je ranije bio
 * zaseban client component sa sopstvenim `IntersectionObserver`-om. Na početnoj
 * strani ih je bilo trinaest. Ovde postoji jedan observer za sve, i jedna
 * `requestAnimationFrame` petlja za sve što prati skrol ili miša — petlja se
 * gasi čim nema šta da se pomera, pa u mirovanju ne troši nijedan frame.
 *
 * Sve što se animira je `transform`, `opacity` ili `filter` — svojstva koja
 * preskaču layout i paint.
 */
export default function MotionRuntime() {
  const pathname = usePathname()
  // true kad je sledeća promena putanje stigla od dugmeta nazad/napred
  // (popstate), false za svaki klik na Link/`router.push`.
  const isPopNav = useRef(false)

  // Mora u sopstvenom efektu sa praznim nizom zavisnosti: `popstate` se
  // dešava PRE nego što `usePathname()` prijavi novu putanju, pa zastavica
  // treba da postoji i preživi ponovno pokretanje efekta ispod.
  useEffect(() => {
    const onPopState = () => {
      isPopNav.current = true
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  useEffect(() => {
    // Next-ov keš rutа ovde zna da „vrati" skrol poziciju koju je ista
    // putanja imala pri PRETHODNOJ poseti u ovoj sesiji (npr. klik na
    // „O nama" u headeru vodio je na dno stranice — na poziciju na kojoj je
    // posetilac bio kad je sa te stranice ranije otišao), umesto da skroluje
    // na vrh nove stranice. Dugme nazad/napred treba da vrati staru poziciju
    // (očekivano ponašanje pretraživača) — svaki drugi prelaz na novu
    // putanju (klik na link, `router.push`) uvek ide na vrh.
    // Linkovi sa sidrom na drugu rutu (npr. `/#kontakt` sa `/usluge/...`)
    // takođe menjaju putanju (sidro nije deo `usePathname()`), a Next sam
    // skroluje do elementa s tim id-om — ne sme se nadjačati skokom na vrh.
    if (isPopNav.current) {
      isPopNav.current = false
    } else if (!window.location.hash) {
      // `behavior: 'instant'` zaobilazi globalno `scroll-behavior: smooth`
      // (globals.css) — bez toga bi prelazak na novu stranicu izgledao kao
      // sporo, animirano skrolovanje nazad na vrh umesto trenutnog skoka.
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    }

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const cleanups: Array<() => void> = []

    // ── ① Ulaz sekcija ────────────────────────────────────────────────
    const targets = document.querySelectorAll<HTMLElement>('[data-rv]')
    // Elementi koji još čekaju svoj red. Skup se prazni kako se otkrivaju, pa
    // provera u rAF petlji (dole) vrlo brzo prestane da košta bilo šta.
    const cekaju = new Set<HTMLElement>()
    if (reduce || typeof IntersectionObserver === 'undefined') {
      targets.forEach((el) => el.classList.add('rv-in'))
    } else {
      targets.forEach((el) => cekaju.add(el))
      const timers: Array<ReturnType<typeof setTimeout>> = []
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            const el = entry.target as HTMLElement

            if (!entry.isIntersecting) {
              // Element koji je već iznad vidnog polja posetilac nikada neće
              // „ući“ u kadar odozdo, pa bi ostao zauvek na opacity: 0. To se
              // dešava kad se stigne na sred stranice: preko sidra (#proces),
              // preko vraćene pozicije skrola posle navigacije nazad, ili kad
              // browser obnovi poziciju posle osvežavanja.
              //
              // Takav element se prikazuje odmah i bez animacije — ionako se
              // ne vidi, pa nema šta da se animira.
              if (entry.boundingClientRect.bottom < 0) {
                el.classList.add('rv-in')
                cekaju.delete(el)
                io.unobserve(el)
              }
              return
            }

            const delay = Number(el.dataset.rvDelay || 0)
            if (delay > 0) timers.push(setTimeout(() => el.classList.add('rv-in'), delay))
            else el.classList.add('rv-in')
            cekaju.delete(el)
            io.unobserve(el)
          })
        },
        // threshold 0 umesto 0.14: kod visokih sekcija (FAQ, blog na tabletu)
        // udeo od 14% ponekad nijednom ne bude prijavljen tokom brzog skrola, pa
        // je sekcija ostajala nevidljiva (snimak index 768, 2026-09-27: ~3.300 px
        // praznog prostora). Dovoljno je da element uđe 8% u kadar.
        { threshold: 0, rootMargin: '0px 0px -8% 0px' },
      )
      targets.forEach((el) => io.observe(el))
      cleanups.push(() => {
        io.disconnect()
        timers.forEach(clearTimeout)
      })
    }

    // ── ② Brojači ─────────────────────────────────────────────────────
    // Konačna vrednost je već u HTML-u (server je renderovao) — JS je samo
    // animira unazad ka nuli i nazad. Bez JS-a se vidi tačan broj.
    const counters = document.querySelectorAll<HTMLElement>('[data-count]')
    if (!reduce && counters.length && typeof IntersectionObserver !== 'undefined') {
      const cio = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return
            const el = entry.target as HTMLElement
            const to = Number(el.dataset.count)
            const decimals = Number(el.dataset.decimals || 0)
            const suffix = el.dataset.suffix || ''
            if (!Number.isFinite(to)) return
            const start = performance.now()
            const tick = (now: number) => {
              const p = Math.min((now - start) / 1400, 1)
              const value = to * (1 - Math.pow(1 - p, 4))
              el.textContent = value.toFixed(decimals).replace('.', ',') + suffix
              if (p < 1) requestAnimationFrame(tick)
            }
            requestAnimationFrame(tick)
            cio.unobserve(el)
          })
        },
        { threshold: 0.5 },
      )
      counters.forEach((el) => cio.observe(el))
      cleanups.push(() => cio.disconnect())
    }

    // ── ③ Jedna rAF petlja za skrol ────────────────────────────────────
    const progress = document.querySelector<HTMLElement>('[data-scroll-progress]')
    const header = document.querySelector<HTMLElement>('[data-header]')
    const parallax = document.querySelectorAll<HTMLElement>('[data-parallax]')
    const stepsFill = document.querySelector<HTMLElement>('[data-steps-fill]')
    const steps = document.querySelector<HTMLElement>('[data-steps]')
    const stickyCta = document.querySelector<HTMLElement>('[data-sticky-cta]')
    const podnozje = document.querySelector<HTMLElement>('footer')

    // Pilula se sklanja čim podnožje uđe u kadar (tu su forma i pravi CTA) i kad
    // bi prekrila element koji ima vidljiv fokus (WCAG 2.4.11). Mere se uzimaju
    // iz `offsetWidth/Height`, na koje pomeraj pilule van ekrana ne utiče.
    const pilulaSmeta = (pilula: HTMLElement) => {
      if (podnozje && podnozje.getBoundingClientRect().top < window.innerHeight) return true
      const el = document.activeElement
      if (!(el instanceof HTMLElement) || el === document.body || !el.matches(':focus-visible')) return false
      const r = el.getBoundingClientRect()
      const levo = (window.innerWidth - pilula.offsetWidth) / 2
      const dole = window.innerHeight - 20 // `bottom-5`
      const gore = dole - pilula.offsetHeight
      const okvir = 8 // okvir fokusa
      return (
        r.bottom + okvir > gore &&
        r.top - okvir < dole &&
        r.right + okvir > levo &&
        r.left - okvir < levo + pilula.offsetWidth
      )
    }

    let queued = false

    const frame = () => {
      queued = false
      const y = window.scrollY
      const max = document.documentElement.scrollHeight - window.innerHeight

      // IntersectionObserver javlja samo prelaske praga. Kad posetilac skokne
      // preko cele sekcije odjednom — sidro (#proces), skok na kraj tastaturom,
      // vraćena pozicija skrola — element pređe iz „ispod ekrana“ pravo u
      // „iznad ekrana“, nijednom ne dodirnuvši kadar, i observer ćuti. Takav
      // element bi ostao nevidljiv do osvežavanja stranice.
      //
      // Zato se ovde dovršava posao: sve što je ostalo iza leđa prikazuje se
      // odmah, bez animacije. Skup `cekaju` se prazni, pa ova petlja posle
      // par sekundi skrolovanja ne radi ništa.
      if (cekaju.size > 0) {
        const donjaIvica = window.innerHeight
        cekaju.forEach((el) => {
          const r = el.getBoundingClientRect()
          // Posle skrola, sve što je iznad kadra ili već u njemu mora biti
          // vidljivo, bez obzira na to da li je observer stigao da javi prelazak
          // praga. Na vrhu strane (y = 0) prvi ekran otkriva observer, sa
          // zakašnjenjima za redosled (data-rv-delay).
          if (r.bottom < 0 || (y > 0 && r.top < donjaIvica)) {
            el.classList.add('rv-in')
            cekaju.delete(el)
          }
        })
      }

      if (progress) progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`
      if (header) header.dataset.stuck = y > 40 ? 'true' : 'false'
      if (stickyCta) {
        const el = document.activeElement
        const fokusUPiluli = !!el && stickyCta.contains(el) && el.matches(':focus-visible')
        // Dok je na piluli vidljiv fokus, ostaje i posle skrola na vrh (taster Home).
        // Posle klika mišem ili dodira važe obična pravila, da ne stoji preko podnožja.
        const show = fokusUPiluli || (y > window.innerHeight * 1.15 && !pilulaSmeta(stickyCta))
        stickyCta.classList.toggle('on', show)
      }

      if (reduce) return

      if (y < window.innerHeight * 1.6) {
        parallax.forEach((el) => {
          const rate = Number(el.dataset.parallax || 0.1)
          el.style.transform = `translate3d(0, ${(-y * rate).toFixed(1)}px, 0)`
        })
      }

      if (stepsFill && steps) {
        const rect = steps.getBoundingClientRect()
        const p = Math.min(Math.max((window.innerHeight * 0.78 - rect.top) / (rect.height * 0.86), 0), 1)
        stepsFill.style.transform = `scaleY(${p.toFixed(3)})`
      }
    }

    const request = () => {
      if (queued) return
      queued = true
      requestAnimationFrame(frame)
    }

    window.addEventListener('scroll', request, { passive: true })
    window.addEventListener('resize', request, { passive: true })
    // Fokus može da se pomeri i bez skrola, pa se pilula proverava i tada.
    document.addEventListener('focusin', request)
    document.addEventListener('focusout', request)
    cleanups.push(() => {
      window.removeEventListener('scroll', request)
      window.removeEventListener('resize', request)
      document.removeEventListener('focusin', request)
      document.removeEventListener('focusout', request)
    })

    request()

    // ── ④ Sjaj koji prati kursor na karticama ──────────────────────────
    // Ranije je ovde bio i 3D nagib (rotateX/rotateY) — uklonjen je (vizuelna
    // provera): na glavnoj kartici nagib je krivio tekst dok se čita, a CSS
    // `transition: transform` se borila sa transform-om koji JS upisuje na
    // svaki frame, pa je nagib vidljivo zaostajao za kursorom. Sjaj ostaje —
    // čist CSS (`--mx`/`--my`), funkcionalna informacija (kartice su linkovi),
    // radi i pod reduce-motion.
    if (fine && !reduce) {
      document.querySelectorAll<HTMLElement>('[data-tilt]').forEach((card) => {
        let raf: number | undefined
        const onMove = (e: PointerEvent) => {
          if (raf !== undefined) return
          raf = requestAnimationFrame(() => {
            raf = undefined
            const rect = card.getBoundingClientRect()
            const px = (e.clientX - rect.left) / rect.width
            const py = (e.clientY - rect.top) / rect.height
            card.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`)
            card.style.setProperty('--my', `${(py * 100).toFixed(1)}%`)
          })
        }
        card.addEventListener('pointermove', onMove, { passive: true })
        cleanups.push(() => {
          card.removeEventListener('pointermove', onMove)
        })
      })

      // ── ⑤ Magnetna dugmad ───────────────────────────────────────────
      // Faktor smanjen sa 0.22 na 0.09 (vizuelna provera): na hero dugmetu
      // pomeraj je išao do ~24px, dugme je „bežalo" ispod kursora. Na uskom
      // dugmetu u navbaru (telefon) je atribut potpuno uklonjen — tamo je
      // pomeraj mogao da odvuče dugme ispod kursora i promaši klik.
      document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
        let raf: number | undefined
        const onMove = (e: PointerEvent) => {
          if (raf !== undefined) return
          raf = requestAnimationFrame(() => {
            raf = undefined
            const rect = el.getBoundingClientRect()
            const dx = (e.clientX - rect.left - rect.width / 2) * 0.09
            const dy = (e.clientY - rect.top - rect.height / 2) * 0.09
            // `data-magnetic` je na omotaču dugmeta, ne na samom linku, pa okvir
            // fokusa i `:active` odziv ostaju na linku (12c, provera 35). Pomeraj
            // ide kroz `translate`, da ne dira `transform` ako ga omotač ikad dobije.
            el.style.translate = `${dx.toFixed(1)}px ${dy.toFixed(1)}px`
          })
        }
        const onLeave = () => {
          if (raf !== undefined) cancelAnimationFrame(raf)
          raf = undefined
          // Povratak je opružan — dugme se „vraća na mesto“, ne teleportuje.
          el.style.transition = 'translate 420ms cubic-bezier(0.34, 1.56, 0.64, 1)'
          el.style.translate = ''
          window.setTimeout(() => { el.style.transition = '' }, 440)
        }
        el.addEventListener('pointermove', onMove, { passive: true })
        el.addEventListener('pointerleave', onLeave)
        cleanups.push(() => {
          el.removeEventListener('pointermove', onMove)
          el.removeEventListener('pointerleave', onLeave)
        })
      })
    }

    return () => cleanups.forEach((fn) => fn())
    // `pathname` je ovde ključan, a ne kozmetika.
    //
    // Ova komponenta stoji u root layoutu, a layout preživljava klijentsku
    // navigaciju — App Router menja samo sadržaj ispod njega. Sa praznim nizom
    // zavisnosti efekat bi se izvršio tačno jednom, pri prvom učitavanju, pa bi
    // observer video samo one `[data-rv]` elemente koji su tada postojali.
    //
    // Posledica je bila da posetilac koji ode na /cene pa se vrati na početnu
    // vidi samo naslov i sliku (njih animira čist CSS), dok su sve sekcije
    // ispod ostajale na `opacity: 0` sve do ručnog osvežavanja stranice.
    //
    // Sa `pathname` u zavisnostima efekat se pri svakoj promeni rute uredno
    // demontira i ponovo pokreće nad novim DOM-om. Isto važi i za brojače,
    // 3D nagib kartica i magnetna dugmad — svi se traže istim upitom.
  }, [pathname])

  return null
}
