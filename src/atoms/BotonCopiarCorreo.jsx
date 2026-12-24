import { useState } from 'react'
import { Button } from 'react-bootstrap'

export function BotonCopiarCorreo({ correo }) {
  const [mensaje, setMensaje] = useState('')

  async function copiarCorreo() {
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error('Clipboard API is unavailable')
      }

      await navigator.clipboard.writeText(correo)
      setMensaje('Correo copiado.')
    } catch {
      setMensaje('No se pudo copiar. Copia el correo manualmente.')
    }
  }

  return (
    <div className="footer__copy">
      <Button variant="outline-light" size="sm" onClick={copiarCorreo}>
        Copiar correo
      </Button>
      <span className="footer__status" aria-live="polite">
        {mensaje}
      </span>
    </div>
  )
}
