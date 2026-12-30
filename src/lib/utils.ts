import { CFG } from '../data/config'

export const gs = (n: number) => 'Gs. ' + n.toLocaleString('es-PY')
export const wa = (t?: string) => 'https://wa.me/' + CFG.wa + (t ? '?text=' + encodeURIComponent(t) : '')
export const promoOn = new Date() <= new Date(CFG.promoUntil + 'T23:59:59')
