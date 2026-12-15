import { Section } from '../components/layout/Section'
import { WhatsAppButton } from '../components/ui/WhatsAppButton'

const corporateTrainingMessage =
  'Hola, quiero consultar por capacitaciones tecnológicas para mi equipo. ¿Podemos conversar sobre las necesidades de mi organización?'

export function CorporateTrainingSection() {
  return (
    <Section id="empresas" size="md" className="ambient-deliverables text-vibe-ice">
      <div className="relative overflow-hidden rounded-[2.5rem] border border-vibe-ice/15 bg-[linear-gradient(135deg,rgba(24,29,65,0.92),rgba(10,11,29,0.9))] p-8 shadow-[0_35px_110px_-70px_rgba(0,0,0,0.7)] sm:p-14">
        <div className="relative mx-auto flex max-w-4xl flex-col items-center gap-7 text-center">
          <h2 className="font-display text-[2.5rem] font-bold leading-[1.03] tracking-[-0.03em] text-vibe-ice sm:text-5xl">
            Potenciá las capacidades de tu equipo
          </h2>
          <p className="max-w-2xl text-lg leading-8 text-vibe-ice/75">
            Capacitaciones tecnológicas para organizaciones que necesitan actualizar conocimientos, incorporar
            inteligencia artificial y desarrollar nuevas competencias profesionales.
          </p>
          <WhatsAppButton
            label="Consultar por capacitaciones para equipos"
            message={corporateTrainingMessage}
            className="justify-center px-7 py-4 text-base"
          />
        </div>
      </div>
    </Section>
  )
}
