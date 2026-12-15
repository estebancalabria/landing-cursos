import { GEMINI_SALES_NAME } from './courses'

export const salesAudience = [
  'Vendedores y equipos comerciales.',
  'Profesionales de marketing y publicidad digital.',
  'Emprendedores y responsables de negocio que venden sus productos o servicios.',
]

export const salesOutcomes = [
  'Comprender el panorama actual de la inteligencia artificial y sus principales aplicaciones.',
  'Incorporar conocimientos de alfabetización en IA para mantenerte competitivo en un entorno laboral en constante evolución.',
  'Comprender las capacidades y limitaciones de los modelos de inteligencia artificial.',
  'Interactuar con herramientas de IA para resolver problemas y optimizar tareas.',
  'Utilizar el ecosistema Google Gemini en tus actividades profesionales.',
  'Mejorar tu productividad, tu comunicación y tu análisis de información con IA.',
  'Aplicar la IA en marketing y ventas: crear anuncios, segmentar clientes y analizar datos comerciales.',
]

export const salesModules = [
  {
    number: '01',
    title: 'Fundamentos de la IA y ecosistema Gemini',
    description:
      'Qué es la IA y cómo funcionan los modelos de lenguaje; capacidades y limitaciones; modelos propietarios y Open Source; Gemini en el panorama actual y comparativa con otros modelos; integración con el ecosistema de Google.',
    focusInSales: false,
  },
  {
    number: '02',
    title: 'Cómo hablarle a la IA (Prompt Engineering)',
    description:
      'Arquitectura de un buen prompt; manejo de contexto y datos; técnicas y patrones; roles, objetivos y formatos de respuesta; prompts para publicidad en Meta Ads; diagramas y contenido visual; archivos como contexto; iteración y validación de resultados.',
    focusInSales: true,
  },
  {
    number: '03',
    title: 'IA creativa: imágenes y contenido visual',
    description:
      'Generación de imágenes en Gemini (Nano Banana); adaptación de imágenes provistas para anuncios y redes; piezas visuales para marketing; Google Flow; presentaciones con IA; contenidos para distintos canales y formatos.',
    focusInSales: true,
  },
  {
    number: '04',
    title: 'Capacidades agénticas de Gemini y NotebookLM',
    description:
      'Agentes de IA y diferencias con los chatbots; modo investigación y búsqueda web; grounding; niveles de razonamiento; NotebookLM con fuentes propias.',
    focusInSales: false,
  },
  {
    number: '05',
    title: 'IA, marketing, ventas y analítica predictiva',
    description:
      'IA tradicional e IA generativa; clasificación y regresión; programar con IA sin saber programar (intérprete de código de Gemini); análisis de datos de clientes y ventas con Simple ML for Sheets y con Gemini. Ejercicios: análisis exploratorio y segmentación de clientes.',
    focusInSales: true,
  },
  {
    number: '06',
    title: 'Herramientas de productividad con IA',
    description:
      'Herramientas para optimizar tareas; texto a voz; ideas y textos convertidos en diagramas; automatización e integración de servicios; optimización de flujos de trabajo; Laboratorios de Google.',
    focusInSales: false,
  },
]

export const salesTakeaways = [
  'Materiales de clase',
  'Prompts y plantillas trabajados',
  'Planillas de ejercicios',
  'Grabaciones',
  'Certificado',
]

export const salesPracticalInfo = [
  { label: 'Duración', value: '15 horas · 5 clases de 3 horas' },
  { label: 'Modalidad', value: 'Virtual' },
  { label: 'Inicio', value: '2027 · fecha a confirmar' },
  { label: 'Días y horarios', value: 'A confirmar' },
  { label: 'Zona horaria', value: 'Argentina (UTC−3)' },
  { label: 'Idioma', value: 'Español' },
  { label: 'Nivel', value: 'Inicial · no hace falta saber programar' },
  { label: 'Requisitos', value: 'Cuenta de Google · suscripción a Gemini a confirmar' },
  { label: 'Cupos', value: 'A definir' },
  { label: 'Grabaciones y certificado', value: 'A confirmar' },
]

export const salesFAQs = [
  {
    question: '¿Necesito saber programar?',
    answer:
      'No. No hace falta saber programar. Los ejercicios de análisis de datos se realizan con Gemini y herramientas de Google, sin código ni fórmulas complejas.',
  },
  {
    question: '¿Necesito experiencia previa con herramientas de IA?',
    answer:
      'El curso es de nivel inicial. Si tenés dudas sobre tu experiencia previa, podés consultarnos por WhatsApp.',
  },
  {
    question: '¿Necesito Gemini pago o alcanza con la versión gratuita?',
    answer: 'El tipo de suscripción necesaria a Gemini está por confirmarse.',
  },
  {
    question: '¿Qué herramientas se usan?',
    answer:
      'El programa trabaja con Google Gemini y su ecosistema, incluyendo NotebookLM y Simple ML for Sheets. También aborda herramientas como Google Flow.',
  },
  {
    question: '¿Cuándo empieza el curso?',
    answer: 'El inicio está previsto para 2027; la fecha y los horarios están por confirmarse.',
  },
  {
    question: '¿Cuándo tengo que pagar?',
    answer: 'El momento del pago se está definiendo. Consultanos para recibir la información actualizada.',
  },
  {
    question: '¿Las clases quedan grabadas?',
    answer: 'La disponibilidad y el plazo de acceso a grabaciones están por confirmarse.',
  },
  {
    question: '¿Se entrega certificado?',
    answer: 'La emisión y las condiciones del certificado están por confirmarse.',
  },
  {
    question: '¿Puedo participar desde otro país?',
    answer:
      'El curso se informa en horario de Argentina (UTC−3). La participación desde otros países y los medios de pago internacionales están por confirmarse.',
  },
  {
    question: '¿Puedo pedir esta capacitación para mi equipo comercial?',
    answer: 'Sí. Escribinos por WhatsApp para consultar por una capacitación para tu equipo.',
  },
]

export const salesWhatsAppMessages = {
  enrollment:
    `Hola, quiero consultar por la inscripción a la capacitación ${GEMINI_SALES_NAME}.`,
  consultation:
    `Hola, quiero recibir más información sobre la capacitación ${GEMINI_SALES_NAME}.`,
  team:
    `Hola, quiero consultar por la capacitación ${GEMINI_SALES_NAME} para mi equipo comercial.`,
}
