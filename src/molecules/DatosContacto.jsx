import { BotonCopiarCorreo } from '../atoms/BotonCopiarCorreo'

export function DatosContacto({ nombre, ubicacion, correo }) {
  return (
    <section className="footer__contact">
      <h2 className="footer__heading">Contacto</h2>
      <p>{nombre}</p>
      <p>{ubicacion}</p>
      <div className="footer__email">
        <a href={`mailto:${correo}`}>{correo}</a>
        <BotonCopiarCorreo correo={correo} />
      </div>
    </section>
  )
}
