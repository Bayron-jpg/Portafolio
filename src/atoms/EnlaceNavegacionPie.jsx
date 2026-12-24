import { Nav } from 'react-bootstrap'

export function EnlaceNavegacionPie({ destino, etiqueta }) {
  return (
    <Nav.Link href={destino}>
      {etiqueta}
    </Nav.Link>
  )
}
