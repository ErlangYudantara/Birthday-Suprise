import { useState } from 'react'
import PhotoCard from '../components/PhotoCard'
import Character from '../components/CharacterDecoration'
import { personal } from '../data/personal'
import { ArrowUpRight, createLucideIcon } from 'lucide-react'

const SPOTIFY_ID = '1wb4P4F0sxAQ2KXrRvsx6n'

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
  { name: 'Instagram', url: 'https://www.instagram.com/rkdwsrtka/', Icon: Instagram },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/rika-dewi-sartika-37a933285/', Icon: Linkedin },
  { name: 'TikTok', url: 'https://www.tiktok.com/@rkdwsrtka', Icon: Tiktok },
]

const card = 'rounded-3xl border border-white/70 bg-white/55 p-6 md:p-8 shadow-sm'
const label = 'text-sm font-semibold uppercase tracking-widest text-[#8a5a80]'

const tabs = ['About you', 'Special', 'Moments', 'For you']

export default function About() {
  const [tab, setTab] = useState(0)
  return <div className="grid lg:grid-cols-[2fr_1fr] gap-5 items-start">
    <div className="grid gap-5 min-w-0">
      {/* kartu besar: foto dan cerita */}
      <article className={`${card} grid md:grid-cols-[2fr_3fr] gap-6 md:gap-8 items-center`}>
        <PhotoCard src={personal.photo} caption={personal.name} className="-rotate-2 w-full max-w-64 mx-auto" />
        <section className="min-w-0">
          <h1 className="!text-4xl md:!text-5xl !mb-4">About you</h1>
          {/* tombol pilihan, supaya cerita tidak memanjang ke bawah */}
          <div className="flex flex-wrap gap-2 mb-4">
            {tabs.map((name, i) => <button key={name} onClick={() => setTab(i)} aria-pressed={tab === i}
              className={`rounded-full px-4 py-1.5 text-sm cursor-pointer transition ${tab === i ? 'bg-[#d1549e] text-white' : 'bg-white/80 text-[#7a3b78] hover:bg-white'}`}>{name}</button>)}
          </div>
          <div key={tab} className="h-64 overflow-y-auto pr-2 leading-relaxed">
            {tab === 0 && <p>{personal.intro}</p>}
            {tab === 1 && <><h2 className="!text-2xl !mb-2">Why you’re special</h2><p>{personal.story}</p></>}
            {tab === 2 && <ol className="border-l-2 border-nick pl-6">{personal.timeline.map((t, i) => <li key={i} className="mb-4"><span className="font-hand text-xl">{t.date}</span><br />{t.title}</li>)}</ol>}
            {tab === 3 && <p className="font-hand text-3xl">{personal.message}</p>}
          </div>
        </section>
      </article>

      {/* kartu lagu */}
      <article className={card}>
        <div className="flex justify-between items-center gap-4 mb-4">
          <p className={label}>On Repeat</p>
          <a href={`https://open.spotify.com/track/${SPOTIFY_ID}`} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-sm text-[#8a5a80] hover:text-[#d1549e]">Open on Spotify <ArrowUpRight size={16} /></a>
        </div>
        <iframe title="Lagu di Spotify" src={`https://open.spotify.com/embed/track/${SPOTIFY_ID}`} className="h-[152px] w-full rounded-xl border-0" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture" loading="lazy" />
      </article>
    </div>

    <aside className="grid gap-5">
      <div className={card}>
        <p className={label}>Find Me On</p>
        <ul className="mt-2 divide-y divide-[#d1549e]/20">
          {socials.map(({ name, url, Icon }) => <li key={name}>
            <a href={url} target="_blank" rel="noreferrer" className="group flex items-center gap-3 py-5 text-lg text-[#7a3b78] hover:text-[#d1549e]">
              <Icon size={22} strokeWidth={1.75} />
              {name}
              <ArrowUpRight size={18} className="ml-auto opacity-60 transition group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>
          </li>)}
        </ul>
      </div>
      <div className="flex justify-center items-end gap-2 [&>*]:min-w-0 [&>*]:max-w-[50%]"><Character who="nick" /><Character who="judy" /></div>
    </aside>
  </div>
}