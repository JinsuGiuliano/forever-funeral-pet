import { useEffect, useId, useRef, useState, type KeyboardEvent, type MouseEvent, type TouchEvent } from 'react'
import { createPortal } from 'react-dom'
import type { GalleryPhoto } from '../lib/gallery'

interface LightboxProps {
  title: string
  photos: GalleryPhoto[]
  alt: (i: number) => string
  start: number
  opener: HTMLElement
  onClose: () => void
  zoom?: boolean /* permite ampliar la foto (botón "Ampliar" o tocándola) y recorrerla deslizando, p. ej. el certificado */
}

/* Visor a pantalla completa de UNA galería (solo recorre las fotos de esa tarjeta).
   <dialog> nativo con showModal(): el resto de la página queda inactivo mientras está abierto. */
export default function Lightbox({ title, photos, alt, start, opener, onClose, zoom: canZoom = false }: LightboxProps) {
  const [i, setI] = useState(start)
  const [zoomW, setZoomW] = useState(0) /* ancho de la foto ampliada en px; 0 = ajustada a la pantalla */
  const stage = useRef<HTMLDivElement>(null)
  const img = useRef<HTMLImageElement>(null)
  const focus = useRef({ x: .5, y: .5 })
  const dlg = useRef<HTMLDialogElement>(null)
  const strip = useRef<HTMLDivElement>(null)
  const touch = useRef<{ x: number; y: number } | null>(null)
  const titleId = useId()
  const n = photos.length
  const go = (d: number) => { setZoomW(0); setI(v => (v + d + n) % n) }

  /* abrir: bloquear el scroll de la página y recordar la posición; al cerrar: restaurarla y devolver el foco */
  useEffect(() => {
    const d = dlg.current
    if (!d) return
    const y = window.scrollY
    const b = document.body.style
    const prev = { position: b.position, top: b.top, left: b.left, right: b.right, width: b.width }
    Object.assign(b, { position: 'fixed', top: -y + 'px', left: '0', right: '0', width: '100%' })
    if (!d.open) d.showModal()
    return () => {
      if (d.open) d.close()
      Object.assign(b, prev)
      window.scrollTo({ top: y, left: 0, behavior: 'instant' })
      opener.focus({ preventScroll: true })
    }
  }, [opener])

  /* precargar las fotos vecinas y mantener visible la miniatura actual */
  useEffect(() => {
    if (n < 2) return
    for (const k of [i - 1, i + 1]) new Image().src = photos[(k + n) % n].full
    const s = strip.current, t = s?.children[i] as HTMLElement | undefined
    if (s && t) s.scrollTo({ left: t.offsetLeft - (s.clientWidth - t.offsetWidth) / 2, behavior: 'smooth' })
  }, [i, n, photos])

  /* al ampliar, centrar la vista en el punto tocado */
  useEffect(() => {
    const s = stage.current
    if (!zoomW || !s) return
    const f = focus.current
    s.scrollTo({ left: f.x * s.scrollWidth - s.clientWidth / 2, top: f.y * s.scrollHeight - s.clientHeight / 2 })
  }, [zoomW])
  const toggleZoom = (fx = .5, fy = .5) => {
    const im = img.current
    if (zoomW || !im) { setZoomW(0); return }
    focus.current = { x: fx, y: fy }
    setZoomW(Math.round(Math.min(im.naturalWidth, Math.max(1400, im.clientWidth * 1.8))))
  }
  const onImgClick = (e: MouseEvent<HTMLImageElement>) => {
    if (!canZoom) return
    const r = e.currentTarget.getBoundingClientRect()
    toggleZoom((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height)
  }

  const onKeyDown = (e: KeyboardEvent<HTMLDialogElement>) => {
    if (n > 1 && e.key === 'ArrowLeft') { e.preventDefault(); go(-1) }
    else if (n > 1 && e.key === 'ArrowRight') { e.preventDefault(); go(1) }
    else if (e.key === 'Tab') { /* el foco no sale del visor */
      const f = [...e.currentTarget.querySelectorAll<HTMLElement>('button')]
      const first = f[0], last = f[f.length - 1]
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
    }
  }
  /* tocar el fondo (fuera de la foto) cierra */
  const onBackdrop = (e: MouseEvent<HTMLElement>) => { if (e.target === e.currentTarget) dlg.current?.close() }
  const onTouchStart = (e: TouchEvent) => { const t = e.touches[0]; touch.current = { x: t.clientX, y: t.clientY } }
  const onTouchEnd = (e: TouchEvent) => {
    const s = touch.current, t = e.changedTouches[0]
    touch.current = null
    if (!s || n < 2 || zoomW) return
    const dx = t.clientX - s.x, dy = t.clientY - s.y
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) go(dx < 0 ? 1 : -1)
  }

  return createPortal(
    /* Esc (o el botón Cerrar) cierra el <dialog>; su evento "close" avisa a la galería */
    <dialog ref={dlg} className="lb" aria-labelledby={titleId} aria-modal="true" onClose={() => { if (!dlg.current?.open) onClose() }} onKeyDown={onKeyDown} onClick={onBackdrop}>
      <div className="lb-top" onClick={onBackdrop}>
        <button type="button" className="lb-x" aria-label="Cerrar" onClick={() => dlg.current?.close()}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg></button>
        {canZoom && <button type="button" className="lb-zoom" aria-pressed={zoomW > 0} onClick={() => toggleZoom()}>{zoomW ? 'Reducir' : 'Ampliar'}</button>}
        <p className="lb-cap"><span id={titleId}>{title}</span>{n > 1 && <span className="lb-n">{i + 1} / {n}</span>}</p>
      </div>
      <div ref={stage} className={'lb-stage' + (canZoom ? ' zm' : '') + (zoomW ? ' z' : '')} onClick={onBackdrop} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        <img ref={img} key={i} src={photos[i].full} alt={alt(i)} onClick={onImgClick} style={zoomW ? { width: zoomW } : undefined} />
        {n > 1 && !zoomW && <>
          <button type="button" className="lb-nav prev" aria-label="Foto anterior" onClick={() => go(-1)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg></button>
          <button type="button" className="lb-nav next" aria-label="Foto siguiente" onClick={() => go(1)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg></button>
        </>}
      </div>
      {n > 1 && <div className="lb-thumbs" ref={strip} onClick={onBackdrop}>
        {photos.map((p, k) => (
          <button key={p.thumb + k} type="button" className={k === i ? 'on' : undefined} aria-label={`Ver foto ${k + 1} de ${n}`} aria-current={k === i ? 'true' : undefined} onClick={() => { setZoomW(0); setI(k) }}>
            <img src={p.thumb} alt="" loading="lazy" />
          </button>
        ))}
      </div>}
    </dialog>,
    document.body,
  )
}
