import autodocs from '../assets/proyectos/autodocs.png'
import kaiju from '../assets/proyectos/kaiju.jpg'
import sonidovivo from '../assets/proyectos/sonidovivo.png'
import biblioteca from '../assets/proyectos/biblioteca.png'

export const proyectos = [
  {
    id: 'proyecto-academico-1',
    categoria: 'academico',
    titulo: 'App Kaiju',
    descripcion: 'App Android para gestión de inventario, catálogo y acceso por roles, con escáner QR/barras, alertas de stock y arquitectura híbrida (Room + API REST).',
    imagen: kaiju,
    capturaPrincipal: kaiju,
    capturasAdicionales: [],
  },
  {
    id: 'proyecto-academico-2',
    categoria: 'academico',
    titulo: 'Sonido Vivo',
    descripcion: 'Página web Frontend para gestión de stock creada con React, Vite y BootStrap destinada a la tienda musical Sonido Vivo.',
    imagen: sonidovivo,
    capturaPrincipal: sonidovivo,
    capturasAdicionales: [],
  },
  {
    id: 'proyecto-academico-3',
    categoria: 'academico',
    titulo: 'Gestor de biblioteca',
    descripcion: 'Sistema Backend de gestión para biblioteca universitaria basado en Java + Spring Boot.',
    imagen: biblioteca,
    capturaPrincipal: biblioteca,
    capturasAdicionales: [],
  },
  {
    id: 'proyecto-individual-1',
    categoria: 'individual',
    titulo: 'AutoDocs',
    descripcion: 'Aplicación de escritorio para crear plantillas de documentos Word académicos y convertir archivos Word a PDF.',
    imagen: autodocs,
    capturaPrincipal: autodocs,
    capturasAdicionales: [
      {
        grupo: 'Pantallas de AutoDocs',
        titulo: 'Menú',
        imagen:
          'https://github.com/user-attachments/assets/5d37c783-a0fa-41b4-9a8f-abdb0a69a2f2',
      },
      {
        grupo: 'Pantallas de AutoDocs',
        titulo: 'Crear Plantilla Word (Parte 1)',
        imagen:
          'https://github.com/user-attachments/assets/85330396-9eef-4331-a2fa-d69e3bf34a70',
      },
      {
        grupo: 'Pantallas de AutoDocs',
        titulo: 'Crear Plantilla Word (Parte 2)',
        imagen:
          'https://github.com/user-attachments/assets/af374ab7-f7c6-4002-bd77-1afc7fcd28a2',
      },
      {
        grupo: 'Pantallas de AutoDocs',
        titulo: 'Convertir a PDF',
        imagen:
          'https://github.com/user-attachments/assets/502c968d-441a-427d-9f4f-3eddc14872dd',
      },
      {
        grupo: 'Pantallas de AutoDocs',
        titulo: 'Convertir a PDF (Éxito)',
        imagen:
          'https://github.com/user-attachments/assets/0fcc1654-60a0-48fc-b40c-cc7f41723802',
      },
      {
        grupo: 'Pantallas de AutoDocs',
        titulo: 'Convertir a Word',
        imagen:
          'https://github.com/user-attachments/assets/921ba1b6-12bf-4139-94fb-a2e16c22abe0',
      },
      {
        grupo: 'Pantallas de AutoDocs',
        titulo: 'Convertir a Word (Éxito)',
        imagen:
          'https://github.com/user-attachments/assets/e15aaab4-af63-422c-ba70-a58c9ad7296f',
      },
      {
        grupo: 'Plantilla Word',
        titulo: 'Portada',
        imagen:
          'https://github.com/user-attachments/assets/379ba084-bfe7-4b74-b905-6f4d3af1159e',
      },
      {
        grupo: 'Plantilla Word',
        titulo: 'Índice',
        imagen:
          'https://github.com/user-attachments/assets/cf4492e2-6b3f-46ea-9f78-5e075c5ac4b2',
      },
      {
        grupo: 'Plantilla Word',
        titulo: 'Página de ejemplo 1',
        imagen:
          'https://github.com/user-attachments/assets/44f104cd-c7e5-4ed0-837d-e9ded8fede2a',
      },
      {
        grupo: 'Plantilla Word',
        titulo: 'Página de ejemplo 2',
        imagen:
          'https://github.com/user-attachments/assets/31502c2e-f347-4af7-8cb7-dd6c8f0cdd71',
      },
      {
        grupo: 'Plantilla Word',
        titulo: 'Página de ejemplo 3',
        imagen:
          'https://github.com/user-attachments/assets/9669a9b0-5af9-4e49-915e-6a01e352c4ea',
      },
    ],
    github: 'https://github.com/Bayron-jpg/AutoDocs',
    descarga:
      'https://github.com/Bayron-jpg/AutoDocs/releases/download/V1.0.0/AutoDocs.exe',
  },
]
