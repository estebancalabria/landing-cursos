import { useEffect, useState } from 'react'
import { Menu, Sparkles, X } from 'lucide-react'
import { PrimaryButton } from '../ui/PrimaryButton'

const navItems = [
  { label: 'Aprendizaje', href: '#aprender' },
  { label: 'Resultados', href: '#resultados' },
  { label: 'Para quién es', href: '#audiencia' },
  { label: 'Diferencial', href: '#diferencial' },
  { label: 'Programa', href: '#programa' },
  { label: 'Qué incluye', href: '#entregables' },
  { label: 'Instructor', href: '#instructor' },
  { label: 'Precio', href: '#precio' },
  { label: 'FAQ', href: '#faq' },
]

export function Header() {
  const [open, setOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        isScrolled ? 'border-b border-white/10 bg-vibe-night/95 backdrop-blur-2xl' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4 sm:px-10 lg:px-16">
        <a
          href="#hero"
          className="flex items-center gap-3 text-vibe-ice transition hover:opacity-90"
          onClick={() => setOpen(false)}
        >
          <span className="relative grid h-11 w-11 place-content-center overflow-hidden rounded-2xl bg-vibe-night text-vibe-cobalt">
            <span className="absolute inset-0 rounded-2xl bg-gradient-to-br from-vibe-cobalt/30 via-transparent to-transparent" aria-hidden />
            <Sparkles className="relative h-5 w-5" aria-hidden />
          </span>
          <span className="flex flex-col">
            <span className="font-display text-base font-semibold tracking-tight">Vibe Coding</span>
            <span className="font-mono text-xs text-white/60">Estructurado con GitHub Copilot</span>
          </span>
        </a>
        <nav className="hidden items-center gap-9 text-sm font-medium text-white/70 xl:flex">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="transition hover:text-white">
              {item.label}
            </a>
          ))}
        </nav>
        <div className="hidden items-center gap-3 xl:flex">
          <a
            href="#precio"
            className="inline-flex items-center rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-white/80 transition hover:border-white/40 hover:text-white"
          >
            Ver precios
          </a>
          <PrimaryButton label="Inscribirme" href="#precio" />
        </div>
        <button
          className="grid h-11 w-11 place-content-center rounded-2xl border border-white/15 text-white xl:hidden"
          aria-label={open ? 'Cerrar navegación' : 'Abrir navegación'}
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? <X className="h-6 w-6" aria-hidden /> : <Menu className="h-6 w-6" aria-hidden />}
        </button>
      </div>
      {open ? (
        <div className="border-t border-white/10 bg-vibe-night/95 px-6 py-8 sm:px-10 xl:hidden">
          <nav className="flex flex-col gap-5 text-base font-medium text-white/80">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="transition hover:text-white" onClick={() => setOpen(false)}>
                {item.label}
              </a>
            ))}
            <div className="flex flex-col gap-3 pt-4">
              <a
                href="#precio"
                className="inline-flex items-center justify-center rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white/80 transition hover:text-white"
              >
                Ver precios
              </a>
              <PrimaryButton label="Inscribirme" href="#precio" className="justify-center" />
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  )
}
