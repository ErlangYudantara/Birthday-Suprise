# A Little Birthday Surprise

Website hadiah ulang tahun bergaya scrapbook pink-ungu untuk Rika Dewi Sartika.

## Fitur
- Lima halaman: Home, About, Birthday Wishes, Memories, Little Gifts
- Surat digital beserta kolom balasan (Supabase)
- Galeri polaroid dengan tampilan perbesar
- Kotak hadiah yang bisa dibuka satu per satu
- Musik latar yang tetap berjalan antarhalaman
- Latar jaring (Vanta.js), highlight judul (Rough Notation), animasi Lottie

## Teknologi
React, TypeScript, Vite, Tailwind CSS, React Router, Framer Motion, Lucide, Three.js, lottie-react

## Menjalankan
Butuh Node.js 18 atau lebih baru.

```bash
npm install
npm run dev      # buka http://localhost:5173
npm run build    # cek error dan buat versi produksi
```

## Mengisi konten
| Konten | Lokasi |
|---|---|
| Nama, cerita, timeline, surat | `src/data/personal.ts` |
| Caption dan tanggal foto | `src/data/memories.ts` |
| Isi hadiah | `src/data/gifts.ts` |
| Link gambar Google Drive | `src/data/images.ts` |
| Lagu | `public/music/birthday-song.mp3` |

File Drive harus diatur ke "Siapa saja yang memiliki link".

## Balasan (Supabase)
1. Jalankan `supabase.sql` di SQL Editor Supabase.
2. Buat `.env.local`:

```
VITE_SUPABASE_URL=https://ID_PROYEK.supabase.co
VITE_SUPABASE_KEY=kunci_publishable_atau_anon
```

3. Baca balasan di Table Editor, tabel `replies`.

Jangan pakai kunci `secret` atau `service_role`. Tanpa `.env.local`, balasan hanya tersimpan di perangkat pengirim.

## Deploy
Unggah ke Vercel, lalu isi kedua variabel di Environment Variables. `vercel.json` sudah mengatur routing. Untuk Netlify, tambahkan `public/_redirects` berisi `/* /index.html 200`.

## Catatan
Proyek pribadi. Gambar karakter milik pemegang haknya masing-masing; gunakan aset yang diizinkan. Siapa pun yang punya link website bisa membukanya.