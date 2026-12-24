import { BotonNavegacionExtremos } from '../components/atoms/BotonNavegacionExtremos'
import { Encabezado } from '../components/organisms/Encabezado'
import { PiePagina } from '../components/organisms/PiePagina'

const elementosNavegacion = [
  { destino: '#inicio', etiqueta: 'Inicio' },
  { destino: '#sobre-mi', etiqueta: 'Sobre mí' },
  { destino: '#proyectos', etiqueta: 'Proyectos' },
  { destino: '#contacto', etiqueta: 'Contacto' },
]

export function PlantillaPrincipal({ children, modoClaro, onAlternarTema }) {
  const rutaIcono = `${import.meta.env.BASE_URL}icon.png`

  return (
    <>
      <Encabezado
        rutaIcono={rutaIcono}
        elementosNavegacion={elementosNavegacion}
        modoClaro={modoClaro}
        onAlternarTema={onAlternarTema}
      />
      <main>{children}</main>
      <PiePagina
        nombre="Bayron Urrutia Flores"
        ubicacion="El Bosque, Región Metropolitana"
        telefono="+56 9 6548 5519"
        correo="bayron221906@gmail.com"
        elementosNavegacion={elementosNavegacion}
        firma="© 2026 Bayron Urrutia"
      />
      <BotonNavegacionExtremos />
    </>
  )
}
