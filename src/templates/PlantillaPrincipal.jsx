export function PlantillaPrincipal({ encabezado, children, footer }) {
  return (
    <>
      {encabezado}
      <main>{children}</main>
      {footer}
    </>
  )
}
