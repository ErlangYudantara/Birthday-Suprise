import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Envelope from '../components/Envelope'
import ReplyForm from '../components/ReplyForm'
import Character from '../components/CharacterDecoration'
import { personal } from '../data/personal'

export default function BirthdayWishes() {
  const [open, setOpen] = useState(false)
  return <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-start">
    <section>
      <h1 className="!text-5xl md:!text-6xl">A letter for you</h1>
      <AnimatePresence mode="wait">{open
        ? <motion.article key="l" initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} className="bg-cream p-8 text-lg leading-8 shadow-lg shadow-brown/10">
            {personal.letter.map((p, i) => <p key={i} className="mb-5">{p}</p>)}
          </motion.article>
        : <Envelope key="e" onOpen={() => setOpen(true)} />}</AnimatePresence>
    </section>
    <div className="md:pt-24">
      <ReplyForm />
      <Character who="lotso" className="ml-auto mt-4 md:!w-32" />
    </div>
  </div>
}