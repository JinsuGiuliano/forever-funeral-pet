import type { CSSProperties } from 'react'
import Icon from './Icon'
import { CFG } from '../data/config'
import PhotoSlot from './PhotoSlot'

const PILLARS = [
  { lt: 'A', c: '#bc9172', ic: 'truck', t: 'LOGÍSTICA Y CUIDADO', p: 'Retiramos a tu mascota de tu domicilio o de la veterinaria, las 24 horas, con total respeto y trazabilidad.' },
  { lt: 'B', c: '#6f9a7d', ic: 'home', t: 'DESPEDIDA DIGNA', p: 'Salas privadas en Asunción (Barrio Jara) y en Luque (Barrio Campo Grande), preparadas para que la despedida no sea en una fría camilla de veterinaria, sino en un ambiente cálido, íntimo y tranquilo. Ahí hermoseamos a tu compañero para presentarlo bonito para el último adiós.' },
  { lt: 'C', c: '#d08a5a', ic: 'urn', t: 'CREMACIÓN Y RECUERDO', p: 'Cremación individual y responsable en nuestra sede habilitada de Luque. Te entregamos sus cenizas en una urna o cofre, con certificado y algunos recuerdos.' },
  { lt: 'D', c: '#5f86a8', ic: 'chat', t: 'ACOMPAÑAMIENTO', p: 'No te dejamos solo después. Nuestra Unidad de Duelo cuenta con profesionales que te acompañan, porque sabemos que el dolor es real y necesita ser acompañado.' },
]

export default function About() {
  return (
    <section id="nosotros"><div className="wrap">
      <div className={CFG.img.equipo ? 'split' : undefined}>{/* sin foto: el texto ocupa todo el ancho */}
        <div>
          <p className="kicker">Nosotros</p>
          <h2>NO ES "SOLO UN ANIMAL", ES FAMILIA</h2>
          <p className="lead">En Forever somos el primer servicio integral de despedida para mascotas del país. Acompañamos a cada familia desde el primer llamado hasta mucho después de la despedida.</p>
        </div>
        <PhotoSlot photo="equipo" label="Foto del equipo Forever con mascotas" />
      </div>
      <div className="pill4">
        {PILLARS.map(x => (
          <div key={x.lt} className="pc" style={{ '--ic': x.c } as CSSProperties}><span className="lt">{x.lt}</span><div className="ic"><Icon name={x.ic} /></div><h3>{x.t}</h3><p>{x.p}</p></div>
        ))}
      </div>
      <div className="policy">En Forever brindamos un servicio de despedida digna y respetuosa, en instalaciones preparadas para la contención emocional de la familia, realizando únicamente el hermoseo de la mascota para su presentación. No realizamos velatorios ni procedimientos invasivos en nuestra sede de Asunción. En la sede de Luque tenemos nuestro crematorio e instalaciones para despedida. Si bien nos inclinamos por la cremación, cumplimos con el deseo de los tutores si desean que traslademos a su mascota para inhumarla. Todos los servicios se realizan según nuestros procedimientos y políticas.</div>
    </div></section>
  )
}
