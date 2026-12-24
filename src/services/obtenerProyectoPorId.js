import { capturas } from '../data/capturas'
import { proyectos } from '../data/proyectos'

export function obtenerProyectoPorId(proyectoId) {
  const proyecto = proyectos.find(({ id }) => id === proyectoId)
  if (!proyecto) return null

  const datosCapturas = capturas.find(
    ({ proyectoId: idCaptura }) => idCaptura === proyectoId,
  )

  return {
    ...proyecto,
    capturaPrincipal: datosCapturas?.capturaPrincipal,
    capturasAdicionales: datosCapturas?.capturasAdicionales ?? [],
  }
}
