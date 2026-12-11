import { Section } from '../components/layout/Section'

const confirmed = [
  { label: 'Duración', value: '5 clases en vivo · 15 horas totales' },
  { label: 'Modalidad', value: 'Online sincrónica con trabajo práctico guiado' },
  { label: 'Zona horaria', value: 'UTC-3 (Buenos Aires)' },
  { label: 'Idioma', value: 'Español · voseo natural' },
  { label: 'Nivel', value: 'Intermedio · ideal para perfiles técnicos con experiencia' },
]

export function PracticalInfoSection() {
  return (
    <Section id="informacion" size="lg" className="bg-vibe-night/40">
      <div className="grid gap-12 lg:grid-cols-[1fr,1.1fr] lg:items-start">
        <div className="space-y-4">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-vibe-ice/60">Logística</p>
          <h2 className="font-display text-[2.6rem] leading-tight text-vibe-ice">Lo que ya está definido para sumarte</h2>
          <p className="text-lg text-vibe-ice/80">
            Cuando confirmes tu lugar te enviamos calendario detallado, materiales previos y acceso a los canales privados de soporte.
          </p>
          <p className="text-sm text-vibe-ice/70">
            Si necesitás coordinar facturación, pagos internacionales o fechas específicas, escribinos por WhatsApp y lo resolvemos antes de abrir la preventa.
          </p>
        </div>
        <div className="rounded-3xl border border-vibe-ice/10 bg-vibe-void/60 p-6">
          <dl className="space-y-4">
            {confirmed.map((item) => (
              <div key={item.label} className="border-l-2 border-vibe-cobalt/40 pl-4">
                <dt className="text-sm font-semibold text-vibe-ice">{item.label}</dt>
                <dd className="text-sm text-vibe-ice/75">{item.value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 rounded-2xl border border-vibe-ice/10 bg-vibe-night/60 p-5 text-sm text-vibe-ice/75">
            <p className="font-semibold text-vibe-ice">Próximas novedades</p>
            <p className="mt-3">Compartimos agenda final y cupos disponibles con quienes se anoten a la lista de preventa.</p>
          </div>
        </div>
      </div>
    </Section>
  )
}
