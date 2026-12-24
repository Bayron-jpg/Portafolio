import { Container } from 'react-bootstrap'
import { TarjetaHitoSobreMi } from '../molecules/TarjetaHitoSobreMi'
import { hitosSobreMi, introduccionSobreMi } from '../../data/sobreMi'

export function SeccionSobreMi() {
  return (
    <section
      id="sobre-mi"
      className="sobre-mi"
      aria-labelledby="sobre-mi-titulo"
    >
      <Container>
        <header className="sobre-mi__encabezado">
          <p className="sobre-mi__sobretitulo">Mi recorrido</p>
          <h2 id="sobre-mi-titulo" className="sobre-mi__titulo">
            Sobre mí
          </h2>
          <p className="sobre-mi__introduccion">{introduccionSobreMi}</p>
        </header>

        <ol className="sobre-mi__linea-tiempo">
          {hitosSobreMi.map((hito, indice) => (
            <TarjetaHitoSobreMi
              key={hito.id}
              hito={hito}
              numero={String(indice + 1).padStart(2, '0')}
            />
          ))}
        </ol>
      </Container>
    </section>
  )
}
