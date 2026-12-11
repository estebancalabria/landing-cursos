# Repository Guidelines

## Project Structure & Module Organization
- `src/components/` agrupa piezas reutilizables divididas en `layout` y `ui`.
- `src/sections/` contiene secciones auto-suficientes de la landing; cada componente expone únicamente su estructura y copy placeholder.
- `src/hooks/useGsapScroll.ts` centraliza la integración con GSAP + ScrollTrigger. Si añadís nuevas animaciones, extendé este hook en vez de duplicar lógica.
- Recursos estáticos van en `public/assets/` (públicos) o `src/assets/` (procesados por Vite). Conservá `.gitkeep` al versionar carpetas vacías.

## Build, Test & Development Commands
- `npm install` instala dependencias.
- `npm run dev -- --host=0.0.0.0 --port=5173` levanta el entorno local.
- `npm run build` genera la distribución de producción (`dist/`).
- `npm run preview` sirve la build resultante.
- `npm run typecheck` ejecuta TypeScript sin emitir archivos.
- `npm run lint` corre Oxlint sobre `src/`.

## Coding Style & Naming Conventions
- Preferí componentes de función con TypeScript y exported default solo para páginas raíz (`App.tsx`).
- Usá utilidades Tailwind; evitá CSS suelto salvo excepciones globales en `src/index.css`.
- Mantén nombres descriptivos en PascalCase para componentes y camelCase para hooks y utilidades.
- Centralizá constantes en archivos dedicados (`src/assets/data/`) si se vuelven compartidas.

## Testing Guidelines
- No hay suite de tests aún. Antes de abrir PR ejecutá `npm run build`, `npm run typecheck` y `npm run lint` para prevenir regresiones.
- Para animaciones GSAP, validá en `npm run dev` que no se disparen errores en consola y que los triggers respeten el hook `useGsapScroll`.

## Commit & Pull Request Guidelines
- Seguimos convenciones estilo Conventional Commits (`feat:`, `fix:`, `chore:`). Usa español en la descripción larga si aporta contexto.
- Cada PR debe incluir: resumen funcional, capturas o vídeo de la UI, y checklist de scripts ejecutados.
- Vinculá issues o tickets usando referencias (`Closes #ID`) cuando corresponda.

## Deployment Notes
- Azure Static Web Apps usa `dist/` como artefacto y `staticwebapp.config.json` ya define el fallback SPA. Asegurate de actualizar metadatos (`index.html`) antes de cada release.
