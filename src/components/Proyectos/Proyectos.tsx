import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { projects, type Project } from '../../data/projects'
import Capsula from '../Capsula/Capsula'
import ProyectoModal from './ProyectoModal'
import styles from './Proyectos.module.css'

function moverLuz(e: PointerEvent<HTMLElement>) {
  if (e.pointerType !== 'mouse') return
  const tarjeta = e.currentTarget
  const caja = tarjeta.getBoundingClientRect()
  tarjeta.style.setProperty('--mx', `${e.clientX - caja.left}px`)
  tarjeta.style.setProperty('--my', `${e.clientY - caja.top}px`)
}

function apagarLuz(e: PointerEvent<HTMLElement>) {
  e.currentTarget.style.removeProperty('--mx')
  e.currentTarget.style.removeProperty('--my')
}

const TECNOLOGIAS_VISIBLES = 4

function Tarjeta({
  p,
  abrir,
  orden,
}: {
  p: Project
  abrir: (p: Project) => void
  orden: number
}) {
  const ref = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(() => !('IntersectionObserver' in window))

  // Aparece una sola vez, cuando entra en pantalla
  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) return
    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) {
          setVisible(true)
          observador.disconnect()
        }
      },
      { threshold: 0.12 },
    )
    observador.observe(el)
    return () => observador.disconnect()
  }, [])

  return (
    <article
      ref={ref}
      style={{ '--retardo': `${(orden % 3) * 90}ms` } as React.CSSProperties}
      className={`${styles.tarjeta} ${p.destacado ? styles.destacada : ''} ${
        visible ? styles.aparece : styles.pendiente
      }`}
      onPointerMove={moverLuz}
      onPointerLeave={apagarLuz}
    >
      {p.imagen ? (
        <div className={styles.portada}>
          <img
            src={`${import.meta.env.BASE_URL}${p.imagen}`}
            alt={p.alt ?? ''}
            width={1200}
            height={750}
            loading="lazy"
            decoding="async"
          />
        </div>
      ) : (
        <div className={`${styles.portada} ${styles.sinImagen}`} aria-hidden="true">
          <span>{p.titulo}</span>
        </div>
      )}

      <div className={styles.cuerpo}>
        {p.destacado && <span className={styles.insignia}>Destacado</span>}
        <h3>{p.titulo}</h3>
        <span className={styles.tipo}>{p.tipo}</span>
        {p.destacado && p.lema && <p className={styles.lema}>{p.lema}</p>}
        <p className={styles.resumen}>{p.resumen}</p>

        <ul className={styles.tecnologias} aria-label={`Tecnologías de ${p.titulo}`}>
          {p.techs.slice(0, TECNOLOGIAS_VISIBLES).map((id) => (
            <Capsula key={id} id={id} tamano="compacta" />
          ))}
          {p.techs.length > TECNOLOGIAS_VISIBLES && (
            <li className={styles.mas_techs}>+{p.techs.length - TECNOLOGIAS_VISIBLES}</li>
          )}
        </ul>

        <button type="button" className={`btn ${styles.abrir}`} aria-label={`Ver proyecto ${p.titulo}`} onClick={() => abrir(p)}>
          Ver proyecto
          <span className={styles.flecha} aria-hidden="true">→</span>
        </button>
      </div>
    </article>
  )
}

const destacados = projects.filter((p) => p.destacado)
const resto = projects.filter((p) => !p.destacado)

export default function Proyectos() {
  const [abierto, setAbierto] = useState<Project | null>(null)

  return (
    <section className="seccion" id="proyectos">
      <h2>Proyectos</h2>
      <div className={styles.destacados}>
        {destacados.map((p, i) => (
          <Tarjeta key={p.id} p={p} abrir={setAbierto} orden={i} />
        ))}
      </div>
      <h3 className={styles.mas}>Más proyectos</h3>
      <div className={styles.tarjetas}>
        {resto.map((p, i) => (
          <Tarjeta key={p.id} p={p} abrir={setAbierto} orden={i} />
        ))}
      </div>
      <ProyectoModal proyecto={abierto} alCerrar={() => setAbierto(null)} />
    </section>
  )
}
