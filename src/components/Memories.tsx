import Icon from './Icon'
import Gallery from './Gallery'
import WaLink from './WaLink'

const TAGS = [['leaf', 'Plantita'], ['paw', 'Huellita'], ['drop', 'Pelito'], ['collar', 'Collares'], ['frame', 'Cuadros']]

export default function Memories() {
  return (
    <section className="alt" id="recuerdos"><div className="wrap">
      <p className="kicker">Recuerdos y adicionales</p>
      <h2>PARA MANTENER VIVA SU ESENCIA</h2>
      <div className="gal">
        <div className="gi"><Gallery photos="urnas" title="URNAS Y COFRES" label="Fotos de urnas y cofres" /><h3><span><Icon name="urn" /></span>URNAS Y COFRES</h3><p>Modelos adaptados a cada estilo y necesidad para resguardar sus restos con la máxima dignidad.</p></div>
        <div className="gi"><Gallery photos="recuerdos" title="RECUERDOS" label="Fotos de recuerdos" /><h3><span><Icon name="gift" /></span>RECUERDOS</h3><p>Detalles para tener siempre cerca.</p><div className="tags">{TAGS.map(([ic, t]) => <span key={t}><i><Icon name={ic} /></i>{t}</span>)}</div></div>
        <div className="gi"><Gallery photos="personalizada" title="RECUERDOS PERSONALIZADOS" label="Foto de urna personalizada" /><h3><span><Icon name="star" /></span>RECUERDOS PERSONALIZADOS</h3><p>Urnas con la foto y el nombre de tu compañero, hechas especialmente para tu familia.</p></div>
        <div className="gi"><Gallery photos="camioneta" title="RETIRO FUERA DE COBERTURA 24 HS" label="Foto de la camioneta Forever" /><h3><span><Icon name="truck" /></span>RETIRO FUERA DE COBERTURA 24 HS</h3><p>Llegamos también fuera de la zona de cobertura de tu plan, las 24 horas. Consultá el costo adicional.</p></div>
      </div>
      <p style={{ marginTop: 28 }}><WaLink className="btn wa" text="Hola, quiero consultar por urnas, cofres y recuerdos de Forever Funeral Pet.">Consultar recuerdos</WaLink></p>
    </div></section>
  )
}
