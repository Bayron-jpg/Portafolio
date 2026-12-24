import { proyectos } from './proyectos'

const ordenProyectos = [
  'proyecto-individual-1',
  'proyecto-academico-1',
  'proyecto-academico-2',
  'proyecto-academico-3',
]

const proyectosOrdenados = [...proyectos].sort((proyectoA, proyectoB) => {
  const indiceA = ordenProyectos.indexOf(proyectoA.id)
  const indiceB = ordenProyectos.indexOf(proyectoB.id)

  return (
    (indiceA < 0 ? ordenProyectos.length : indiceA) -
    (indiceB < 0 ? ordenProyectos.length : indiceB)
  )
})

export const introduccionSobreMi =
  'Acerca de mi trayectoria, formación técnica y bases de conocimiento.'

export const hitosSobreMi = [
  {
    id: 'formacion',
    tipo: 'estudios',
    tono: 'formacion',
    etiqueta: 'Formación académica',
    titulo: 'Estudios',
    elementos: [
      {
        periodo: '2021 - 2024',
        nivel: 'Educación media',
        institucion: 'Liceo Politécnico Ciencia y Tecnología',
      },
      {
        periodo: '2025 - Actualmente',
        nivel: 'Educación superior',
        institucion: 'Analista Programador - DuocUC',
      },
    ],
  },
  {
    id: 'experiencia-laboral',
    tipo: 'experiencias',
    tono: 'soporte',
    etiqueta: 'Experiencia laboral',
    titulo: 'Experiencia profesional',
    elementos: [
      {
        empresa: 'Empresas Carozzi S.A.',
        periodo: 'Abr/2025 - Jun/2025',
        cargo: 'Técnico en Soporte (Práctica)',
        tareas: [
          'Atención y soporte a usuarios internos.',
          'Gestión y mantención de activos TI.',
          'Soporte técnico en hardware y software.',
          'Instalación y actualización de sistemas y programas.',
          'Manejo de licencias Office 365 (E1, E3, E5).',
          'Ensamblaje y configuración de equipos.',
        ],
      },
      {
        empresa: 'Alvi',
        periodo: 'Ago/2026 - Oct/2026',
        cargo: 'Cajero/Reponedor',
        tareas: [
          'Reposición y orden de productos en sala de ventas.',
          'Atención de clientes y operación de caja.',
          'Resolución de consultas e inconvenientes durante la compra.',
          'Apoyo en la revisión de precios y disponibilidad de productos.',
          'Colaboración con el equipo para mantener una atención ágil y ordenada.',
        ],
      },
    ],
  },
  {
    id: 'stack-tecnologico',
    tipo: 'tecnologias',
    tono: 'desarrollo',
    etiqueta: 'Desarrollo',
    titulo: 'Stack tecnológico',
    elementos: [
      {
        categoria: 'Lenguajes',
        tecnologias: ['JavaScript', 'Python', 'Java', 'Kotlin'],
      },
      {
        categoria: 'Frontend',
        tecnologias: ['HTML5', 'CSS', 'JSX', 'React', 'Vite', 'Bootstrap'],
      },
      {
        categoria: 'Backend y APIs',
        tecnologias: [
          'Node.js',
          'Express.js',
          'Spring Boot',
          'API REST / JWT',
          'Microservicios',
        ],
      },
      {
        categoria: 'Bases de datos',
        tecnologias: ['MySQL', 'PostgreSQL', 'Oracle'],
      },
      {
        categoria: 'Cloud y sistemas',
        tecnologias: ['AWS (EC2)', 'Linux'],
      },
      {
        categoria: 'Desarrollo móvil',
        tecnologias: ['Android Studio'],
      },
      {
        categoria: 'Control de versiones',
        tecnologias: ['Git', 'GitHub'],
      },
      {
        categoria: 'Pruebas',
        tecnologias: ['JUnit y MockK'],
      },
    ],
  },
  {
    id: 'habilidades',
    tipo: 'habilidades',
    tono: 'competencias',
    etiqueta: 'Competencias',
    titulo: 'Habilidades y fortalezas',
    elementos: [
      'Inglés intermedio (B1).',
      'Gestión de activos TI.',
      'Ensamblaje, mantenimiento y diagnóstico de hardware.',
      'Metodologías ágiles (Scrum-RUP).',
      'Windows 10/11.',
      'Linux (nivel básico).',
      'Soporte técnico a usuarios.',
      'Resolución de problemas.',
      'Aprendizaje continuo.',
      'Adaptabilidad.',
      'Trabajo en equipo.',
      'Proactividad.',
      'Orden.',
    ],
  },
  {
    id: 'proyectos',
    tipo: 'proyectos',
    tono: 'proyectos',
    etiqueta: 'Portafolio',
    titulo: 'Proyectos',
    elementos: proyectosOrdenados,
  },
  {
    id: 'certificaciones',
    tipo: 'certificaciones',
    tono: 'certificaciones',
    etiqueta: 'Formación complementaria',
    titulo: 'Certificaciones',
    elementos: [
      {
        entidad: 'Cisco Networking Academy',
        nombre: 'Switching, Routing, and Wireless Essentials',
      },
      {
        entidad: 'Certiprof',
        nombre: 'Scrum Master Professional Certification',
      },
      {
        entidad: 'Cisco Networking Academy',
        nombre: 'Introduction to Networks',
      },
    ],
  },
]
