import { Encabezado } from '../components/organisms/Encabezado'
import { PiePagina } from '../components/organisms/PiePagina'
import { PlantillaPrincipal } from '../templates/PlantillaPrincipal'

export function PaginaInicio({ modoClaro, onAlternarTema }) {
  const rutaIcono = `${import.meta.env.BASE_URL}icon.png`
  const elementosNavegacion = [
    { destino: '#inicio', etiqueta: 'Inicio' },
    { destino: '#sobre-mi', etiqueta: 'Sobre mí' },
    { destino: '#proyectos', etiqueta: 'Proyectos' },
    { destino: '#contacto', etiqueta: 'Contacto' },
  ]

  return (
    <PlantillaPrincipal
      encabezado={
        <Encabezado
          rutaIcono={rutaIcono}
          elementosNavegacion={elementosNavegacion}
          modoClaro={modoClaro}
          onAlternarTema={onAlternarTema}
        />
      }
      footer={
        <PiePagina
          nombre="Nombre: Bayron Urrutia Flores"
          ubicacion="Ubicación: El Bosque, Región Metropolitana"
          correo="Correo: bayron221906@gmail.com"
          elementosNavegacion={elementosNavegacion}
          firma="© 2026 Bayron Urrutia"
        />
      }
    />
  )
}
