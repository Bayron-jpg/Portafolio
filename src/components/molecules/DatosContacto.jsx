import { BotonCopiarCorreo } from '../atoms/BotonCopiarCorreo'
import { EnlacesRedesSociales } from './EnlacesRedesSociales'

export function DatosContacto({ nombre, ubicacion, telefono, correo }) {
  return (
    <section className="footer__contact">
      <h2 className="footer__heading">Contacto</h2>
      <p>
        <strong>Nombre:</strong> {nombre}
      </p>
      <p>
        <strong>Ubicación:</strong> {ubicacion}
      </p>
      <p>
        <strong>Teléfono:</strong>{' '}
        <span>{telefono}</span>
      </p>
      <div className="footer__email">
        <div className="footer__email-address">
          <strong>Correo:</strong>
          <span>{correo}</span>
        </div>
        <BotonCopiarCorreo correo={correo} />
      </div>
      <EnlacesRedesSociales />
    </section>
  )
}
