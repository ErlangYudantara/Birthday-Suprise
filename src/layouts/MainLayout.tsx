import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { motion, MotionConfig } from 'framer-motion'
import Decorations from '../components/Decorations'
import ScrollFx from '../components/ScrollFx'
import Footer from '../components/Footer'
import Navbar from '../components/Navbar'
import MusicPlayer from '../components/MusicPlayer'
import Home from '../pages/Home'
import About from '../pages/About'
import BirthdayWishes from '../pages/BirthdayWishes'
import Memories from '../pages/Memories'
import Gifts from '../pages/Gifts'

const sections = [
  { path: '/', id: 'home', Page: Home },
  { path: '/about', id: 'about', Page: About },
  { path: '/wishes', id: 'wishes', Page: BirthdayWishes },
  { path: '/memories', id: 'memories', Page: Memories },
  { path: '/gifts', id: 'gifts', Page: Gifts },
]

export default function MainLayout() {
  const { pathname, key } = useLocation()
  const first = useRef(true)

  // setiap menu atau tombol ditekan, gulir ke bagiannya
  useEffect(() => {
    const id = sections.find(s => s.path === pathname)?.id ?? 'home'
    const calm = first.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches
    first.current = false
    const behavior = calm ? 'auto' : 'smooth'
    if (id === 'home') window.scrollTo({ top: 0, behavior })
    else document.getElementById(id)?.scrollIntoView({ behavior })
  }, [pathname, key])

  return <MotionConfig reducedMotion="user">
    <div className="max-w-6xl mx-auto px-5 md:px-12 pb-24">
      <Navbar />
      <main>
        {sections.map(({ id, Page }) =>
          <motion.section key={id} id={id} className="scroll-mt-24 pt-5 md:pt-8 pb-12"
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.1 }}>
            <Page />
          </motion.section>)}
      </main>
      <Footer />
    </div>
    <MusicPlayer />
    <ScrollFx />
    <Decorations />
  </MotionConfig>
}