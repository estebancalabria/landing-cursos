import { Clock3, Monitor } from 'lucide-react'
import { courses } from '../assets/data/courses'
import { Section } from '../components/layout/Section'
import { PrimaryButton } from '../components/ui/PrimaryButton'

export function CoursesSection() {
  return (
    <Section id="capacitaciones" size="lg" className="ambient-curriculum text-vibe-ice">
      <div className="space-y-10">
        <div className="max-w-3xl space-y-4">
          <h2 className="section-heading text-vibe-ice">Capacitaciones disponibles</h2>
          <p className="max-w-2xl text-lg leading-8 text-vibe-ice/75">
            Propuestas prácticas para sumar herramientas y criterio a tu trabajo profesional.
          </p>
        </div>

        <div className="mx-auto grid w-full max-w-5xl gap-7">
          {courses.map((course) => (
            <article
              key={course.id}
              className="grid overflow-hidden rounded-[2rem] border border-vibe-ice/15 bg-[linear-gradient(145deg,rgba(24,29,65,0.92),rgba(10,11,29,0.96))] shadow-[0_32px_90px_-55px_rgba(62,99,255,0.5)] md:grid-cols-[0.95fr_1.05fr]"
            >
              <figure className="min-h-64 overflow-hidden bg-vibe-night md:min-h-[390px]">
                <img
                  src={course.image}
                  alt={course.imageAlt}
                  className="h-full min-h-64 w-full object-cover md:min-h-[390px]"
                />
              </figure>
              <div className="flex flex-col justify-center gap-6 p-7 sm:p-9 lg:p-11">
                <p className="max-w-sm text-sm font-semibold leading-6 text-vibe-lilac">{course.category}</p>
                <div className="space-y-4">
                  <h3 className="font-display text-3xl font-bold leading-tight tracking-[-0.025em] text-vibe-ice sm:text-4xl">
                    {course.name}
                  </h3>
                  <p className="text-base leading-7 text-vibe-ice/75">{course.description}</p>
                </div>
                <div className="flex flex-wrap gap-x-7 gap-y-3 border-t border-vibe-ice/15 pt-5 text-sm font-medium text-vibe-ice/75">
                  <span className="inline-flex items-center gap-2">
                    <Clock3 className="h-4 w-4 text-vibe-cobalt" aria-hidden />
                    {course.duration}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <Monitor className="h-4 w-4 text-vibe-cobalt" aria-hidden />
                    {course.modality}
                  </span>
                </div>
                <div>
                  <PrimaryButton label="Ver capacitación" href={course.path} className="px-7 py-4 text-base" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </Section>
  )
}
