import { ListaCertificaciones } from './ListaCertificaciones'
import { ListaEstudios } from './ListaEstudios'
import { ListaExperiencias } from './ListaExperiencias'
import { ListaHabilidades } from './ListaHabilidades'
import { ListaProyectosSobreMi } from './ListaProyectosSobreMi'
import { ListaTecnologias } from './ListaTecnologias'

const listasPorTipo = {
  certificaciones: ListaCertificaciones,
  estudios: ListaEstudios,
  experiencias: ListaExperiencias,
  habilidades: ListaHabilidades,
  proyectos: ListaProyectosSobreMi,
  tecnologias: ListaTecnologias,
}

export function ContenidoHitoSobreMi({ elementos, tipo }) {
  const Lista = listasPorTipo[tipo]

  if (!Lista) {
    throw new Error(`Tipo de contenido de Sobre mí desconocido: ${tipo}`)
  }

  return <Lista elementos={elementos} />
}
