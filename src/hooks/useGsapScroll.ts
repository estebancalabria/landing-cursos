import { useEffect, useMemo, useRef } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger)

type ScrollAnimationTrigger = {
  trigger: Element
  start: string
  once: true
  toggleActions: string
}

type GsapScrollOptions = {
  scroll?: boolean
  start?: string
}

export function useGsapScroll<T extends Element>(
  animation: (context: gsap.Context, element: T, scrollTrigger?: ScrollAnimationTrigger) => void,
  options: GsapScrollOptions = {},
) {
  const ref = useRef<T>(null)
  const { scroll = true, start = 'top 82%' } = options
  const prefersReducedMotion = useMemo(
    () => (typeof window !== 'undefined' ? window.matchMedia('(prefers-reduced-motion: reduce)').matches : false),
    [],
  )

  useGSAP(
    () => {
      if (!ref.current || prefersReducedMotion) {
        return
      }

      const context = gsap.context(() => {}, ref)

      context.add(() => {
        const element = ref.current
        if (!element) return
        animation(
          context,
          element as T,
          scroll
            ? {
                trigger: element,
                start,
                once: true,
                toggleActions: 'play none none none',
              }
            : undefined,
        )
      })

      return () => context.revert()
    },
    { scope: ref },
  )

  useEffect(() => {
    if (!prefersReducedMotion) {
      ScrollTrigger.refresh()
    }
  }, [prefersReducedMotion])

  return ref
}
