export function ListaTecnologias({ elementos }) {
  return (
    <div className="sobre-mi__tecnologias">
      {elementos.map(({ categoria, tecnologias }) => (
        <section key={categoria} className="sobre-mi__tecnologias-grupo">
          <h4 className="sobre-mi__tecnologias-categoria">{categoria}</h4>
          <ul className="sobre-mi__tecnologias-lista">
            {tecnologias.map((tecnologia) => (
              <li key={tecnologia}>{tecnologia}</li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
