import type { CSSProperties } from 'react'
import { CFG } from '../data/config'
import { SOC } from '../data/icons'

export default function SocialLinks({ style }: { style?: CSSProperties }) {
  return (
    <div className="soc" style={style}>
      {Object.keys(CFG.social).map(k => {
        const url = CFG.social[k]
        return <a key={k} title={k} aria-label={k} href={url || '#contacto'} target={url ? '_blank' : undefined} rel={url ? 'noopener' : undefined} dangerouslySetInnerHTML={{ __html: SOC[k] }} />
      })}
    </div>
  )
}
