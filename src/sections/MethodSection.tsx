import gsap from 'gsap'
import { ClipboardCheck, Code2, GitMerge, Navigation2, NotebookPen, Target } from 'lucide-react'
import { Section } from '../components/layout/Section'
import { useGsapScroll } from '../hooks/useGsapScroll'

const flow = [
  {
    stage: 'Idea',
    description: 'Aterrizamos el problema y definimos qué valor debe entregar la IA.',
    agent: 'Dirección técnica',
    icon: Target,
  },
  {
    stage: 'Requerimientos',
    description: 'Convertimos objetivos en historias claras, criterios y contexto compartido.',
    agent: 'Análisis funcional',
    icon: NotebookPen,
  },
  {
    stage: 'Arquitectura',
    description: 'Diseñamos módulos, agentes y responsabilidades antes de abrir el editor.',
    agent: 'Diseño de solución',
    icon: GitMerge,
  },
  {
    stage: 'Desarrollo',
    description: 'Dividimos tareas cortas, versionamos y hacemos pairing humano + IA.',
    agent: 'Implementación guiada',
    icon: Code2,
  },
  {
    stage: 'Testing',
    description: 'Preparamos casos, validamos riesgos y registramos hallazgos.',
    agent: 'Calidad',
    icon: ClipboardCheck,
  },
  {
    stage: 'Entrega',
    description: 'Consolidamos demo, documentación ejecutiva y próximos pasos.',
    agent: 'Orquestación final',
    icon: Navigation2,
  },
]

export function MethodSection() {
  const ref = useGsapScroll<HTMLDivElement>((context, section) => {
    context.add(() => {
      gsap.fromTo(
        section.querySelector('[data-method="line"]'),
        { scaleY: 0 },
        { scaleY: 1, duration: 1, ease: 'expo.out', transformOrigin: 'center top' },
      )
      gsap.fromTo(
        section.querySelectorAll('[data-method="node"]'),
        { scale: 0.6, opacity: 0 },
        { scale: 1, opacity: 1, stagger: 0.12, duration: 0.45, ease: 'back.out(1.7)' },
      )
    })
  })

  return (
    <Section id="metodologia" size="lg" className="bg-vibe-night/40">
      <div className="space-y-10" ref={ref}>
        <div className="max-w-3xl space-y-4">
          <p className="font-mono text-xs uppercase tracking-[0.35em] text-vibe-ice/60">Metodología</p>
          <h2 className="font-display text-[2.9rem] leading-tight text-vibe-ice">
            La IA escribe código. Vos dirigís el desarrollo.
          </h2>
          <p className="text-lg text-vibe-ice/80">
            Recorremos el proceso completo y lo dejamos documentado. Cada etapa conecta con la anterior y suma evidencia reutilizable para tu equipo.
          </p>
        </div>

        <div className="relative pl-8">
          <span
            data-method="line"
            className="absolute left-4 top-0 h-full w-[3px] origin-top bg-gradient-to-b from-vibe-coral via-vibe-lilac to-vibe-cobalt"
          />
          <div className="space-y-10">
            {flow.map(({ stage, description, agent, icon: Icon }, index) => (
              <div key={stage} className="grid gap-4 lg:grid-cols-[120px,1fr] lg:items-start">
                <div className="flex items-center gap-4">
                  <span
                    data-method="node"
                    className="grid h-12 w-12 place-content-center rounded-full border border-vibe-lilac/60 bg-vibe-night/80 text-vibe-ice"
                  >
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <span className="font-display text-xl text-vibe-ice">0{index + 1}</span>
                </div>
                <div className="space-y-2 rounded-3xl border border-vibe-ice/10 bg-vibe-void/40 px-6 py-5">
                  <h3 className="font-display text-2xl text-vibe-ice">{stage}</h3>
                  <p className="text-sm text-vibe-ice/70">{description}</p>
                  <p className="font-mono text-xs uppercase tracking-[0.35em] text-vibe-ice/50">Rol protagonista: {agent}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-4 rounded-3xl border border-vibe-ice/10 bg-vibe-night/60 p-6 text-sm text-vibe-ice/80 md:grid-cols-2 lg:grid-cols-3">
          <p>
            <strong className="text-vibe-ice">Plantillas reutilizables:</strong> brief, matriz de agentes y criterios listos para copiar a tus proyectos.
          </p>
          <p>
            <strong className="text-vibe-ice">Seguimiento visible:</strong> tableros, PRs y notas de decisiones compartidas con dirección.
          </p>
          <p>
            <strong className="text-vibe-ice">Control humano:</strong> vos definís cuándo avanza cada agente y qué se publica.
          </p>
        </div>
      </div>
    </Section>
  )
}
