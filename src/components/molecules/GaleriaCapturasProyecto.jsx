import { Col, Row } from 'react-bootstrap'

export function GaleriaCapturasProyecto({
  titulo,
  capturaPrincipal,
  capturasAdicionales = [],
}) {
  return (
    <>
      <figure className="detalle-proyecto__captura-principal">
        {capturaPrincipal ? (
          <img
            src={capturaPrincipal}
            alt={`Captura principal de ${titulo}`}
          />
        ) : (
          <div className="detalle-proyecto__captura-vacia">
            Captura principal pendiente
          </div>
        )}
      </figure>

      <section
        className="detalle-proyecto__adicionales"
        aria-labelledby="capturas-adicionales-titulo"
      >
        <h2 id="capturas-adicionales-titulo">Capturas adicionales</h2>
        {capturasAdicionales.length > 0 ? (
          <Row className="g-4">
            {capturasAdicionales.map((captura, index) => (
              <Col key={`${titulo}-captura-${index}`} xs={12} md={6}>
                <figure className="detalle-proyecto__captura">
                  <img
                    src={captura}
                    alt={`Captura ${index + 1} de ${titulo}`}
                  />
                </figure>
              </Col>
            ))}
          </Row>
        ) : (
          <p className="detalle-proyecto__sin-capturas">
            Aún no hay capturas adicionales para este proyecto.
          </p>
        )}
      </section>
    </>
  )
}
