import { CalendarDays, Clock3 } from 'lucide-react'
import { Section } from '../components/layout/Section'
import { WhatsAppButton } from '../components/ui/WhatsAppButton'

const webinarMessage =
  'Hola, quiero inscribirme al webinar gratuito sobre la capacitación "Vibe Coding Estructurado con GitHub Copilot".'

export function UpcomingEventsSection() {
  return (
    <Section id="proximos-eventos" size="md" className="section-light text-vibe-void">
      <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-16">
        <div className="max-w-xl space-y-4">
          <h2 className="section-heading text-vibe-void">Próximos eventos</h2>
          <p className="text-lg leading-8 text-vibe-night/75">
            Conocé la capacitación en un encuentro gratuito.
          </p>
        </div>

        <article className="rounded-[2rem] border border-vibe-night/10 bg-white p-7 shadow-[0_30px_90px_-65px_rgba(17,20,51,0.5)] sm:p-9">
          <h3 className="font-display text-2xl font-bold leading-tight tracking-[-0.025em] text-vibe-void sm:text-3xl">
            Webinar gratuito sobre la capacitación “Vibe Coding Estructurado con GitHub Copilot”
          </h3>
          <div className="mt-6 flex flex-wrap gap-x-7 gap-y-3 border-t border-vibe-night/10 pt-5 text-sm font-medium text-vibe-night/75">
            <span className="inline-flex items-center gap-2">
              <CalendarDays className="h-4 w-4 text-vibe-cobalt" aria-hidden />
              Viernes 12
            </span>
            <span className="inline-flex items-center gap-2">
              <Clock3 className="h-4 w-4 text-vibe-cobalt" aria-hidden />
              12:00 (UTC−3)
            </span>
          </div>
          <div className="mt-7">
            <WhatsAppButton
              label="Inscribite por WhatsApp"
              message={webinarMessage}
              className="justify-center px-7 py-4 text-base"
            />
          </div>
        </article>
      </div>
    </Section>
  )
}
