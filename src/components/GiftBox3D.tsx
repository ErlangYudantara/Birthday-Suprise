import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

const colors = [0xd98fa5, 0xe9a16d, 0xa995d8, 0x8fb98a]

export default function GiftBox3D({ index, opening, onOpen }: { index: number; opening: boolean; onOpen: () => void }) {
  const host = useRef<HTMLSpanElement>(null)
  const openRef = useRef(opening)
  openRef.current = opening
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let renderer: any
    try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }) } catch { setFailed(true); return }
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
    renderer.setSize(256, 320)
    host.current!.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(35, 256 / 320, 0.1, 100)
    camera.position.set(0, 3.2, 7.6)
    camera.lookAt(0, 0.4, 0)
    scene.add(new THREE.HemisphereLight(0xffffff, 0xb98aa8, 0.9))
    const sun = new THREE.DirectionalLight(0xffffff, 0.45)
    sun.position.set(3, 5, 4)
    scene.add(sun)

    const paper = new THREE.MeshStandardMaterial({ color: colors[index % colors.length], roughness: 0.6 })
    const satin = new THREE.MeshStandardMaterial({ color: 0xfff0cf, roughness: 0.35 })
    const add = (parent: any, w: number, h: number, d: number, y: number, mat: any) => {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat)
      mesh.position.y = y
      parent.add(mesh)
    }

    const gift = new THREE.Group()
    const lid = new THREE.Group()
    add(gift, 2, 1.7, 2, 0, paper)
    add(gift, 0.32, 1.72, 2.03, 0, satin)
    add(gift, 2.03, 1.72, 0.32, 0, satin)
    add(lid, 2.24, 0.45, 2.24, 0, paper)
    add(lid, 0.34, 0.47, 2.27, 0, satin)
    add(lid, 2.27, 0.47, 0.34, 0, satin)
    // simpul pita
    for (const side of [-1, 1]) {
      const loop = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.11, 12, 32), satin)
      loop.position.set(side * 0.34, 0.45, 0)
      loop.rotation.z = side * -0.5
      lid.add(loop)
    }
    add(lid, 0.28, 0.24, 0.34, 0.32, satin)
    lid.position.y = 0.98
    gift.add(lid)
    scene.add(gift)

    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
    let frame = 0
    let start = 0
    const draw = (time: number) => {
      if (openRef.current && !start) start = time
      const p = start ? Math.min((time - start) / 800, 1) : 0
      gift.rotation.y = -0.6 + (calm ? 0 : Math.sin(time / 1200) * 0.35)
      gift.position.y = calm ? 0 : Math.sin(time / 700) * 0.08
      lid.position.y = 0.98 + p * 2.2
      lid.rotation.x = -p * 1.1
      renderer.render(scene, camera)
      frame = requestAnimationFrame(draw)
    }
    // hanya digambar saat terlihat, supaya ringan
    const watch = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      if (entry.isIntersecting) frame = requestAnimationFrame(draw)
    })
    watch.observe(host.current!)

    return () => {
      watch.disconnect()
      cancelAnimationFrame(frame)
      scene.traverse((o: any) => o.geometry?.dispose())
      paper.dispose()
      satin.dispose()
      renderer.dispose()
      renderer.forceContextLoss()
      renderer.domElement.remove()
    }
  }, [index])

  return <button onClick={onOpen} disabled={opening} aria-label={`Buka kado ${index + 1}`} className="block mx-auto w-64 h-80 cursor-pointer">
    <span ref={host} className="block">{failed && `Buka kado ${index + 1}`}</span>
  </button>
}