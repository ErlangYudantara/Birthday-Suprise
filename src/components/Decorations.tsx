import { useEffect, useState } from 'react'
import Particles, { initParticlesEngine } from '@tsparticles/react'
import { loadSlim } from '@tsparticles/slim'
// Hiasan kecil: stroberi, bunga, jejak kaki, wortel, hati
const shapes = {
  strawberry: <><path d="M20 38C8 32 3 22 6 15c3-6 10-5 14-2 4-3 11-4 14 2 3 7-2 17-14 23Z" fill="#d9548a" /><path d="M11 12l9-2-3-7 5 5 6-4-3 7 6 3-11 2Z" fill="#7fae7a" /><path d="M13 20h1M26 20h1M20 25h1M15 29h1M25 29h1" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" /></>,
  flower: <><g fill="#b79be0">{[0, 72, 144, 216, 288].map(a => <ellipse key={a} cx="20" cy="10" rx="6.5" ry="9" transform={`rotate(${a} 20 20)`} />)}</g><circle cx="20" cy="20" r="5" fill="#ffe2a8" /></>,
  paw: <g fill="#e9a16d"><ellipse cx="20" cy="28" rx="10" ry="8" /><circle cx="7" cy="18" r="4" /><circle cx="15" cy="10" r="4" /><circle cx="25" cy="10" r="4" /><circle cx="33" cy="18" r="4" /></g>,
  carrot: <><path d="M12 16c6-5 14 0 11 7L9 38Z" fill="#ee9657" /><path d="M20 15c-1-7 2-11 5-12 1 5-1 9-3 12 3-5 8-7 12-5-2 5-7 7-12 7Z" fill="#7fae7a" /></>,
  heart: <path d="M20 35C8 27 3 20 5 13c2-7 11-8 15-1 4-7 13-6 15 1 2 7-3 14-15 22Z" fill="#c78ad0" />,
}
const spots: [keyof typeof shapes, string][] = [
  ['strawberry', 'top-24 left-[3%] -rotate-12'],
  ['flower', 'top-[45%] right-[2%]'],
  ['paw', 'bottom-24 left-[2%] rotate-12 hidden md:block'],
  ['carrot', 'top-20 right-[4%] rotate-12 hidden md:block'],
  ['heart', 'top-[55%] left-[4%] -rotate-6 hidden md:block'],
  ['strawberry', 'bottom-16 right-[5%] rotate-12'],
  ['paw', 'top-[8%] left-[46%] -rotate-12 hidden md:block'],
  ['flower', 'bottom-4 left-[40%] hidden md:block'],
]
// gumpalan warna lembut yang bergerak pelan
const blobCss = `@keyframes drift{50%{transform:translate(8vw,6vh) scale(1.2)}}
.blob{position:absolute;width:55vmax;height:55vmax;border-radius:50%;animation:drift 18s ease-in-out infinite;will-change:transform}
@media (prefers-reduced-motion:reduce){.blob{animation:none}}`
const blobs = [
  { color: '#c79bea', pos: { top: '-20vmax', right: '-15vmax' }, delay: '0s' },
  { color: '#f28fc4', pos: { bottom: '-25vmax', left: '-15vmax' }, delay: '-6s' },
  { color: '#ffc9a3', pos: { top: '30%', left: '35%' }, delay: '-12s' },
]

const options = {
  fullScreen: { enable: false },
  fpsLimit: 40,
  detectRetina: true,
  particles: {
    number: { value: innerWidth < 768 ? 18 : 45 },
    color: { value: ['#ffffff', '#d1549e', '#a77bd6'] },
    shape: { type: ['circle', 'star'] },
    size: { value: { min: 2, max: 6 } },
    opacity: { value: { min: 0.2, max: 0.8 }, animation: { enable: true, speed: 0.6, sync: false } },
    move: { enable: true, speed: 0.5, direction: 'top' as const, random: true, outModes: 'out' as const },
  },
}

function Sparkles() {
  const [ready, setReady] = useState(false)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    initParticlesEngine(async engine => { await loadSlim(engine) }).then(() => setReady(true))
  }, [])
  return ready ? <Particles id="sparkles" className="absolute inset-0" options={options} /> : null
}

export default function Decorations() {
  return <div aria-hidden className="fixed inset-0 -z-10 pointer-events-none overflow-hidden">
    <style>{blobCss}</style>
    {blobs.map(b => <div key={b.color} className="blob" style={{ ...b.pos, animationDelay: b.delay, background: `radial-gradient(circle,${b.color}99 0%,transparent 65%)` }} />)}
    <Sparkles />
    {spots.map(([name, pos], i) => <svg key={i} viewBox="0 0 40 40" className={`float absolute w-7 md:w-11 opacity-70 ${pos}`} style={{ animationDelay: `-${i}s` }}>{shapes[name]}</svg>)}
  </div>
}