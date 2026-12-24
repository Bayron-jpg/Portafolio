import { ContenidoHitoSobreMi } from './ContenidoHitoSobreMi'
import { MarcadorHito } from '../atoms/MarcadorHito'

export function TarjetaHitoSobreMi({ hito, numero }) {
  return (
    <li className={`sobre-mi__hito sobre-mi__hito--${hito.tono}`}>
      <MarcadorHito numero={numero} />
      <article className="sobre-mi__tarjeta">
        <header className="sobre-mi__tarjeta-encabezado">
          <span className="sobre-mi__etiqueta">{hito.etiqueta}</span>
          <h3 className="sobre-mi__hito-titulo">{hito.titulo}</h3>
        </header>
        <ContenidoHitoSobreMi
          elementos={hito.elementos}
          tipo={hito.tipo}
        />
      </article>
    </li>
  )
}
