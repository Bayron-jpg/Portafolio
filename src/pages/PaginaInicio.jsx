import { SeccionProyectos } from '../components/organisms/SeccionProyectos'
import {
  proyectosAcademicos,
  proyectosIndividuales,
} from '../data/proyectos'
import { PlantillaPrincipal } from '../templates/PlantillaPrincipal'

export function PaginaInicio({ modoClaro, onAlternarTema }) {
  return (
    <PlantillaPrincipal modoClaro={modoClaro} onAlternarTema={onAlternarTema}>
      <SeccionProyectos
        proyectosAcademicos={proyectosAcademicos}
        proyectosIndividuales={proyectosIndividuales}
      />
    </PlantillaPrincipal>
  )
}
