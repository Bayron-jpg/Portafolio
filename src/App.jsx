import { useCallback, useEffect, useState } from 'react'
import './App.css'
import { proyectos } from './data/proyectos'
import { capturas } from './data/capturas'
import { AnimacionBienvenida } from './components/organisms/AnimacionBienvenida'
import { PaginaInicio } from './pages/PaginaInicio'
import { PaginaDetalleProyecto } from './pages/PaginaDetalleProyecto'
import { useTema } from './hooks/useTema.jsx'

function obtenerIdProyecto(ruta) {
  const prefijoDetalle = '#proyecto/'
  return ruta.startsWith(prefijoDetalle)
    ? ruta.slice(prefijoDetalle.length)
    : null
}

function App() {
  const { modoClaro, alternarTema } = useTema()
  const [ruta, setRuta] = useState(() => window.location.hash)
  const [proyectoId, setProyectoId] = useState(() =>
    obtenerIdProyecto(window.location.hash),
  )
  const [animacionCompletada, setAnimacionCompletada] = useState(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  const completarAnimacion = useCallback(() => {
    setAnimacionCompletada(true)
  }, [])

  useEffect(() => {
    const actualizarRuta = () => {
      const nuevaRuta = window.location.hash
      setRuta(nuevaRuta)

      const nuevoProyectoId = obtenerIdProyecto(nuevaRuta)
      if (nuevoProyectoId) {
        setProyectoId(nuevoProyectoId)
      } else if (nuevaRuta !== '#contacto') {
        setProyectoId(null)
      }
    }

    window.addEventListener('hashchange', actualizarRuta)

    return () => window.removeEventListener('hashchange', actualizarRuta)
  }, [])

  useEffect(() => {
    if (!animacionCompletada) return

    if (ruta.startsWith('#proyecto/')) {
      window.scrollTo(0, 0)
      return
    }

    const destino = ruta.slice(1)
    if (!destino) return

    const frame = window.requestAnimationFrame(() => {
      document.getElementById(destino)?.scrollIntoView()
    })

    return () => window.cancelAnimationFrame(frame)
  }, [animacionCompletada, ruta])

  const proyectoBase = proyectos.find(({ id }) => id === proyectoId)
  const proyectoCapturas = capturas.find(
    ({ proyectoId: idCaptura }) => idCaptura === proyectoId,
  )
  const proyecto = proyectoBase
    ? {
        ...proyectoBase,
        capturaPrincipal: proyectoCapturas?.capturaPrincipal,
        capturasAdicionales: proyectoCapturas?.capturasAdicionales ?? [],
      }
    : null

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
