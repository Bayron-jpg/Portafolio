import { useEffect, useRef, useState } from 'react'

export function BotonNavegacionExtremos() {
  const [visibilidad, setVisibilidad] = useState(null)
  const [botonVisible, setBotonVisible] = useState(false)
  const temporizador = useRef(null)

  useEffect(() => {
    const encabezado = document.getElementById('inicio')
    const pie = document.getElementById('contacto')

    if (!encabezado || !pie) return

    const observador = new IntersectionObserver(
      (entradas) => {
        setVisibilidad((actual) => {
          const siguiente = actual || { encabezado: false, pie: false }

          return entradas.reduce((estado, entrada) => {
            if (entrada.target === encabezado) {
              return { ...estado, encabezado: entrada.isIntersecting }
            }

            if (entrada.target === pie) {
              return { ...estado, pie: entrada.isIntersecting }
            }

            return estado
          }, siguiente)
        })
      },
      { threshold: 0.1 },
    )

    observador.observe(encabezado)
    observador.observe(pie)

    return () => observador.disconnect()
  }, [])

  const debeMostrar =
    visibilidad && !(visibilidad.encabezado && visibilidad.pie)

  useEffect(() => {
    if (!debeMostrar) return

    const mostrarTemporalmente = () => {
      setBotonVisible(true)
      window.clearTimeout(temporizador.current)
      temporizador.current = window.setTimeout(
        () => setBotonVisible(false),
        2000,
      )
    }

    mostrarTemporalmente()
    window.addEventListener('scroll', mostrarTemporalmente, { passive: true })

    return () => {
      window.removeEventListener('scroll', mostrarTemporalmente)
      window.clearTimeout(temporizador.current)
    }
  }, [debeMostrar])

  if (!visibilidad) return null

  const subir = visibilidad.pie
  const estaVisible = Boolean(debeMostrar && botonVisible)

  function desplazar() {
    const destino = document.getElementById(subir ? 'inicio' : 'contacto')
    const movimientoReducido = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    destino?.scrollIntoView({
      behavior: movimientoReducido ? 'auto' : 'smooth',
      block: 'start',
    })
  }

  return (
    <button
      type="button"
      className={[
        'navegacion-extremos',
        subir ? 'navegacion-extremos--arriba' : 'navegacion-extremos--abajo',
        estaVisible
          ? 'navegacion-extremos--visible'
          : 'navegacion-extremos--oculto',
      ].join(' ')}
      onClick={desplazar}
      aria-label={subir ? 'Ir al inicio' : 'Ir al contacto'}
      title={subir ? 'Ir al inicio' : 'Ir al contacto'}
      aria-hidden={!estaVisible}
      tabIndex={estaVisible ? 0 : -1}
    >
      <span aria-hidden="true">{subir ? '↑' : '↓'}</span>
    </button>
  )
}
