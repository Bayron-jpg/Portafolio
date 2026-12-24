export function ListaExperiencias({ elementos }) {
  return (
    <ol className="sobre-mi__experiencias">
      {elementos.map((experiencia) => (
        <li key={experiencia.empresa} className="sobre-mi__experiencia">
          <div className="sobre-mi__experiencia-encabezado">
            <strong className="sobre-mi__experiencia-empresa">
              {experiencia.empresa}
            </strong>
            {experiencia.periodo && (
              <span className="sobre-mi__experiencia-periodo">
                {experiencia.periodo}
              </span>
            )}
          </div>
          <h4 className="sobre-mi__experiencia-cargo">{experiencia.cargo}</h4>
          {experiencia.tareas && (
            <ul className="sobre-mi__experiencia-tareas">
              {experiencia.tareas.map((tarea) => (
                <li key={tarea}>{tarea}</li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ol>
  )
}
