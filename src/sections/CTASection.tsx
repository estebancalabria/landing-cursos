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
    <Section id="equipos" size="md" className="ambient-cta">
      <div ref={ref} className="relative overflow-hidden rounded-[2.5rem] border border-vibe-ice/10 bg-[linear-gradient(135deg,rgba(27,25,64,0.82),rgba(13,16,42,0.78),rgba(8,8,25,0.72))] p-9 text-vibe-ice shadow-[0_35px_110px_-70px_rgba(62,99,255,0.7)] sm:p-16">
        <div className="relative mx-auto flex max-w-4xl flex-col items-center gap-8 text-center">
          <h2
            className="max-w-4xl font-display text-4xl font-bold leading-[1.02] tracking-[-0.03em] text-vibe-ice sm:text-5xl md:text-[3.6rem]"
            data-cta="item"
          >
            Llevá tu desarrollo con IA al siguiente nivel
          </h2>
          <p className="max-w-2xl text-lg leading-relaxed text-vibe-ice/75" data-cta="item">
            Si sos líder técnico o desarrollador y querés trabajar con agentes de forma más clara y consistente, escribinos para coordinar tu inscripción o consultar por una capacitación para tu equipo.
          </p>
          <div data-cta="item">
            <WhatsAppButton
              label="Consultar por la capacitación"
              className="justify-center px-8 py-4 text-base shadow-[0_20px_50px_-24px_rgba(37,211,102,0.75)]"
            />
          </div>
        </div>
      </div>
    </Section>
  )
}
