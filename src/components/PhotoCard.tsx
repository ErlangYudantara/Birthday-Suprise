import { useState } from 'react'
import { motion } from 'framer-motion'
export function Photo({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  const [bad, setBad] = useState(false)
  return bad || !src
    ? <div role="img" aria-label={alt} className={`bg-blush grid place-items-center p-3 text-xs text-center ${className}`}>{alt}</div>
    : <img src={src} alt={alt} loading="lazy" referrerPolicy="no-referrer" onError={() => setBad(true)} className={`object-cover ${className}`} />
}
export default function PhotoCard({ src, caption, ratio = 'aspect-[4/5]', className = '' }: { src: string; caption: string; ratio?: string; className?: string }) {
  return <motion.figure
    initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
    whileHover={{ y: -8, scale: 1.04 }} transition={{ type: 'spring', stiffness: 260, damping: 20 }}
    className={`bg-white p-3 shadow-lg shadow-brown/10 ${className}`}>
    <Photo src={src} alt={caption} className={`w-full ${ratio}`} />
    <figcaption className="font-hand text-2xl pt-3">{caption}</figcaption>
  </motion.figure>
}