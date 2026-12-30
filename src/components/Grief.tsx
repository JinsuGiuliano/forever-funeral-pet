import { CFG } from '../data/config'
import PhotoSlot from './PhotoSlot'
import WaLink from './WaLink'

export default function Grief() {
  return (
    <section id="duelo"><div className="wrap">
      <div className={CFG.img.duelo ? 'split' : undefined}>{/* sin foto: el texto ocupa todo el ancho */}
        <PhotoSlot photo="duelo" label="Foto de profesional acompañando a una familia" />
        <div>
          <p className="kicker">UDD · Unidad de Duelo</p>
          <h2>TE ACOMPAÑAMOS TAMBIÉN DESPUÉS</h2>
          <p className="lead">Contamos con profesionales capacitados para orientar a los tutores y familias con consultas personalizadas y grupales.</p>
          <p className="policy" style={{ marginTop: 14 }}>Nuestros servicios <b>Forever Lujo</b> y <b>Forever Superior</b> ya incluyen una primera atención individual.</p>
          <p style={{ marginTop: 20 }}><WaLink className="btn wa" text="Hola, quiero consultar por la Unidad de Duelo de Forever Funeral Pet.">Consultar Unidad de Duelo</WaLink></p>
        </div>
      </div>
    </div></section>
  )
}
