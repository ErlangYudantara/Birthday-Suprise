import { createContext, useContext, useEffect, useRef, useState, ReactNode } from 'react'
const Ctx = createContext({ playing: false, toggle: () => {} })
export const useMusic = () => useContext(Ctx)
export function MusicProvider({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = useState(false)
  const play = () => ref.current?.play().catch(() => {})
  useEffect(() => {
    ref.current!.volume = 0.4
    const events = ['click', 'keydown'] as const
    const first = (e: Event) => {
      events.forEach(n => removeEventListener(n, first))
      if (!(e.target as Element).closest?.('[data-music]')) play()
    }
    events.forEach(n => addEventListener(n, first))
    play()
    return () => events.forEach(n => removeEventListener(n, first))
  }, [])
  const toggle = () => { ref.current?.paused ? play() : ref.current?.pause() }
  return <Ctx.Provider value={{ playing, toggle }}>
    <audio ref={ref} src="/music/birthday-song.mp3" loop onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
    {children}
  </Ctx.Provider>
}