export function ListaEstudios({ elementos }) {
  return (
    <ol className="sobre-mi__estudios">
      {elementos.map((estudio) => (
        <li key={estudio.periodo} className="sobre-mi__estudio">
          <span className="sobre-mi__estudio-periodo">{estudio.periodo}</span>
          <span className="sobre-mi__estudio-nivel">{estudio.nivel}</span>
          <strong className="sobre-mi__estudio-institucion">
            {estudio.institucion}
          </strong>
        </li>
      ))}
    </ol>
  )
}
