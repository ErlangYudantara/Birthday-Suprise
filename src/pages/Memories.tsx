import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Heart, X } from 'lucide-react'
import PhotoCard, { Photo } from '../components/PhotoCard'
import Character from '../components/CharacterDecoration'
import { memories } from '../data/memories'

const NAMA = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember']

export default function Memories() {
  const [i, setI] = useState(0)
  const dialog = useRef<HTMLDialogElement>(null)
  const move = (d: number) => setI(v => (v + d + memories.length) % memories.length)
  const show = (n: number) => { setI(n); dialog.current?.showModal() }
  const m = memories[i]
  const rail = useRef<HTMLDivElement>(null)
  const paused = useRef(false)
  const PER_DETIK = 50 // kecepatan marquee (piksel per detik)

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const el = rail.current!
    let pos = el.scrollLeft, last = 0, frame = 0
    const step = (time: number) => {
      const dt = last ? Math.min(time - last, 50) : 0
      last = time
      const half = (el.lastElementChild as HTMLElement).offsetLeft - (el.firstElementChild as HTMLElement).offsetLeft
      if (paused.current || dialog.current?.open) pos = el.scrollLeft
      else {
        pos = (pos + (PER_DETIK * dt) / 1000) % half
        el.scrollLeft = pos
      }
      frame = requestAnimationFrame(step)
    }
    frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
  }, [])

  return <>
    <div className="flex justify-between items-end gap-4 mb-6">
      <div><h1 className="!mb-2">Our memories</h1><p>Januari sampai Desember 2026</p></div>
      <div className="[&>*]:!w-24 md:[&>*]:!w-32"><Character who="nick" /></div>
    </div>

    {/* berjalan otomatis; berhenti saat disentuh atau diarahkan kursor, dan tetap bisa digeser */}
    <div ref={rail} tabIndex={0} aria-label="Timeline 2026" className="flex overflow-x-auto pb-4 [scrollbar-width:none]"
      onPointerEnter={e => { if (e.pointerType === 'mouse') paused.current = true }}
      onPointerLeave={e => { if (e.pointerType === 'mouse') paused.current = false }}
      onTouchStart={() => { paused.current = true }}
      onTouchEnd={() => setTimeout(() => { paused.current = false }, 1500)}
      onTouchCancel={() => setTimeout(() => { paused.current = false }, 1500)}
      onFocus={() => { paused.current = true }} onBlur={() => { paused.current = false }}>
      {/* dua salinan supaya putarannya tersambung */}
      {[0, 1].map(copy => <ol key={copy} aria-hidden={copy === 1} className="flex shrink-0">
        {NAMA.map((nama, b) => <li key={nama} className="relative shrink-0 w-72 md:w-96 pr-5">
          {/* garis penghubung antarbulan */}
          <span aria-hidden className="absolute top-[19px] inset-x-0 h-0.5 bg-rose/60" />
          <span aria-hidden className="relative grid place-items-center w-10 h-10 rounded-full bg-white shadow-md shadow-brown/10">
            <Heart size={18} className="text-rose" fill="currentColor" />
          </span>
          <h2 className="!my-3">{nama}</h2>
          <div className="grid grid-cols-2 gap-3">
            {memories.map((x, n) => ({ x, n })).filter(({ x }) => x.month === b + 1).map(({ x, n }) =>
              <button key={n} onClick={() => show(n)} tabIndex={copy ? -1 : 0} className="min-w-0 text-left cursor-pointer self-start">
                <PhotoCard src={x.image} caption={x.caption} ratio="aspect-square" className={n % 2 ? 'rotate-1' : '-rotate-1'} />
              </button>)}
          </div>
        </li>)}
      </ol>)}
    </div>

    <dialog ref={dialog} onKeyDown={e => { if (e.key === 'ArrowLeft') move(-1); if (e.key === 'ArrowRight') move(1) }}
      className="m-auto w-[min(92vw,36rem)] bg-white text-brown p-4 backdrop:bg-brown/80">
      <button onClick={() => dialog.current?.close()} aria-label="Tutup" className="block ml-auto mb-2"><X /></button>
      <Photo key={m.image} src={m.image} alt={m.caption} className="w-full h-[55vh] !object-contain" />
      <p className="font-hand text-2xl mt-3">{m.caption}</p>
      <p className="text-sm">{m.date} {m.description}</p>
      <div className="flex justify-between mt-3">
        <button onClick={() => move(-1)} aria-label="Foto sebelumnya"><ChevronLeft /></button>
        <button onClick={() => move(1)} aria-label="Foto berikutnya"><ChevronRight /></button>
      </div>
    </dialog>
  </>
}