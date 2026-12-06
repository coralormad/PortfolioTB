import { areas, techs, type TechId } from '../../data/techs'
import { proyectosPorTech, usosDe } from '../../data/conexiones'
import Capsula from '../Capsula/Capsula'
import Juego from './Juego'
import styles from './Tecnologias.module.css'

interface Props {
  techActiva: TechId | null
  onTech: (id: TechId) => void
}

export default function Tecnologias({ techActiva, onTech }: Props) {
  const conectados = techActiva ? (proyectosPorTech.get(techActiva) ?? []) : []

  return (
    <section className="seccion" id="tecnologias">
      <h2>Tecnologías</h2>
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
                const usos = usosDe(id)
                return (
                  <Capsula
                    key={id}
                    id={id}
                    cuenta={usos}
                    onClick={usos ? onTech : undefined}
                    pulsada={techActiva === id}
                    atenuada={techActiva !== null && techActiva !== id}
                  />
                )
              })}
            </ul>
          </div>
        ))}
      </div>

      <div className={styles.conexion} aria-live="polite">
        {techActiva ? (
          <>
            <p className={styles.conexionTitulo}>
              <strong>{techs[techActiva].nombre}</strong> está en {conectados.length}{' '}
              {conectados.length === 1 ? 'proyecto' : 'proyectos'}
            </p>
            <ul className={styles.enlaces}>
              {conectados.map((p) => (
                <li key={p.id}>
                  <a className={styles.enlaceProyecto} href={`#proyecto-${p.id}`}>
                    {p.titulo} <span aria-hidden="true">→</span>
                  </a>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <p className={styles.conexionTitulo}>
            El número de cada tecnología son los proyectos donde la he usado. Tócala y te llevo a ellos.
          </p>
        )}
      </div>

      <Juego />
    </section>
  )
}
