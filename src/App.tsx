import Header from './components/Header/Header'
import Inicio from './components/Inicio/Inicio'
import Enfoque from './components/Enfoque/Enfoque'
import Proyectos from './components/Proyectos/Proyectos'
import Tecnologias from './components/Tecnologias/Tecnologias'
import Fondo from './components/Fondo/Fondo'
import Contacto from './components/Contacto/Contacto'
import Pie from './components/Pie/Pie'
import { useBotonesMagneticos } from './hooks/useBotonesMagneticos'
import { useFiltroTech } from './hooks/useFiltroTech'

function App() {
  useBotonesMagneticos()
  const { tech, alternar, elegir } = useFiltroTech()

  return (
    <>
      <Fondo />
      <Header />
      <main>
        <Inicio />
        <Enfoque />
        <Proyectos tech={tech} onAlternar={alternar} onQuitar={() => elegir(null)} />
        <Tecnologias tech={tech} onElegir={elegir} />
        <Contacto />
      </main>
      <Pie />
    </>
  )
}

export default App
