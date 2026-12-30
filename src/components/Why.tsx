import Icon from './Icon'

const REASONS = [
  ['heart', 'ATENCIÓN PROFESIONAL', 'Atención humana y empática las 24 horas.'],
  ['home', 'ESPACIOS PRIVADOS', 'Salas cálidas para compartir un último momento de paz en intimidad familiar.'],
  ['shield', 'CREMACIÓN INDIVIDUAL', 'Garantizada, con certificado oficial.'],
  ['urn', 'URNAS Y COFRES', 'Modelos para cada estilo y necesidad.'],
  ['gift', 'RECUERDOS', 'Placas, dijes, huellitas y recuerdos personalizados.'],
]

export default function Why() {
  return (
    <section id="porque"><div className="wrap center">
      <p className="kicker">¿Por qué despedir a una mascota?</p>
      <h2>PORQUE NO ERA UNA MASCOTA, ERA FAMILIA</h2>
      <p className="lead">Su amor incondicional merece una despedida a la altura de su lealtad. Un ritual de despedida ayuda a sanar el corazón de la familia, y honrar su memoria es el último gran acto de amor.</p>
      <div className="why" style={{ textAlign: 'left' }}>
        {REASONS.map(([ic, t, p]) => <div key={t}><div className="ic"><Icon name={ic} /></div><h3>{t}</h3><p>{p}</p></div>)}
      </div>
    </div></section>
  )
}
