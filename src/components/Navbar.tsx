import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { personal } from '../data/personal'
const links = [['/', 'Home'], ['/about', 'About'], ['/wishes', 'Birthday Wishes'], ['/memories', 'Memories'], ['/gifts', 'Little Gifts']]
export default function Navbar() {
  const [open, setOpen] = useState(false)
  return <header className="flex flex-wrap items-center justify-between py-4 md:border-b border-blush">
    <span className="font-hand text-2xl md:text-3xl">for you, {personal.name}</span>
    <button className="lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu">{open ? <X /> : <Menu />}</button>
    <nav className={`${open ? 'flex' : 'hidden'} lg:flex w-full lg:w-auto flex-col lg:flex-row gap-4 lg:gap-12 mt-4 lg:mt-0`}>
      {links.map(([to, label]) => <NavLink key={to} to={to} onClick={() => setOpen(false)}
        className={({ isActive }) => `pb-1 border-b-2 self-start ${isActive ? 'border-rose font-medium' : 'border-transparent'}`}>{label}</NavLink>)}
    </nav>
  </header>
}