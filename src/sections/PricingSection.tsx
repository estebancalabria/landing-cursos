import gsap from 'gsap'
import { Section } from '../components/layout/Section'
import { WhatsAppButton } from '../components/ui/WhatsAppButton'
import { useGsapScroll } from '../hooks/useGsapScroll'

export function PricingSection() {
  const ref = useGsapScroll<HTMLDivElement>((context, section, scrollTrigger) => {
    context.add(() => {
      const timeline = gsap.timeline({ scrollTrigger })
      timeline
        .fromTo(
          section.querySelector('[data-pricing="heading"]'),
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' },
        )
        .fromTo(
          section.querySelector('[data-pricing="grid"]'),
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' },
          '-=0.3',
        )
    })
  })

  return (
    <Section id="precio" size="lg" className="section-light overflow-hidden text-vibe-void">
      <div ref={ref} className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-20">
        <div className="max-w-xl space-y-7" data-pricing="heading">
          <h2 className="section-heading text-vibe-void">Precio e inscripción</h2>
          <p className="text-xl leading-8 text-vibe-night/80">
            Escribinos para consultar disponibilidad y coordinar tu inscripción.
          </p>
        </div>
        <div
          className="relative overflow-hidden rounded-[2.25rem] border border-vibe-lilac/45 bg-[linear-gradient(145deg,rgba(21,19,51,0.9),rgba(10,10,29,0.94))] p-8 shadow-[0_38px_125px_-55px_rgba(91,83,181,0.7)] sm:p-11"
          data-pricing="grid"
        >
          <div className="pointer-events-none absolute -right-24 -top-20 h-64 w-64 rounded-full bg-vibe-cobalt/15 blur-3xl" aria-hidden />
          <div className="relative space-y-6">
            <p className="text-[0.95rem] font-semibold uppercase tracking-[0.28em] text-vibe-lilac">Precio de preventa</p>
            <div className="font-display font-bold tracking-[-0.04em] text-vibe-coral">
              <p className="text-5xl leading-none sm:text-6xl lg:text-[4.25rem]">USD 150</p>
              <p className="mt-2 text-3xl leading-none sm:text-4xl">ARS 250.000</p>
            </div>
            <p className="text-xl text-vibe-ice/80">
              Precio regular:{' '}
              <span className="text-vibe-ice/60 line-through decoration-vibe-ice/40">USD 210 / ARS 350.000</span>
            </p>
            <p className="font-display text-2xl font-semibold text-vibe-ice">Ahorrás ARS 100.000</p>
            <div className="pt-3">
              <WhatsAppButton
                label="Reservar mi lugar por WhatsApp"
                className="w-full justify-center px-8 py-5 text-lg shadow-[0_20px_55px_-25px_rgba(37,211,102,0.9)]"
              />
            </div>
            <p className="text-base leading-7 text-vibe-ice/65">
              Confirmamos cada inscripción por WhatsApp y coordinamos el medio de pago adecuado.
            </p>
          </div>
        </div>
      </div>
    </Section>
  )
}
