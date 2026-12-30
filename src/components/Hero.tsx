import hero from '../assets/hero.jpg'

export default function Hero() {
  return (
    <section className="hero" id="inicio"><div className="wrap">
      <div>
        <p className="kicker">Forever Funeral Pet · Paraguay</p>
        <h1>PRIMER SERVICIO DE <span>DESPEDIDA DIGNA</span> Y CREMACIÓN DE MASCOTAS EN PARAGUAY</h1>
        <p>En <b>FOREVER</b> Funeral Pet brindamos un servicio de despedida digna, respetuosa y amorosa para mascotas que partieron. Nos encargamos de todo con respeto: retiramos a tu compañero de donde esté, lo preparamos con mucho amor y te brindamos un espacio privado y tranquilo para que puedas darle el último adiós, incluyendo la entrega de sus cenizas y algunos recuerdos. Y te acompañamos también después, con nuestra Unidad de Apoyo al Duelo.</p>
        <div className="cta"><a className="btn d" href="#servicios">Urgencias</a><a className="btn o" href="#preventivos">Prevención</a></div>
      </div>
      <div className="photo"><img src={hero} alt="Mascotas de distintas especies: guacamayo, perro y periquito" /></div>
    </div></section>
  )
}
