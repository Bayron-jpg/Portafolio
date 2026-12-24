import { useState } from 'react'
import { Button } from 'react-bootstrap'
import { copiarTextoAlPortapapeles } from '../../utils/copiarTextoAlPortapapeles'

export function BotonCopiarCorreo({ correo }) {
  const [mensaje, setMensaje] = useState('')

  async function copiarCorreo() {
    try {
      await copiarTextoAlPortapapeles(correo)
      setMensaje('Correo copiado.')
    } catch {
      setMensaje('No se pudo copiar. Copia el correo manualmente.')
    }
  }

  return (
    <div className="footer__copy">
      <Button
        variant="outline-secondary"
        className="footer__copy-button"
        size="sm"
        onClick={copiarCorreo}
      >
        Copiar correo
      </Button>
      <span className="footer__status" aria-live="polite">
        {mensaje}
      </span>
    </div>
  )
}
