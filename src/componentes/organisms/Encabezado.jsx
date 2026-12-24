import { useState } from 'react'
import { Container, Nav, Navbar } from 'react-bootstrap'

export function Encabezado({
  rutaIcono,
  nombreMarca,
  elementosNavegacion = [],
}) {
  const [destinoActivo, setDestinoActivo] = useState(null)

  return (
    <Navbar expand="md" className="header">
      <Container className="header__container">
        <Navbar.Brand
          href="#inicio"
          className="header__icon"
          aria-label="Ir al inicio"
        >
          <img src={rutaIcono} alt="" />
        </Navbar.Brand>

        <Navbar.Toggle
          aria-controls="navegacion-principal"
          aria-label="Abrir navegación"
        />
        <Navbar.Collapse id="navegacion-principal">
          <Nav className="header__nav ms-auto">
            {elementosNavegacion.map(({ destino, etiqueta }) => (
              <Nav.Link
                key={destino}
                href={destino}
                active={destino === destinoActivo}
                onClick={() => setDestinoActivo(destino)}
              >
                {etiqueta}
              </Nav.Link>
            ))}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}
