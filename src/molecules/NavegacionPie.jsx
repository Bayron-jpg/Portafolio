import { Nav } from 'react-bootstrap'
import { EnlaceNavegacionPie } from '../atoms/EnlaceNavegacionPie'

export function NavegacionPie({ elementos = [] }) {
  return (
    <nav aria-label="Navegación del pie de página">
      <h2 className="footer__heading">Navegación</h2>
      <Nav className="footer__navigation">
        {elementos.map(({ destino, etiqueta }) => (
          <EnlaceNavegacionPie
            key={destino}
            destino={destino}
            etiqueta={etiqueta}
          />
        ))}
      </Nav>
    </nav>
  )
}
