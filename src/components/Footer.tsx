import { images } from '../data/images'
import { personal } from '../data/personal'

const friends = [
  { src: images.nick, tilt: '-rotate-6' },
  { src: images.lotso, tilt: '' },
  { src: images.judy, tilt: 'rotate-6' },
]

export default function Footer() {
  return <footer className="mt-20 text-center">
    <div className="flex justify-center items-end gap-3 md:gap-10 -mb-3 relative">
      {friends.map((f, i) => f.src && <div key={i} className="float" style={{ animationDelay: `-${i * 2}s` }}>
        <img src={f.src} alt="" loading="lazy" referrerPolicy="no-referrer" onError={e => { e.currentTarget.style.display = 'none' }}
          className={`object-contain ${i === 1 ? 'w-28 h-32 md:w-36 md:h-44' : 'w-24 h-28 md:w-28 md:h-36'} ${f.tilt}`} />
      </div>)}
    </div>
    <div className="bg-white/75 rounded-t-[3rem] rounded-b-3xl px-6 py-8 shadow-lg shadow-brown/10">
      <p className="font-hand text-3xl md:text-4xl">Happy birthday, {personal.name} <span className="text-rose">♥</span></p>
      <p className="text-sm mt-2">Dibuat dengan sayang, khusus buat kamu.</p>
    </div>
  </footer>
}