import { useEffect, useRef } from 'react'

/** Grados de inclinación con los que se alcanza el desplazamiento máximo */
const GRADOS_MAX = 25
/** Tiempo que tarda la postura actual en convertirse en la nueva posición de reposo */
const RECENTRADO_MS = 6000

const RAD = Math.PI / 180

type EventoConPermiso = typeof DeviceOrientationEvent & {
  requestPermission?: () => Promise<'granted' | 'denied'>
}

const limitar = (v: number) => Math.max(-1, Math.min(1, v))

/**
 * Inclinación del móvil respecto a cómo lo sujeta la persona, de -1 a 1 en cada eje.
 * Devuelve una ref (no estado) para poder leerla en cada frame sin renderizar.
 */
export function useInclinacion() {
  const inclinacion = useRef({ x: 0, y: 0 })

  useEffect(() => {
    if (!('DeviceOrientationEvent' in window)) return

    const reducir = window.matchMedia('(prefers-reduced-motion: reduce)')
    let base: { x: number; y: number; giro: number; t: number } | null = null

    const alInclinar = (e: DeviceOrientationEvent) => {
      if (e.beta === null || e.gamma === null) return
      if (reducir.matches) {
        inclinacion.current = { x: 0, y: 0 }
        return
      }

      // Se usa la dirección de la gravedad porque gamma da saltos con el móvil en vertical
      const beta = e.beta * RAD
      const gamma = e.gamma * RAD
      const gx = -Math.cos(beta) * Math.sin(gamma)
      const gy = Math.sin(beta)
      const gz = Math.cos(beta) * Math.cos(gamma)

      const giro = screen.orientation?.angle ?? 0
      const cos = Math.cos(giro * RAD)
      const sen = Math.sin(giro * RAD)
      const x = Math.asin(limitar(gy * sen - gx * cos)) / RAD
      const y = Math.atan2(gx * sen + gy * cos, gz) / RAD

      const t = performance.now()
      if (!base || base.giro !== giro) base = { x, y, giro, t }

      const difX = x - base.x
      const difY = ((y - base.y + 540) % 360) - 180
      inclinacion.current = { x: limitar(difX / GRADOS_MAX), y: limitar(difY / GRADOS_MAX) }

      const k = Math.min(1, (t - base.t) / RECENTRADO_MS)
      base = { x: base.x + difX * k, y: base.y + difY * k, giro, t }
    }

    window.addEventListener('deviceorientation', alInclinar)

    // iOS no envía datos hasta que se concede permiso, y solo deja pedirlo tras un toque.
    // Si ya están llegando (Android), no hace falta molestar con el aviso.
    const pedirPermiso = () => {
      if (base || reducir.matches) return
      const Evento = DeviceOrientationEvent as EventoConPermiso
      Evento.requestPermission?.().catch(() => {})
    }
    const tactil = window.matchMedia('(pointer: coarse)').matches
    if (tactil) window.addEventListener('click', pedirPermiso, { once: true })

    return () => {
      window.removeEventListener('click', pedirPermiso)
      window.removeEventListener('deviceorientation', alInclinar)
    }
  }, [])

  return inclinacion
}
