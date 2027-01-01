import { motion } from 'framer-motion'

const colors = ['#d98fa5', '#e9a16d', '#a995d8', '#8fb98a']
const ribbon = 'linear-gradient(90deg,transparent 42%,#fff3d6 42%,#fff3d6 58%,transparent 58%)'
const three = { transformStyle: 'preserve-3d' as const }

// empat sisi kotak: lebar w, tinggi h
const sides = (w: number, h: number, color: string) => [0, 90, 180, 270].map(a =>
  <div key={a} style={{ position: 'absolute', left: (160 - w) / 2, width: w, height: h, background: `${ribbon},${color}`,
    filter: `brightness(${a % 180 ? 0.85 : 1})`, transform: `rotateY(${a}deg) translateZ(${w / 2}px)` }} />)

export default function GiftBox3D({ index, opening, onOpen }: { index: number; opening: boolean; onOpen: () => void }) {
  const color = colors[index % colors.length]
  return <button onClick={onOpen} disabled={opening} aria-label={`Buka kado ${index + 1}`} className="block mx-auto w-64 h-80 cursor-pointer" style={{ perspective: 800 }}>
    <div className="relative w-40 h-40 mx-auto mt-16" style={{ ...three, transform: 'rotateX(-22deg) rotateY(-35deg)' }}>
      <div className="absolute inset-0" style={three}>{sides(160, 160, color)}</div>
      <motion.div className="absolute left-0 top-0 w-40 h-10" style={three} initial={false}
        animate={opening ? { y: -100, rotateX: 45, opacity: 0 } : { y: -8, rotateX: 0, opacity: 1 }} transition={{ duration: 0.8 }}>
        {sides(176, 40, color)}
        <div style={{ position: 'absolute', left: -8, top: -88, width: 176, height: 176, transform: 'rotateX(90deg)',
          background: `${ribbon},linear-gradient(transparent 42%,#fff3d6 42%,#fff3d6 58%,transparent 58%),${color}` }} />
      </motion.div>
    </div>
  </button>
}