import { useEffect, useState } from 'react'
import { projects } from '../data/projects'

export type Lenguajes = Record<string, number>
type PorProyecto = Record<string, Lenguajes | null>

const CLAVE_CACHE = 'lenguajesRepoCache'

function leerCache(): PorProyecto {
  try {
    return JSON.parse(sessionStorage.getItem(CLAVE_CACHE) ?? '{}')
  } catch {
    return {}
  }
}

function guardarCache(datos: PorProyecto) {
  try {
    sessionStorage.setItem(CLAVE_CACHE, JSON.stringify(datos))
  } catch {
    // almacenamiento no disponible: se vuelve a pedir cada vez, sin romper nada
  }
}

function repoDeEnlace(enlace: string): string | null {
  const m = enlace.match(/github\.com\/([^/]+)\/([^/#?]+)/i)
  return m ? `${m[1]}/${m[2]}` : null
}

export function useLenguajesRepo() {
  const [porProyecto, setPorProyecto] = useState<PorProyecto>(leerCache)
  const [cargando, setCargando] = useState(true)

  useEffect(() => {
    let activo = true
    const cache = leerCache()

    Promise.all(
      projects.map(async (p) => {
        if (cache[p.id] !== undefined) return [p.id, cache[p.id]] as const
        const repo = p.enlace ? repoDeEnlace(p.enlace) : null
        if (!repo) return [p.id, null] as const
        try {
          const res = await fetch(`https://api.github.com/repos/${repo}/languages`)
          if (!res.ok) return [p.id, null] as const
          const datos = (await res.json()) as Lenguajes
          return [p.id, datos] as const
        } catch {
          return [p.id, null] as const
        }
      }),
    ).then((resultados) => {
      if (!activo) return
      const combinado = { ...cache }
      resultados.forEach(([id, datos]) => {
        combinado[id] = datos
      })
      guardarCache(combinado)
      setPorProyecto(combinado)
      setCargando(false)
    })

    return () => {
      activo = false
    }
  }, [])

  return { porProyecto, cargando }
}
