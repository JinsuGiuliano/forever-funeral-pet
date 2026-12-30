import type { CSSProperties } from 'react'
import { CFG } from '../data/config'
import { icFor } from '../data/icons'
import { COMPARISON_ROWS, S } from '../data/services'
import { gs, promoOn } from '../lib/utils'
import Icon from './Icon'
import ServiceHeaderRow from './ServiceHeaderRow'
import ServiceSymbol from './ServiceSymbol'
import WaLink from './WaLink'

const cell = (v: number | string) => v === 1 ? <span className="y">✓</span> : v === 0 ? <span className="n">—</span> : v

export default function Services() {
  return (
    <section className="alt" id="servicios"><div className="wrap">
      <h2>NUESTROS SERVICIOS <span style={{ color: 'var(--cu2)', fontWeight: 700 }}>(Urgencias)</span></h2>
      <p className="lead">Diferentes alternativas para brindar una despedida digna y respetuosa.</p>
      <div id="promoMsg" style={{ marginTop: 10 }}>{promoOn && <span className="badge">{`PROMOCIÓN: ${CFG.promoLabel}`}</span>}</div>
      <div className="grid4" id="cards">
        {S.map(s => (
          <article key={s.id} className="card" style={{ '--sc': s.c } as CSSProperties}>
            <div className="top"><ServiceSymbol service={s} /><h3>{s.n}</h3></div>
            <div className="b">
              {promoOn ? <><span className="badge">30% OFF</span><div className="old">{gs(s.list)}</div><div className="price">{gs(s.promo)}</div></> : <div className="price">{gs(s.list)}</div>}
              <details className="vd"><summary>VER DETALLE</summary><ul className="items">{s.items.map(i => <li key={i}><Icon name={icFor(i)} /><span>{i}</span></li>)}</ul></details>
            </div>
          </article>
        ))}
      </div>

      <h2 style={{ marginTop: 64, marginBottom: '.2em' }} id="comparar">COMPARA NUESTROS SERVICIOS</h2>
      <p className="lead" style={{ margin: 0 }}>(O contactanos al <WaLink text="Hola, quiero más información sobre los servicios de Forever Funeral Pet." style={{ color: 'var(--cu2)', fontWeight: 800 }}>0994 781200</WaLink> para más información)</p>
      <div className="scroll"><table id="cmp"><tbody>
        <ServiceHeaderRow first="Beneficio" services={S} />
        {COMPARISON_ROWS.map(r => <tr key={r[0]}><td>{r[0]}</td>{r[1].map((v, i) => <td key={i}>{cell(v)}</td>)}</tr>)}
        <tr className="tot"><td>Valor de lista</td>{S.map(s => <td key={s.id}>{promoOn ? <s>{gs(s.list)}</s> : gs(s.list)}</td>)}</tr>
        {promoOn && <tr className="tot"><td>Precio promoción (30% OFF)</td>{S.map(s => <td key={s.id} style={{ color: s.c }}>{gs(s.promo)}</td>)}</tr>}
      </tbody></table></div>
    </div></section>
  )
}
