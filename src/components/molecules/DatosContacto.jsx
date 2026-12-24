import { BotonCopiarCorreo } from '../atoms/BotonCopiarCorreo'

export function DatosContacto({ nombre, ubicacion, correo }) {
  return (
    <section className="footer__contact">
      <h2 className="footer__heading">Contacto</h2>
      <p>
        <strong>Nombre:</strong> {nombre}
      </p>
      <p>
        <strong>Ubicación:</strong> {ubicacion}
      </p>
      <div className="footer__email">
        <div className="footer__email-address">
          <strong>Correo:</strong>
          <a href={`mailto:${correo}`}>{correo}</a>
        </div>
        <BotonCopiarCorreo correo={correo} />
      </div>
      <nav className="footer__social-links" aria-label="Redes sociales">
        <a
          className="footer__social-link"
          href="https://github.com/Bayron-jpg"
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub de Bayron Urrutia"
          title="GitHub"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="currentColor"
              d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.18-3.37-1.18-.45-1.15-1.11-1.45-1.11-1.45-.9-.62.07-.61.07-.61 1 .07 1.53 1.02 1.53 1.02.89 1.53 2.33 1.09 2.9.83.09-.64.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.99 1.02-2.69-.1-.25-.44-1.27.1-2.65 0 0 .83-.27 2.75 1.03a9.56 9.56 0 0 1 5 0c1.9-1.3 2.73-1.03 2.73-1.03.55 1.38.21 2.4.11 2.65.64.7 1.02 1.6 1.02 2.69 0 3.85-2.34 4.69-4.57 4.94.36.31.68.92.68 1.86v2.76c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"
            />
          </svg>
        </a>
        <a
          className="footer__social-link"
          href="https://www.linkedin.com/in/bayurrut/"
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn de Bayron Urrutia"
          title="LinkedIn"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="currentColor"
              d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14ZM8 10H5v9h3v-9Zm-1.5-1.25a1.75 1.75 0 1 0 0-3.5 1.75 1.75 0 0 0 0 3.5ZM19 13.4c0-2.72-1.45-3.98-3.4-3.98a2.94 2.94 0 0 0-2.65 1.46V10H10v9h3v-4.45c0-1.17.22-2.3 1.67-2.3 1.43 0 1.45 1.33 1.45 2.38V19H19v-5.6Z"
            />
          </svg>
        </a>
        <a
          className="footer__social-link"
          href="https://www.facebook.com/Xeciao"
          target="_blank"
          rel="noreferrer"
          aria-label="Facebook de Bayron Urrutia"
          title="Facebook"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="currentColor"
              d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.4-.1-2.6-.1-2.6 0-4.4 1.6-4.4 4.5V10H7v3h2.8v8h3.7Z"
            />
          </svg>
        </a>
      </nav>
    </section>
  )
}
