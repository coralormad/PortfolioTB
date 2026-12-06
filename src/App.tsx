import { useCallback, useState } from 'react'
import type { TechId } from './data/techs'
import Header from './components/Header/Header'
import Inicio from './components/Inicio/Inicio'
import Enfoque from './components/Enfoque/Enfoque'
import Proyectos from './components/Proyectos/Proyectos'
import Tecnologias from './components/Tecnologias/Tecnologias'
import Fondo from './components/Fondo/Fondo'
import Contacto from './components/Contacto/Contacto'
import Pie from './components/Pie/Pie'
import { useBotonesMagneticos } from './hooks/useBotonesMagneticos'

function App() {
  useBotonesMagneticos()
  const [techActiva, setTechActiva] = useState<TechId | null>(null)
  const alternarTech = useCallback(
    (id: TechId) => setTechActiva((actual) => (actual === id ? null : id)),
    [],
  )

  return (
    <>
      <Fondo />
      <Header />
      <main>
        <Inicio />
        <Enfoque />
        <Proyectos techActiva={techActiva} onTech={alternarTech} />
        <Tecnologias techActiva={techActiva} onTech={alternarTech} />
        <Contacto />
      </main>
      <Pie />
    </>
  )
}

export default App
