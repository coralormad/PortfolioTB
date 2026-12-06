import { memo } from 'react'
import { techs, type TechId } from '../../data/techs'
import styles from './Capsula.module.css'

interface Props {
  id: TechId
  tamano?: 'normal' | 'compacta'
  /** Si se pasa, la cápsula es un botón. */
  onClick?: (id: TechId) => void
  pulsada?: boolean
  atenuada?: boolean
  /** Número de proyectos que usan la tecnología. */
  cuenta?: number
  /** Resultado en el juego. */
  estado?: 'acierto' | 'fallo' | 'perdida'
}

function Capsula({ id, tamano = 'normal', onClick, pulsada, atenuada, cuenta, estado }: Props) {
  const { nombre, icono } = techs[id]

  const contenido = (
    <>
      {icono && (
        <span className={styles.insignia}>
          <img src={icono} alt="" width={18} height={18} loading="lazy" decoding="async" />
        </span>
      )}
      {nombre}
      {cuenta ? (
        <span className={styles.cuenta} aria-label={`${cuenta} proyectos`}>
          {cuenta}
        </span>
      ) : null}
    </>
  )

  const clases = [
    styles.capsula,
    styles[tamano],
    icono ? '' : styles.sinIcono,
    onClick ? styles.interactiva : '',
    pulsada ? styles.pulsada : '',
    atenuada ? styles.atenuada : '',
    estado ? styles[estado] : '',
  ].join(' ')

  return (
    <li className={clases}>
      {onClick ? (
        <button type="button" className={styles.boton} aria-pressed={pulsada} onClick={() => onClick(id)}>
          {contenido}
        </button>
      ) : (
        contenido
      )}
    </li>
  )
}

export default memo(Capsula)
