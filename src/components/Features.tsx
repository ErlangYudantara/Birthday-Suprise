import { useEffect, useRef } from 'react'
import lottie from 'lottie-web/build/player/lottie_light'
import heart from '../data/heart.json'

const features = [
  { title: 'Memories', text: 'Little moments I never want to forget.' },
  { title: 'Birthday Wishes', text: 'A letter written just for you.' },
  { title: 'Little Gifts', text: 'A few surprises waiting to be opened.' },
]

function SlowHeart() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!ref.current) return
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const animation = lottie.loadAnimation({
      container: ref.current,
      renderer: 'svg',
      loop: true,
      autoplay: !still,
      animationData: structuredClone(heart),
    })
    animation.setSpeed(0.5) // makin kecil, makin pelan
    return () => animation.destroy()
  }, [])

  return <div ref={ref} aria-hidden className="mx-auto h-20 w-20" />
}

export default function Features() {
  return (
    <section className="mx-auto grid w-full max-w-4xl gap-4 px-6 py-12 md:grid-cols-3">
      {features.map((f) => (
        <article
          key={f.title}
          className="rounded-3xl border border-white/70 bg-white/60 p-6 text-center shadow-sm"
        >
          <SlowHeart />
          <h2 className="mt-2 text-lg font-semibold text-[#7a3b78]">{f.title}</h2>
          <p className="mt-1 text-sm text-[#8a5a80]">{f.text}</p>
        </article>
      ))}
    </section>
  )
}