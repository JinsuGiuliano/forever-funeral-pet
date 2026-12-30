import { useState } from 'react'
import logo from '../assets/logo.png'
import SocialLinks from './SocialLinks'
import WaLink from './WaLink'

export default function Header() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <header>
      <div className="wrap bar">
        <a className="logo" href="#inicio" aria-label="Forever Funeral Pet"><img src={logo} alt="Forever Funeral Pet" /></a>
        <SocialLinks />
        <div className="hbtn"><WaLink className="btn o" text="Hola, quiero solicitar un servicio de Forever Funeral Pet.">Solicitar servicio</WaLink><WaLink className="btn wa">WhatsApp</WaLink></div>
        <button id="mb" aria-label="Abrir menú" aria-expanded={open} onClick={() => setOpen(!open)}>☰</button>
      </div>
      <div className="wrap" style={{ position: 'relative' }}>
        <nav id="nav" className={open ? 'open' : undefined} aria-label="Principal">
          <a href="#inicio" onClick={close}>Inicio</a><a href="#nosotros" onClick={close}>Nosotros</a><a href="#servicios" onClick={close}>Nuestros servicios</a><a href="#preventivos" onClick={close}>Planes preventivos</a><a href="#recuerdos" onClick={close}>Recuerdos</a><a href="#aliados" onClick={close}>Aliados</a><a href="#duelo" onClick={close}>Duelo</a><a href="#faq" onClick={close}>Preguntas frecuentes</a><a href="#contacto" onClick={close}>Contacto</a>
        </nav>
      </div>
    </header>
  )
}
