import { Col, Container, Row } from 'react-bootstrap'
import { DatosContacto } from '../molecules/DatosContacto'
import { NavegacionPie } from '../molecules/NavegacionPie'

export function PiePagina({ perfil, elementosNavegacion }) {
  return (
    <footer id="contacto" className="footer">
      <Container>
        <Row className="gy-4">
          <Col xs={12} md={8}>
            <DatosContacto
              nombre={perfil.nombreCompleto}
              ubicacion={perfil.ubicacion}
              telefono={perfil.telefono}
              correo={perfil.correo}
            />
          </Col>
          <Col xs={12} md={4}>
            <NavegacionPie elementos={elementosNavegacion} />
          </Col>
        </Row>
        <div className="footer__bottom">
          <small className="footer__signature">{perfil.firma}</small>
        </div>
      </Container>
    </footer>
  )
}
