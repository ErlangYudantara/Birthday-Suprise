import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { personal } from '../data/personal'

const links = [['/', 'home', 'Home'], ['/about', 'about', 'About'], ['/wishes', 'wishes', 'Birthday Wishes'], ['/memories', 'memories', 'Memories'], ['/gifts', 'gifts', 'Little Gifts']]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')

  // menu yang digarisbawahi mengikuti bagian yang sedang dilihat
  useEffect(() => {
    const update = () => {
      let current = 'home'
      for (const [, id] of links) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) current = id
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = 'gifts'
      setActive(current)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  return <header className="sticky top-0 z-30 -mx-5 px-5 md:-mx-12 md:px-12 flex flex-wrap items-center justify-between py-4 md:border-b border-blush bg-white/70 backdrop-blur-md rounded-b-2xl">
    <span className="font-hand text-2xl md:text-3xl">{personal.name}</span>
    <button className="lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu">{open ? <X /> : <Menu />}</button>
    <nav className={`${open ? 'flex' : 'hidden'} lg:flex w-full lg:w-auto flex-col lg:flex-row gap-4 lg:gap-12 mt-4 lg:mt-0`}>
      {links.map(([to, id, label]) => <Link key={id} to={to} replace onClick={() => setOpen(false)}
        className={`pb-1 border-b-2 self-start ${active === id ? 'border-rose font-medium' : 'border-transparent'}`}>{label}</Link>)}
    </nav>
  </header>
}