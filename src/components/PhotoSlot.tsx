import { useState, type CSSProperties } from 'react'
import { CFG, type PhotoKey } from '../data/config'
import Lightbox from './Lightbox'

interface PhotoSlotProps {
  photo: PhotoKey
  label: string
  alt?: string
  style?: CSSProperties
}

/* Si la foto no está cargada en CFG.img no se muestra nada (ni recuadro). Al cargarla y recompilar, aparece sola.
   Si además tiene versión grande en CFG.imgFull, tocarla la abre en pantalla completa. */
export default function PhotoSlot({ photo, label, alt = label, style }: PhotoSlotProps) {
  const [opener, setOpener] = useState<HTMLElement | null>(null)
  const url = CFG.img[photo]
  if (!url) return null
  const full = CFG.imgFull[photo]
  if (!full) return <div className="ph has" style={style}><img src={url} alt={alt} loading="lazy" /></div>
  return (
    <div className="ph has" style={style}>
      <button type="button" className="ph-zoom" aria-label={'Ver en pantalla completa: ' + alt} onClick={e => setOpener(e.currentTarget)}>
        <img src={url} alt={alt} loading="lazy" />
      </button>
      {opener && <Lightbox title={label} photos={[{ card: url, full, thumb: url }]} alt={() => alt} start={0} opener={opener} onClose={() => setOpener(null)} zoom />}
    </div>
  )
}
