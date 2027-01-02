import { ReactNode, useEffect, useRef } from 'react'
import * as THREE from 'three'
import NET from 'vanta/dist/vanta.net.min'

export default function NetBackground({ children }: { children?: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const small = innerWidth < 768
    let effect: { destroy: () => void } | undefined
    try {
      effect = NET({
        el: ref.current, THREE,
        color: 0xb56aa8, backgroundColor: 0xf6e1ec,
        points: small ? 6 : 9, maxDistance: 21, spacing: 18,
        mouseControls: true, touchControls: false,
      })
    } catch { /* tanpa WebGL: latar biasa saja */ }
    return () => effect?.destroy()
  }, [])
  return <div className="relative isolate">
  <div aria-hidden className="pointer-events-none absolute -z-10 -top-8 -bottom-8 left-1/2 -translate-x-1/2 w-screen opacity-60 [mask-image:radial-gradient(closest-side,black_35%,transparent)]">
    {/* Vanta mengubah posisi elemennya, jadi dipasang di elemen dalam */}
    <div ref={ref} className="w-full h-full" />
  </div>
  {children}
  </div>
}