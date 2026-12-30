import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import PhotoCard, { Photo } from '../components/PhotoCard'
import Character from '../components/CharacterDecoration'
import { memories } from '../data/memories'

// potongan tali di atas satu foto; potongan yang bersebelahan tersambung
function Rope() {
  return (
    <span aria-hidden className="pointer-events-none absolute z-10 -top-4 left-1/2 -translate-x-1/2 h-8 w-[calc(100%+1rem)] md:w-[calc(100%+1.5rem)]">
      <svg viewBox="0 0 100 32" preserveAspectRatio="none" className="h-full w-full overflow-visible" fill="none">
        <path d="M0 26 Q25 26 50 10 Q75 26 100 26" stroke="#a9708f" strokeWidth="3" vectorEffect="non-scaling-stroke" />
        <path d="M0 26 Q25 26 50 10 Q75 26 100 26" stroke="#f6d3e6" strokeWidth="1.5" strokeDasharray="4 5" vectorEffect="non-scaling-stroke" />
      </svg>
      <svg viewBox="0 0 24 24" className="absolute left-1/2 -top-0.5 h-6 w-6 -translate-x-1/2 drop-shadow">
        <path d="M12 21C5 16 2 12 2 8a5 5 0 0 1 10-2 5 5 0 0 1 10 2c0 4-3 8-10 13Z" fill="#d1549e" stroke="#fff" strokeWidth="1.5" />
      </svg>
    </span>
  )
}

export default function Memories() {
  const [i, setI] = useState(0)
  const dialog = useRef<HTMLDialogElement>(null)
  const move = (d: number) => setI(v => (v + d + memories.length) % memories.length)
  useEffect(() => {
    const key = (e: KeyboardEvent) => { if (dialog.current?.open) { if (e.key === 'ArrowLeft') move(-1); if (e.key === 'ArrowRight') move(1) } }
    addEventListener('keydown', key); return () => removeEventListener('keydown', key)
  }, [])
  const m = memories[i]
  return <>
    <div className="flex justify-between items-end gap-4">
      <h1>Our memories</h1>
      <div className="[&>*]:!w-24 md:[&>*]:!w-36"><Character who="nick" /></div>
    </div>
    <div className="mx-auto max-w-4xl grid grid-cols-2 md:grid-cols-4 items-start gap-x-4 md:gap-x-6 gap-y-10 pt-4 mb-8">{memories.map((x, n) =>
      <button key={n} onClick={() => { setI(n); dialog.current?.showModal() }} className="relative block w-full min-w-0 text-left cursor-pointer">
        <Rope />
        <PhotoCard src={x.image} caption={x.caption} ratio="aspect-[4/5]" className={`!p-2 [&_figcaption]:!text-lg [&_figcaption]:!pt-2 ${n % 2 ? 'rotate-2' : '-rotate-2'}`} />
      </button>)}
      {/* polaroid penutup berisi kartun */}
      <div className="relative min-w-0">
        <Rope />
        <figure className="bg-white p-2 shadow-lg shadow-brown/10 rotate-2">
          <div className="aspect-[4/5] bg-lavender grid place-items-center overflow-hidden p-2 [&>*]:!w-full [&>*]:!max-h-full [&>*]:!object-contain">
            <Character who="judy" />
          </div>
          <figcaption className="font-hand text-lg pt-2 text-center">to be continued... ♥</figcaption>
        </figure>
      </div>
    </div>
    <dialog ref={dialog} className="m-auto w-[min(92vw,36rem)] bg-white text-brown p-4 backdrop:bg-brown/80">
      <button onClick={() => dialog.current?.close()} aria-label="Close" className="block ml-auto mb-2"><X /></button>
      <Photo key={m.image} src={m.image} alt={m.caption} className="w-full h-[55vh] !object-contain" />
      <p className="font-hand text-2xl mt-3">{m.caption}</p>
      <p className="text-sm">{m.date} {m.description}</p>
      <div className="flex justify-between mt-3"><button onClick={() => move(-1)} aria-label="Previous photo"><ChevronLeft /></button><button onClick={() => move(1)} aria-label="Next photo"><ChevronRight /></button></div>
    </dialog>
  </>
}