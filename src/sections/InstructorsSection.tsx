import gsap from 'gsap'
import { Section } from '../components/layout/Section'
import { useGsapScroll } from '../hooks/useGsapScroll'

export function InstructorsSection() {
  const ref = useGsapScroll<HTMLDivElement>((context, section, scrollTrigger) => {
    context.add(() => {
      const timeline = gsap.timeline({ scrollTrigger })
      timeline
        .fromTo(
          section.querySelector('[data-instructor="photo"]'),
          { x: -24, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.65, ease: 'power3.out' },
        )
        .fromTo(
          section.querySelector('[data-instructor="content"]'),
          { y: 22, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' },
          '-=0.35',
        )
    })
  })

  return (
    <Section id="instructor" size="lg" className="section-light text-vibe-void">
      <div ref={ref} className="grid gap-12 lg:grid-cols-[1fr,1.05fr] lg:items-center">
        <div className="relative" data-instructor="photo">
          <div className="absolute -left-10 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-vibe-coral/15 blur-3xl" aria-hidden />
          <div className="relative overflow-hidden rounded-[2.8rem] border border-vibe-night/10 bg-white p-6 shadow-[0_40px_100px_-50px_rgba(17,20,51,0.4)]">
            <div className="overflow-hidden rounded-[2rem]">
              <img src="/assets/images/00PerfilCuadrada.jpg" alt="Esteban Calabria" className="h-full w-full object-cover" />
            </div>
            <div className="mt-5 space-y-1 rounded-[1.8rem] border border-vibe-night/10 bg-vibe-ice px-5 py-4 text-sm text-vibe-night/80">
              <p className="font-display text-2xl text-vibe-void">Esteban Calabria</p>
              <p className="text-sm text-vibe-night/70">Microsoft Certified Trainer</p>
            </div>
          </div>
        </div>
        <div className="space-y-6" data-instructor="content">
          <h2 className="section-heading text-vibe-void">Instructor</h2>
          <p className="font-display text-3xl font-semibold leading-tight text-vibe-cobalt">Esteban Calabria</p>
          <p className="text-lg font-semibold leading-relaxed text-vibe-night">
            Microsoft Certified Trainer
          </p>
          <p className="max-w-2xl text-lg leading-relaxed text-vibe-night/75">
            Licenciado en Análisis de Sistemas y profesional especializado en ingeniería de software, Azure, DevOps e Inteligencia Artificial.
          </p>
          <p className="max-w-2xl text-base leading-relaxed text-vibe-night/75">
            Dicta capacitaciones técnicas para desarrolladores y equipos, con foco en aplicar IA de manera estructurada dentro de procesos de software reales.
          </p>
          <a
            href="https://www.linkedin.com/in/esteban-calabria-7a44401a/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-vibe-night transition hover:text-vibe-cobalt"
          >
            Ver trayectoria completa en LinkedIn
            <span aria-hidden>↗</span>
          </a>
        </div>
      </div>
    </Section>
  )
}
