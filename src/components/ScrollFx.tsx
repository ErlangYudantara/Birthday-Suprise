import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger, SplitText)

export default function ScrollFx() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return

    // Lenis: smooth scroll, disambungkan ke ScrollTrigger
    const lenis = new Lenis({ lerp: 0.09, allowNestedScroll: true })
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    const splits: SplitText[] = []
    let ctx: gsap.Context | undefined
    let alive = true
    let timer = 0

    // judul muncul per kata saat masuk layar
    document.fonts.ready.then(() => {
      if (!alive) return
      ctx = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>('main h1, main h2').forEach(title => {
          const split = new SplitText(title, { type: 'words' })
          splits.push(split)
          gsap.from(split.words, {
            y: 40, opacity: 0, duration: 0.7, stagger: 0.12, ease: 'back.out(1.6)',
            scrollTrigger: { trigger: title, start: 'top 88%', once: true },
          })
        })
      })
    })

    // hitung ulang posisi kalau tinggi halaman berubah (foto selesai dimuat)
    const watch = new ResizeObserver(() => {
      clearTimeout(timer)
      timer = window.setTimeout(() => ScrollTrigger.refresh(), 200)
    })
    watch.observe(document.body)

    return () => {
      alive = false
      clearTimeout(timer)
      watch.disconnect()
      ctx?.revert()
      splits.forEach(s => s.revert())
      gsap.ticker.remove(tick)
      lenis.destroy()
    }
  }, [])
  return null
}