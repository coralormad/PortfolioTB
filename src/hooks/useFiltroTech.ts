import { useCallback, useState } from 'react'
import { techs, type TechId } from '../data/techs'

const PARAMETRO = 'tech'

function leerDeUrl(): TechId | null {
  const valor = new URLSearchParams(window.location.search).get(PARAMETRO)
  return valor && valor in techs ? (valor as TechId) : null
}

function escribirEnUrl(tech: TechId | null) {
  const url = new URL(window.location.href)
  if (tech) url.searchParams.set(PARAMETRO, tech)
  else url.searchParams.delete(PARAMETRO)
  window.history.replaceState(window.history.state, '', url)
}

export function useFiltroTech() {
  const [tech, setTech] = useState<TechId | null>(leerDeUrl)

  const elegir = useCallback((nueva: TechId | null) => {
    setTech(nueva)
    escribirEnUrl(nueva)
  }, [])

  const alternar = useCallback(
    (id: TechId) => {
      elegir(tech === id ? null : id)
    },
    [tech, elegir],
  )

  return { tech, alternar, elegir }
}
