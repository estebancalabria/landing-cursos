import { Section } from '../components/layout/Section'

export function AboutInstructorSection() {
  return (
    <Section id="sobre-mi" size="lg" className="ambient-outcomes text-vibe-ice">
      <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <figure className="relative mx-auto w-full max-w-[470px] overflow-hidden rounded-[2rem] border border-vibe-ice/15 bg-vibe-night p-3 shadow-[0_35px_100px_-60px_rgba(0,0,0,0.75)]">
          <img
            src="/assets/images/00PerfilCuadrada.jpg"
            alt="Esteban Calabria, instructor"
            className="aspect-[0.95] w-full rounded-[1.5rem] object-cover"
          />
          <figcaption className="px-4 pb-4 pt-5">
            <p className="font-display text-2xl font-semibold text-vibe-ice">Esteban Calabria</p>
            <p className="mt-1 text-sm text-vibe-ice/70">Microsoft Certified Trainer</p>
          </figcaption>
        </figure>

        <div className="space-y-6">
          <h2 className="section-heading text-vibe-ice">Aprendé con Esteban Calabria</h2>
          <p className="font-display text-2xl font-semibold leading-snug text-vibe-cobalt sm:text-3xl">
            Microsoft Certified Trainer
          </p>
          <p className="text-lg leading-8 text-vibe-ice/80">
            Licenciado en Análisis de Sistemas y profesional especializado en ingeniería de software, Azure, DevOps e
            Inteligencia Artificial.
          </p>
          <p className="text-base leading-7 text-vibe-ice/75">
            Dicta capacitaciones técnicas para desarrolladores y equipos, con foco en aplicar IA de manera estructurada
            dentro de procesos de software reales.
          </p>
          <a
            href="https://www.linkedin.com/in/esteban-calabria-7a44401a/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-vibe-ice/80 transition hover:text-vibe-ice focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-vibe-cobalt"
          >
            Ver trayectoria completa en LinkedIn
            <span aria-hidden>↗</span>
          </a>
        </div>
      </div>
    </Section>
  )
}
