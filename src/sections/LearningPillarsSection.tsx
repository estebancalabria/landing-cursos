import { Section } from '../components/layout/Section'

const pillars = [
  {
    number: '01',
    title: 'Aplicación real',
    description: 'Contenidos orientados a situaciones concretas del trabajo profesional.',
  },
  {
    number: '02',
    title: 'Conocimiento y criterio',
    description: 'Aprender a utilizar herramientas, comprender sus posibilidades y evaluar sus resultados.',
  },
  {
    number: '03',
    title: 'Aprendizaje estructurado',
    description: 'Un recorrido progresivo que conecta fundamentos, herramientas y práctica.',
  },
]

export function LearningPillarsSection() {
  return (
    <Section size="lg" className="section-light text-vibe-void">
      <div className="space-y-12">
        <h2 className="section-heading max-w-3xl text-vibe-void">Una forma diferente de aprender</h2>
        <div className="grid gap-8 md:grid-cols-3 md:gap-10">
          {pillars.map((pillar) => (
            <article key={pillar.number} className="border-t border-vibe-night/15 pt-6">
              <p className="font-display text-4xl font-semibold tracking-[-0.03em] text-vibe-cobalt">
                {pillar.number}
              </p>
              <h3 className="mt-5 font-display text-2xl font-semibold leading-tight text-vibe-void">
                {pillar.title}
              </h3>
              <p className="mt-4 text-base leading-7 text-vibe-night/75">{pillar.description}</p>
            </article>
          ))}
        </div>
      </div>
    </Section>
  )
}
