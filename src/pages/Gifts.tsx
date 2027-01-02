import { useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import GiftBox3D from '../components/GiftBox3D'
import Character from '../components/CharacterDecoration'
import { Photo } from '../components/PhotoCard'
import { gifts } from '../data/gifts'

// Ganti dengan ucapanmu sendiri
const UCAPAN = 'Selamat ulang tahun, sayang. Ada beberapa kado kecil buat kamu. Buka satu-satu, ya.'

export default function Gifts() {
  const [i, setI] = useState(0)
  const [opening, setOpening] = useState<number | null>(null)
  const [opened, setOpened] = useState<number[]>(() => { try { return JSON.parse(localStorage.getItem('gifts-3d') || '[]') } catch { return [] } })
  const go = (n: number) => setI(Math.max(0, Math.min(gifts.length - 1, n)))
  const open = (id: number) => {
    setOpening(id)
    setTimeout(() => {
      setOpened(old => {
        const next = [...old, id]
        try { localStorage.setItem('gifts-3d', JSON.stringify(next)) } catch { /* abaikan */ }
        return next
      })
      setOpening(null)
    }, 800)
  }
  const rewrap = (id: number) => {
    const next = opened.filter(x => x !== id)
    setOpened(next)
    try { localStorage.setItem('gifts-3d', JSON.stringify(next)) } catch { /* abaikan */ }
  }
  return <div className="text-center">
    <h1 className="!text-5xl !mb-2">Little gifts</h1>
    <p className="mb-5">Buka kadonya, lalu geser ke kado berikutnya.</p>
    <div className="grid md:grid-cols-2 gap-5 items-stretch">
    <section className="min-w-0 flex flex-col items-center justify-center gap-3 rounded-3xl border border-white/70 bg-white/40 p-5">
      <p className="font-hand text-2xl md:text-3xl bg-white/80 rounded-3xl p-5 max-w-sm shadow-lg shadow-brown/10">{UCAPAN}</p>
      <Character who="lotso" className="!w-40 md:!w-48" />
    </section>
    <section className="min-w-0 flex flex-col items-center justify-center gap-3 rounded-3xl border border-white/70 bg-white/40 p-5">
    <div className="overflow-hidden w-full">
      <motion.div className="flex items-start" animate={{ x: `-${i * 100}%` }} transition={{ type: 'tween' }}
        onPanEnd={(_, info) => { if (Math.abs(info.offset.x) > 60) go(i + (info.offset.x < 0 ? 1 : -1)) }} style={{ touchAction: 'pan-y' }}>
        {gifts.map((g, n) => <div key={g.id} className="w-full shrink-0 h-[23rem] overflow-y-auto px-3" ref={el => { if (el) el.inert = n !== i }}>
          <p className="font-hand text-3xl">Kado {n + 1}</p>
          {opened.includes(g.id)
            ? <motion.article initial={{ opacity: 0, scale: 0.5, y: 60 }} animate={{ opacity: 1, scale: 1, y: 0 }} className="max-w-md mx-auto mt-4 bg-white rounded-2xl p-8 shadow-lg shadow-brown/10">
                <h2>{g.title}</h2>
                {g.image && <Photo src={g.image} alt={g.title} className="w-full aspect-square mb-4" />}
                <p className="font-hand text-2xl">{g.text}</p>
                {g.link && <a href={g.link} target="_blank" rel="noreferrer" className="underline">Buka tautan</a>}
                <button onClick={() => rewrap(g.id)} className="block mx-auto mt-6 text-sm underline cursor-pointer">Bungkus lagi</button>
              </motion.article>
            : <GiftBox3D index={n} opening={opening === g.id} onOpen={() => open(g.id)} />}
        </div>)}
      </motion.div>
    </div>
    <div className="flex justify-center items-center gap-6">
      <button onClick={() => go(i - 1)} disabled={i === 0} aria-label="Kado sebelumnya" className="p-2 cursor-pointer disabled:opacity-30"><ChevronLeft /></button>
      <span>{i + 1} / {gifts.length}</span>
      <button onClick={() => go(i + 1)} disabled={i === gifts.length - 1} aria-label="Kado berikutnya" className="p-2 cursor-pointer disabled:opacity-30"><ChevronRight /></button>
    </div>
    </section>
    </div>
  </div>
}