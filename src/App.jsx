import { useCallback, useState } from 'react'
import './App.css'
import { AnimacionBienvenida } from './components/organisms/AnimacionBienvenida'
import { PaginaInicio } from './pages/PaginaInicio'
import { PaginaDetalleProyecto } from './pages/PaginaDetalleProyecto'
import { useTema } from './hooks/useTema.jsx'
import { useRutaHash } from './hooks/useRutaHash.jsx'
import { obtenerProyectoPorId } from './services/obtenerProyectoPorId'

function App() {
  const { modoClaro, alternarTema } = useTema()
  const [animacionCompletada, setAnimacionCompletada] = useState(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const proyectoId = useRutaHash(animacionCompletada)

  const completarAnimacion = useCallback(() => {
    setAnimacionCompletada(true)
  }, [])

  const proyecto = obtenerProyectoPorId(proyectoId)

  if (!animacionCompletada) {
    return <AnimacionBienvenida onCompletar={completarAnimacion} />
  }

  if (proyecto) {
    return (
      <PaginaDetalleProyecto
        proyecto={proyecto}
        modoClaro={modoClaro}
        onAlternarTema={alternarTema}
      />
    )
  }

  return (
    <PaginaInicio
      modoClaro={modoClaro}
      onAlternarTema={alternarTema}
    />
  )
}

export default App
