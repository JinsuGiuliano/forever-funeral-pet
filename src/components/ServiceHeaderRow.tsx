import type { CSSProperties } from 'react'
import type { Service } from '../data/services'
import ServiceSymbol from './ServiceSymbol'

export default function ServiceHeaderRow({ first, services }: { first: string; services: Service[] }) {
  return (
    <tr>
      <th>{first}</th>
      {services.map(s => <th key={s.id} style={{ '--sc': s.c } as CSSProperties}><ServiceSymbol service={s} /><span className="nm">{s.n}</span></th>)}
    </tr>
  )
}
