import { DetalleProyecto } from '../components/organisms/DetalleProyecto'
import { elementosNavegacion } from '../data/navegacion'
import { perfil } from '../data/perfil'
import { PlantillaPrincipal } from '../templates/PlantillaPrincipal'

export function PaginaDetalleProyecto({
  proyecto,
  modoClaro,
  onAlternarTema,
}) {
  return (
    <PlantillaPrincipal
      modoClaro={modoClaro}
      onAlternarTema={onAlternarTema}
      perfil={perfil}
      elementosNavegacion={elementosNavegacion}
    >
      <DetalleProyecto proyecto={proyecto} />
    </PlantillaPrincipal>
  )
}
