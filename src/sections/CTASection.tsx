import gsap from 'gsap'
import { Section } from '../components/layout/Section'
import { WhatsAppButton } from '../components/ui/WhatsAppButton'
import { useGsapScroll } from '../hooks/useGsapScroll'

export function TeamCTASection() {
  const ref = useGsapScroll<HTMLDivElement>((context, section, scrollTrigger) => {
    context.add(() => {
      gsap.timeline({ scrollTrigger }).fromTo(
        section.querySelectorAll('[data-cta="item"]'),
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.55, stagger: 0.1, ease: 'power3.out' },
      )
    })
  })

  return (
    <Section id="equipos" size="md" className="section-light">
      <div ref={ref} className="relative overflow-hidden rounded-[2.5rem] border border-vibe-night/10 bg-[linear-gradient(135deg,rgba(255,255,255,0.96),rgba(238,240,251,0.92))] p-9 text-vibe-void shadow-[0_35px_110px_-70px_rgba(17,20,51,0.5)] sm:p-16">
        <div className="relative mx-auto flex max-w-4xl flex-col items-center gap-8 text-center">
          <h2
            className="max-w-4xl font-display text-[2.65rem] font-bold leading-[1.02] tracking-[-0.03em] text-vibe-void sm:text-5xl md:text-[3.8rem]"
            data-cta="item"
          >
            Llevá tu desarrollo con IA al siguiente nivel
          </h2>
          <p className="max-w-2xl text-lg leading-8 text-vibe-night/75" data-cta="item">
            Si sos líder técnico o desarrollador y querés trabajar con agentes de forma más clara y consistente, escribinos para coordinar tu inscripción o consultar por una capacitación para tu equipo.
          </p>
          <div data-cta="item">
            <WhatsAppButton
              label="Consultar por la capacitación"
              className="justify-center px-9 py-5 text-lg shadow-[0_20px_50px_-24px_rgba(37,211,102,0.75)]"
            />
          </div>
        </div>
      </div>
    </Section>
  )
}
