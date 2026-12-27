import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import PhotoCard, { Photo } from '../components/PhotoCard'
import Character from '../components/CharacterDecoration'
import { memories } from '../data/memories'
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
    <h1>Our memories</h1>
    <div className="columns-2 md:columns-3 gap-6">{memories.map((x, n) =>
      <button key={n} onClick={() => { setI(n); dialog.current?.showModal() }} className="block w-full mb-6 break-inside-avoid text-left cursor-pointer">
        <PhotoCard src={x.image} caption={x.caption} ratio={n % 3 ? 'aspect-square' : 'aspect-[3/4]'} className={n % 2 ? 'rotate-2' : '-rotate-2'} />
      </button>)}</div>
    <div className="flex justify-end gap-4"><Character who="judy" /><Character who="nick" /></div>
    <dialog ref={dialog} className="m-auto w-[min(92vw,36rem)] bg-white text-brown p-4 backdrop:bg-brown/80">
      <button onClick={() => dialog.current?.close()} aria-label="Close" className="block ml-auto mb-2"><X /></button>
      <Photo key={m.image} src={m.image} alt={m.caption} className="w-full h-[55vh] !object-contain" />
      <p className="font-hand text-2xl mt-3">{m.caption}</p>
      <p className="text-sm">{m.date} {m.description}</p>
      <div className="flex justify-between mt-3"><button onClick={() => move(-1)} aria-label="Previous photo"><ChevronLeft /></button><button onClick={() => move(1)} aria-label="Next photo"><ChevronRight /></button></div>
    </dialog>
  </>
}