import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'

type Tema = 'dark' | 'light'

const COLOR_BARRA: Record<Tema, string> = {
  dark: '#121418',
  light: '#F3FAF7',
}

const DURACION = 700
const CURVA = 'cubic-bezier(0.65, 0, 0.35, 1)'

export function useTema() {
  const [tema, setTema] = useState<Tema>('dark')
  const transicion = useRef<ViewTransition | null>(null)

  const aplicar = (nuevo: Tema) => {
    const raiz = document.documentElement
    raiz.dataset.theme = nuevo
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', COLOR_BARRA[nuevo])
    flushSync(() => setTema(nuevo))
  }

  const alternar = () => {
    const raiz = document.documentElement
    const nuevo: Tema = raiz.dataset.theme === 'light' ? 'dark' : 'light'
    const reducir = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (typeof document.startViewTransition !== 'function' || reducir) {
      aplicar(nuevo)
      return
    }

    transicion.current?.skipTransition()
    raiz.classList.add('cambiando-tema')
    const actual = document.startViewTransition(() => aplicar(nuevo))
    transicion.current = actual

    actual.ready
      .then(() => {
        raiz.animate(
          { maskPosition: ['0% 100%', '100% 0%'] },
          {
            duration: DURACION,
            easing: CURVA,
            fill: 'both',
            pseudoElement: '::view-transition-new(root)',
          },
        )
      })
      .catch(() => {})

    actual.finished.finally(() => {
      if (transicion.current !== actual) return
      transicion.current = null
      raiz.classList.remove('cambiando-tema')
    })
  }

  return { tema, alternar }
}