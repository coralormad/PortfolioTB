import { useLayoutEffect, useMemo, useRef, useState, type PointerEvent } from 'react'
import { projects } from '../../data/projects'
import { techs, type TechId } from '../../data/techs'
import { useLenguajesRepo } from '../../hooks/useLenguajesRepo'
import Capsula from '../Capsula/Capsula'
import styles from './Proyectos.module.css'

interface Props {
  tech: TechId | null
  onAlternar: (id: TechId) => void
  onQuitar: () => void
}

interface Linea {
  d: string
  x: number
  y: number
  grosor: number
  opacidad: number
  etiqueta: string | null
}

const ANCHO_LINEAS = 700
const FORMACION: TechId[] = ['dynamics365', 'powerplatform']

// Tecnologías que GitHub reconoce como lenguaje de código: solo para estas
// tiene sentido mostrar un % real de uso en las líneas de la constelación.
const LENGUAJE_GITHUB: Partial<Record<TechId, string>> = {
  javascript: 'JavaScript',
  typescript: 'TypeScript',
  php: 'PHP',
}

const techsEnProyectos = (Object.keys(techs) as TechId[]).filter((id) =>
  projects.some((p) => p.techs.includes(id)),
)

const contar = (id: TechId) => projects.filter((p) => p.techs.includes(id)).length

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

// Posición de un nodo relativa a un ancestro posicionado, sumando la cadena
// de offsetParent. A diferencia de getBoundingClientRect(), offsetLeft/Top
// reflejan el layout real y no se ven afectados por un transform en curso
// (como el del vuelo magnético), así que no da posiciones "a mitad de viaje".
function posicionEnLayout(nodo: HTMLElement, raiz: HTMLElement) {
  let x = 0
  let y = 0
  let el: HTMLElement | null = nodo
  while (el && el !== raiz) {
    x += el.offsetLeft
    y += el.offsetTop
    el = el.offsetParent as HTMLElement | null
  }
  return { x, y, ancho: nodo.offsetWidth, alto: nodo.offsetHeight }
}

function textoEstado(tech: TechId | null, coinciden: string[]) {
  if (!tech) return ''
  const nombre = techs[tech].nombre
  if (coinciden.length === 0) return `Ningún proyecto publicado usa ${nombre}.`
  const titulos = coinciden.map((id) => projects.find((p) => p.id === id)?.titulo).join(', ')
  return `${nombre}: ${coinciden.length === 1 ? '1 proyecto' : `${coinciden.length} proyectos`} (${titulos}).`
}

export default function Proyectos({ tech, onAlternar, onQuitar }: Props) {
  const escena = useRef<HTMLDivElement>(null)
  const [lineas, setLineas] = useState<Linea[]>([])
  const coinciden = tech ? projects.filter((p) => p.techs.includes(tech)).map((p) => p.id) : []

  const { porProyecto } = useLenguajesRepo()

  const puntuacion = (id: string) => {
    const clave = tech ? LENGUAJE_GITHUB[tech] : undefined
    if (!clave) return 0
    const langs = porProyecto[id]
    if (!langs) return 0
    const total = Object.values(langs).reduce((a, b) => a + b, 0)
    return total ? (langs[clave] ?? 0) / total : 0
  }

  const ordenados = useMemo(() => {
    if (!tech || coinciden.length === 0) return projects
    const coincidentes = projects.filter((p) => coinciden.includes(p.id))
    const resto = projects.filter((p) => !coinciden.includes(p.id))
    coincidentes.sort((a, b) => puntuacion(b.id) - puntuacion(a.id))
    return [...coincidentes, ...resto]
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tech, coinciden.join(','), porProyecto])


  const tarjetasRef = useRef<HTMLDivElement>(null)
  const rectsRef = useRef<Map<string, DOMRect>>(new Map())

  // Importante: este efecto se declara ANTES del desplazamiento magnético de
  // abajo. Así, cuando ambos corren en el mismo commit (al cambiar de
  // tecnología), las líneas miden la posición final real de cada tarjeta
  // antes de que el otro efecto aplique su transform temporal para el vuelo.
  useLayoutEffect(() => {
    const contenedor = escena.current
    if (!contenedor || !tech) {
      setLineas([])
      return
    }

    const claveLenguaje = LENGUAJE_GITHUB[tech]

    const calcular = () => {
      if (window.innerWidth < ANCHO_LINEAS) return setLineas([])
      const origen = contenedor.querySelector<HTMLElement>(`[data-filtro] [data-tech="${tech}"]`)
      if (!origen) return setLineas([])
      const op = posicionEnLayout(origen, contenedor)
      const ox = op.x + op.ancho / 2
      const oy = op.y + op.alto

      const nuevas = Array.from(contenedor.querySelectorAll<HTMLElement>('[data-coincide="true"]')).map((t) => {
        // Posición de layout, no de pintado: si una tarjeta sigue "en vuelo"
        // de un reordenamiento anterior, getBoundingClientRect() daría su
        // posición a mitad de animación. offsetLeft/offsetTop ignoran el
        // transform de ese vuelo y dan siempre el destino real.
        const tp = posicionEnLayout(t, contenedor)
        const x = tp.x + tp.ancho / 2
        const y = tp.y
        const medio = oy + (y - oy) / 2

        // Sin dato de lenguaje: línea uniforme, como antes.
        let grosor = 1.5
        let opacidad = 0.85
        let etiqueta: string | null = null

        if (claveLenguaje) {
          const id = t.dataset.tarjeta
          const langs = id ? porProyecto[id] : null
          const total = langs ? Object.values(langs).reduce((a, b) => a + b, 0) : 0
          if (langs && total) {
            const pct = Math.round(((langs[claveLenguaje] ?? 0) / total) * 100)
            grosor = 1.5 + (pct / 100) * 3
            opacidad = 0.55 + (pct / 100) * 0.45
            etiqueta = `${pct}%`
          }
        }

        return {
          d: `M ${ox} ${oy} C ${ox} ${medio}, ${x} ${medio}, ${x} ${y}`,
          x,
          y,
          grosor,
          opacidad,
          etiqueta,
        }
      })
      setLineas(nuevas)
    }

    calcular()
    const observador = new ResizeObserver(calcular)
    observador.observe(contenedor)
    return () => observador.disconnect()
  }, [tech, porProyecto])

  useLayoutEffect(() => {
    const contenedor = tarjetasRef.current
    if (!contenedor) return
    const reducir = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const anteriores = rectsRef.current
    const siguientes = new Map<string, DOMRect>()

    contenedor.querySelectorAll<HTMLElement>('[data-tarjeta]').forEach((nodo) => {
      const id = nodo.dataset.tarjeta as string
      const actual = nodo.getBoundingClientRect()
      siguientes.set(id, actual)

      const previo = anteriores.get(id)
      if (previo && !reducir) {
        const dx = previo.left - actual.left
        const dy = previo.top - actual.top
        if (Math.abs(dx) > 1 || Math.abs(dy) > 1) {
          // Desplazamiento magnético: la tarjeta "vuela" a su sitio con un
          // ligero rebote, como si la atrajera un imán, y al encajar
          // pulsa el mismo halo que ya usan los botones y el foco.
          nodo.style.transition = 'none'
          nodo.style.transform = `translate(${dx}px, ${dy}px)`
          requestAnimationFrame(() => {
            nodo.style.transition = 'transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)'
            nodo.style.transform = ''
            nodo.classList.add(styles.imantada)
            const limpiar = () => {
              nodo.classList.remove(styles.imantada)
              nodo.removeEventListener('transitionend', limpiar)
            }
            nodo.addEventListener('transitionend', limpiar)
          })
        }
      }
    })

    rectsRef.current = siguientes
  }, [ordenados])

  return (
    <section className="seccion" id="proyectos">
      <h2>Proyectos</h2>

      <div className={styles.escena} ref={escena}>
        <svg className={styles.lineas} aria-hidden="true">
          {lineas.map((l) => (
            <g key={l.d} style={{ opacity: l.opacidad }}>
              <path className={styles.trazo} d={l.d} pathLength={1} style={{ strokeWidth: l.grosor }} />
              <circle cx={l.x} cy={l.y} r={3} />
            </g>
          ))}
        </svg>

        {lineas.some((l) => l.etiqueta) && (
          <div className={styles.etiquetasLineas} aria-hidden="true">
            {lineas.map(
              (l) =>
                l.etiqueta && (
                  <span key={l.d} className={styles.etiquetaLinea} style={{ left: l.x, top: l.y }}>
                    {l.etiqueta}
                  </span>
                ),
            )}
          </div>
        )}

        <div className={styles.filtro} data-filtro>
          <ul className={styles.techsFiltro} aria-label="Filtrar proyectos por tecnología">
            {techsEnProyectos.map((id) => (
              <Capsula
                key={id}
                id={id}
                tamano="compacta"
                activa={tech === id}
                contador={contar(id)}
                etiqueta={`${techs[id].nombre}, ${contar(id) === 1 ? '1 proyecto' : `${contar(id)} proyectos`}`}
                onPulsar={onAlternar}
              />
            ))}
          </ul>
          <div className={styles.estadoFiltro}>
            <p aria-live="polite">{textoEstado(tech, coinciden)}</p>
            {tech && (
              <button type="button" className={`subrayado ${styles.quitar}`} onClick={onQuitar}>
                Ver todos los proyectos
              </button>
            )}
          </div>
        </div>

        {tech && coinciden.length === 0 && (
          <div className={styles.vacio}>
            <h3>Sin proyectos con {techs[tech].nombre}</h3>
            <p>
              {FORMACION.includes(tech)
                ? `${techs[tech].nombre} está en mi formación actual. Todavía no hay un proyecto publicado que lo use.`
                : `${techs[tech].nombre} forma parte de mi stack, pero todavía no hay un proyecto publicado que lo use.`}
            </p>
          </div>
        )}

        <div className={styles.tarjetas} ref={tarjetasRef}>
          {ordenados.map((p) => {
            const coincide = tech && coinciden.length > 0 ? coinciden.includes(p.id) : null
            return (
              <article
                key={p.id}
                data-tarjeta={p.id}
                className={`${styles.tarjeta} ${coincide === false ? styles.atenuada : ''} ${coincide ? styles.iluminada : ''}`}
                data-coincide={coincide ?? undefined}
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
                  <h3>{p.titulo}</h3>
                  <span className={styles.tipo}>{p.tipo}</span>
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
                        activa={tech === id}
                        etiqueta={`Filtrar proyectos por ${techs[id].nombre}`}
                        onPulsar={onAlternar}
                      />
                    ))}
                  </ul>

                  <div className={styles.acciones}>
                    <a
                      className={`btn ${styles.enlace}`}
                      href={p.enlace}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {p.textoEnlace}
                      <span className={styles.flecha} aria-hidden="true">→</span>
                    </a>
                    {p.demo && (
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
          })}
        </div>
      </div>
    </section>
  )
}
