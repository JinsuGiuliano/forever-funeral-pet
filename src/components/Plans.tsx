import { CFG } from '../data/config'
import { CHECKS, PLAN_SERVICES } from '../data/services'
import { gs, wa } from '../lib/utils'
import Icon from './Icon'
import PhotoSlot from './PhotoSlot'
import ServiceHeaderRow from './ServiceHeaderRow'
import WaLink from './WaLink'

const INSTALLMENTS = [12, 24, 36, 48]

export default function Plans() {
  const certs = [CFG.img.cert1, CFG.img.cert2].filter(Boolean).length
  return (
    <section id="preventivos"><div className="wrap">
      <div className="prevhead">
        <div>
          <p className="kicker">Certificados preventivos innominados</p>
          <h2>PLANES PREVENTIVOS</h2>
          <div className="from" id="desde">{CFG.desde}</div>
          <p className="lead" style={{ marginTop: 16 }}>Asegurá hoy una despedida digna para tu compañero, en cómodas cuotas mensuales.</p>
        </div>
        <ul className="checks" id="checks">{CHECKS.map(c => <li key={c}><Icon name="check" />{c}</li>)}</ul>
      </div>
      <div className="scroll"><table id="prev"><tbody>
        <ServiceHeaderRow first="Cuotas mensuales" services={PLAN_SERVICES} />
        {[3, 2, 1, 0].map((k, r) => (
          <tr key={k}>
            <td>{`${INSTALLMENTS[k]} cuotas`}</td>
            {PLAN_SERVICES.map((s, c) => {
              const cuota = s.cuotas[k]
              return <td key={s.id}>{cuota ? (r === 0 && c === 0 ? <span className="hi">{gs(cuota)}</span> : gs(cuota)) : <span className="n">No disponible</span>}</td>
            })}
          </tr>
        ))}
      </tbody></table></div>
      <div className="cta"><a className="btn d" id="contrato" href={CFG.contratoUrl || wa('Hola, quiero ver el contrato de los planes preventivos de Forever Funeral Pet.')} target="_blank" rel="noopener">Ver contrato</a><WaLink className="btn wa" text="Hola, quiero consultar por los planes preventivos de Forever Funeral Pet.">Consultar plan preventivo</WaLink></div>
      {certs > 0 && <>
        <h3 style={{ marginTop: 46 }}>CERTIFICADOS INNOMINADOS</h3>
        {/* con un solo certificado, "one" lo mantiene del mismo tamaño que cuando hay dos */}
        <div className={certs === 1 ? 'cert one' : 'cert'}>
          <PhotoSlot photo="cert1" label="Muestra de certificado preventivo" />
          <PhotoSlot photo="cert2" label="Muestra de certificado de cremación" />
        </div>
      </>}
    </div></section>
  )
}
