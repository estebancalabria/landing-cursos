import gsap from 'gsap'
import { Section } from '../components/layout/Section'
import { useGsapScroll } from '../hooks/useGsapScroll'

const faqs = [
  {
    question: '¿Necesito saber programar?',
    answer:
      'Necesitás experiencia en desarrollo de software o participación técnica en proyectos. No es una capacitación de programación desde cero.',
  },
  {
    question: '¿Debo tener experiencia previa con IA generativa?',
    answer:
      'No es un requisito. La capacitación parte de la incorporación de IA y agentes al trabajo de desarrollo.',
  },
  {
    question: '¿Qué herramientas utilizamos?',
    answer:
      'La herramienta principal es GitHub Copilot, trabajando con agentes desde el entorno de desarrollo y junto con Git y herramientas de testing. La configuración final se confirmará antes de la inscripción.',
  },
  {
    question: '¿Necesito licencias pagas?',
    answer:
      'Las suscripciones o licencias requeridas todavía deben confirmarse. Se informarán de manera clara antes de la inscripción.',
  },
  {
    question: '¿Cuál es la modalidad y la duración?',
    answer:
      'La capacitación se dicta online y en vivo, con cinco clases de tres horas y quince horas de duración total.',
  },
  {
    question: '¿Qué materiales incluye la inscripción?',
    answer:
      'Incluye materiales del curso, plantillas reutilizables, estructura de documentación, repositorio de trabajo y checklist de calidad.',
  },
  {
    question: '¿Cómo confirmo mi lugar?',
    answer:
      'Contactanos por WhatsApp desde la sección de precio e inscripción. Allí coordinamos tu reserva, el medio de pago y las condiciones aplicables.',
  },
  {
    question: '¿Puedo sumarme desde otro país?',
    answer:
      'Claro. La cursada es online en vivo. Coordinamos horarios y medios de pago internacionales al momento de confirmar tu lugar.',
  },
  {
    question: '¿Hay edición para equipos?',
    answer:
      'Sí. Podés consultar por una capacitación para tu equipo desde cualquiera de los canales de WhatsApp de la landing.',
  },
]

export function FAQSection() {
  const ref = useGsapScroll<HTMLDivElement>((context, section, scrollTrigger) => {
    context.add(() => {
      const timeline = gsap.timeline({ scrollTrigger })
      timeline
        .fromTo(
          section.querySelector('[data-faq="heading"]'),
          { y: 22, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55, ease: 'power3.out' },
        )
        .fromTo(
          section.querySelector('[data-faq="list"]'),
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' },
          '-=0.25',
        )
    })
  })

  return (
    <Section id="faq" size="lg" className="bg-[#fafbff] text-vibe-void">
      <div ref={ref} className="space-y-8">
        <div className="max-w-3xl space-y-3" data-faq="heading">
          <h2 className="section-heading text-vibe-void">Preguntas frecuentes</h2>
          <p className="text-base text-vibe-night/80">Si tu duda no aparece acá, escribinos por WhatsApp y coordinamos una charla rápida.</p>
        </div>
        <div
          className="divide-y divide-vibe-night/10 overflow-hidden rounded-3xl border border-vibe-night/10 bg-white/80"
          data-faq="list"
        >
          {faqs.map((item) => (
            <details key={item.question} className="group px-6 py-5 text-vibe-night/80">
              <summary className="flex cursor-pointer items-center justify-between gap-6 text-left text-lg font-semibold text-vibe-void">
                <span>{item.question}</span>
                <span className="transition-transform group-open:rotate-45" aria-hidden>+</span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  )
}
