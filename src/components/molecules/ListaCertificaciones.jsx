export function ListaCertificaciones({ elementos }) {
  return (
    <ul className="sobre-mi__certificaciones">
      {elementos.map((certificacion) => (
        <li
          key={certificacion.nombre}
          className="sobre-mi__certificacion"
        >
          <strong className="sobre-mi__certificacion-entidad">
            {certificacion.entidad}
          </strong>
          <span className="sobre-mi__certificacion-nombre">
            {certificacion.nombre}
          </span>
        </li>
      ))}
    </ul>
  )
}
