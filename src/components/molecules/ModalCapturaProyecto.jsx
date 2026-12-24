import { Modal } from 'react-bootstrap'

export function ModalCapturaProyecto({ show, onHide, captura, tituloProyecto }) {
  return (
    <Modal
      show={show}
      onHide={onHide}
      centered
      size="xl"
      animation={false}
      className="capturas-modal"
      aria-labelledby="captura-ampliada-titulo"
    >
      <Modal.Header closeButton>
        <Modal.Title id="captura-ampliada-titulo">
          {captura.titulo}
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <p className="capturas-modal__grupo">
          {captura.grupo || 'Capturas adicionales'}
        </p>
        <img
          className="capturas-modal__imagen"
          src={captura.imagen}
          alt={`${captura.titulo} de ${tituloProyecto}`}
        />
      </Modal.Body>
    </Modal>
  )
}
