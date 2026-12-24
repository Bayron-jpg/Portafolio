import { Container } from 'react-bootstrap'

export function PresentacionInicio({ perfil }) {
  return (
    <section
      className="presentacion-inicio"
      aria-labelledby="presentacion-inicio-titulo"
    >
      <Container>
        <div className="presentacion-inicio__contenido">
          <p className="presentacion-inicio__saludo">Hola!, mi nombre es...</p>
          <h1
            id="presentacion-inicio-titulo"
            className="presentacion-inicio__titulo"
          >
            {perfil.nombre}
          </h1>
          <p className="presentacion-inicio__rol">
            {perfil.profesion}
          </p>
          <p className="presentacion-inicio__correo">
            {perfil.correo}
          </p>
          <p className="presentacion-inicio__ubicacion">
            {perfil.ubicacion}
          </p>
        </div>
      </Container>
    </section>
  )
}
