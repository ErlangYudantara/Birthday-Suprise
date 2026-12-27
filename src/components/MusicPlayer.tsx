import { Pause, Play } from 'lucide-react'
import { useMusic } from '../contexts/MusicContext'
export default function MusicPlayer() {
  const { playing, toggle } = useMusic()
  return <button data-music onClick={toggle} className="fixed bottom-3 left-3 md:left-auto md:right-4 z-20 flex gap-2 items-center text-sm bg-soft/90 rounded px-3 py-2 cursor-pointer">
    {playing ? <Pause size={14} /> : <Play size={14} />} birthday song, {playing ? 'mute' : 'play'}
  </button>
}