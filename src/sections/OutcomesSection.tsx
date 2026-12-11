import gsap from 'gsap'
import { Section } from '../components/layout/Section'
import { useGsapScroll } from '../hooks/useGsapScroll'

const outcomes = [
  {
    number: '01',
    title: 'Equipos alineados con un mismo método',
    description:
      'Definís objetivos, responsabilidades y criterios compartidos para que el equipo trabaje con IA de manera consistente.',
  },
  {
    number: '02',
    title: 'Desarrollo con mayor consistencia y control',
    description:
      'Reemplazás decisiones aisladas por pasos verificables, revisiones claras y resultados más fáciles de sostener.',
  },
  {
    number: '03',
    title: 'Más autonomía para trabajar con agentes de IA',
    description:
      'Aprendés a organizar contexto, tareas e instrucciones para dirigir agentes sin perder control técnico sobre el trabajo.',
  },
]

export function OutcomesSection() {
  const ref = useGsapScroll<HTMLDivElement>((context, section, scrollTrigger) => {
    context.add(() => {
      const timeline = gsap.timeline({ scrollTrigger })
      timeline
        .fromTo(
          section.querySelector('[data-outcomes="heading"]'),
          { y: 28, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65, ease: 'power3.out' },
        )
        .fromTo(
          section.querySelectorAll('[data-outcomes="item"]'),
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55, ease: 'power3.out', stagger: 0.13 },
          '-=0.3',
        )
    })
  })

  return (
    <Section id="resultados" size="lg" className="ambient-outcomes">
      <div ref={ref} className="grid gap-16 lg:grid-cols-[0.68fr,1fr] lg:items-start lg:gap-20">
        <div className="space-y-6" data-outcomes="heading">
          <h2 className="section-heading text-vibe-ice">
            Dejá de improvisar. Empezá a desarrollar con un método.
          </h2>
          <p className="text-lg text-vibe-ice/80">
            Pasás de depender de prompts aislados a trabajar con un proceso claro, repetible y orientado a la calidad.
          </p>
        </div>
        <div className="grid gap-y-10">
          {outcomes.map((item) => (
            <article
              key={item.number}
              className="grid grid-cols-[4.75rem_1fr] items-start gap-x-5"
              data-outcomes="item"
            >
              <div className="flex items-start">
                <span className="font-display text-6xl leading-none tracking-tighter text-vibe-lilac drop-shadow-[0_0_30px_rgba(62,99,255,0.35)]">
                  {item.number}
                </span>
              </div>
              <div className="space-y-3 border-l border-vibe-ice/15 pl-5 sm:pl-7">
                <h3 className="font-display text-2xl leading-tight text-vibe-ice">{item.title}</h3>
                <p className="text-base text-vibe-ice/75">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </Section>
  )
}
