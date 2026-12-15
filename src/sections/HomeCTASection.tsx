import { PrimaryButton } from '../components/ui/PrimaryButton'
import { Section } from '../components/layout/Section'

export function HomeCTASection() {
  return (
    <Section id="contacto" size="md" className="section-light text-vibe-void">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-7 text-center">
        <h2 className="font-display text-[2.6rem] font-bold leading-[1.02] tracking-[-0.035em] text-vibe-void sm:text-5xl md:text-[3.6rem]">
          El próximo paso en tu desarrollo profesional empieza acá
        </h2>
        <p className="max-w-2xl text-lg leading-8 text-vibe-night/75">
          Explorá las capacitaciones disponibles y encontrá la que mejor se adapte a tus objetivos.
        </p>
        <PrimaryButton
          label="Explorar capacitaciones"
          href="#capacitaciones"
          className="px-8 py-4 text-base"
        />
      </div>
    </Section>
  )
}
