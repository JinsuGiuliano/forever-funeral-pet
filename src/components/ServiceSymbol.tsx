import type { Service } from '../data/services'
import Icon from './Icon'

export default function ServiceSymbol({ service }: { service: Service }) {
  if (service.img) return <div className="sym img"><img src={service.img} alt={`Símbolo ${service.n}`} /></div>
  return <div className="sym"><Icon name={service.ic} /></div>
}
