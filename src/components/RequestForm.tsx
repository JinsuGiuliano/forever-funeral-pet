import { useRef, useState, type FormEvent } from 'react'
import { CFG } from '../data/config'
import { wa } from '../lib/utils'

type FormValues = Record<'nombre' | 'tel' | 'ciudad' | 'tipo' | 'mascota' | 'servicio' | 'lugar' | 'msg' | 'web', string>

function msg(d: FormValues) {
  return `Hola, quiero solicitar un servicio de Forever Funeral Pet.\nNombre: ${d.nombre}\nWhatsApp: ${d.tel}\nCiudad: ${d.ciudad}\nMascota: ${d.tipo} ${d.mascota ? '(' + d.mascota + ')' : ''}\nServicio: ${d.servicio}\nUbicación de la mascota: ${d.lugar}\nMensaje: ${d.msg}`
}

/* ===== formulario: WhatsApp (principal) o correo ===== */
export default function RequestForm() {
  const form = useRef<HTMLFormElement>(null)
  const [status, setStatus] = useState('')

  const data = () => Object.fromEntries(new FormData(form.current!)) as FormValues
  const ok = (d: FormValues) => {
    if (d.web) return false
    if (!d.nombre.trim() || !d.tel.trim()) {
      setStatus('Completá tu nombre y tu número de WhatsApp.')
      return false
    }
    return true
  }

  const sendWhatsApp = (e: FormEvent) => {
    e.preventDefault()
    const d = data()
    if (ok(d)) {
      window.open(wa(msg(d)), '_blank', 'noopener')
      setStatus('Abrimos WhatsApp con tus datos.')
    }
  }

  const sendMail = () => {
    const d = data()
    if (!ok(d)) return
    if (CFG.mail) {
      window.location.href = `mailto:${CFG.mail}?subject=${encodeURIComponent('Solicitud de servicio – ' + d.servicio)}&body=${encodeURIComponent(msg(d))}`
      setStatus('Se abrió tu correo para enviar la solicitud.')
    } else {
      setStatus('El correo todavía no está disponible. Por favor, enviá tu solicitud por WhatsApp.')
    }
  }

  return (
    <form id="frm" ref={form} noValidate onSubmit={sendWhatsApp}>
      <label>Nombre y apellido<input name="nombre" required autoComplete="name" /></label>
      <label>Número de WhatsApp<input name="tel" type="tel" required autoComplete="tel" /></label>
      <label>Ciudad<input name="ciudad" /></label>
      <label>Tipo de mascota<input name="tipo" placeholder="Perro, gato, ave, conejo, tortuga…" /></label>
      <label>Nombre de la mascota<input name="mascota" /></label>
      <label>Servicio de interés<select name="servicio" defaultValue="Necesito orientación"><option>Forever Lujo</option><option>Forever Superior</option><option>Forever Especial</option><option>Retiro Esencial</option><option>Planes preventivos</option><option>Necesito orientación</option></select></label>
      <label className="f">Lugar donde se encuentra la mascota<input name="lugar" /></label>
      <label className="f">Mensaje adicional<textarea name="msg" rows={3}></textarea></label>
      <input className="hp" name="web" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="f cta" style={{ margin: 0 }}><button className="btn wa" type="submit">Enviar por WhatsApp</button><button className="btn o" type="button" id="sendmail" onClick={sendMail}>Enviar por correo</button></div>
      <p className="note f" id="fmsg" role="status">{status}</p>
    </form>
  )
}
