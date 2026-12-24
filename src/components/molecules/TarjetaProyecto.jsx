import { Button, Card } from 'react-bootstrap'

export function TarjetaProyecto({ proyecto }) {
  const {
    imagen,
    titulo,
    descripcion,
    tecnologias = [],
    enlace,
    descarga,
    github,
    id,
  } = proyecto

  return (
    <Card className="proyecto-card h-100">
      {imagen ? (
        <Card.Img
          variant="top"
          src={imagen}
          alt={`Vista previa de ${titulo}`}
        />
      ) : (
        <div className="proyecto-card__preview" aria-hidden="true">
          Vista previa del proyecto
        </div>
      )}
      <Card.Body>
        <Card.Title>
          {id ? (
            <Card.Link
              href={`#proyecto/${id}`}
              className="proyecto-card__detalle stretched-link"
              aria-label={`Ver detalles de ${titulo}`}
            >
              {titulo}
            </Card.Link>
          ) : (
            titulo
          )}
        </Card.Title>
        <Card.Text>{descripcion}</Card.Text>
        {tecnologias.length > 0 && (
          <ul className="proyecto-card__tecnologias" aria-label="Tecnologías">
            {tecnologias.map((tecnologia) => (
              <li key={tecnologia}>{tecnologia}</li>
            ))}
          </ul>
        )}
      </Card.Body>
      {(enlace || descarga || github) && (
        <Card.Footer className="d-flex align-items-center gap-3">
          {enlace && (
            <Card.Link href={enlace} className="proyecto-card__enlace">
              Ver proyecto
            </Card.Link>
          )}
          {descarga && (
            <Button href={descarga} className="proyecto-card__download">
              Descargar
            </Button>
          )}
          {github && (
            <Button
              href={github}
              target="_blank"
              rel="noreferrer"
              className="boton-github"
            >
              Ver en GitHub
            </Button>
          )}
        </Card.Footer>
      )}
    </Card>
  )
}
