import { DetalleProyecto } from '../components/organisms/DetalleProyecto'
import { PlantillaPrincipal } from '../templates/PlantillaPrincipal'

export function PaginaDetalleProyecto({
  proyecto,
  modoClaro,
  onAlternarTema,
}) {
  return (
    <PlantillaPrincipal modoClaro={modoClaro} onAlternarTema={onAlternarTema}>
      <DetalleProyecto proyecto={proyecto} />
    </PlantillaPrincipal>
  )
}
