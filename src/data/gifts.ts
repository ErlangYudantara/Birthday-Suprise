export type Gift = { id: number; title: string; text: string; image?: string; link?: string }
export const gifts: Gift[] = [
  { id: 1, title: "Lotso's Hug", text: '[Pesan romantis]' },
  { id: 2, title: "Nick's Secret", text: '[Rahasia]', image: '/images/gifts/secret.jpg' },
  { id: 3, title: "Judy's Wish", text: '[Harapan dan doa]' },
  { id: 4, title: 'The Special Surprise', text: '[Kejutan utama, voucher, atau tautan]' },
]