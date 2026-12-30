import { Fragment } from 'react'
import logo from '../assets/logo.png'
import { CFG } from '../data/config'
import SocialLinks from './SocialLinks'

export default function Footer() {
  return (
    <footer><div className="wrap">
      <div className="g">
        <div><a className="logo" href="#inicio" aria-label="Forever Funeral Pet"><img src={logo} alt="Forever Funeral Pet" /></a><p>Primer servicio de despedida digna y cremación de mascotas en Paraguay.</p></div>
        <div><a href="#nosotros">Nosotros</a><a href="#servicios">Nuestros servicios</a><a href="#preventivos">Planes preventivos</a><a href="#recuerdos">Recuerdos</a><a href="#aliados">Aliados</a><a href="#duelo">Duelo</a><a href="#faq">Preguntas frecuentes</a></div>
        <div>
          WhatsApp: <span>{CFG.phone}</span><br />Correo: <span>{CFG.mail ? <a href={`mailto:${CFG.mail}`} style={{ display: 'inline' }}>{CFG.mail}</a> : '[Por completar]'}</span><br />
          <span id="fsedes">{CFG.sedes.map((s, i) => (
            <Fragment key={s.n}>
              {i > 0 && <br />}
              {s.maps ? <a href={s.maps} target="_blank" rel="noopener" style={{ display: 'inline', textDecoration: 'underline' }}>{s.n}</a> : s.n}
            </Fragment>
          ))}</span>
          <SocialLinks style={{ marginTop: 10 }} />
        </div>
        <div><a href="#privacidad">Política de privacidad</a><a href="#terminos">Términos y condiciones</a></div>
      </div>
      <p style={{ marginTop: 28, borderTop: '1px solid #5b6b7b', paddingTop: 16 }}>© 2026 Forever Funeral Pet. Todos los derechos reservados.</p>
    </div></footer>
  )
}
