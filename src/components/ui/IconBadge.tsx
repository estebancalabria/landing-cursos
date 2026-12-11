import type { ReactNode } from 'react'

interface IconBadgeProps {
  icon: ReactNode
  label: string
  description?: string
}

export function IconBadge({ icon, label, description }: IconBadgeProps) {
  return (
    <div className="flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 backdrop-blur-md">
      <span className="grid h-8 w-8 place-content-center rounded-full bg-vibe-ocean/30 text-vibe-sky">{icon}</span>
      <div className="leading-tight">
        <p className="text-sm font-semibold text-white">{label}</p>
        {description ? <p className="text-xs text-white/70">{description}</p> : null}
      </div>
    </div>
  )
}
