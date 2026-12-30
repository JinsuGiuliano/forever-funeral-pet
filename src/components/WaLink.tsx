import type { AnchorHTMLAttributes } from 'react'
import { wa } from '../lib/utils'

interface WaLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  text?: string
}

export default function WaLink({ text, children, ...props }: WaLinkProps) {
  return <a {...props} href={wa(text || 'Hola, quisiera recibir información sobre los servicios de Forever Funeral Pet.')} target="_blank" rel="noopener">{children}</a>
}
