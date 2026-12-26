import FotoMoneda from './FotoMoneda'
import styles from './Inicio.module.css'

export default function Inicio() {
  return (
    <section className="seccion" id="inicio">
      <div className={styles.perfil}>
        <FotoMoneda />
        <div className={styles.descripcion}>
          <p className={styles.estado}>
            <span className={styles.punto} aria-hidden="true" />
            Disponible · Sevilla o remoto
          </p>
          <h1 className={styles.nombre}>Coral de Pablos</h1>
          <p className={styles.rol}>Desarrolladora Full Stack con foco en backend</p>
          <p className={styles.bio}>
            Diseño <mark>soluciones a medida para cualquier negocio</mark>: desde una API y su base
            de datos hasta la interfaz que usa tu equipo. Me gusta pensar cómo se estructuran los
            datos, quién puede ver qué y por qué algo falla cuando no debería.
          </p>
          <p className={styles.bio}>
            Trabajo con Node.js, TypeScript, PostgreSQL y React, incorporo IA en mi flujo de
            trabajo y me formo en Dynamics 365 y Power Platform para automatizar procesos.
          </p>
          <div className={styles.acciones}>
            <a className="btn" href="#contacto">
              Cuéntame tu proyecto <span aria-hidden="true">→</span>
            </a>
            <a className={`btn ${styles.secundario}`} href="#enfoque">
              Cómo trabajo
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
