import { motion } from 'framer-motion'
export default function Envelope({ onOpen }: { onOpen: () => void }) {
  return <motion.div exit={{ opacity: 0, y: 30 }} className="text-center">
    <div className="relative mx-auto max-w-md aspect-[3/2] bg-blush mb-8 shadow-lg shadow-brown/10">
      <div className="absolute inset-0 bg-rose [clip-path:polygon(0_0,100%_0,50%_58%)]" />
    </div>
    <button className="btn" onClick={onOpen}>Open Letter</button>
  </motion.div>
}