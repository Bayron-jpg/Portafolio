import { Nav } from 'react-bootstrap'

export function NavegacionPie({ elementos = [] }) {
  return (
    <nav aria-label="Navegación del pie de página">
      <h2 className="footer__heading">Navegación</h2>
      <Nav className="footer__navigation">
        {elementos.map(({ destino, etiqueta }) => (
          <Nav.Link key={destino} href={destino}>
            {etiqueta}
          </Nav.Link>
        ))}
      </Nav>
    </nav>
  )
}
