import { projects, type Project } from './projects'
import { techs, type TechId } from './techs'

// Índice tecnología → proyectos que la usan: se construye una vez y evita
// recorrer la lista de proyectos en cada render.
export const proyectosPorTech: ReadonlyMap<TechId, readonly Project[]> = (() => {
  const mapa = new Map<TechId, Project[]>()
  for (const p of projects) {
    for (const id of p.techs) {
      const lista = mapa.get(id)
      if (lista) lista.push(p)
      else mapa.set(id, [p])
    }
  }
  return mapa
})()

export const todasLasTechs = Object.keys(techs) as TechId[]

export function usosDe(id: TechId): number {
  return proyectosPorTech.get(id)?.length ?? 0
}
