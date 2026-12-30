import { FAQS } from '../data/faqs'

export default function Faq() {
  return (
    <section className="alt" id="faq"><div className="wrap" style={{ maxWidth: 840 }}>
      <p className="kicker">Preguntas frecuentes</p>
      <h2>RESOLVEMOS TUS DUDAS</h2>
      <div id="faqs" style={{ display: 'grid', gap: 10, marginTop: 24 }}>
        {FAQS.map(f => <details key={f[0]} className="d"><summary>{f[0]}</summary><div className="in">{f[1]}</div></details>)}
      </div>
    </div></section>
  )
}
