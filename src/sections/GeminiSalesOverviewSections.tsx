import { CheckCircle2 } from 'lucide-react'
import { Section } from '../components/layout/Section'
import { salesAudience, salesOutcomes, salesTakeaways } from '../assets/data/geminiSalesCourse'

export function GeminiSalesAudienceSection() {
  return (
    <Section id="audiencia" size="lg" className="audience-showcase overflow-hidden text-vibe-void">
      <div className="space-y-10">
        <div className="max-w-3xl space-y-4">
          <h2 className="section-heading text-vibe-void">¿Para quién es esta capacitación?</h2>
          <p className="text-lg leading-8 text-vibe-night/75">
            Público sugerido, pendiente de validación. Una formación práctica para aplicar inteligencia artificial a
            tareas reales de ventas y marketing.
          </p>
        </div>
        <ul className="grid gap-x-12 md:grid-cols-2">
          {salesAudience.map((audience) => (
            <li
              key={audience}
              className="flex items-start gap-4 border-t border-vibe-night/15 py-6 text-lg leading-7 text-vibe-night"
            >
              <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-vibe-cobalt" aria-hidden />
              {audience}
            </li>
          ))}
        </ul>
        <p className="rounded-2xl border border-vibe-cobalt/20 bg-white/70 px-6 py-5 text-base leading-7 text-vibe-night/80">
          No hace falta saber programar. Los ejercicios de análisis de datos se realizan con Gemini y herramientas de
          Google, sin código ni fórmulas complejas.
        </p>
      </div>
    </Section>
  )
}

export function GeminiSalesOutcomesSection() {
  return (
    <Section id="resultados" size="lg" className="ambient-outcomes text-vibe-ice">
      <div className="space-y-10">
        <div className="max-w-3xl space-y-4">
          <h2 className="section-heading text-vibe-ice">Qué vas a poder hacer al terminar</h2>
          <p className="text-lg leading-8 text-vibe-ice/75">
            Conocé herramientas de IA y aplicalas a tu trabajo comercial con criterio.
          </p>
        </div>
        <ul className="grid gap-x-12 gap-y-0 md:grid-cols-2">
          {salesOutcomes.map((outcome) => (
            <li key={outcome} className="flex items-start gap-4 border-b border-vibe-ice/15 py-5">
              <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-vibe-cobalt" aria-hidden />
              <span className="text-base leading-7 text-vibe-ice/85">{outcome}</span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}

export function GeminiSalesMethodSection() {
  return (
    <Section id="metodo" size="md" className="section-light text-vibe-void">
      <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:gap-16">
        <h2 className="section-heading text-vibe-void">Cómo se trabaja</h2>
        <div className="space-y-6">
          <p className="text-lg leading-8 text-vibe-night/80">
            Clases prácticas con ejercicios aplicados al trabajo comercial. Los módulos 2, 3 y 5 ponen el foco en
            publicidad, clientes y datos comerciales, con planillas de Meta Ads y datos de Kaggle.
          </p>
          <p className="border-l-2 border-vibe-cobalt pl-5 text-base leading-7 text-vibe-night/75">
            El uso responsable de la inteligencia artificial atraviesa todo el curso: privacidad, seguridad,
            validación de resultados y supervisión humana.
          </p>
        </div>
      </div>
    </Section>
  )
}

export function GeminiSalesTakeawaysSection() {
  return (
    <Section id="entregables" size="lg" className="section-light text-vibe-void">
      <div className="space-y-10">
        <div className="max-w-3xl space-y-4">
          <h2 className="section-heading text-vibe-void">Qué te llevás</h2>
          <p className="text-lg leading-8 text-vibe-night/75">
            Los materiales y beneficios de la inscripción están en definición; se confirmarán antes de abrir la
            inscripción.
          </p>
        </div>
        <ul className="grid gap-x-12 md:grid-cols-2">
          {salesTakeaways.map((item) => (
            <li
              key={item}
              className="flex items-center justify-between gap-5 border-t border-vibe-night/15 py-5"
            >
              <span className="font-display text-lg font-semibold text-vibe-void">{item}</span>
              <span className="shrink-0 rounded-full border border-vibe-night/15 px-3 py-1 text-xs font-semibold text-vibe-night/65">
                A confirmar
              </span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
