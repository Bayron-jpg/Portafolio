import { Col, Container, Row } from 'react-bootstrap'
import { DatosContacto } from '../molecules/DatosContacto'
import { NavegacionPie } from '../molecules/NavegacionPie'

export function PiePagina({
  nombre,
  ubicacion,
  telefono,
  correo,
  elementosNavegacion,
  firma,
}) {
  return (
    <footer id="contacto" className="footer">
      <Container>
        <Row className="gy-4">
          <Col xs={12} md={8}>
            <DatosContacto
              nombre={nombre}
              ubicacion={ubicacion}
              telefono={telefono}
              correo={correo}
            />
          </Col>
          <Col xs={12} md={4}>
            <NavegacionPie elementos={elementosNavegacion} />
          </Col>
        </Row>
        <div className="footer__bottom">
          <small className="footer__signature">{firma}</small>
        </div>
      </Container>
    </footer>
  )
}
