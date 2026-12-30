import { CFG } from '../data/config'
import Icon from './Icon'
import PhotoSlot from './PhotoSlot'
import RequestForm from './RequestForm'

export default function Contact() {
  return (
    <section id="contacto"><div className="wrap">
      <p className="kicker">Contacto</p>
      <h2>NUESTRAS SEDES</h2>
      <div className="sedes" id="sedes">
        {CFG.sedes.map(s => (
          <div key={s.n} className="sede">
            <PhotoSlot photo={s.img} label={'Foto de la ' + s.n} alt={s.n} style={{ borderRadius: 0, borderWidth: '0 0 2px' }} />
            <div className="b">
              <h3>{s.n.toUpperCase()}</h3>
              <p style={{ margin: 0, color: 'var(--ink2)' }}>{`${s.d} Aquí se realizan:`}</p>
              <ul>{s.l.map(x => <li key={x}>{x}</li>)}</ul>
              {s.addr && <div className="ln"><Icon name="pin" /><span>{s.addr}</span></div>}
              <div className="ln"><Icon name="phone" /><span>{s.tel || CFG.phone}</span></div>
              <div className="ln"><Icon name="mail" /><span>{CFG.mail || '[Correo por completar]'}</span></div>
              {s.maps && <p style={{ margin: '14px 0 0' }}><a className="btn o" href={s.maps} target="_blank" rel="noopener">Cómo llegar</a></p>}
            </div>
          </div>
        ))}
      </div>

      <h2 style={{ marginTop: 60 }} id="solicitar">SOLICITÁ UN SERVICIO</h2>
      <p className="lead">Completá tus datos y te respondemos por WhatsApp. Si preferís, también podés enviarlo por correo.</p>
      <RequestForm />
    </div></section>
  )
}
