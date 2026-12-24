export function CapturaPrincipalProyecto({ titulo, imagen }) {
  return (
    <figure className="detalle-proyecto__captura-principal">
      {imagen ? (
        <img src={imagen} alt={`Captura principal de ${titulo}`} />
      ) : (
        <div className="detalle-proyecto__captura-vacia">
          Captura principal pendiente
        </div>
      )}
    </figure>
  )
}
