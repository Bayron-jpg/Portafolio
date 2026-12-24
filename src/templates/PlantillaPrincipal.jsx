export function PlantillaPrincipal({ encabezado, children }) {
  return (
    <>
      {encabezado}
      <main>{children}</main>
    </>
  )
}
