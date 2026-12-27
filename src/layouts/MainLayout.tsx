import { useLocation, useOutlet } from 'react-router-dom'
import { motion, MotionConfig } from 'framer-motion'
import Decorations from '../components/Decorations'
import Navbar from '../components/Navbar'
import MusicPlayer from '../components/MusicPlayer'
export default function MainLayout() {
  const { pathname } = useLocation()
  const page = useOutlet()
  return <MotionConfig reducedMotion="user">
    <div className="max-w-6xl mx-auto px-5 md:px-12 pb-16">
      <Navbar />
      <motion.main key={pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pt-5 md:pt-8">{page}</motion.main>
    </div>
    <MusicPlayer />
    <Decorations />
  </MotionConfig>
}