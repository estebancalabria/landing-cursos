import type { PropsWithChildren } from 'react'

const spacing = {
  sm: 'py-12 md:py-16',
  md: 'py-16 md:py-24',
  lg: 'py-20 md:py-24',
} as const

type SectionSize = keyof typeof spacing

type SectionProps = PropsWithChildren<{
  id?: string
  className?: string
  size?: SectionSize
}>

export function Section({ id, size = 'md', className = '', children }: SectionProps) {
  const base = spacing[size]
  const classes = [base, 'relative', className].filter(Boolean).join(' ')

  return (
    <section id={id} className={classes}>
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-6 sm:px-12 lg:px-16">
        {children}
      </div>
    </section>
  )
}
