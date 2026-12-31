import { createLucideIcon } from 'lucide-react'

// 1. ISI LINK PROFIL ANDA di antara tanda petik
const INSTAGRAM = 'https://www.instagram.com/rkdwsrtka/' // contoh: https://instagram.com/namaanda
const LINKEDIN = 'https://www.linkedin.com/in/rika-dewi-sartika-37a933285/' // contoh: https://linkedin.com/in/namaanda
const TIKTOK = 'https://www.tiktok.com/@rkdwsrtka?is_from_webapp=1&sender_device=pc' // contoh: https://tiktok.com/@namaanda

// 2. ISI LINK LAGU SPOTIFY (Bagikan > Salin link lagu)
const SPOTIFY = 'https://open.spotify.com/track/1wb4P4F0sxAQ2KXrRvsx6n?si=2ceb138778d14978'

// ikon dibuat dengan lucide-react, karena tidak semua versinya punya logo merek
const Instagram = createLucideIcon('instagram', [
  ['rect', { width: '20', height: '20', x: '2', y: '2', rx: '5', key: 'a' }],
  ['path', { d: 'M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z', key: 'b' }],
  ['line', { x1: '17.5', x2: '17.51', y1: '6.5', y2: '6.5', key: 'c' }],
])
const Linkedin = createLucideIcon('linkedin', [
  ['path', { d: 'M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z', key: 'a' }],
  ['rect', { width: '4', height: '12', x: '2', y: '9', key: 'b' }],
  ['circle', { cx: '4', cy: '4', r: '2', key: 'c' }],
])
const Tiktok = createLucideIcon('tiktok', [
  ['path', { d: 'M9 12a5 5 0 1 0 5 5V3c.5 2.8 2.7 4.8 6 5', key: 'a' }],
])

const socials = [
  { name: 'Instagram', url: INSTAGRAM, Icon: Instagram },
  { name: 'LinkedIn', url: LINKEDIN, Icon: Linkedin },
  { name: 'TikTok', url: TIKTOK, Icon: Tiktok },
]

const track = SPOTIFY.match(/track\/([A-Za-z0-9]+)/)?.[1]

export default function Features() {
  return (
    <section className="mx-auto w-full max-w-3xl px-2 py-12 text-center">
      <h2 className="text-3xl text-[#7a3b78]">Find Me On</h2>
      <div className="mt-6 grid grid-cols-3 gap-3 md:gap-4">
        {socials.map(({ name, url, Icon }) => (
          <a
            key={name}
            href={url || undefined}
            target="_blank"
            rel="noreferrer"
            className="flex flex-col items-center gap-2 rounded-3xl border border-white/70 bg-white/60 p-4 md:p-6 text-[#7a3b78] shadow-sm transition hover:-translate-y-1 hover:bg-white/90"
          >
            <Icon size={36} strokeWidth={1.5} className="text-[#d1549e]" />
            <span className="text-sm">{name}</span>
          </a>
        ))}
      </div>

      <div className="mt-6">
        {track ? (
          <iframe
            title="Lagu di Spotify"
            src={`https://open.spotify.com/embed/track/${track}`}
            className="h-[152px] w-full rounded-xl border-0"
            allow="autoplay; clipboard-write; encrypted-media; picture-in-picture"
            loading="lazy"
          />
        ) : (
          <p className="rounded-3xl border border-dashed border-[#d1549e] bg-white/60 p-6 text-sm text-[#8a5a80]">
            Lagu Spotify akan muncul di sini
          </p>
        )}
      </div>
    </section>
  )
}