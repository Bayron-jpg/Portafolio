import autodocs from '../assets/proyectos/autodocs.png'
import kaiju from '../assets/proyectos/kaiju.jpg'
import sonidovivo from '../assets/proyectos/sonidovivo.png'
import biblioteca from '../assets/proyectos/biblioteca.png'

export const proyectosAcademicos = [
  {
    id: 'proyecto-academico-1',
    categoria: 'academico',
    titulo: 'App Kaiju',
    descripcion: 'App Android para gestión de inventario, catálogo y acceso por roles, con escáner QR/barras, alertas de stock y arquitectura híbrida (Room + API REST).',
    imagen: kaiju,
    github: 'https://github.com/Bayron-png/App-Kaiju',
    descarga:
      'https://github.com/Bayron-png/App-Kaiju/releases/download/V1.0/kaiju-release.apk'
  },
  {
    id: 'proyecto-academico-2',
    categoria: 'academico',
    titulo: 'Sonido Vivo',
    descripcion: 'Página web Frontend para gestión de stock creada con React, Vite y BootStrap destinada a la tienda musical Sonido Vivo.',
    imagen: sonidovivo,
    github: 'https://github.com/Bayron-png/SonidoVivo',
    descarga:
      'https://github.com/Bayron-png/SonidoVivo/releases/download/V1.0/SonidoVivo.zip'
  },
  {
    id: 'proyecto-academico-3',
    categoria: 'academico',
    titulo: 'Gestor de biblioteca',
    descripcion: 'Sistema Backend de gestión para biblioteca universitaria. Basado en Java + Spring Boot, cuenta con 10 microservicios, API Gateway, documentación Swagger y pruebas unitarias.',
    imagen: biblioteca,
    github: 'https://github.com/Bayron-jpg/Gestor-De-Biblioteca',
    descarga:
      'https://github.com/Bayron-jpg/Gestor-De-Biblioteca/releases/download/V1.0/GestorDeBiblioteca.zip'
  },
]

export const proyectosIndividuales = [
  {
    id: 'proyecto-individual-1',
    categoria: 'individual',
    titulo: 'AutoDocs',
    descripcion: 'Aplicación de escritorio para crear plantillas de documentos Word académicos, convertir archivos Word a PDF y viceversa.',
    imagen: autodocs,
    github: 'https://github.com/Bayron-jpg/AutoDocs',
    descarga:
      'https://github.com/Bayron-jpg/AutoDocs/releases/download/V1.0.0/AutoDocs.exe',
  },
]

export const proyectos = [
  ...proyectosAcademicos,
  ...proyectosIndividuales,
]
