import { CFG, type GalleryKey } from '../data/config'

export interface GalleryPhoto { card: string; full: string; thumb: string }

/* Todas las fotos de src/assets/fotos/<tarjeta>/ ; cada galería toma las que nombra CFG.gal.
   no-inline: las miniaturas chicas se sirven como archivo y no se meten dentro del JS */
const FILES = import.meta.glob<string>('../assets/fotos/*/*.jpg', { eager: true, query: '?url&no-inline', import: 'default' })

const isUrl = (s: string) => /^(https?:)?\/\/|^\/|^data:/.test(s)

export function galleryPhotos(key: GalleryKey): GalleryPhoto[] {
  return CFG.gal[key].flatMap(entry => {
    const name = entry.trim().replace(/\.jpg$/i, '')
    if (!name) return []
    if (isUrl(name)) return [{ card: entry, full: entry, thumb: entry }]
    const file = (suffix: string) => FILES[`../assets/fotos/${key}/${name}${suffix}.jpg`]
    const card = file('')
    if (!card) {
      console.warn(`Galería "${key}": no se encontró la foto ${name}.jpg`)
      return []
    }
    return [{ card, full: file('.full') || card, thumb: file('.thumb') || card }]
  })
}
