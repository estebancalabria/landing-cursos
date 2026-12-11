import gsap from 'gsap'
import { Section } from '../components/layout/Section'
import { useGsapScroll } from '../hooks/useGsapScroll'

const profiles = [
  {
    audience: 'Líderes técnicos',
    title: 'Necesitás estandarizar cómo tu equipo utiliza IA durante el desarrollo.',
    description:
      'Una formación para alinear criterios, organizar el trabajo con agentes y sostener estándares técnicos compartidos.',
    image: '/assets/images/audiencia-lideres.png',
    imageAlt: 'Líderes técnicos colaborando frente a una computadora',
    accent: 'from-vibe-cobalt/55',
  },
  {
    audience: 'Desarrolladores',
    title: 'Querés incorporar agentes de IA a tu trabajo con una metodología estructurada.',
    description:
      'Aprendé a integrar agentes en tu flujo de desarrollo mediante procesos claros, repetibles y organizados.',
    image: '/assets/images/audiencia-desarrolladores.png',
    imageAlt: 'Desarrollador trabajando con herramientas de inteligencia artificial',
    accent: 'from-vibe-coral/55',
  },
]

export function AudienceSection() {
  const ref = useGsapScroll<HTMLDivElement>((context, section, scrollTrigger) => {
    context.add(() => {
      gsap.timeline({ scrollTrigger }).fromTo(
        section.querySelectorAll('[data-animate="audiencia-item"]'),
        { y: 28, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.16, duration: 0.65, ease: 'power3.out' },
      )
    })
  })

  return (
    <Section id="audiencia" size="lg" className="audience-showcase overflow-hidden text-vibe-void">
      <div ref={ref} className="space-y-12">
        <div className="max-w-4xl space-y-5">
          <h2 className="section-heading text-vibe-void">
            ¿Esta capacitación es para vos?
          </h2>
          <p className="max-w-2xl text-lg leading-relaxed text-vibe-night/70">
            Está pensada para perfiles técnicos que quieren integrar IA al desarrollo sin improvisar ni perder control.
          </p>
        </div>
        <div className="grid gap-7 lg:grid-cols-2 lg:gap-8" data-animate="audiencia">
          {profiles.map((profile) => (
            <article
              key={profile.audience}
              data-animate="audiencia-item"
              className="audience-profile overflow-hidden rounded-[0.35rem]"
            >
              <div className="relative h-72 overflow-hidden sm:h-80">
                <img src={profile.image} alt={profile.imageAlt} className="h-full w-full object-cover" />
                <div
                  className={`absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t ${profile.accent} to-transparent`}
                  aria-hidden
                />
              </div>
              <div className="relative min-h-[255px] space-y-5 bg-[#090719] px-7 py-8 sm:px-9">
                <span
                  className="absolute -right-10 -top-6 h-20 w-44 -rotate-6 rounded-[50%] bg-vibe-cobalt/35"
                  aria-hidden
                />
                <p className="relative text-sm font-semibold uppercase tracking-[0.16em] text-vibe-cobalt">
                  {profile.audience}
                </p>
                <h3 className="relative font-display text-2xl font-semibold leading-snug text-vibe-ice sm:text-[1.7rem]">
                  {profile.title}
                </h3>
                <p className="relative max-w-xl text-base leading-relaxed text-vibe-ice/65">
                  {profile.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </Section>
  )
}
