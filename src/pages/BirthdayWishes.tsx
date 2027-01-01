import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Flower2, Heart, Mail, Smile, Sparkles } from 'lucide-react'
import Envelope from '../components/Envelope'
import ReplyForm from '../components/ReplyForm'
import Character from '../components/CharacterDecoration'
import { personal } from '../data/personal'

// GANTI dengan alasan versi Anda sendiri
const reasons = [
  'Senyummu bisa bikin hari yang berat jadi ringan.',
  'Kamu mau dengerin ceritaku, sepanjang apa pun.',
  'Bersamamu, hal sederhana jadi terasa spesial.',
  'Kamu tetap ada waktu aku lagi nggak baik-baik saja.',
  'Karena kamu adalah kamu.',
]

// GANTI dengan doa versi Anda sendiri
const wishes = [
  { Icon: Flower2, title: 'Kesehatan', text: 'Semoga kamu selalu sehat dan cukup istirahat.' },
  { Icon: Sparkles, title: 'Impian', text: 'Semoga yang kamu perjuangkan satu per satu tercapai.' },
  { Icon: Smile, title: 'Bahagia', text: 'Semoga hari-harimu penuh hal yang bikin tersenyum.' },
  { Icon: Heart, title: 'Kita', text: 'Semoga kita bisa terus tumbuh bersama.' },
]

const card = 'rounded-3xl border border-white/70 bg-white/55 p-6 md:p-8 shadow-sm'
const label = 'text-sm font-semibold uppercase tracking-widest text-[#8a5a80]'

function ReasonJar() {
  const [index, setIndex] = useState(-1)
  // acak, tapi tidak mengulang alasan yang sedang tampil
  const pick = () => setIndex(old => {
    if (old < 0) return Math.floor(Math.random() * reasons.length)
    return (old + 1 + Math.floor(Math.random() * (reasons.length - 1))) % reasons.length
  })

  return <div className={`${card} text-center`}>
    <p className={label}>Alasan aku sayang kamu</p>
    <motion.button type="button" onClick={pick} whileTap={{ rotate: [0, -10, 10, 0], scale: 0.95 }}
      aria-label="Ambil satu alasan" className="mx-auto mt-3 block text-[#d1549e] cursor-pointer"><Mail size={60} strokeWidth={1.25} /></motion.button>
    <motion.p key={index} aria-live="polite" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
      className="font-hand text-2xl mt-3 min-h-16">{index < 0 ? 'Tekan amplop kecilnya' : reasons[index]}</motion.p>
  </div>
}

function WishCard({ Icon, title, text }: (typeof wishes)[number]) {
  const [flipped, setFlipped] = useState(false)
  return <motion.button type="button" onClick={() => setFlipped(!flipped)} aria-pressed={flipped}
    animate={{ rotateY: flipped ? 180 : 0 }} transition={{ duration: 0.5 }} style={{ transformStyle: 'preserve-3d' }}
    className="grid min-h-40 cursor-pointer">
    {/* sisi depan dan belakang ditumpuk */}
    <span className="[grid-area:1/1] [backface-visibility:hidden] flex flex-col items-center justify-center gap-2 rounded-2xl bg-white/80 p-4">
      <Icon size={36} strokeWidth={1.5} className="text-[#d1549e]" />
      <span className="text-[#7a3b78] font-semibold">{title}</span>
    </span>
    <span className="[grid-area:1/1] [backface-visibility:hidden] [transform:rotateY(180deg)] flex items-center justify-center rounded-2xl bg-[#d1549e] p-4 text-white font-hand text-xl">
      {text}
    </span>
  </motion.button>
}

export default function BirthdayWishes() {
  const [open, setOpen] = useState(false)
  return <div className="grid lg:grid-cols-[3fr_2fr] gap-5 items-stretch">
    {/* surat */}
    <article className={`${card} min-w-0`}>
      <h1 className="!text-4xl md:!text-5xl !mb-5">A letter for you</h1>
      <AnimatePresence mode="wait">{open
        ? <motion.div key="l" initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} className="max-h-[32rem] overflow-y-auto rounded-2xl bg-cream p-6 leading-8 shadow-inner">
            {personal.letter.map((p, i) => <p key={i} className="mb-5">{p}</p>)}
          </motion.div>
        : <Envelope key="e" onOpen={() => setOpen(true)} />}</AnimatePresence>
    </article>

    <div className="grid gap-5 content-start min-w-0">
      <ReplyForm />
      <ReasonJar />
    </div>

    {/* kartu doa */}
    <section className={`${card} lg:col-span-2`}>
      <div className="flex items-end justify-between gap-4 mb-4">
        <div>
          <p className={label}>Doa untukmu</p>
          <p className="text-sm text-[#8a5a80]">Tekan kartunya satu per satu</p>
        </div>
        <Character who="lotso" className="!w-24" />
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {wishes.map(w => <WishCard key={w.title} {...w} />)}
      </div>
    </section>
  </div>
}