import { VIBE_CODING_ROUTE } from '../../assets/data/courses'

export function HomeFooter() {
  return (
    <footer className="border-t border-white/10 bg-vibe-night text-vibe-ice">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-5 px-6 py-9 text-sm text-vibe-ice/65 sm:flex-row sm:items-center sm:justify-between sm:px-12 lg:px-16">
        <div>
          <p className="font-display font-semibold text-vibe-ice">Esteban Calabria</p>
          <p className="mt-1 text-xs">Microsoft Certified Trainer</p>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-3">
          <a href="/#capacitaciones" className="transition hover:text-vibe-ice">
            Capacitaciones
          </a>
          <a href={VIBE_CODING_ROUTE} className="transition hover:text-vibe-ice">
            Vibe Coding Estructurado con GitHub Copilot
          </a>
          <a href="/#contacto" className="transition hover:text-vibe-ice">
            Contacto
          </a>
        </div>
      </div>
    </footer>
  )
}
