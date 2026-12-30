import { CFG } from '../data/config'
import Icon from './Icon'
import PhotoSlot from './PhotoSlot'
import WaLink from './WaLink'

const CHIPS = [['vet', 'Veterinarias'], ['users', 'Asociaciones'], ['store', 'Petshops'], ['brief', 'Empresas'], ['gov', 'Entidades públicas']]

export default function Allies() {
  return (
    <section className="alt" id="aliados"><div className="wrap">
      <div className={CFG.img.aliados ? 'split' : undefined}>{/* sin foto: el texto ocupa todo el ancho */}
        <div>
          <p className="kicker">Aliados</p>
          <h2>TRABAJAMOS JUNTO A QUIENES CUIDAN A LAS MASCOTAS</h2>
          <p className="lead">Articulamos con veterinarias, asociaciones, petshops, empresas y entidades públicas para que cada familia reciba la mejor atención en el momento de la despedida.</p>
          <div className="chips">{CHIPS.map(([ic, t]) => <div key={t}><span><Icon name={ic} /></span>{t}</div>)}</div>
          <p style={{ marginTop: 24 }}><WaLink className="btn o" text="Hola, quiero información para ser aliado de Forever Funeral Pet.">Quiero ser aliado</WaLink></p>
        </div>
        <PhotoSlot photo="aliados" label="Foto de veterinarios / aliados" />
      </div>
    </div></section>
  )
}
