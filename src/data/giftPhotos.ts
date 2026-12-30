// Tempel link Google Drive gambar hadiah di antara tanda petik, pisahkan dengan koma.
// Satu kotak boleh berisi banyak gambar.
const links: Record<number, string[]> = {
  1: ['https://drive.google.com/file/d/1tLT6YJopIS3znsUDmeZ27JbOoPLwZbfG/view'], // Lotso's Hug
  2: ['https://drive.google.com/file/d/1tLT6YJopIS3znsUDmeZ27JbOoPLwZbfG/view'], // Nick's Secret
  3: ['https://drive.google.com/file/d/1tLT6YJopIS3znsUDmeZ27JbOoPLwZbfG/view'], // Judy's Wish
  4: ['https://drive.google.com/file/d/1tLT6YJopIS3znsUDmeZ27JbOoPLwZbfG/view'], // The Special Surprise
}

// mengubah link "bagikan" menjadi link gambar
const toImage = (link: string) => {
  const id = link.match(/\/d\/([\w-]+)|[?&]id=([\w-]+)/)
  return id ? `https://drive.google.com/thumbnail?id=${id[1] ?? id[2]}&sz=w1000` : link.trim()
}

export const giftPhotos = (id: number) => (links[id] ?? []).map(toImage)