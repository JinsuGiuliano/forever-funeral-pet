import { useRef, useState, type MouseEvent } from 'react'
import type { GalleryKey } from '../data/config'
import { galleryPhotos } from '../lib/gallery'
import Lightbox from './Lightbox'

interface GalleryProps {
  photos: GalleryKey
  title: string
  label: string
}

const smooth = () => (window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth')

/* Galería de una tarjeta: tira deslizable 4:3 + flechas + contador. Tocar una foto la abre en pantalla completa.
   Lista vacía en CFG.gal = no se muestra nada (igual que PhotoSlot). */
export default function Gallery({ photos: key, title, label }: GalleryProps) {
  const [photos] = useState(() => galleryPhotos(key))
  const [idx, setIdx] = useState(0)
  const [open, setOpen] = useState<{ start: number; opener: HTMLElement } | null>(null)
  const track = useRef<HTMLDivElement>(null)
  const target = useRef(0)
  const busy = useRef(0)
  const n = photos.length
  if (!n) return null

  const alt = (i: number) => (n > 1 ? `${label} (${i + 1} de ${n})` : label)
  /* destino de las flechas: se guarda aparte para que varios toques rápidos sumen pasos,
     y mientras se desliza por una flecha el contador no sigue al scroll (evita parpadeos) */
  const go = (d: number) => {
    const t = track.current
    if (!t) return
    const from = target.current
    const to = (from + d + n) % n
    target.current = to
    setIdx(to)
    hold(400)
    /* al dar la vuelta (última → primera o al revés) salta directo, sin pasar por todas */
    t.scrollTo({ left: to * t.clientWidth, behavior: Math.abs(to - from) > 1 ? 'auto' : smooth() })
  }
  /* "ocupado" hasta el fin del scroll programado: scrollend, o 150 ms sin eventos de scroll (Safari) */
  const hold = (ms: number) => {
    if (busy.current) clearTimeout(busy.current)
    busy.current = window.setTimeout(() => { busy.current = 0 }, ms)
  }
  const release = () => {
    if (busy.current) clearTimeout(busy.current)
    busy.current = 0
    sync()
  }
  const onScroll = () => {
    if (busy.current) { hold(150); return }
    sync()
  }
  /* el contador sigue a la foto que quedó a la vista */
  const sync = () => {
    const t = track.current
    if (!t || !t.clientWidth) return
    const i = Math.min(n - 1, Math.max(0, Math.round(t.scrollLeft / t.clientWidth)))
    target.current = i
    setIdx(i)
  }
  const show = (i: number) => (e: MouseEvent<HTMLButtonElement>) => setOpen({ start: i, opener: e.currentTarget })

  return (
    <div className="ph has pg">
      <div className="pg-track" ref={track} onScroll={n > 1 ? onScroll : undefined} onScrollEnd={n > 1 ? release : undefined}>
        {photos.map((p, i) => (
          <button key={p.card + i} type="button" className="pg-slide" tabIndex={i === idx ? 0 : -1} aria-label={'Ver en pantalla completa: ' + alt(i)} onClick={show(i)}>
            {/* la portada se carga como antes; las demás recién cuando se deslizan */}
            <img src={p.card} alt={alt(i)} loading="lazy" draggable={false} />
          </button>
        ))}
      </div>
      {n > 1 && <>
        <button type="button" className="pg-nav prev" aria-label="Foto anterior" onClick={() => go(-1)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg></button>
        <button type="button" className="pg-nav next" aria-label="Foto siguiente" onClick={() => go(1)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg></button>
        <span className="pg-count" aria-live="polite">{idx + 1} / {n}</span>
      </>}
      {open && <Lightbox title={title} photos={photos} alt={alt} start={open.start} opener={open.opener} onClose={() => setOpen(null)} />}
    </div>
  )
}
