export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-vibe-night/95">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-6 py-10 text-sm text-white/70 sm:flex-row sm:items-center sm:justify-between sm:px-10 lg:px-20">
        <div>
          <p className="font-display text-white">Vibe Coding Estructurado con GitHub Copilot</p>
          <p className="text-xs text-white/50">© {new Date().getFullYear()} Vibe Coding. Todos los derechos reservados.</p>
        </div>
        <div className="flex flex-col items-start gap-1 text-white/60 sm:items-end">
          <span className="text-xs uppercase tracking-[0.35em] text-white/40">Consultas</span>
          <span>Coordinamos vía WhatsApp y correo al momento de la preventa.</span>
        </div>
      </div>
    </footer>
  )
}
