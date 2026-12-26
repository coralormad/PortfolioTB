import { techs, type TechId } from '../../data/techs'
import type { Project } from '../../data/projects'
import type { Lenguajes } from '../../hooks/useLenguajesRepo'
import styles from './GraficaLenguajes.module.css'

export const LENGUAJE_GITHUB: Partial<Record<TechId, string>> = {
  javascript: 'JavaScript',
  typescript: 'TypeScript',
  php: 'PHP',
}

interface Props {
  tech: TechId
  proyectos: Project[]
  porProyecto: Record<string, Lenguajes | null>
  cargando: boolean
}

interface Segmento {
  nombre: string
  pct: number
}

function segmentosDe(langs: Lenguajes | null | undefined, claveLenguaje?: string): Segmento[] {
  if (!langs) return []
  const total = Object.values(langs).reduce((a, b) => a + b, 0)
  if (!total) return []

  if (claveLenguaje) {
    return [{ nombre: claveLenguaje, pct: Math.round(((langs[claveLenguaje] ?? 0) / total) * 100) }]
  }

  return Object.entries(langs)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4)
    .map(([nombre, bytes]) => ({ nombre, pct: Math.round((bytes / total) * 100) }))
}

export default function GraficaLenguajes({ tech, proyectos, porProyecto, cargando }: Props) {
  if (proyectos.length === 0) return null

  const claveLenguaje = LENGUAJE_GITHUB[tech]
  const filas = proyectos.map((p) => ({
    id: p.id,
    titulo: p.titulo,
    segmentos: segmentosDe(porProyecto[p.id], claveLenguaje),
  }))
  const sinDatosAun = cargando && filas.every((f) => f.segmentos.length === 0)

  return (
    <div className={styles.panel} aria-live="polite">
      <div className={styles.cabecera}>
        <h3>{claveLenguaje ? `Uso de ${claveLenguaje} por proyecto` : 'Reparto de lenguajes por proyecto'}</h3>
        {!claveLenguaje && (
          <p className={styles.nota}>
            GitHub no cuenta {techs[tech].nombre} como lenguaje de código: esta es la mezcla de lenguajes de los
            proyectos que lo usan.
          </p>
        )}
        <span className={styles.fuente}>Datos en vivo de la API de GitHub</span>
      </div>

      {sinDatosAun ? (
        <p className={styles.cargando}>Consultando GitHub…</p>
      ) : (
        <ul className={styles.filas}>
          {filas.map((f) => (
            <li key={f.id} className={styles.fila} data-fila-grafica={f.id}>
              <span className={styles.etiquetaFila}>{f.titulo}</span>
              <div className={styles.barra}>
                {f.segmentos.length === 0 ? (
                  <span className={styles.sinDatos}>sin datos</span>
                ) : (
                  f.segmentos.map((s, i) => (
                    <span
                      key={s.nombre}
                      className={styles.segmento}
                      style={{ width: `${s.pct}%`, opacity: Math.max(1 - i * 0.22, 0.3) }}
                      title={`${s.nombre}: ${s.pct}%`}
                    />
                  ))
                )}
              </div>
              <span className={styles.porcentaje}>
                {f.segmentos[0] ? `${f.segmentos[0].pct}%` : '—'}
                {!claveLenguaje && f.segmentos[0] && <em> {f.segmentos[0].nombre}</em>}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
