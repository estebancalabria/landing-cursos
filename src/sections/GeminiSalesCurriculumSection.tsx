import { ChevronDown } from 'lucide-react'
import { Section } from '../components/layout/Section'
import { salesModules } from '../assets/data/geminiSalesCourse'

export function GeminiSalesCurriculumSection() {
  return (
    <Section id="temario" size="lg" className="ambient-curriculum text-vibe-ice">
      <div className="space-y-10">
        <div className="max-w-3xl space-y-4">
          <h2 className="section-heading text-vibe-ice">Programa por módulos</h2>
          <p className="text-lg leading-8 text-vibe-ice/75">
            Seis módulos para explorar el ecosistema Gemini y aplicar inteligencia artificial a ventas y productividad.
          </p>
        </div>

        <div className="divide-y divide-vibe-ice/15 border-y border-vibe-ice/15">
          {salesModules.map((module) => (
            <details key={module.number} className="group py-5">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-5 py-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-vibe-cobalt [&::-webkit-details-marker]:hidden">
                <span className="flex items-start gap-5">
                  <span className="pt-1 font-display text-xl font-semibold text-vibe-lilac">{module.number}</span>
                  <span className="flex flex-col gap-2">
                    <span className="block font-display text-xl font-semibold leading-tight text-vibe-ice sm:text-2xl">
                      {module.title}
                    </span>
                    {module.focusInSales ? (
                      <span className="inline-flex rounded-full border border-vibe-coral/35 bg-vibe-coral/10 px-3 py-1 text-xs font-semibold text-vibe-coral">
                        Foco en ventas
                      </span>
                    ) : null}
                  </span>
                </span>
                <ChevronDown
                  className="mt-1 h-5 w-5 shrink-0 text-vibe-lilac transition-transform group-open:rotate-180"
                  aria-hidden
                />
              </summary>
              <p className="ml-10 mt-4 max-w-4xl text-base leading-7 text-vibe-ice/75 sm:ml-[3.25rem]">
                {module.description}
              </p>
            </details>
          ))}
        </div>

        <aside className="rounded-[1.75rem] border border-vibe-lilac/25 bg-vibe-night/65 p-6 sm:p-8">
          <p className="text-sm font-semibold text-vibe-lilac">Eje transversal</p>
          <h3 className="mt-2 font-display text-2xl font-semibold text-vibe-ice">Uso responsable de la IA</h3>
          <p className="mt-3 max-w-4xl text-base leading-7 text-vibe-ice/75">
            Ética, privacidad y protección de datos, seguridad y datos sensibles, sesgos, errores y limitaciones,
            validación, supervisión humana y buenas prácticas profesionales.
          </p>
        </aside>

        <p className="text-sm leading-6 text-vibe-ice/60">
          La distribución de los seis módulos en cinco clases está pendiente de validación.
        </p>
      </div>
    </Section>
  )
}
