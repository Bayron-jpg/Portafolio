import { PresentacionInicio } from '../components/organisms/PresentacionInicio'
import { SeccionSobreMi } from '../components/organisms/SeccionSobreMi'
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
      <SeccionSobreMi />
      <SeccionProyectos
        proyectosAcademicos={proyectosAcademicos}
        proyectosIndividuales={proyectosIndividuales}
      />
    </PlantillaPrincipal>
  )
}
