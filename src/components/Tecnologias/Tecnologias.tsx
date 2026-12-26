import { areas, techs, type TechId } from '../../data/techs'
import { projects } from '../../data/projects'
import Capsula from '../Capsula/Capsula'
import Juego from './Juego'
import styles from './Tecnologias.module.css'

interface Props {
  tech: TechId | null
  onElegir: (id: TechId | null) => void
}

const contar = (id: TechId) => projects.filter((p) => p.techs.includes(id)).length

export default function Tecnologias({ tech, onElegir }: Props) {
  const pulsar = (id: TechId) => {
    if (tech === id) {
      onElegir(null)
      return
    }
    onElegir(id)
    const reducir = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    document.getElementById('proyectos')?.scrollIntoView({ behavior: reducir ? 'auto' : 'smooth' })
  }

  return (
    <section className="seccion" id="tecnologias">
      <h2>Tecnologías</h2>
      <p className={styles.ayuda}>Pulsa una tecnología para ver los proyectos que la usan.</p>
      <div className={styles.areas}>
        {areas.map((area) => (
          <div
            key={area.titulo}
            className={`${styles.area} ${area.foco ? styles.foco : ''} ${area.formacion ? styles.formacion : ''}`}
          >
            <h3 className={styles.titulo}>
              {area.titulo}
              {area.foco && <span className={styles.etiqueta}>Foco</span>}
            </h3>
            <ul className={styles.stack}>
              {area.techs.map((id) => {
                const n = contar(id)
                return (
                  <Capsula
                    key={id}
                    id={id}
                    activa={tech === id}
                    etiqueta={`Ver proyectos con ${techs[id].nombre}: ${n === 0 ? 'ninguno publicado' : n === 1 ? '1 proyecto' : `${n} proyectos`}`}
                    onPulsar={pulsar}
                  />
                )
              })}
            </ul>
          </div>
        ))}
      </div>

      <Juego />
    </section>
  )
}
