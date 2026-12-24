import { Card } from 'react-bootstrap'

export function TarjetaProyecto({ proyecto }) {
  const { imagen, titulo, descripcion, tecnologias = [], enlace } = proyecto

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
        <Card.Title>{titulo}</Card.Title>
        <Card.Text>{descripcion}</Card.Text>
        {tecnologias.length > 0 && (
          <ul className="proyecto-card__tecnologias" aria-label="Tecnologías">
            {tecnologias.map((tecnologia) => (
              <li key={tecnologia}>{tecnologia}</li>
            ))}
          </ul>
        )}
      </Card.Body>
      {enlace && (
        <Card.Footer>
          <Card.Link href={enlace}>Ver proyecto</Card.Link>
        </Card.Footer>
      )}
    </Card>
  )
}
