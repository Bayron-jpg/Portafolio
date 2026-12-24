export function ListaHabilidades({ elementos }) {
  return (
    <ul className="sobre-mi__habilidades">
      {elementos.map((habilidad) => (
        <li key={habilidad}>{habilidad}</li>
      ))}
    </ul>
  )
}
