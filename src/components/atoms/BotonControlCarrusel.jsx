export function BotonControlCarrusel({ direccion, onClick }) {
  const anterior = direccion === 'anterior'

  return (
    <button
      type="button"
      className={`capturas-carrusel__control capturas-carrusel__control--${direccion}`}
      onClick={onClick}
      aria-label={anterior ? 'Captura anterior' : 'Captura siguiente'}
    >
      {anterior ? '‹' : '›'}
    </button>
  )
}
