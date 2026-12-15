import { useState } from 'react'
import { Menu, X } from 'lucide-react'

const navigation = [
  { label: 'Inicio', href: '/' },
  { label: 'Capacitaciones', href: '#capacitaciones' },
  { label: 'Sobre mí', href: '#sobre-mi' },
  { label: 'Para empresas', href: '#empresas' },
  { label: 'Contacto', href: '#contacto' },
]

export function HomeHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-vibe-night/95 text-vibe-ice backdrop-blur-2xl">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-4 sm:px-12 lg:px-16">
        <a href="/" className="flex items-center gap-3 text-vibe-ice transition hover:opacity-90">
          <span className="grid h-10 w-10 place-content-center rounded-2xl border border-vibe-cobalt/35 bg-vibe-cobalt/15 font-display text-sm font-bold text-vibe-ice">
            EC
          </span>
          <span className="font-display text-base font-semibold tracking-tight">Esteban Calabria</span>
        </a>

        <nav className="hidden items-center gap-8 text-sm font-medium text-vibe-ice/75 lg:flex">
          {navigation.map((item) => (
            <a key={item.label} href={item.href} className="transition hover:text-vibe-ice">
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="grid h-11 w-11 place-content-center rounded-2xl border border-vibe-ice/15 text-vibe-ice transition hover:border-vibe-ice/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vibe-cobalt lg:hidden"
          aria-label={isMenuOpen ? 'Cerrar navegación' : 'Abrir navegación'}
          aria-expanded={isMenuOpen}
          aria-controls="home-navigation"
          onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
        >
          {isMenuOpen ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
        </button>
      </div>

      {isMenuOpen ? (
        <nav
          id="home-navigation"
          className="border-t border-white/10 bg-vibe-night px-6 py-5 sm:px-12 lg:hidden"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-5 text-base font-medium text-vibe-ice/80">
            {navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="transition hover:text-vibe-ice"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      ) : null}
    </header>
  )
}
