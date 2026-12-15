import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { KeyboardEvent, TouchEvent } from 'react'
import type { LinkedInRecommendation } from '../../assets/data/linkedinRecommendations'

type RecommendationsCarouselProps = {
  recommendations: LinkedInRecommendation[]
  variant?: 'dark' | 'light'
}

function initials(name: string) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase()
}

export function RecommendationsCarousel({ recommendations, variant = 'dark' }: RecommendationsCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [expandedIds, setExpandedIds] = useState<Set<string>>(() => new Set())
  const [isPaused, setIsPaused] = useState(false)
  const touchStartX = useRef<number | null>(null)

  const previous = () => setActiveIndex((current) => (current - 1 + recommendations.length) % recommendations.length)
  const next = () => setActiveIndex((current) => (current + 1) % recommendations.length)

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      previous()
    }
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      next()
    }
  }

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    setIsPaused(true)
    touchStartX.current = event.touches[0]?.clientX ?? null
  }

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return
    const distance = (event.changedTouches[0]?.clientX ?? touchStartX.current) - touchStartX.current
    touchStartX.current = null

    setIsPaused(false)
    if (Math.abs(distance) < 45) return
    if (distance > 0) previous()
    else next()
  }

  useEffect(() => {
    if (
      isPaused ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return
    }

    const timer = window.setInterval(next, 4000)
    return () => window.clearInterval(timer)
  }, [isPaused, recommendations.length])

  const toggleExpanded = (id: string) => {
    setExpandedIds((current) => {
      const nextIds = new Set(current)
      if (nextIds.has(id)) nextIds.delete(id)
      else nextIds.add(id)
      return nextIds
    })
  }

  const visibleRecommendations = [
    recommendations[activeIndex],
    recommendations[(activeIndex + 1) % recommendations.length],
  ]
  const isLight = variant === 'light'
  const cardTextClass = isLight ? 'text-vibe-night/75' : 'text-vibe-ice/75'
  const cardBorderClass = isLight ? 'border-vibe-night/15' : 'border-vibe-ice/15'
  const identityTextClass = isLight ? 'text-vibe-void' : 'text-vibe-ice'
  const metadataTextClass = isLight ? 'text-vibe-night/65' : 'text-vibe-ice/65'
  const accentTextClass = isLight ? 'text-vibe-cobalt' : 'text-vibe-lilac'
  const controlClass = isLight
    ? 'border-vibe-night/15 text-vibe-night hover:border-vibe-cobalt hover:bg-vibe-cobalt hover:text-white focus-visible:outline-vibe-cobalt'
    : 'border-vibe-ice/15 text-vibe-ice hover:border-vibe-cobalt hover:bg-vibe-cobalt hover:text-white focus-visible:outline-vibe-cobalt'

  return (
    <div
      className="space-y-7"
      role="region"
      aria-roledescription="carrusel"
      aria-label="Recomendaciones profesionales"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsPaused(false)
        }
      }}
    >
      <div className="grid gap-6 lg:grid-cols-2" aria-live="polite">
        {visibleRecommendations.map((recommendation, position) => {
          const isExpanded = expandedIds.has(recommendation.id)

          return (
            <article
              key={`${recommendation.id}-${activeIndex}`}
              className={`recommendation-card ${position === 1 ? 'hidden lg:flex' : 'flex'} min-h-[430px] flex-col border-t ${cardBorderClass} pt-7`}
              aria-label={`Recomendación de ${recommendation.name}`}
            >
              <Quote className="h-8 w-8 text-vibe-cobalt" aria-hidden />
              <p
                className={`mt-6 whitespace-pre-line text-[1.05rem] leading-7 ${cardTextClass} ${
                  isExpanded ? '' : 'line-clamp-5'
                }`}
              >
                {recommendation.text}
              </p>
              <button
                type="button"
                className={`mt-3 w-fit text-sm font-semibold ${accentTextClass} transition hover:opacity-75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-vibe-lilac`}
                onClick={() => toggleExpanded(recommendation.id)}
                aria-expanded={isExpanded}
              >
                {isExpanded ? 'Leer menos' : 'Leer más'}
              </button>
              <div className="mt-auto flex items-center gap-4 pt-8">
                <div className="grid h-12 w-12 shrink-0 place-content-center rounded-full bg-vibe-cobalt text-sm font-bold text-vibe-ice">
                  {initials(recommendation.name)}
                </div>
                <div className="min-w-0">
                  <h3 className={`font-display text-xl font-semibold leading-tight ${identityTextClass}`}>
                    {recommendation.name}
                  </h3>
                  <p className={`mt-1 text-sm leading-5 ${metadataTextClass}`}>{recommendation.role}</p>
                  <p className={`mt-1 text-sm font-medium ${accentTextClass}`}>{recommendation.relationship}</p>
                </div>
              </div>
            </article>
          )
        })}
      </div>

      <div className={`flex items-center justify-between gap-5 border-t ${isLight ? 'border-vibe-night/10' : 'border-vibe-ice/10'} pt-6`}>
        <div className="flex items-center gap-2" aria-label="Posición del carrusel">
          {recommendations.map((recommendation, index) => (
            <button
              key={recommendation.id}
              type="button"
              className={`h-2.5 rounded-full transition-all ${
                index === activeIndex
                  ? 'w-7 bg-vibe-cobalt'
                  : `w-2.5 ${isLight ? 'bg-vibe-night/20 hover:bg-vibe-night/40' : 'bg-vibe-ice/20 hover:bg-vibe-ice/40'}`
              }`}
              onClick={() => setActiveIndex(index)}
              aria-label={`Mostrar recomendación ${index + 1} de ${recommendations.length}`}
              aria-current={index === activeIndex ? 'true' : undefined}
            />
          ))}
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={previous}
            className={`grid h-11 w-11 place-content-center rounded-full border transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${controlClass}`}
            aria-label="Ver recomendación anterior"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden />
          </button>
          <button
            type="button"
            onClick={next}
            className={`grid h-11 w-11 place-content-center rounded-full border transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${controlClass}`}
            aria-label="Ver recomendación siguiente"
          >
            <ChevronRight className="h-5 w-5" aria-hidden />
          </button>
        </div>
      </div>
    </div>
  )
}
