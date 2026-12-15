import { Section } from '../components/layout/Section'
import { salesPracticalInfo } from '../assets/data/geminiSalesCourse'

export function GeminiSalesInstructorSection() {
  return (
    <Section id="instructor" size="lg" className="ambient-deliverables text-vibe-ice">
      <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-16">
        <figure className="mx-auto w-full max-w-[430px] overflow-hidden rounded-[2rem] border border-vibe-ice/15 bg-vibe-night p-3 shadow-[0_35px_100px_-55px_rgba(0,0,0,0.9)]">
          <img
            src="/assets/images/00PerfilCuadrada.jpg"
            alt="Esteban Calabria"
            className="aspect-square w-full rounded-[1.45rem] object-cover"
          />
          <figcaption className="px-4 pb-4 pt-5">
            <p className="font-display text-2xl font-semibold text-vibe-ice">Esteban Calabria</p>
            <p className="mt-1 text-sm text-vibe-ice/70">Microsoft Certified Trainer</p>
          </figcaption>
        </figure>

        <div className="space-y-6">
          <h2 className="section-heading text-vibe-ice">Aprendé con Esteban Calabria</h2>
          <p className="font-display text-2xl font-semibold leading-snug text-vibe-lilac">
            Microsoft Certified Trainer
          </p>
          <p className="text-lg leading-8 text-vibe-ice/80">
            Licenciado en Análisis de Sistemas por la UBA, con más de 20 años de experiencia en tecnología y formación
            profesional. Está especializado en adopción de inteligencia artificial en organizaciones. Diseñó cursos de
            IA y Productividad y formó a instructores que los dictan.
          </p>
          <a
            href="https://www.linkedin.com/in/esteban-calabria-7a44401a/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-vibe-ice/85 transition hover:text-vibe-ice focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-vibe-cobalt"
          >
            Ver trayectoria completa en LinkedIn
            <span aria-hidden>↗</span>
          </a>
        </div>
      </div>
    </Section>
  )
}

export function GeminiSalesResultsSection() {
  return (
    <Section id="resultados-alumnos" size="lg" className="section-light text-vibe-void">
      <div className="mx-auto max-w-4xl space-y-5">
        <h2 className="section-heading text-vibe-void">Resultados de alumnos</h2>
        <p className="text-lg leading-8 text-vibe-night/75">
          Todavía no hay testimonios de esta capacitación. Las métricas disponibles corresponden a otros cursos
          oficiales de Microsoft; su publicación está pendiente de confirmación y no representarían resultados de
          este curso.
        </p>
      </div>
    </Section>
  )
}

export function GeminiSalesPracticalInfoSection() {
  return (
    <Section id="informacion-practica" size="lg" className="ambient-faq text-vibe-ice">
      <div className="space-y-10">
        <div className="max-w-3xl space-y-4">
          <h2 className="section-heading text-vibe-ice">Información práctica</h2>
          <p className="text-lg leading-8 text-vibe-ice/75">
            Compartimos las definiciones pendientes con los interesados antes de abrir la inscripción.
          </p>
        </div>
        <dl className="grid gap-x-12 md:grid-cols-2">
          {salesPracticalInfo.map(({ label, value }) => (
            <div key={label} className="grid gap-2 border-t border-vibe-ice/15 py-5 sm:grid-cols-[0.8fr_1.2fr]">
              <dt className="text-sm font-semibold text-vibe-lilac">{label}</dt>
              <dd className="text-base leading-6 text-vibe-ice/85">{value}</dd>
            </div>
          ))}
        </dl>
        <p className="text-sm leading-6 text-vibe-ice/60">
          El calendario de clases y algunos requisitos están pendientes de confirmación.
        </p>
      </div>
    </Section>
  )
}
