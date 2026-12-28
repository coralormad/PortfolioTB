import { useEffect, useRef } from 'react'
import type { Project } from '../../data/projects'
import Capsula from '../Capsula/Capsula'
import styles from './ProyectoModal.module.css'

interface Props {
  proyecto: Project | null
  alCerrar: () => void
}

function direccion(url?: string) {
  if (!url) return 'proyecto-con-cliente'
  try {
    return new URL(url).host
  } catch {
    return url
  }
}

export default function ProyectoModal({ proyecto, alCerrar }: Props) {
  const dialogo = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const d = dialogo.current
    if (!d) return
    if (proyecto && !d.open) {
      d.showModal()
      document.documentElement.style.overflow = 'hidden'
    }
    if (!proyecto && d.open) d.close()
    return () => {
      document.documentElement.style.overflow = ''
    }
  }, [proyecto])

  const base = import.meta.env.BASE_URL

  return (
    <dialog
      ref={dialogo}
      className={styles.dialogo}
      aria-labelledby="modal-titulo"
      onClose={alCerrar}
      onClick={(e) => {
        // clic en el fondo oscuro (fuera del contenido) cierra
        if (e.target === e.currentTarget) e.currentTarget.close()
      }}
    >
      {proyecto && (
        <div className={styles.contenido}>
          <button
            type="button"
            className={styles.cerrar}
            onClick={() => dialogo.current?.close()}
            aria-label="Cerrar"
          >
            ×
          </button>

          <div className={styles.mockup}>
            <div className={styles.barra} aria-hidden="true">
              <span className={styles.puntos}>
                <i />
                <i />
                <i />
              </span>
              <span className={styles.url}>{direccion(proyecto.demo)}</span>
            </div>
            <div className={styles.pantalla}>
              {proyecto.video ? (
                <video
                  src={`${base}${proyecto.video}`}
                  poster={proyecto.imagen ? `${base}${proyecto.imagen}` : undefined}
                  autoPlay
                  muted
                  loop
                  playsInline
                  controls
                  aria-label={`Vídeo de ${proyecto.titulo}`}
                />
              ) : proyecto.imagen ? (
                proyecto.demo ? (
                  <a
                    className={styles.visitar}
                    href={proyecto.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visitar la web de ${proyecto.titulo}`}
                  >
                    <img
                      src={`${base}${proyecto.imagen}`}
                      alt={proyecto.alt ?? ''}
                      width={1200}
                      height={750}
                    />
                    <span className={styles.aviso} aria-hidden="true">
                      Visitar web ↗
                    </span>
                  </a>
                ) : (
                  <img
                    src={`${base}${proyecto.imagen}`}
                    alt={proyecto.alt ?? ''}
                    width={1200}
                    height={750}
                  />
                )
              ) : (
                <span className={styles.sinImagen}>{proyecto.titulo}</span>
              )}
            </div>
          </div>

          <div className={styles.texto}>
            <span className={styles.tipo}>{proyecto.tipo}</span>
            <h3 id="modal-titulo">{proyecto.titulo}</h3>
            <p>{proyecto.resumen}</p>

            <h4>Reto</h4>
            <p>{proyecto.problema}</p>
            <h4>Solución</h4>
            <p>{proyecto.solucion}</p>

            <ul className={styles.tecnologias} aria-label={`Tecnologías de ${proyecto.titulo}`}>
              {proyecto.techs.map((id) => (
                <Capsula key={id} id={id} tamano="compacta" />
              ))}
            </ul>

            <div className={styles.acciones}>
              {proyecto.enlace && (
                <a
                  className="btn"
                  href={proyecto.enlace}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {proyecto.textoEnlace} <span aria-hidden="true">→</span>
                </a>
              )}
              {!proyecto.enlace && (
                <span className={styles.privado}>Código privado · proyecto con cliente</span>
              )}
            </div>
          </div>
        </div>
      )}
    </dialog>
  )
}
