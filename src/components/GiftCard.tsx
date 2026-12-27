import { motion } from 'framer-motion'
import { Gift as Box } from 'lucide-react'
import type { Gift } from '../data/gifts'
import { Photo } from './PhotoCard'
const colors = ['bg-blush', 'bg-nick/40', 'bg-lavender', 'bg-mint']
export default function GiftCard({ gift, opened, onOpen }: { gift: Gift; opened: boolean; onOpen: () => void }) {
  return <div className={`${colors[(gift.id - 1) % 4]} rounded-lg p-8 text-center`}>
    <h2>{gift.title}</h2>
    {opened
      ? <motion.div initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }}>
          {gift.image && <Photo src={gift.image} alt={gift.title} className="w-full aspect-square mb-4" />}
          <p className="font-hand text-2xl">{gift.text}</p>
          {gift.link && <a href={gift.link} target="_blank" rel="noreferrer" className="underline">Open the link</a>}
          <p className="text-sm mt-4">Opened</p>
        </motion.div>
      : <motion.button whileHover={{ rotate: [0, -6, 6, 0] }} onClick={onOpen} className="cursor-pointer"><Box size={80} strokeWidth={1} className="mx-auto mb-3" />Open gift</motion.button>}
  </div>
}