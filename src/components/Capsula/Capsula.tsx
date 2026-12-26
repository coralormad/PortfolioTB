import { techs, type TechId } from '../../data/techs'
import styles from './Capsula.module.css'

interface Props {
  id: TechId
  tamano?: 'normal' | 'compacta'
  activa?: boolean
  contador?: number
  etiqueta?: string
  onPulsar?: (id: TechId) => void
  /** Resultado en el juego «¿Con qué se hizo?». */
  estado?: 'acierto' | 'fallo' | 'perdida'
}

export default function Capsula({ id, tamano = 'normal', activa = false, contador, etiqueta, onPulsar, estado }: Props) {
  const { nombre, icono } = techs[id]
  const clases = `${styles.capsula} ${styles[tamano]} ${icono ? '' : styles.sinIcono}`

  const contenido = (
    <>
      {icono && (
        <span className={styles.insignia}>
          <img src={icono} alt="" width={18} height={18} loading="lazy" decoding="async" />
        </span>
      )}
      {nombre}
      {contador !== undefined && (
        <span className={styles.contador} aria-hidden="true">
          {contador}
        </span>
      )}
    </>
  )

  if (!onPulsar) return <li className={clases}>{contenido}</li>

  return (
    <li className={styles.envoltorio}>
      <button
        type="button"
        className={`${clases} ${styles.pulsable} ${activa ? styles.activa : ''} ${estado ? styles[estado] : ''}`}
        aria-pressed={activa}
        aria-label={etiqueta}
        data-tech={id}
        onClick={() => onPulsar(id)}
      >
        {contenido}
      </button>
    </li>
  )
}
