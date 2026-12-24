import { useEffect, useRef } from 'react'
import { SeccionProyectos } from '../components/organisms/SeccionProyectos'
import { TextHoverEffect } from '../components/ui/text-hover-effect'
import {
  proyectosAcademicos,
  proyectosIndividuales,
} from '../data/proyectos'
import { PlantillaPrincipal } from '../templates/PlantillaPrincipal'

export function PaginaInicio({ modoClaro, onAlternarTema }) {
  const heroRef = useRef(null)

  useEffect(() => {
    const hero = heroRef.current
    if (!hero) return

    const observador = new IntersectionObserver(
      ([entrada]) => {
        const avance = entrada.intersectionRatio
        hero.style.setProperty(
          '--avance-efecto',
          `${avance * 100}%`,
        )
      },
      {
        threshold: Array.from({ length: 21 }, (_, indice) => indice / 20),
      },
    )

    observador.observe(hero)
    return () => observador.disconnect()
  }, [])

  return (
    <PlantillaPrincipal modoClaro={modoClaro} onAlternarTema={onAlternarTema}>
      <section
        ref={heroRef}
        className="inicio-hero"
        aria-label="Presentación"
      >
        <TextHoverEffect text="Bayron Urrutia" />
        <p className="inicio-subtitulo">
          Analista Programador - Desarrollador FullStack
        </p>
      </section>
      <SeccionProyectos
        proyectosAcademicos={proyectosAcademicos}
        proyectosIndividuales={proyectosIndividuales}
      />
    </PlantillaPrincipal>
  )
}
