import { useState } from 'react'
import GiftCard from '../components/GiftCard'
import Character from '../components/CharacterDecoration'
import { gifts } from '../data/gifts'
export default function Gifts() {
  const [opened, setOpened] = useState<number[]>(() => { try { return JSON.parse(localStorage.getItem('gifts') || '[]') } catch { return [] } })
  const open = (id: number) => {
    const next = [...opened, id]; setOpened(next)
    try { localStorage.setItem('gifts', JSON.stringify(next)) } catch { /* abaikan */ }
  }
  return <>
    <div className="flex justify-between items-end gap-4"><h1>Little gifts</h1><Character who="lotso" className="mb-4" /></div>
    <div className="grid md:grid-cols-2 gap-6">{gifts.map(g => <GiftCard key={g.id} gift={g} opened={opened.includes(g.id)} onOpen={() => open(g.id)} />)}</div>
  </>
}