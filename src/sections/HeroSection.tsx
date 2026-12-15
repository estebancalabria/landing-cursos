import gsap from 'gsap'
import { useGsapScroll } from '../hooks/useGsapScroll'
import { PrimaryButton } from '../components/ui/PrimaryButton'
import { Section } from '../components/layout/Section'
import { WEBINAR_WHATSAPP_LINK } from '../constants/contact'

const courseDetails = [
  { value: '5 clases', label: 'En vivo' },
  { value: '3 horas', label: 'Por clase' },
  { value: '15 horas', label: 'Duración total' },
  { value: 'Modalidad', label: 'Virtual' },
]

export function HeroSection() {
  const ref = useGsapScroll<HTMLDivElement>((context, section) => {
    context.add(() => {
      const timeline = gsap.timeline({ defaults: { ease: 'power3.out' } })

      timeline
        .fromTo(
          section.querySelector('[data-hero="heading"]'),
          { y: 70, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9 },
        )
        .fromTo(
          section.querySelector('[data-hero="copy"]'),
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6 },
          '-=0.45',
        )
        .fromTo(
          section.querySelector('[data-hero="meta"]'),
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5 },
          '-=0.35',
        )
        .fromTo(
          section.querySelector('[data-hero="cta"]'),
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6 },
          '-=0.35',
        )
        .fromTo(
          section.querySelector('[data-hero="visual"]'),
          { x: 40, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.8 },
          '-=0.6',
        )
        .fromTo(
          section.querySelector('[data-hero="details"]'),
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55 },
          '-=0.45',
        )
    }, { scroll: false })
  })

  return (
    <Section id="hero" size="lg" className="ambient-hero overflow-hidden !py-16 lg:!pb-20 lg:!pt-14">
      <div ref={ref} className="space-y-14 lg:space-y-16">
        <div className="grid gap-12 lg:grid-cols-[1.18fr_0.82fr] lg:items-center lg:gap-14">
          <div className="space-y-7" data-hero="content">
            <div className="space-y-6" data-hero="heading">
              <span className="inline-flex rounded-full border border-vibe-cobalt/40 bg-vibe-cobalt/20 px-4 py-1.5 text-xs font-semibold tracking-[0.18em] text-white">
                CURSO EN VIVO
              </span>
              <h1 className="font-display text-5xl font-bold leading-[0.96] tracking-[-0.04em] text-vibe-ice sm:text-[4.25rem] lg:text-[4.75rem]">
                <span className="block">Vibe Coding</span>
                <span className="block">Estructurado</span>
                <span className="block">con GitHub Copilot</span>
              </h1>
              <p className="max-w-[650px] font-display text-2xl font-medium leading-snug text-vibe-ice sm:text-[1.85rem]">
                Desarrollá software con IA siguiendo un método profesional.
              </p>
            </div>
            <div data-hero="copy">
              <p className="max-w-2xl text-base leading-relaxed text-vibe-ice/80 sm:text-lg">
                Para líderes técnicos que quieren estandarizar el uso de IA en su equipo y desarrolladores que quieren programar con agentes de forma estructurada.
              </p>
            </div>
            <div className="text-base text-vibe-ice/90" data-hero="meta">
              <p>
                <strong className="text-vibe-ice">Esteban Calabria</strong> · Microsoft Certified Trainer
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-5" data-hero="cta">
              <PrimaryButton label="Inscribirme al curso" href="#precio" withIcon className="px-8 py-4 text-base" />
              <PrimaryButton
                label="Inscribirse al webinar gratuito"
                href={WEBINAR_WHATSAPP_LINK ?? '#precio'}
                withIcon
                target="_blank"
                rel="noreferrer"
                className="border border-vibe-cobalt/60 bg-vibe-cobalt/15 px-8 py-4 text-base hover:bg-[#5f7cff]"
              />
            </div>
          </div>
          <div className="w-full space-y-5 lg:max-w-[420px] lg:justify-self-end" data-hero="visual">
            <div className="relative overflow-hidden rounded-[2rem] border border-vibe-lilac/35 bg-[linear-gradient(145deg,rgba(35,34,70,0.95),rgba(10,11,29,0.88))] p-3 shadow-[0_32px_100px_-48px_rgba(104,120,255,0.65),0_20px_60px_-40px_rgba(0,0,0,0.9)]">
              <figure className="relative h-[350px] overflow-hidden rounded-[1.45rem] sm:h-[400px] lg:h-[350px]">
                <img
                  src="/assets/images/00PerfilCuadrada.jpg"
                  alt="Esteban Calabria"
                  className="h-full w-full object-cover object-center"
                />
              </figure>
            </div>
            <div className="rounded-[2rem] border border-vibe-ice/15 bg-[linear-gradient(145deg,rgba(24,29,65,0.9),rgba(13,13,36,0.86))] px-8 py-7 text-vibe-ice shadow-[0_24px_80px_-45px_rgba(0,0,0,0.9)]">
              <p className="font-mono text-xs font-medium tracking-[0.32em] text-vibe-ice/65">PREVENTA</p>
              <div className="mt-2 font-display font-bold tracking-tight text-vibe-coral">
                <p className="text-[2.35rem] leading-none sm:text-[2.55rem]">USD 150</p>
                <p className="mt-1 text-2xl leading-none sm:text-[1.7rem]">ARS 250.000</p>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-2 text-sm text-vibe-ice/60">
                <span>Precio regular:</span>
                <span className="text-vibe-ice/70 line-through decoration-white/35">USD 210 / ARS 350.000</span>
              </div>
            </div>
          </div>
        </div>
        <div
          className="grid gap-6 rounded-[2rem] border border-white/35 bg-[#f6f7ff] px-6 py-7 text-vibe-void shadow-[0_38px_100px_-65px_rgba(17,20,51,0.8)] sm:grid-cols-2 sm:gap-x-0 sm:gap-y-7 sm:px-8 lg:grid-cols-4"
          data-hero="details"
        >
          {courseDetails.map(({ value, label }, index) => (
            <div
              key={value}
              className={`flex min-w-0 flex-col justify-center gap-1 ${
                index > 0 ? 'border-vibe-night/15 pt-6 sm:border-t-0 sm:pt-0' : ''
              } ${index > 0 ? 'border-t sm:border-l sm:pl-7' : ''} ${
                index === 2 ? 'sm:border-l-0 sm:pl-0 lg:border-l lg:pl-7' : ''
              }`}
            >
              <p className="font-display text-3xl font-bold tracking-[-0.025em] text-vibe-cobalt sm:text-4xl">
                {value}
              </p>
              <p className="text-sm font-semibold text-vibe-night sm:text-base">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}
