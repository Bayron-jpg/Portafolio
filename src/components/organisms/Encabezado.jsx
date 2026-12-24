import { useState } from 'react'
import { Button, Container, Nav, Navbar } from 'react-bootstrap'

export function Encabezado({
  rutaIcono,
  elementosNavegacion = [],
  modoClaro,
  onAlternarTema,
}) {
  const [destinoActivo, setDestinoActivo] = useState(null)
  const [expandido, setExpandido] = useState(false)

  return (
    <Navbar
      id="inicio"
      expand="md"
      className="header"
      expanded={expandido}
      onToggle={setExpandido}
    >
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
                onClick={() => {
                  setDestinoActivo(destino)
                  setExpandido(false)
                }}
              >
                {etiqueta}
              </Nav.Link>
            ))}
          </Nav>
        </Navbar.Collapse>
        <Button
          type="button"
          className="header__theme-toggle"
          onClick={onAlternarTema}
          aria-label={`Cambiar a modo ${modoClaro ? 'oscuro' : 'claro'}`}
          title={`Cambiar a modo ${modoClaro ? 'oscuro' : 'claro'}`}
        >
          <span aria-hidden="true">{modoClaro ? '☾' : '☼'}</span>
        </Button>
      </Container>
    </Navbar>
  )
}
