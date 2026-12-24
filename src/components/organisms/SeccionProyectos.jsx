import { Col, Container, Row } from 'react-bootstrap'
import { TarjetaProyecto } from '../molecules/TarjetaProyecto'

const categorias = [
  { id: 'individual', titulo: 'Proyecto individual' },
  { id: 'academico', titulo: 'Proyectos académicos' },
]

export function SeccionProyectos({ proyectos = [] }) {
  const grupos = categorias
    .map((categoria) => ({
      ...categoria,
      proyectos: proyectos.filter(
        (proyecto) => proyecto.categoria === categoria.id,
      ),
    }))
    .filter((grupo) => grupo.proyectos.length > 0)

  return (
    <section
      id="proyectos"
      className="proyectos"
      aria-labelledby="proyectos-titulo"
    >
      <Container>
        <h2 id="proyectos-titulo" className="proyectos__titulo">
          Proyectos
        </h2>
        {grupos.length > 0 ? (
          grupos.map((grupo) => (
            <section
              key={grupo.id}
              className="proyectos__grupo"
              aria-labelledby={`proyectos-${grupo.id}`}
            >
              <h3
                id={`proyectos-${grupo.id}`}
                className="proyectos__grupo-titulo"
              >
                {grupo.titulo}
              </h3>
              <Row className="g-4">
                {grupo.proyectos.map((proyecto) => (
                  <Col key={proyecto.id} xs={12} md={6} lg={4}>
                    <TarjetaProyecto proyecto={proyecto} />
                  </Col>
                ))}
              </Row>
            </section>
          ))
        ) : (
          <p className="proyectos__vacio">
            Próximamente agregaré mis proyectos.
          </p>
        )}
      </Container>
    </section>
  )
}
