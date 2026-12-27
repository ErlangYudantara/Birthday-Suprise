import { useState } from 'react'
import { images } from '../data/images'
// Link gambar diatur di src/data/images.ts
export default function Character({ who, className = '' }: { who: 'lotso' | 'nick' | 'judy'; className?: string }) {
  const [bad, setBad] = useState(false)
  const box = `w-28 md:w-44 ${className}`
  return bad || !images[who]
    ? <div className={`${box} aspect-[9/10] rounded-xl border border-dashed border-brown bg-blush grid place-items-center text-xs text-center`}>Aset {who}<br />(berizin)</div>
    : <img src={images[who]} referrerPolicy="no-referrer" alt="" onError={() => setBad(true)} className={box} />
}