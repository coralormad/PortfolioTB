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

  return (
    <>
      <Fondo />
      <Header />
      <main>
        <Inicio />
        <Enfoque />
        <Proyectos />
        <Tecnologias />
        <Contacto />
      </main>
      <Pie />
    </>
  )
}

export default App
