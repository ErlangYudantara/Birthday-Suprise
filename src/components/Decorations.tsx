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
export default function Decorations() {
  return <div aria-hidden className="fixed inset-0 -z-10 pointer-events-none overflow-hidden">
    {spots.map(([name, pos], i) => <svg key={i} viewBox="0 0 40 40" className={`float absolute w-7 md:w-11 opacity-70 ${pos}`} style={{ animationDelay: `-${i}s` }}>{shapes[name]}</svg>)}
  </div>
}