import { useEffect } from 'react'

export function AnimacionBienvenida({ onCompletar }) {
  useEffect(() => {
    const temporizador = window.setTimeout(onCompletar, 2500)
    return () => window.clearTimeout(temporizador)
  }, [onCompletar])

  return (
    <div className="animacion-bienvenida" aria-hidden="true">
      <span
        className="animacion-bienvenida__circulo"
        onAnimationEnd={onCompletar}
      />
      <span className="animacion-bienvenida__titulo">Bienvenido(a)  :)</span>
    </div>
  )
}
