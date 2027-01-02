import { ReactNode } from 'react'
// Lagu bawaan website dimatikan: lagu diputar dari Spotify
export function MusicProvider({ children }: { children: ReactNode }) {
  return <>{children}</>
}