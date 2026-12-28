import { useState } from 'react'

// Diisi lewat file .env.local di folder utama proyek
const URL_DB = import.meta.env.VITE_SUPABASE_URL
const KEY = import.meta.env.VITE_SUPABASE_KEY
const online = Boolean(URL_DB && KEY)

type Reply = { text: string; time: string }
const load = (): Reply[] => {
  try { return JSON.parse(localStorage.getItem('replies') || '[]') } catch { return [] }
}

export default function ReplyForm() {
  const [text, setText] = useState('')
  const [replies, setReplies] = useState<Reply[]>(load)
  const [status, setStatus] = useState('')
  const [sending, setSending] = useState(false)

  const send = async () => {
    const message = text.trim()
    setSending(true)
    setStatus('')
    try {
      if (online) {
        const res = await fetch(`${URL_DB}/rest/v1/replies`, {
          method: 'POST',
          headers: { apikey: KEY, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
          body: JSON.stringify({ message }),
        })
        if (!res.ok) throw new Error()
      }
      const next = [...replies, { text: message, time: new Date().toLocaleString('id-ID') }]
      setReplies(next)
      try { localStorage.setItem('replies', JSON.stringify(next)) } catch { /* abaikan */ }
      setText('')
      setStatus(online ? 'Balasanmu sudah terkirim.' : 'Balasanmu tersimpan di perangkat ini.')
    } catch {
      setStatus('Belum terkirim. Cek internet lalu coba lagi.')
    } finally {
      setSending(false)
    }
  }

  return <section className="bg-white/70 rounded-2xl p-6 md:p-8 shadow-lg shadow-brown/10">
    <label htmlFor="reply" className="block font-hand text-3xl mb-3">Write me back</label>
    <textarea id="reply" rows={5} value={text} onChange={e => setText(e.target.value)} placeholder="Tulis balasanmu di sini..."
      className="w-full rounded-lg border border-blush bg-cream p-4 resize-y" />
    <button className="btn mt-3 disabled:opacity-50" disabled={sending || !text.trim()} onClick={send}>{sending ? 'Mengirim...' : 'Kirim balasan'}</button>
    <p role="status" className="text-sm mt-2">{status}</p>
    {replies.length > 0 && <ul className="mt-4 max-h-60 overflow-y-auto space-y-3">
      {replies.map((r, i) => <li key={i} className="bg-blush/60 rounded-lg p-3">
        <p className="whitespace-pre-wrap break-words">{r.text}</p>
        <p className="text-xs mt-1">{r.time}</p>
      </li>)}
    </ul>}
  </section>
}