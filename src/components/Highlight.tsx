import { useEffect, useRef, type ReactNode } from 'react'
import { annotate } from 'rough-notation'

export default function Highlight({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (!ref.current) return
    const mark = annotate(ref.current, {
      type: 'highlight',
      color: '#f3b6dc',
      multiline: true,
      iterations: 1,
      animationDuration: 1000,
    })
    // menunggu animasi masuk halaman selesai
    const timer = window.setTimeout(() => mark.show(), 900)
    return () => {
      window.clearTimeout(timer)
      mark.remove()
    }
  }, [])

  return (
    <span ref={ref} className="inline-block">
      {children}
    </span>
  )
}