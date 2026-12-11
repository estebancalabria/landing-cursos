import gsap from 'gsap'
import { CheckCircle2 } from 'lucide-react'
import { Section } from '../components/layout/Section'
import { useGsapScroll } from '../hooks/useGsapScroll'

const learnings = [
  'Utilizar GitHub Copilot y agentes de IA para desarrollar software de manera estructurada.',
  'Organizar el trabajo con agentes de IA.',
  'Establecer estándares para equipos técnicos.',
  'Mejorar la consistencia del código generado.',
  'Revisar y validar resultados de la IA.',
  'Aplicar una metodología reutilizable.',
]

export function LearningSection() {
  const ref = useGsapScroll<HTMLDivElement>((context, section, scrollTrigger) => {
    context.add(() => {
      const timeline = gsap.timeline({ scrollTrigger })
      timeline
        .fromTo(
          section.querySelector('[data-learning="title"]'),
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55, ease: 'power3.out' },
        )
        .fromTo(
          section.querySelectorAll('[data-learning="item"]'),
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.45, stagger: 0.08, ease: 'power3.out' },
          '-=0.25',
        )
    })
  })

  return (
    <Section id="aprender" size="lg" className="section-light text-vibe-void">
      <div ref={ref} className="space-y-10">
        <div className="max-w-3xl space-y-4" data-learning="title">
          <h2 className="section-heading text-vibe-void">
            Lo que vas a aprender
          </h2>
          <p className="text-lg leading-relaxed text-vibe-night/75">
            Beneficios concretos para líderes técnicos y desarrolladores que quieren trabajar con IA de manera profesional.
          </p>
        </div>
        <div className="grid gap-x-12 gap-y-7 md:grid-cols-2" data-learning="list">
          {learnings.map((text) => (
            <div key={text} data-learning="item" className="flex items-start gap-4 border-b border-vibe-night/10 pb-6">
              <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-vibe-cobalt" aria-hidden />
              <p className="text-lg leading-relaxed text-vibe-night/90">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}

