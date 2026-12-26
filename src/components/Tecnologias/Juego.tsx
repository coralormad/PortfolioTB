import { useState } from 'react'
import { projects, type Project } from '../../data/projects'
import { techs, type TechId } from '../../data/techs'
import Capsula from '../Capsula/Capsula'
import styles from './Juego.module.css'

const todasLasTechs = Object.keys(techs) as TechId[]
const OPCIONES_POR_RONDA = 12
const PUNTOS_MAXIMOS = projects.reduce((suma, p) => suma + p.techs.length, 0)

function barajar<T>(lista: readonly T[]): T[] {
  const copia = [...lista]
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copia[i], copia[j]] = [copia[j], copia[i]]
  }
  return copia
}

function crearOpciones(p: Project): TechId[] {
  const propias = new Set(p.techs)
  const distractores = barajar(todasLasTechs.filter((id) => !propias.has(id))).slice(
    0,
    Math.max(4, OPCIONES_POR_RONDA - p.techs.length),
  )
  return barajar([...p.techs, ...distractores])
}

interface RondaProps {
  p: Project
  numero: number
  total: number
  onSiguiente: (puntos: number) => void
}

function Ronda({ p, numero, total, onSiguiente }: RondaProps) {
  const [opciones] = useState(() => crearOpciones(p))
  const [marcadas, setMarcadas] = useState<ReadonlySet<TechId>>(new Set())
  const [comprobada, setComprobada] = useState(false)

  const correctas = new Set(p.techs)
  let aciertos = 0
  let fallos = 0
  for (const id of marcadas) {
    if (correctas.has(id)) aciertos++
    else fallos++
  }
  const puntos = Math.max(0, aciertos - fallos)

  function alternar(id: TechId) {
    if (comprobada) return
    setMarcadas((actual) => {
      const nueva = new Set(actual)
      if (nueva.has(id)) nueva.delete(id)
      else nueva.add(id)
      return nueva
    })
  }

  function estadoDe(id: TechId) {
    if (!comprobada) return undefined
    if (correctas.has(id)) return marcadas.has(id) ? 'acierto' : 'perdida'
    return marcadas.has(id) ? 'fallo' : undefined
  }

  return (
    <div className={styles.ronda}>
      <div className={styles.proyecto}>
        {p.imagen && (
          <img
            src={`${import.meta.env.BASE_URL}${p.imagen}`}
            alt=""
            width={240}
            height={150}
            loading="lazy"
            decoding="async"
          />
        )}
        <div>
          <p className={styles.contador}>
            Proyecto {numero} de {total}
          </p>
          <h4>{p.titulo}</h4>
          <p className={styles.tipo}>{p.tipo}</p>
          <p className={styles.consigna}>Marca las {p.techs.length} tecnologías que usé.</p>
        </div>
      </div>

      <ul className={styles.opciones} aria-label={`Tecnologías posibles de ${p.titulo}`}>
        {opciones.map((id) => (
          <Capsula
            key={id}
            id={id}
            onPulsar={alternar}
            activa={marcadas.has(id)}
            etiqueta={techs[id].nombre}
            estado={estadoDe(id)}
          />
        ))}
      </ul>

      <div className={styles.acciones} aria-live="polite">
        {comprobada ? (
          <>
            <p className={styles.resultado}>
              {aciertos} de {p.techs.length} aciertos
              {fallos > 0 && ` · ${fallos} de más`} · +{puntos}{' '}
              {puntos === 1 ? 'punto' : 'puntos'}
            </p>
            <button type="button" className="btn" onClick={() => onSiguiente(puntos)}>
              {numero === total ? 'Ver resultado' : 'Siguiente proyecto'}{' '}
              <span aria-hidden="true">→</span>
            </button>
          </>
        ) : (
          <button
            type="button"
            className="btn"
            disabled={marcadas.size === 0}
            onClick={() => setComprobada(true)}
          >
            Comprobar
          </button>
        )}
      </div>
    </div>
  )
}

export default function Juego() {
  const [orden, setOrden] = useState(() => barajar(projects))
  const [indice, setIndice] = useState(0)
  const [puntos, setPuntos] = useState(0)

  function terminarRonda(ganados: number) {
    setPuntos((p) => p + ganados)
    setIndice((i) => i + 1)
  }

  function reiniciar() {
    setOrden(barajar(projects))
    setIndice(0)
    setPuntos(0)
  }

  const terminado = indice >= orden.length

  return (
    <div className={styles.juego}>
      <h3 className={styles.titulo}>Juego · ¿Con qué se hizo?</h3>
      <p className={styles.puntos}>
        {puntos} {puntos === 1 ? 'punto' : 'puntos'}
      </p>
      {terminado ? (
        <div className={styles.final}>
          <p className={styles.resultado}>
            Has sumado {puntos} de {PUNTOS_MAXIMOS} puntos.
          </p>
          <p>
            {puntos >= PUNTOS_MAXIMOS * 0.8
              ? 'Conoces mi stack como si lo hubieras escrito tú.'
              : 'Vuelve a mirar los proyectos y prueba otra vez.'}
          </p>
          <div className={styles.botones}>
            <button type="button" className="btn" onClick={reiniciar}>
              Jugar otra vez
            </button>
            <a className="btn" href="#proyectos">
              Ver proyectos <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      ) : (
        <Ronda
          key={orden[indice].id}
          p={orden[indice]}
          numero={indice + 1}
          total={orden.length}
          onSiguiente={terminarRonda}
        />
      )}
    </div>
  )
}
