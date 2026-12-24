import { useEffect, useState } from 'react'

function obtenerIdProyecto(ruta) {
  const prefijoDetalle = '#proyecto/'
  return ruta.startsWith(prefijoDetalle)
    ? ruta.slice(prefijoDetalle.length)
    : null
}

export function useRutaHash(animacionCompletada) {
  const [ruta, setRuta] = useState(() => window.location.hash)
  const [proyectoId, setProyectoId] = useState(() =>
    obtenerIdProyecto(window.location.hash),
  )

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

  return proyectoId
}
