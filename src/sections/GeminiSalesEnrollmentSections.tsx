import { Section } from '../components/layout/Section'
import { WhatsAppButton } from '../components/ui/WhatsAppButton'
import { salesFAQs, salesWhatsAppMessages } from '../assets/data/geminiSalesCourse'

export function GeminiSalesEnrollmentSection() {
  return (
    <Section id="inscripcion" size="lg" className="section-light text-vibe-void">
      <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-16">
        <div className="space-y-5">
          <h2 className="section-heading text-vibe-void">Precio e inscripción</h2>
          <p className="text-lg leading-8 text-vibe-night/75">
            No hay preventa ni fecha límite. Escribinos para consultar y recibir novedades sobre la inscripción.
          </p>
        </div>
        <div className="rounded-[2rem] border border-vibe-night/10 bg-white p-7 shadow-[0_30px_90px_-65px_rgba(17,20,51,0.5)] sm:p-9">
          <p className="text-sm font-semibold text-vibe-cobalt">Precio</p>
          <p className="mt-2 font-display text-4xl font-bold tracking-tight text-vibe-void sm:text-5xl">
            A definir
          </p>
          <div className="mt-6 space-y-3 border-t border-vibe-night/10 pt-5 text-base leading-7 text-vibe-night/75">
            <p>
              <span className="font-semibold text-vibe-night">Medios de pago:</span> transferencia bancaria o tarjeta
              de débito/crédito mediante Mercado Pago.
            </p>
            <p>El momento del pago y las condiciones de inscripción están por confirmarse.</p>
            <p>Los datos bancarios no se publican en esta página.</p>
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <WhatsAppButton
              label="Quiero inscribirme"
              message={salesWhatsAppMessages.enrollment}
              className="px-6 py-3.5"
            />
            <WhatsAppButton
              label="Consultar por WhatsApp"
              message={salesWhatsAppMessages.consultation}
              className="px-6 py-3.5"
            />
          </div>
        </div>
      </div>
    </Section>
  )
}

export function GeminiSalesFAQSection() {
  return (
    <Section id="faq" size="lg" className="ambient-faq text-vibe-ice">
      <div className="space-y-8">
        <div className="max-w-3xl space-y-3">
          <h2 className="section-heading text-vibe-ice">Preguntas frecuentes</h2>
          <p className="text-base leading-7 text-vibe-ice/75">
            Si querés consultar algún detalle, escribinos por WhatsApp.
          </p>
        </div>
        <div className="divide-y divide-vibe-ice/12 overflow-hidden rounded-3xl border border-vibe-ice/12 bg-vibe-night/55">
          {salesFAQs.map(({ question, answer }) => (
            <details key={question} className="group px-6 py-5 text-vibe-ice/75">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-left text-lg font-semibold text-vibe-ice focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vibe-cobalt [&::-webkit-details-marker]:hidden">
                <span>{question}</span>
                <span className="font-display text-2xl font-normal text-vibe-lilac transition-transform group-open:rotate-45" aria-hidden>
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm leading-6">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  )
}

export function GeminiSalesTeamSection() {
  return (
    <Section id="equipos" size="md" className="section-light text-vibe-void">
      <div className="relative overflow-hidden rounded-[2.5rem] border border-vibe-night/10 bg-[linear-gradient(135deg,rgba(255,255,255,0.96),rgba(238,240,251,0.92))] p-8 shadow-[0_35px_110px_-70px_rgba(17,20,51,0.5)] sm:p-14">
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-7 text-center">
          <h2 className="font-display text-[2.5rem] font-bold leading-[1.03] tracking-[-0.03em] text-vibe-void sm:text-5xl">
            ¿Querés llevar esta capacitación a tu equipo comercial?
          </h2>
          <p className="max-w-2xl text-lg leading-8 text-vibe-night/75">
            Consultá por una propuesta para las necesidades de tu organización.
          </p>
          <WhatsAppButton
            label="Solicitar capacitación para mi equipo"
            message={salesWhatsAppMessages.team}
            className="justify-center px-7 py-4 text-base"
          />
        </div>
      </div>
    </Section>
  )
}
