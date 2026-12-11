import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react'
import { ArrowRight } from 'lucide-react'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  href?: never
}

type AnchorProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string
}

type PrimaryButtonProps = {
  label: string
  withIcon?: boolean
  className?: string
} & (ButtonProps | AnchorProps)

export function PrimaryButton({ label, withIcon = true, className = '', ...props }: PrimaryButtonProps) {
  const baseClasses =
    'inline-flex items-center gap-2 rounded-full bg-vibe-cobalt px-6 py-3 text-sm font-semibold tracking-tight text-vibe-ice shadow-soft transition transform-gpu hover:-translate-y-0.5 hover:bg-[#5f7cff] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vibe-cobalt'
  const classes = [baseClasses, className].filter(Boolean).join(' ')

  if ('href' in props && props.href) {
    const { href, ...rest } = props

    return (
      <a className={classes} href={href} {...rest}>
        <span>{label}</span>
        {withIcon ? <ArrowRight className="h-4 w-4" aria-hidden /> : null}
      </a>
    )
  }

  const buttonProps = props as ButtonProps
  const buttonType = buttonProps.type ?? 'button'

  return (
    <button className={classes} {...buttonProps} type={buttonType}>
      <span>{label}</span>
      {withIcon ? <ArrowRight className="h-4 w-4" aria-hidden /> : null}
    </button>
  )
}
