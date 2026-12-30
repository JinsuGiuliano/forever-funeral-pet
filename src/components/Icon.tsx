import { I } from '../data/icons'

interface IconProps {
  name: string
  className?: string
}

export default function Icon({ name, className = 'i' }: IconProps) {
  return <svg className={className} viewBox="0 0 24 24" aria-hidden="true" dangerouslySetInnerHTML={{ __html: I[name] || I.check }} />
}
