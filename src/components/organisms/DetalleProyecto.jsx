import { Button, Container } from 'react-bootstrap'
import { GaleriaCapturasProyecto } from '../molecules/GaleriaCapturasProyecto'

export function DetalleProyecto({ proyecto }) {
  const {
    categoria,
    capturaPrincipal,
    capturasAdicionales = [],
    descripcion,
    descarga,
    github,
    enlace,
    tecnologias = [],
    titulo,
  } = proyecto

  return (
    <article className="detalle-proyecto">
      <Container>
        <Button
          href="#proyectos"
          variant="outline-secondary"
          className="detalle-proyecto__volver"
        >
          ← Volver a proyectos
        </Button>
        <header className="detalle-proyecto__encabezado">
          <p className="detalle-proyecto__categoria">
            {categoria === 'individual'
              ? 'Proyecto individual'
              : 'Proyecto académico'}
          </p>
          <h1 className="detalle-proyecto__titulo">{titulo}</h1>
          <p className="detalle-proyecto__descripcion">{descripcion}</p>
        </header>

        <GaleriaCapturasProyecto
          titulo={titulo}
          capturaPrincipal={capturaPrincipal}
          capturasAdicionales={capturasAdicionales}
        />

        {(tecnologias.length > 0 || enlace || descarga || github) && (
          <div className="detalle-proyecto__acciones">
            {tecnologias.length > 0 && (
              <ul
                className="proyecto-card__tecnologias"
                aria-label="Tecnologías"
              >
                {tecnologias.map((tecnologia) => (
                  <li key={tecnologia}>{tecnologia}</li>
                ))}
              </ul>
            )}
            {enlace && (
              <Button href={enlace} variant="outline-secondary">
                Ver proyecto
              </Button>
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
          </div>
        )}
      </Container>
    </article>
  )
}
