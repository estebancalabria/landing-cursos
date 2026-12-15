import gsap from 'gsap'
import { Section } from '../components/layout/Section'
import { useGsapScroll } from '../hooks/useGsapScroll'

const requirements = [
  {
    title: 'Conocimientos técnicos necesarios',
    content:
      'Experiencia en desarrollo de software o participación técnica en proyectos. La capacitación no enseña programación desde cero.',
  },
  {
    title: 'Experiencia previa recomendada',
    content:
      'Es un curso de nivel intermedio, orientado a profesionales de IT con experiencia en proyectos de software.',
  },
  {
    title: 'Herramientas utilizadas',
    content:
      'Trabajaremos principalmente con GitHub Copilot desde el entorno de desarrollo, junto con Git y herramientas habituales de desarrollo de software.',
  },
  {
    title: 'Acceso o licencias necesarias',
    content:
      'Todavía se debe confirmar si el uso de GitHub Copilot requiere un acceso o licencia específica. No se presenta una licencia paga como requisito obligatorio.',
  },
]

export function RequirementsSection() {
  const ref = useGsapScroll<HTMLDivElement>((context, section, scrollTrigger) => {
    context.add(() => {
      const timeline = gsap.timeline({ scrollTrigger })
      timeline
        .fromTo(
          section.querySelector('[data-requirements="heading"]'),
          { y: 22, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55, ease: 'power3.out' },
        )
        .fromTo(
          section.querySelectorAll('[data-requirements="item"]'),
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, stagger: 0.09, ease: 'power3.out' },
          '-=0.25',
        )
    })
  })

  return (
    <Section id="requisitos" size="lg" className="section-light text-vibe-void">
      <div ref={ref} className="space-y-10">
        <div className="max-w-3xl space-y-4" data-requirements="heading">
          <h2 className="section-heading text-vibe-void">Requisitos</h2>
          <p className="text-lg leading-relaxed text-vibe-night/75">
            Lo necesario para aprovechar la capacitación sin convertirla en un curso introductorio.
          </p>
        </div>
        <div className="grid gap-x-14 gap-y-9 md:grid-cols-2">
          {requirements.map((requirement) => (
            <div key={requirement.title} className="border-l-2 border-vibe-cobalt pl-7" data-requirements="item">
              <h3 className="font-display text-[1.4rem] font-semibold leading-tight text-vibe-void sm:text-2xl">
                {requirement.title}
              </h3>
              <p className="mt-4 text-[1.05rem] leading-7 text-vibe-night/80">{requirement.content}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}
