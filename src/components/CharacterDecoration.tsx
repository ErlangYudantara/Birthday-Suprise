import { useState } from 'react'
// Taruh aset berizin di public/images/characters/<who>/main.png
export default function Character({ who, className = '' }: { who: 'lotso' | 'nick' | 'judy'; className?: string }) {
  const [bad, setBad] = useState(false)
  const box = `w-28 md:w-44 ${className}`
  return bad
    ? <div className={`${box} aspect-[9/10] rounded-xl border border-dashed border-brown bg-blush grid place-items-center text-xs text-center`}>Aset {who}<br />(berizin)</div>
    : <img src={`/images/characters/${who}/main.png`} alt="" onError={() => setBad(true)} className={box} />
}