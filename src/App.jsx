import './App.css'
import { PaginaInicio } from './pages/PaginaInicio'
import { useTema } from './hooks/useTema.jsx'

function App() {
  const { modoClaro, alternarTema } = useTema()

  return (
    <PaginaInicio
      modoClaro={modoClaro}
      onAlternarTema={alternarTema}
    />
  )
}

export default App
