import gsap from 'gsap'
import { Section } from '../components/layout/Section'
import { useGsapScroll } from '../hooks/useGsapScroll'

const topics = [
  {
    number: '01',
    title: 'Fundamentos del Vibe Coding Estructurado',
    items: [
      'Desarrollo de software asistido por inteligencia artificial.',
      'Diferencias entre improvisar prompts y trabajar con una metodología.',
      'Responsabilidades del desarrollador y de los agentes.',
    ],
  },
  {
    number: '02',
    title: 'Herramientas de desarrollo con IA',
    items: [
      'GitHub Copilot y desarrollo asistido por IA.',
      'Trabajo con agentes desde el entorno de desarrollo.',
      'Configuración y utilización de herramientas de IA.',
    ],
  },
  {
    number: '03',
    title: 'Planificación y desarrollo estructurado',
    items: [
      'Definición de requerimientos.',
      'Planificación de tareas con agentes.',
      'Organización del contexto y las instrucciones.',
    ],
  },
  {
    number: '04',
    title: 'Agentes especializados',
    items: [
      'Definición de roles y responsabilidades.',
      'Skills e instrucciones reutilizables.',
      'Coordinación del trabajo con agentes.',
    ],
  },
  {
    number: '05',
    title: 'Desarrollo, revisión y calidad',
    items: [
      'Generación y modificación de código.',
      'Revisión de cambios.',
      'Testing y validación asistidos por IA.',
    ],
  },
  {
    number: '06',
    title: 'Estandarización para equipos técnicos',
    items: [
      'Buenas prácticas compartidas.',
      'Organización de repositorios y documentación.',
      'Procesos reproducibles para trabajar con IA.',
    ],
  },
]

export function CurriculumSection() {
  const ref = useGsapScroll<HTMLDivElement>((context, section, scrollTrigger) => {
    context.add(() => {
      gsap.timeline({ scrollTrigger }).fromTo(
        section.querySelectorAll('[data-curriculum="item"]'),
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.08, ease: 'power3.out' },
      )
    })
  })

  return (
    <Section id="temario" size="lg" className="ambient-curriculum">
      <div ref={ref} className="space-y-10">
        <div className="max-w-3xl space-y-4">
          <h2 className="section-heading text-vibe-ice">Temario</h2>
          <p className="text-lg font-medium leading-relaxed text-vibe-ice/80">
            Los principales temas que vamos a trabajar durante la capacitación.
          </p>
        </div>
        <div className="grid gap-x-14 gap-y-11 md:grid-cols-2">
          {topics.map((topic) => (
            <article
              key={topic.number}
              className="grid grid-cols-[3.25rem_minmax(0,1fr)] gap-5 border-t border-vibe-ice/15 pt-7"
              data-curriculum="item"
            >
              <span className="font-display text-3xl font-semibold leading-none text-vibe-lilac">{topic.number}</span>
              <div className="space-y-4">
                <h3 className="font-display text-[1.45rem] font-semibold leading-tight text-vibe-ice sm:text-[1.6rem]">
                  {topic.title}
                </h3>
                <ul className="space-y-3 text-[1.05rem] leading-7 text-vibe-ice/80">
                  {topic.items.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-vibe-coral" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </Section>
  )
}
