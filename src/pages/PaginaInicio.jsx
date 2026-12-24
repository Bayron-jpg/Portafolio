import { PresentacionInicio } from '../components/organisms/PresentacionInicio'
import { SeccionProyectos } from '../components/organisms/SeccionProyectos'
import {
  proyectosAcademicos,
  proyectosIndividuales,
} from '../data/proyectos'
import { elementosNavegacion } from '../data/navegacion'
import { perfil } from '../data/perfil'
import { PlantillaPrincipal } from '../templates/PlantillaPrincipal'

export function PaginaInicio({ modoClaro, onAlternarTema }) {
  return (
    <PlantillaPrincipal
      modoClaro={modoClaro}
      onAlternarTema={onAlternarTema}
      perfil={perfil}
      elementosNavegacion={elementosNavegacion}
    >
      <PresentacionInicio perfil={perfil} />
      <SeccionProyectos
        proyectosAcademicos={proyectosAcademicos}
        proyectosIndividuales={proyectosIndividuales}
      />
    </PlantillaPrincipal>
  )
}
