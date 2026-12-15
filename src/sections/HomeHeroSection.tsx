import { ArrowDown } from 'lucide-react'
import { PrimaryButton } from '../components/ui/PrimaryButton'
import { Section } from '../components/layout/Section'

export function HomeHeroSection() {
  return (
    <Section
      id="inicio"
      size="lg"
      className="ambient-hero overflow-hidden !py-12 sm:!py-16 lg:!py-20"
    >
      <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div className="space-y-8">
          <h1 className="max-w-3xl font-display text-[2.8rem] font-bold leading-[0.98] tracking-[-0.04em] text-vibe-ice sm:text-6xl lg:text-[4.5rem]">
            Desarrollá nuevas capacidades para un mundo impulsado por IA
          </h1>
          <p className="max-w-2xl text-lg leading-8 text-vibe-ice/75 sm:text-xl">
            Capacitaciones prácticas en inteligencia artificial, desarrollo de software y tecnologías Microsoft,
            diseñadas para profesionales y equipos que buscan incorporar nuevas herramientas a su trabajo.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <PrimaryButton label="Explorar capacitaciones" href="#capacitaciones" className="px-7 py-4 text-base" />
            <a
              href="#sobre-mi"
              className="inline-flex items-center gap-2 rounded-full border border-vibe-ice/25 px-6 py-4 text-base font-semibold text-vibe-ice transition hover:border-vibe-ice/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vibe-lilac"
            >
              Conocé al instructor
              <ArrowDown className="h-4 w-4" aria-hidden />
            </a>
          </div>
          <p className="text-sm leading-6 text-vibe-ice/70">
            <span className="font-semibold text-vibe-ice">Esteban Calabria</span>
            <span className="px-2 text-vibe-lilac" aria-hidden>
              /
            </span>
            Microsoft Certified Trainer
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-[440px] lg:justify-self-end">
          <div className="absolute -inset-5 rounded-[2.5rem] bg-vibe-cobalt/15 blur-3xl" aria-hidden />
          <figure className="relative aspect-[0.92] overflow-hidden rounded-[2rem] border border-vibe-ice/20 bg-vibe-night shadow-[0_35px_100px_-50px_rgba(62,99,255,0.65)]">
            <img
              src="/assets/images/00PerfilCuadrada.jpg"
              alt="Esteban Calabria"
              className="h-full w-full object-cover object-center"
            />
          </figure>
        </div>
      </div>
    </Section>
  )
}
