import type { PointerEvent } from 'react'
import { projects, type Project } from '../../data/projects'
import { techs, type TechId } from '../../data/techs'
import Capsula from '../Capsula/Capsula'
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

interface TarjetaProps {
  p: Project
  techActiva: TechId | null
  onTech: (id: TechId) => void
}

function Tarjeta({ p, techActiva, onTech }: TarjetaProps) {
  const atenuada = techActiva !== null && !p.techs.includes(techActiva)
  return (
    <article
      id={`proyecto-${p.id}`}
      className={`${styles.tarjeta} ${p.destacado ? styles.destacada : ''} ${atenuada ? styles.atenuada : ''}`}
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

        <details className={styles.reto}>
          <summary>Reto y solución</summary>
          <div className={styles.retoCuerpo}>
            <h4>Reto</h4>
            <p>{p.problema}</p>
            <h4>Solución</h4>
            <p>{p.solucion}</p>
          </div>
        </details>

        <ul className={styles.tecnologias} aria-label={`Tecnologías de ${p.titulo}`}>
          {p.techs.map((id) => (
            <Capsula
              key={id}
              id={id}
              tamano="compacta"
              onClick={onTech}
              pulsada={techActiva === id}
            />
          ))}
        </ul>

        <div className={styles.acciones}>
          {p.enlace && (
            <a
              className={`btn ${styles.enlace}`}
              href={p.enlace}
              target="_blank"
              rel="noopener noreferrer"
            >
              {p.textoEnlace}
              <span className={styles.flecha} aria-hidden="true">→</span>
            </a>
          )}
          {!p.enlace && p.demo && (
            <a
              className={`btn ${styles.enlace}`}
              href={p.demo}
              target="_blank"
              rel="noopener noreferrer"
            >
              {p.textoDemo ?? 'Ver la web'}
              <span className={styles.flecha} aria-hidden="true">→</span>
            </a>
          )}
          {!p.enlace && (
            <span className={styles.privado}>Código privado · proyecto con cliente</span>
          )}
          {p.enlace && p.demo && (
            <a
              className={`subrayado ${styles.demo}`}
              href={p.demo}
              target="_blank"
              rel="noopener noreferrer"
            >
              Ver demo
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

const destacados = projects.filter((p) => p.destacado)
const resto = projects.filter((p) => !p.destacado)

interface Props {
  techActiva: TechId | null
  onTech: (id: TechId) => void
}

export default function Proyectos({ techActiva, onTech }: Props) {
  return (
    <section className="seccion" id="proyectos">
      <h2>Proyectos</h2>
      <p className={styles.pista} aria-live="polite">
        {techActiva ? (
          <>
            Proyectos con <strong>{techs[techActiva].nombre}</strong> ·{' '}
            <button type="button" className={styles.quitar} onClick={() => onTech(techActiva)}>
              Quitar filtro
            </button>
          </>
        ) : (
          'Toca una tecnología de cualquier proyecto y verás dónde más la he usado.'
        )}
      </p>
      <div className={styles.destacados}>
        {destacados.map((p) => (
          <Tarjeta key={p.id} p={p} techActiva={techActiva} onTech={onTech} />
        ))}
      </div>
      <h3 className={styles.mas}>Más proyectos</h3>
      <div className={styles.tarjetas}>
        {resto.map((p) => (
          <Tarjeta key={p.id} p={p} techActiva={techActiva} onTech={onTech} />
        ))}
      </div>
    </section>
  )
}
