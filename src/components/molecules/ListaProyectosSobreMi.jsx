export function ListaProyectosSobreMi({ elementos }) {
  return (
    <ul className="sobre-mi__proyectos-lista">
      {elementos.map((proyecto) => (
        <li key={proyecto.id} className="sobre-mi__proyecto">
          <strong className="sobre-mi__proyecto-titulo">
            {proyecto.titulo}
          </strong>
          <span className="sobre-mi__proyecto-descripcion">
            {proyecto.descripcion}
          </span>
        </li>
      ))}
    </ul>
  )
}
