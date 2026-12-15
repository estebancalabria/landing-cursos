export type Course = {
  id: string
  name: string
  category: string
  description: string
  image: string
  imageAlt: string
  duration: string
  modality: string
  path: string
}

export const VIBE_CODING_ROUTE = '/cursos/vibe-coding-estructurado'
export const GEMINI_SALES_ROUTE = '/cursos/ia-productividad-gemini-ventas'
export const GEMINI_SALES_NAME = 'Ventas Inteligentes con Google Gemini'

export const courses: Course[] = [
  {
    id: 'vibe-coding-estructurado',
    name: 'Vibe Coding Estructurado con GitHub Copilot',
    category: 'Desarrollo de software e inteligencia artificial',
    description:
      'Aprendé a incorporar inteligencia artificial al desarrollo de software mediante un enfoque estructurado, profesional y orientado a la calidad.',
    image: '/assets/images/audiencia-desarrolladores.png',
    imageAlt: 'Desarrollador trabajando con herramientas de inteligencia artificial',
    duration: '15 horas',
    modality: 'Virtual',
    path: VIBE_CODING_ROUTE,
  },
  {
    id: 'ia-productividad-gemini-ventas',
    name: GEMINI_SALES_NAME,
    category: 'Inteligencia artificial y productividad para ventas',
    description:
      'Aprendé a usar inteligencia artificial en tu trabajo comercial: creá anuncios, segmentá clientes, analizá datos de ventas y automatizá tareas con el ecosistema de Google.',
    image: '/assets/images/audiencia-lideres.png',
    imageAlt: 'Profesionales colaborando en un entorno de trabajo',
    duration: '15 horas',
    modality: 'Virtual',
    path: GEMINI_SALES_ROUTE,
  },
]
