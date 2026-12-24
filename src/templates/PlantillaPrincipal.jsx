import { BotonNavegacionExtremos } from '../components/atoms/BotonNavegacionExtremos'
import { Encabezado } from '../components/organisms/Encabezado'
import { PiePagina } from '../components/organisms/PiePagina'

export function PlantillaPrincipal({
  children,
  modoClaro,
  onAlternarTema,
  perfil,
  elementosNavegacion,
}) {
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
        perfil={perfil}
        elementosNavegacion={elementosNavegacion}
      />
      <BotonNavegacionExtremos />
    </>
  )
}
