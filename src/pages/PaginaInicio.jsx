import { SeccionProyectos } from '../components/organisms/SeccionProyectos'
import { TextHoverEffect } from '../components/ui/text-hover-effect'
import { proyectos } from '../data/proyectos'
import { PlantillaPrincipal } from '../templates/PlantillaPrincipal'

export function PaginaInicio({ modoClaro, onAlternarTema }) {
  return (
    <PlantillaPrincipal modoClaro={modoClaro} onAlternarTema={onAlternarTema}>
      <section className="inicio-hero" aria-label="Presentación">
        <TextHoverEffect text="Bayron Urrutia" />
        <p className="inicio-subtitulo">
          Analista Programador - Desarrollador FullStack
        </p>
      </section>
      <SeccionProyectos proyectos={proyectos} />
    </PlantillaPrincipal>
  )
}
