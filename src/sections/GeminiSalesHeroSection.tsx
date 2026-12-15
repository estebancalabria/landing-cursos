import { ArrowLeft } from 'lucide-react'
import { GEMINI_SALES_NAME } from '../assets/data/courses'
import { Section } from '../components/layout/Section'
import { PrimaryButton } from '../components/ui/PrimaryButton'

const courseDetails = [
  { value: '5 clases', label: 'Encuentros' },
  { value: '3 horas', label: 'Por clase' },
  { value: '15 horas', label: 'Duración total' },
  { value: '6 módulos', label: 'Programa' },
]

export function GeminiSalesHeader() {
  return (
    <header className="border-b border-vibe-ice/10 bg-vibe-night/95">
      <div className="mx-auto max-w-7xl px-6 py-3 sm:px-12 lg:px-16">
        <a
          href="/"
          className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold text-vibe-ice/80 transition hover:text-vibe-ice focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vibe-cobalt"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden />
          Volver a capacitaciones
        </a>
      </div>
    </header>
  )
}

export function GeminiSalesHeroSection() {
  return (
    <Section id="inicio" size="lg" className="ambient-hero overflow-hidden !py-16 lg:!pb-20 lg:!pt-14">
      <div className="space-y-14 lg:space-y-16">
        <div className="grid gap-12 lg:grid-cols-[1.18fr_0.82fr] lg:items-center lg:gap-14">
          <div className="space-y-7">
            <div className="space-y-6">
              <span className="inline-flex rounded-full border border-vibe-cobalt/40 bg-vibe-cobalt/20 px-4 py-1.5 text-xs font-semibold tracking-[0.18em] text-white">
                CURSO · 15 HORAS · ORIENTADO A VENTAS
              </span>
              <h1 className="font-display text-5xl font-bold leading-[0.96] tracking-[-0.04em] text-vibe-ice sm:text-[4.25rem] lg:text-[4.75rem]">
                {GEMINI_SALES_NAME}
              </h1>
              <p className="max-w-[650px] font-display text-2xl font-medium leading-snug text-vibe-ice sm:text-[1.85rem]">
                Aprendé a usar la inteligencia artificial en tu trabajo comercial.
              </p>
            </div>
            <p className="max-w-2xl text-base leading-relaxed text-vibe-ice/80 sm:text-lg">
              Creá anuncios, segmentá clientes, analizá tus datos de ventas y automatizá tareas con el ecosistema de Google.
            </p>
            <p className="text-base text-vibe-ice/90">
              <strong className="text-vibe-ice">Esteban Calabria</strong> · Microsoft Certified Trainer
            </p>
            <div className="flex flex-wrap items-center gap-5">
              <PrimaryButton label="Quiero inscribirme" href="#inscripcion" className="px-8 py-4 text-base" />
              <PrimaryButton
                label="Ver el programa"
                href="#temario"
                className="border border-vibe-cobalt/60 bg-vibe-cobalt/15 px-8 py-4 text-base hover:bg-[#5f7cff]"
              />
            </div>
            <p className="text-sm font-medium text-vibe-ice/75">Inicio en 2027 · fecha a confirmar</p>
          </div>

          <div className="w-full space-y-5 lg:max-w-[420px] lg:justify-self-end">
            <div className="relative overflow-hidden rounded-[2rem] border border-vibe-lilac/35 bg-[linear-gradient(145deg,rgba(35,34,70,0.95),rgba(10,11,29,0.88))] p-3 shadow-[0_32px_100px_-48px_rgba(104,120,255,0.65),0_20px_60px_-40px_rgba(0,0,0,0.9)]">
              <figure className="relative h-[350px] overflow-hidden rounded-[1.45rem] sm:h-[400px] lg:h-[350px]">
                <img
                  src="/assets/images/00PerfilCuadrada.jpg"
                  alt="Esteban Calabria, instructor de la capacitación"
                  className="h-full w-full object-cover object-center"
                />
              </figure>
            </div>
            <div className="rounded-[2rem] border border-vibe-ice/15 bg-[linear-gradient(145deg,rgba(24,29,65,0.9),rgba(13,13,36,0.86))] px-8 py-7 text-vibe-ice shadow-[0_24px_80px_-45px_rgba(0,0,0,0.9)]">
              <p className="font-mono text-xs font-medium tracking-[0.32em] text-vibe-ice/65">PRECIO</p>
              <p className="mt-2 font-display text-[2.35rem] font-bold leading-none tracking-tight text-vibe-coral sm:text-[2.55rem]">
                A definir
              </p>
              <p className="mt-3 text-sm text-vibe-ice/70">Consultá por la inscripción y los medios de pago.</p>
            </div>
          </div>
        </div>
        <div className="grid gap-6 rounded-[2rem] border border-white/35 bg-[#f6f7ff] px-6 py-7 text-vibe-void shadow-[0_38px_100px_-65px_rgba(17,20,51,0.8)] sm:grid-cols-2 sm:gap-x-0 sm:gap-y-7 sm:px-8 lg:grid-cols-4">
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
