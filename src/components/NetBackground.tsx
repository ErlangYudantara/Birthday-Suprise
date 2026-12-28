import { useEffect, useRef, type ReactNode } from 'react'
import * as THREE from 'three'
import vantaNet from 'vanta/dist/vanta.net.min'

// Vite kadang membungkus Vanta dalam properti "default"
const NET = ((vantaNet as unknown as { default?: typeof vantaNet }).default ?? vantaNet)

export default function NetBackground({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!ref.current) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const mobile = window.innerWidth < 768
    let effect: { destroy: () => void } | undefined
    try {
      effect = NET({
        el: ref.current,
        THREE,
        color: 0xa855c7, // warna jaring (ungu Lotso)
        backgroundColor: 0xf8dcea, // warna latar (pink)
        points: mobile ? 6 : 9,
        maxDistance: mobile ? 18 : 22,
        spacing: mobile ? 20 : 18,
        mouseControls: true,
        touchControls: false,
      })
    } catch (err) {
      console.warn('Vanta gagal dimuat:', err)
      // latar biasa tetap tampil
    }
    return () => effect?.destroy()
  }, [])

  return (
    <div className="relative isolate">
      <div
        ref={ref}
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-3xl opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_55%,transparent_100%)]"
      />
      {children}
    </div>
  )
}