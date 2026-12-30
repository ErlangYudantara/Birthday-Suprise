import { useEffect, useRef, useState } from 'react'
import { motion, MotionConfig } from 'framer-motion'
import { Gift as Box, Lock, X } from 'lucide-react'
import type { Gift } from '../data/gifts'
import { Photo } from './PhotoCard'
import { BIRTHDAY, specialTimes } from '../data/unlock'
import { giftPhotos } from '../data/giftPhotos'

// sisa waktu dalam bentuk teks
function countdown(ms: number) {
  if (Number.isNaN(ms)) return 'Tanggal di unlock.ts belum benar'
  const s = Math.ceil(ms / 1000)
  const days = Math.floor(s / 86400)
  const clock = [Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60]
    .map(n => String(n).padStart(2, '0')).join(':')
  return days > 0 ? `${days} hari ${clock}` : clock
}

const colors = ['bg-blush', 'bg-nick/40', 'bg-lavender', 'bg-mint']

// hati yang menyebar saat hadiah dibuka
const hearts = Array.from({ length: 14 }, (_, i) => {
  const angle = (i / 14) * Math.PI * 2
  const far = i % 2 ? 130 : 90
  return { x: Math.cos(angle) * far, y: Math.sin(angle) * far }
})

function OpeningBox() {
  return <div aria-hidden className="relative mx-auto h-28 w-28">
    {hearts.map((h, i) =>
      <motion.span key={i} className="absolute left-1/2 top-1/2 -ml-2 -mt-3 text-xl text-[#d1549e]"
        initial={{ x: 0, y: 0, opacity: 0, scale: 0 }}
        animate={{ x: h.x, y: h.y, opacity: [0, 1, 0], scale: 1.2 }}
        transition={{ delay: 0.4, duration: 1.2, ease: 'easeOut' }}>♥</motion.span>)}
    {/* badan kotak */}
    <div className="absolute bottom-0 left-3 h-16 w-22 rounded-b-md bg-[#d9a0d0]">
      <div className="mx-auto h-full w-4 bg-[#fff1f8]" />
    </div>
    {/* tutup kotak yang terlempar */}
    <motion.div className="absolute bottom-16 left-1 h-6 w-26 rounded-md bg-[#b96fb4]"
      initial={{ y: 0, rotate: 0 }} animate={{ y: -34, rotate: -18 }}
      transition={{ delay: 0.35, type: 'spring', stiffness: 200, damping: 12 }}>
      <div className="mx-auto h-full w-4 bg-[#fff1f8]" />
    </motion.div>
  </div>
}

export default function GiftCard({ gift, opened, onOpen }: { gift: Gift; opened: boolean; onOpen: () => void }) {
  const [show, setShow] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => { if (show) dialog.current?.showModal() }, [show])

  const unlockAt = new Date(specialTimes[gift.id] ?? BIRTHDAY)
  const [now, setNow] = useState(() => Date.now())
  const locked = !(now >= unlockAt.getTime())
  useEffect(() => {
    if (!locked) return
    const timer = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(timer)
  }, [locked])

  const extra = giftPhotos(gift.id)
  const photos = extra.length ? extra : gift.image ? [gift.image] : []

  const press = () => { if (!opened) onOpen(); setShow(true) }

  return <div className={`${colors[(gift.id - 1) % 4]} rounded-lg p-8 text-center`}>
    <h2>{gift.title}</h2>
    {locked
      ? <div>
          <Lock size={64} strokeWidth={1} className="mx-auto mb-3" />
          <p>Bisa dibuka {unlockAt.toLocaleString('id-ID', { dateStyle: 'long', timeStyle: 'short' })}</p>
          <p className="font-hand text-2xl tabular-nums">{countdown(unlockAt.getTime() - now)}</p>
        </div>
      : <motion.button whileHover={{ rotate: [0, -6, 6, 0] }} whileTap={{ scale: 0.9 }} onClick={press} className="cursor-pointer">
        <Box size={80} strokeWidth={1} className="mx-auto mb-3" />
        {opened ? 'Lihat hadiah lagi' : 'Open gift'}
      </motion.button>}

    {show && <MotionConfig reducedMotion="user">
      <dialog ref={dialog} onClose={() => setShow(false)}
        onClick={e => { if (e.target === e.currentTarget) e.currentTarget.close() }}
        className="m-auto w-[min(92vw,26rem)] max-h-[92vh] overflow-x-hidden rounded-3xl bg-white text-brown backdrop:bg-brown/70">
        <div className="p-6 text-center">
          <button onClick={() => dialog.current?.close()} aria-label="Close" className="block ml-auto cursor-pointer"><X /></button>
          <div className="pt-8"><OpeningBox /></div>
          <motion.div initial={{ opacity: 0, y: 30, scale: 0.8 }} animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.8, type: 'spring', stiffness: 180, damping: 16 }}>
            <h2 className="mt-4">{gift.title}</h2>
            {photos.map((src, i) =>
              <Photo key={src} src={src} alt={`${gift.title} ${i + 1}`} className="my-4 w-full min-h-40 rounded-2xl !object-contain" />)}
            <p className="font-hand text-2xl">{gift.text}</p>
            {gift.link && <a href={gift.link} target="_blank" rel="noreferrer" className="btn mt-4 inline-block">Buka hadiahnya</a>}
          </motion.div>
        </div>
      </dialog>
    </MotionConfig>}
  </div>
}