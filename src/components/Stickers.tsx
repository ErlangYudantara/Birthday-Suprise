import { images } from '../data/images'

const hide = (e: { currentTarget: HTMLImageElement }) => { e.currentTarget.style.display = 'none' }

export default function Stickers({ path }: { path: string }) {
  // About dan Memories sudah menampilkan gambar 1 dan 2 lewat kotak Nick & Judy
  const list = ['/about', '/memories'].includes(path) ? images.zootopia.slice(2) : images.zootopia
  return <div className="flex flex-wrap justify-center items-end gap-4 md:gap-8 mt-10">
    {list.map((src, i) => <img key={src} src={src} alt="" referrerPolicy="no-referrer" onError={hide}
      className="float w-24 md:w-36 max-h-56 object-contain" style={{ animationDelay: `-${i}s` }} />)}
  </div>
}