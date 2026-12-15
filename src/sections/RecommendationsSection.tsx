import { linkedinRecommendations } from '../assets/data/linkedinRecommendations'
import { Section } from '../components/layout/Section'
import { RecommendationsCarousel } from '../components/ui/RecommendationsCarousel'

type RecommendationsSectionProps = {
  variant?: 'dark' | 'light'
}

export function RecommendationsSection({ variant = 'dark' }: RecommendationsSectionProps) {
  const isLight = variant === 'light'

  return (
    <Section
      id="recomendaciones"
      size="lg"
      className={isLight ? 'section-light text-vibe-void' : 'ambient-testimonials text-vibe-ice'}
    >
      <div className="space-y-10">
        <div className="max-w-3xl space-y-4">
          <h2 className={`section-heading ${isLight ? 'text-vibe-void' : 'text-vibe-ice'}`}>Testimonios</h2>
          <p className={`text-lg leading-8 ${isLight ? 'text-vibe-night/75' : 'text-vibe-ice/75'}`}>
            Lo que dicen quienes participaron en mis capacitaciones y trabajaron conmigo.
          </p>
        </div>
        <RecommendationsCarousel recommendations={linkedinRecommendations} variant={variant} />
      </div>
    </Section>
  )
}
