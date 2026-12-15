import { useEffect, useState } from 'react'
import {
  createWhatsAppLink,
  WHATSAPP_IS_CONFIGURED,
  WHATSAPP_MESSAGE,
  WHATSAPP_PHONE_RAW,
} from '../../constants/contact'

function classNames(...inputs: Array<string | undefined | false>) {
  return inputs.filter(Boolean).join(' ')
}

const WhatsappGlyph = ({ size = 20, className }: { size?: number; className?: string }) => (
  <svg
    aria-hidden
    width={size}
    height={size}
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <path
      d="M16 3C8.82 3 3 8.82 3 16c0 2.44.67 4.72 1.84 6.67L3 29l6.5-1.76A12.93 12.93 0 0 0 16 29c7.18 0 13-5.82 13-13S23.18 3 16 3Z"
      fill="#fff"
    />
    <path
      d="M22.14 20.03c-.29.82-1.68 1.57-2.31 1.63-.59.05-1.35.07-2.18-.14-.5-.12-1.15-.37-1.98-.73-3.48-1.5-5.74-4.98-5.92-5.2-.17-.23-1.4-1.86-1.4-3.55 0-1.69.89-2.52 1.2-2.86.31-.34.69-.43.92-.43h.66c.22.01.51-.08.79.6.29.7 1 2.43 1.09 2.6.08.17.14.37.03.6-.12.23-.18.37-.35.57l-.51.6c-.17.17-.35.35-.15.69.2.35.89 1.47 1.91 2.38 1.31 1.17 2.42 1.53 2.77 1.7.34.17.54.14.74-.08.2-.23.86-1 1.09-1.34.23-.35.46-.29.77-.17.32.12 2 .94 2.34 1.12.34.17.57.26.66.4.08.15.08.85-.21 1.67Z"
      fill="#25D366"
    />
  </svg>
)

type WhatsAppButtonProps = {
  label?: string
  message?: string
  variant?: 'solid' | 'ghost' | 'floating'
  className?: string
}

export function WhatsAppButton({
  label = 'Consultar por WhatsApp',
  message = WHATSAPP_MESSAGE,
  variant = 'solid',
  className,
}: WhatsAppButtonProps) {
  const [showFloatingPrompt, setShowFloatingPrompt] = useState(false)
  const [floatingPromptRound, setFloatingPromptRound] = useState(0)
  const isFloating = variant === 'floating'
  const href = createWhatsAppLink(message)
  const baseStyles = {
    solid:
      'inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-[#030111] shadow-soft transition hover:bg-[#1ebe57] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]',
    ghost:
      'inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-white/80 transition hover:border-white/40 hover:text-white',
    floating:
      'fixed bottom-6 right-6 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-[#030111] shadow-[0_18px_30px_-18px_rgba(37,211,102,0.8)] transition hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a7f4c5] md:bottom-8 md:right-8',
  }

  const iconClasses = classNames('shrink-0', isFloating ? 'h-8 w-8' : 'h-6 w-6')
  const content = (
    <span className="flex items-center gap-2">
      <WhatsappGlyph className={iconClasses} size={isFloating ? 32 : 24} />
      {!isFloating ? <span>{label}</span> : null}
    </span>
  )

  useEffect(() => {
    if (!isFloating || floatingPromptRound > 2) return

    const delayByRound = [3000, 5000, 10000]

    const timer = window.setTimeout(() => {
      setShowFloatingPrompt(true)

      const AudioContextClass =
        window.AudioContext ??
        (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext

      if (!AudioContextClass) return

      try {
        const audioContext = new AudioContextClass()
        const oscillator = audioContext.createOscillator()
        const gain = audioContext.createGain()

        oscillator.type = 'sine'
        oscillator.frequency.setValueAtTime(880, audioContext.currentTime)
        gain.gain.setValueAtTime(0.0001, audioContext.currentTime)
        gain.gain.exponentialRampToValueAtTime(0.08, audioContext.currentTime + 0.02)
        gain.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime + 0.22)

        oscillator.connect(gain)
        gain.connect(audioContext.destination)
        oscillator.start()
        oscillator.stop(audioContext.currentTime + 0.22)
        oscillator.addEventListener('ended', () => void audioContext.close())
      } catch {
        // Browsers may block audio until the first user interaction.
      }
    }, delayByRound[floatingPromptRound])

    return () => window.clearTimeout(timer)
  }, [floatingPromptRound, isFloating])

  const closeFloatingPrompt = () => {
    setShowFloatingPrompt(false)
    setFloatingPromptRound((round) => round + 1)
  }

  if (WHATSAPP_IS_CONFIGURED && href) {
    if (isFloating) {
      return (
        <div className="fixed bottom-6 right-6 z-40 flex items-end gap-3 md:bottom-8 md:right-8">
          {showFloatingPrompt ? (
            <div
              role="status"
              className="relative mb-1 max-w-[250px] rounded-2xl border border-white/15 bg-[#111433]/95 px-5 py-4 text-left text-sm text-white shadow-[0_24px_70px_-25px_rgba(0,0,0,0.95)] backdrop-blur-xl"
            >
              <button
                type="button"
                className="absolute -right-2 -top-2 grid h-6 w-6 place-content-center rounded-full border border-white/15 bg-vibe-night text-base leading-none text-white/70 transition hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-vibe-cobalt"
                onClick={closeFloatingPrompt}
                aria-label="Cerrar aviso de WhatsApp"
              >
                ×
              </button>
              <p className="font-semibold text-white">¿Tenés consultas?</p>
              <p className="mt-1 leading-relaxed text-white/70">
                Enviá un WhatsApp para consultas e inscribirte.
              </p>
            </div>
          ) : null}
          <a
            href={href}
            target="_blank"
            rel="noreferrer"
            className={classNames(baseStyles[variant], '!static', className)}
            aria-label="Enviar un WhatsApp para consultas e inscripción"
          >
            {content}
          </a>
        </div>
      )
    }

    return (
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className={classNames(baseStyles[variant], className)}
      >
        {content}
      </a>
    )
  }

  if (variant === 'floating') {
    return (
      <button
        type="button"
        className={classNames(baseStyles[variant], 'cursor-not-allowed opacity-70', className)}
        aria-disabled
        title={`Actualizá el número de WhatsApp (${WHATSAPP_PHONE_RAW}) antes de publicar`}
      >
        {content}
      </button>
    )
  }

  return (
    <button
      type="button"
      className={classNames(baseStyles[variant], 'cursor-not-allowed opacity-70', className)}
      aria-disabled
    >
      {content}
    </button>
  )
}

