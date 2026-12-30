import symbolLujo from '../assets/symbol-lujo.png'
import symbolSuperior from '../assets/symbol-superior.png'
import symbolEspecial from '../assets/symbol-especial.png'
import symbolRetiro from '../assets/symbol-retiro.png'

export interface Service {
  id: string
  n: string
  c: string
  ic: string
  img: string
  list: number
  promo: number
  items: string[]
  cuotas: (number | null)[]
}

/* Servicios: color (c) y símbolo de cada uno. img = ícono oficial del diseño; ic = dibujito de respaldo */
export const S: Service[] = [
  { id: 'lujo', n: 'Forever Lujo', c: '#bc9172', ic: 'crown', img: symbolLujo, list: 4271000, promo: 2990000, items: ['Ceremonias de despedida y entrega de recuerdos en sala privada', 'Preparación especial', 'Lluvia de pétalos', 'Urna de categoría', 'Recordatorio de huella', 'Recordatorio de pelito', 'Cremación individual', 'Homenaje digital', 'Azafata y cafetería', 'Guarda en cenizario durante 180 días', 'Consulta profesional UDD', 'Retiro las 24 horas, hasta 50 km', 'Recordatorio Forever', 'Certificado de cremación'], cuotas: [249000, 142000, 106000, 89000] },
  { id: 'sup', n: 'Forever Superior', c: '#333d4a', ic: 'crown', img: symbolSuperior, list: 2843000, promo: 1990000, items: ['Ceremonias de despedida y entrega de recuerdos en sala', 'Preparación especial', 'Cofre superior', 'Cremación individual', 'Homenaje digital', 'Azafata y cafetería', 'Guarda en cenizario durante 120 días', 'Consulta profesional UDD', 'Retiro las 24 horas, hasta 30 km', 'Recordatorio Forever', 'Certificado de cremación'], cuotas: [166000, 95000, 71000, 59000] },
  { id: 'esp', n: 'Forever Especial', c: '#333d4a', ic: 'star', img: symbolEspecial, list: 1700000, promo: 1190000, items: ['Cremación individual', 'Cofre provisorio', 'Ceremonia de entrega', 'Guarda en cenizario durante 60 días', 'Retiro de 08:00 a 18:00 horas, hasta 30 km', 'Recordatorio Forever', 'Certificado de cremación'], cuotas: [99000, 57000, 43000, 36000] },
  { id: 'ret', n: 'Retiro Esencial', c: '#4a4a4a', ic: 'paw', img: symbolRetiro, list: 641500, promo: 449000, items: ['Retiro desde veterinaria en horario de atención', 'Recordatorio Forever', 'Certificado de cremación digital', 'Cremación colectiva', 'Sin ceremonia de despedida'], cuotas: [53000, 32000, null, null] },
]

export const CHECKS = ['Vigencia de uso: 30 días', 'Cobertura y condiciones según contrato', 'Canal de pago: SOLO DÉBITO AUTOMÁTICO']

/* ===== comparativo ===== 1 = incluido, 0 = no incluido, texto = se muestra tal cual */
export const COMPARISON_ROWS: [string, (number | string)[]][] = [
  ['Ceremonias de despedida y entrega', [1, 1, 0, 0]],
  ['Preparación especial', [1, 1, 0, 0]],
  ['Lluvia de pétalos', [1, 0, 0, 0]],
  ['Urna de categoría', [1, 0, 0, 0]],
  ['Recordatorio de huella', [1, 0, 0, 0]],
  ['Recordatorio de pelito', [1, 0, 0, 0]],
  ['Sala privada', [1, 0, 0, 0]],
  ['Sala', [0, 1, 0, 0]],
  ['Cremación individual', [1, 1, 1, 0]],
  ['Cremación colectiva', [0, 0, 0, 1]],
  ['Homenaje digital', [1, 1, 0, 0]],
  ['Azafata y cafetería', [1, 1, 0, 0]],
  ['Guarda en cenizario', ['180 días', '120 días', '60 días', 0]],
  ['Consulta profesional UDD', [1, 1, 0, 0]],
  ['Retiro', ['24 hs, hasta 50 km', '24 hs, hasta 30 km', '08 a 18 hs, hasta 30 km', 'En veterinarias, en horario']],
  ['Cofre', [0, 'Superior', 'Provisorio', 0]],
  ['Ceremonia de entrega', [1, 1, 1, 0]],
  ['Recordatorio Forever', [1, 1, 1, 1]],
  ['Certificado de cremación', [1, 1, 1, 'Digital']],
]

/* orden comercial: Especial, Superior, Lujo, Retiro Esencial — de 48 a 12 cuotas, para que Gs. 36.000 quede primero */
export const PLAN_SERVICES = ['esp', 'sup', 'lujo', 'ret'].map(id => S.find(s => s.id === id)!)
