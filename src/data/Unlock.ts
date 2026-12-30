// Format: TAHUN-BULAN-TANGGALTJAM:MENIT:DETIK+07:00 (+07:00 = WIB)
// GANTI dengan waktu ulang tahunnya. Tanggal di bawah hanya contoh.
export const BIRTHDAY = '2026-01-15T00:00:00+07:00'

// Opsional: waktu khusus untuk kotak tertentu (angka = id di gifts.ts)
// contoh: { 4: '2027-01-15T19:00:00+07:00' }
export const specialTimes: Record<number, string> = {4: '2026-01-15T19:00:00+07:00',}