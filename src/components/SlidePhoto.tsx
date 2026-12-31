import { useEffect, useState } from 'react'
import { Photo } from './PhotoCard'

type Props = { photos: string[]; caption: string; ratio: string; className?: string; delay?: number }

// polaroid yang fotonya bergantian; bisa juga diklik
export default function SlidePhoto({ photos, caption, ratio, className = '', delay = 3500 }: Props) {
  const [index, setIndex] = useState(0)
  const next = () => setIndex(i => (i + 1) % photos.length)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = window.setTimeout(() => setIndex(i => (i + 1) % photos.length), delay)
    return () => window.clearTimeout(timer)
  }, [index, delay, photos.length])

  return <figure className={`bg-white p-3 shadow-lg shadow-brown/10 ${className}`}>
    <button type="button" onClick={next} aria-label="Foto berikutnya" className={`relative block w-full cursor-pointer ${ratio}`}>
      {photos.map((src, i) => <span key={i} aria-hidden={i !== index} className={`absolute inset-0 transition-opacity duration-700 ${i === index ? 'opacity-100' : 'opacity-0'}`}>
        <Photo src={src} alt={caption} className="h-full w-full" />
      </span>)}
    </button>
    <figcaption className="font-hand text-2xl pt-3">{caption}</figcaption>
  </figure>
}