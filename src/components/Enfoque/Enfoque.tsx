import { pasos, soluciones } from '../../data/enfoque'
import styles from './Enfoque.module.css'

export default function Enfoque() {
  return (
    <section className="seccion" id="enfoque" aria-labelledby="enfoque-titulo">
      <h2 id="enfoque-titulo">Cómo trabajo</h2>
      <p className={styles.intro}>
        Cada negocio es distinto, así que no vendo paquetes cerrados. Parto de tu caso, elijo
        las herramientas que de verdad encajan y te explico cada decisión.
      </p>

      <ol className={styles.pasos}>
        {pasos.map((paso, i) => (
          <li key={paso.titulo} className={styles.paso}>
            <span className={styles.numero} aria-hidden="true">
              {String(i + 1).padStart(2, '0')}
            </span>
            <h3>{paso.titulo}</h3>
            <p>{paso.texto}</p>
          </li>
        ))}
      </ol>

      <h3 className={styles.subtitulo}>Soluciones personalizadas para tu negocio</h3>
      <ul className={styles.soluciones}>
        {soluciones.map((s) => (
          <li key={s.titulo} className={styles.solucion}>
            <h4>{s.titulo}</h4>
            <p>{s.texto}</p>
            <span className={styles.techs}>{s.techs}</span>
          </li>
        ))}
      </ul>

      <a className="btn" href="#contacto">
        Cuéntame tu caso <span aria-hidden="true">→</span>
      </a>
    </section>
  )
}
