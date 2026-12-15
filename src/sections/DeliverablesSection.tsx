import gsap from 'gsap'
import { BookOpen, GitBranch, Headphones, Video } from 'lucide-react'
import { Section } from '../components/layout/Section'
import { useGsapScroll } from '../hooks/useGsapScroll'

const deliverables = [
  {
    title: 'Materiales del curso',
    description: 'Recursos, presentaciones y ejercicios para acompañar cada encuentro.',
    icon: BookOpen,
  },
  {
    title: 'Clases grabadas',
    description: 'Durante 90 días.',
    icon: Video,
  },
  {
    title: 'Repositorio de trabajo',
    description: 'Acceso a una base con control de versiones para aplicar la metodología.',
    icon: GitBranch,
  },
  {
    title: 'Soporte y asistencia durante la cursada',
    description: 'Acompañamiento para resolver dudas y avanzar durante la capacitación.',
    icon: Headphones,
  },
]

export function DeliverablesSection() {
  const ref = useGsapScroll<HTMLDivElement>((context, section, scrollTrigger) => {
    context.add(() => {
      const timeline = gsap.timeline({ scrollTrigger })
      timeline
        .fromTo(
          section.querySelector('[data-deliverables="heading"]'),
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55, ease: 'power3.out' },
        )
        .fromTo(
          section.querySelectorAll('[data-deliverables="item"]'),
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.45, stagger: 0.08, ease: 'power3.out' },
          '-=0.25',
        )
    })
  })

  return (
    <Section id="entregables" size="lg" className="ambient-deliverables">
      <div ref={ref} className="space-y-10">
        <div className="max-w-3xl space-y-4" data-deliverables="heading">
          <h2 className="section-heading text-vibe-ice">Qué incluye tu inscripción</h2>
          <p className="text-lg text-vibe-ice/80">
            Materiales y recursos reutilizables para aplicar el método durante y después de la capacitación.
          </p>
        </div>
        <div className="grid gap-x-14 gap-y-0 border-y border-vibe-ice/12 md:grid-cols-2">
          {deliverables.map((item, index) => {
            const Icon = item.icon

            return (
              <article
                key={item.title}
                className={`grid gap-5 border-vibe-ice/12 py-8 sm:grid-cols-[3rem_minmax(0,1fr)] sm:items-start sm:px-3 ${
                  index > 0 ? 'border-t' : ''
                } ${index > 1 ? 'md:border-t' : 'md:border-t-0'} ${
                  index % 2 === 1 ? 'md:border-l md:pl-12' : 'md:pr-8'
                }`}
                data-deliverables="item"
              >
                <div className="grid h-12 w-12 place-content-center rounded-2xl border border-vibe-lilac/25 bg-vibe-lilac/10 text-vibe-lilac">
                  <Icon className="h-5 w-5" aria-hidden />
                </div>
                <div className="space-y-2">
                  <h3 className="font-display text-[1.45rem] font-semibold leading-tight text-vibe-ice sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="max-w-xl text-[1.05rem] leading-7 text-vibe-ice/78">{item.description}</p>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </Section>
  )
}
