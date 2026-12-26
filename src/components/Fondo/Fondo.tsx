import { useEffect, useRef } from 'react'
import styles from './Fondo.module.css'
import { constelaciones } from '../../data/constelaciones'
import { useInclinacion } from '../../hooks/useInclinacion'

type Capa = {
  prof: number
  radio: [number, number]
  alfa: number
  vel: number
  enlace: number
  linea: 'nodo' | 'linea'
  peso: number
}

type Nodo = {
  c: number
  x: number
  y: number
  vx: number
  vy: number
  r: number
}

const CAPAS: Capa[] = [
  { prof: 0.25, radio: [0.8, 1.3], alfa: 0.3, vel: 6, enlace: 80, linea: 'linea', peso: 0.45 },
  { prof: 0.55, radio: [1.2, 1.9], alfa: 0.45, vel: 10, enlace: 105, linea: 'linea', peso: 0.35 },
  { prof: 1, radio: [1.8, 2.6], alfa: 0.6, vel: 14, enlace: 130, linea: 'nodo', peso: 0.2 },
]

const MARGEN = 60
const RADIO_CURSOR = 170
const INTENSIDAD = 1.6
const INACTIVIDAD_MS = 2500
/** Píxeles que se mueve la capa más cercana con la inclinación máxima */
const RECORRIDO_INCLINACION = 70
const ANCHO_MOVIL = 700

function leerRgb(variable: string, porDefecto: string) {
  const valor = getComputedStyle(document.documentElement).getPropertyValue(variable).trim()
  return valor || porDefecto
}

export default function Fondo() {
  const ref = useRef<HTMLCanvasElement>(null)
  const inclinacion = useInclinacion()

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const leerColores = () => ({
      nodo: leerRgb('--constelacion-nodo-rgb', '154, 163, 174'),
      linea: leerRgb('--constelacion-linea-rgb', '154, 163, 174'),
      enlace: leerRgb('--constelacion-enlace-rgb', '62, 224, 138'),
      luz: leerRgb('--constelacion-luz-rgb', '62, 224, 138'),
      luz2: leerRgb('--constelacion-luz-2-rgb', '62, 224, 138'),
      fuerza: Number(leerRgb('--constelacion-luz-fuerza', '1')) || 1,
    })
    let color = leerColores()

    const reducir = window.matchMedia('(prefers-reduced-motion: reduce)')
    const destinoLuz = document.querySelector<HTMLElement>('[data-luz]')
    let luzX = -1
    let ancho = 0
    let alto = 0
    let nodos: Nodo[] = []
    let ultimo = 0
    let frame = 0
    const raton = {
      x: window.innerWidth / 2,
      y: window.innerHeight * 0.4,
      sx: window.innerWidth / 2,
      sy: window.innerHeight * 0.4,
      ultimoMov: -Infinity,
    }
    const giro = { x: 0, y: 0 }

    const envolver = (v: number, max: number, margen = MARGEN) => {
      const total = max + margen * 2
      return (((v + margen) % total) + total) % total - margen
    }

    const crearNodos = () => {
      const total = Math.round(Math.min(150, Math.max(45, (ancho * alto) / 9000)))
      nodos = []
      CAPAS.forEach((capa, c) => {
        const cantidad = Math.round(total * capa.peso)
        for (let i = 0; i < cantidad; i++) {
          const angulo = Math.random() * Math.PI * 2
          nodos.push({
            c,
            x: Math.random() * (ancho + MARGEN * 2) - MARGEN,
            y: Math.random() * (alto + MARGEN * 2) - MARGEN,
            vx: Math.cos(angulo) * capa.vel,
            vy: Math.sin(angulo) * capa.vel,
            r: capa.radio[0] + Math.random() * (capa.radio[1] - capa.radio[0]),
          })
        }
      })
    }

    const dibujarConstelaciones = (t: number, moverX: number, moverY: number, scroll: number) => {
      const movil = ancho < ANCHO_MOVIL
      const base = movil ? 150 : 210

      constelaciones.forEach((figura, f) => {
        const centro = movil ? figura.movil : figura.escritorio
        if (!centro) return

        const capa = CAPAS[figura.capa]
        const lado = base * figura.escala
        const cx = envolver(centro[0] * ancho + moverX * capa.prof, ancho, lado)
        const cy = envolver(centro[1] * alto + moverY * capa.prof - scroll * 0.2 * capa.prof, alto, lado)
        const puntos = figura.estrellas.map(([x, y]) => [cx + x * lado, cy + y * lado])

        ctx.strokeStyle = `rgba(${color.enlace}, ${capa.alfa * 0.7})`
        ctx.beginPath()
        for (const [a, b] of figura.lineas) {
          ctx.moveTo(puntos[a][0], puntos[a][1])
          ctx.lineTo(puntos[b][0], puntos[b][1])
        }
        ctx.stroke()

        puntos.forEach(([x, y], i) => {
          const brillo = 0.8 + 0.2 * Math.sin(t * 0.0015 + f * 2 + i * 1.7)
          const radio = capa.radio[1] * 1.15
          ctx.fillStyle = `rgba(${color.enlace}, ${capa.alfa * 0.3 * brillo})`
          ctx.beginPath()
          ctx.arc(x, y, radio * 2.6, 0, Math.PI * 2)
          ctx.fill()
          ctx.fillStyle = `rgba(${color.enlace}, ${Math.min(1, (capa.alfa + 0.35) * brillo)})`
          ctx.beginPath()
          ctx.arc(x, y, radio, 0, Math.PI * 2)
          ctx.fill()
        })
      })
    }

    const dibujar = (t: number, dt: number) => {
      ctx.clearRect(0, 0, ancho, alto)

      const inactivo = t - raton.ultimoMov > INACTIVIDAD_MS
      const objetivoX = inactivo ? ancho * (0.5 + 0.32 * Math.sin(t * 0.00012)) : raton.x
      const objetivoY = inactivo ? alto * (0.4 + 0.2 * Math.sin(t * 0.00017)) : raton.y
      const suavizado = reducir.matches ? 1 : Math.min(1, dt * 0.004)
      raton.sx += (objetivoX - raton.sx) * suavizado
      raton.sy += (objetivoY - raton.sy) * suavizado

      const x = Math.round(raton.sx)
      if (destinoLuz && x !== luzX) {
        luzX = x
        destinoLuz.style.setProperty('--luz-x', `${x}px`)
      }

      const luz = ctx.createRadialGradient(raton.sx, raton.sy, 0, raton.sx, raton.sy, 280)
      luz.addColorStop(0, `rgba(${color.luz}, ${0.32 * INTENSIDAD * color.fuerza})`)
      luz.addColorStop(0.45, `rgba(${color.luz2}, ${0.18 * INTENSIDAD * color.fuerza})`)
      luz.addColorStop(1, `rgba(${color.luz2}, 0)`)
      ctx.fillStyle = luz
      ctx.fillRect(0, 0, ancho, alto)

      const objetivoGiro = reducir.matches ? { x: 0, y: 0 } : inclinacion.current
      const suavizadoGiro = Math.min(1, dt * 0.008)
      giro.x += (objetivoGiro.x - giro.x) * suavizadoGiro
      giro.y += (objetivoGiro.y - giro.y) * suavizadoGiro

      const moverX = giro.x * RECORRIDO_INCLINACION - ((raton.sx - ancho / 2) / ancho) * 28
      const moverY = giro.y * RECORRIDO_INCLINACION - ((raton.sy - alto / 2) / alto) * 28
      const scroll = window.scrollY

      const posiciones = nodos.map((n) => {
        const capa = CAPAS[n.c]
        let x = envolver(n.x + moverX * capa.prof, ancho)
        let y = envolver(n.y + moverY * capa.prof - scroll * 0.2 * capa.prof, alto)
        if (n.c > 0) {
          const dx = raton.sx - x
          const dy = raton.sy - y
          const d = Math.hypot(dx, dy)
          if (d < RADIO_CURSOR) {
            const f = (1 - d / RADIO_CURSOR) * 0.12
            x += dx * f
            y += dy * f
          }
        }
        return { x, y, n }
      })

      ctx.lineWidth = 1
      for (let i = 0; i < posiciones.length; i++) {
        const a = posiciones[i]
        const capa = CAPAS[a.n.c]
        for (let j = i + 1; j < posiciones.length; j++) {
          const b = posiciones[j]
          if (b.n.c !== a.n.c) continue
          const d = Math.hypot(a.x - b.x, a.y - b.y)
          if (d < capa.enlace) {
            ctx.strokeStyle = `rgba(${color[capa.linea]}, ${(1 - d / capa.enlace) * capa.alfa * 0.6 * INTENSIDAD})`
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }
        if (a.n.c > 0) {
          const d = Math.hypot(a.x - raton.sx, a.y - raton.sy)
          if (d < RADIO_CURSOR) {
            ctx.strokeStyle = `rgba(${color.enlace}, ${(1 - d / RADIO_CURSOR) * 0.35 * INTENSIDAD})`
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(raton.sx, raton.sy)
            ctx.stroke()
          }
        }
      }

      for (const p of posiciones) {
        const capa = CAPAS[p.n.c]
        ctx.fillStyle = `rgba(${color.nodo}, ${Math.min(1, capa.alfa * INTENSIDAD)})`
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.n.r, 0, Math.PI * 2)
        ctx.fill()
      }

      dibujarConstelaciones(t, moverX, moverY, scroll)
    }

    const bucle = (t: number) => {
      const dt = Math.min(50, t - (ultimo || t))
      ultimo = t
      for (const n of nodos) {
        n.x += (n.vx * dt) / 1000
        n.y += (n.vy * dt) / 1000
      }
      dibujar(t, dt)
      frame = requestAnimationFrame(bucle)
    }

    const arrancar = () => {
      cancelAnimationFrame(frame)
      ultimo = 0
      if (reducir.matches) dibujar(0, 0)
      else frame = requestAnimationFrame(bucle)
    }

    const redimensionar = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const anchoAnterior = ancho
      ancho = window.innerWidth
      alto = window.innerHeight
      canvas.width = Math.round(ancho * dpr)
      canvas.height = Math.round(alto * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      // En el móvil la barra del navegador cambia el alto al hacer scroll: ahí se conservan los nodos
      if (ancho !== anchoAnterior) crearNodos()
      if (reducir.matches) dibujar(0, 0)
    }

    const alMoverRaton = (e: PointerEvent) => {
      raton.x = e.clientX
      raton.y = e.clientY
      raton.ultimoMov = performance.now()
    }

    const alHacerScroll = () => {
      if (reducir.matches) dibujar(0, 0)
    }

    const observador = new MutationObserver(() => {
      color = leerColores()
      if (reducir.matches) dibujar(0, 0)
    })
    observador.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })

    window.addEventListener('pointermove', alMoverRaton, { passive: true })
    window.addEventListener('resize', redimensionar)
    window.addEventListener('scroll', alHacerScroll, { passive: true })
    reducir.addEventListener('change', arrancar)

    redimensionar()
    arrancar()

    return () => {
      cancelAnimationFrame(frame)
      observador.disconnect()
      window.removeEventListener('pointermove', alMoverRaton)
      window.removeEventListener('resize', redimensionar)
      window.removeEventListener('scroll', alHacerScroll)
      reducir.removeEventListener('change', arrancar)
    }
  }, [inclinacion])

  return <canvas className={styles.fondo} ref={ref} aria-hidden="true" />
}
