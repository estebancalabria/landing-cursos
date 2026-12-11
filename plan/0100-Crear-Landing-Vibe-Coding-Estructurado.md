# 0100 – Plan de Implementación Landing Vibe Coding Estructurado

## A. Resumen de la solución
Landing single-page enfocada en captar leads para la clase gratuita y convertir preventa. Hero con propuesta de valor clara, foto del instructor prominente y CTA destacados. Desarrollo mobile-first con narrativa que acompaña el recorrido del visitante desde descubrimiento hasta la acción de compra, reforzando credibilidad mediante resultados, metodología y entregables tangibles.

## B. Concepto visual
- **Identidad**: paleta tecnológica con base en azules profundos y acentos eléctricos (cyan/turquesa) combinados con neutros cálidos para balancear la cercanía del instructor. Sombras suaves y brillos discretos para resaltar componentes clave.
- **Tipografía**: mantener Space Grotesk (headings) + Inter (body) ya configuradas, reforzando contraste de pesos y jerarquías. Ajustar tamaños para lectura cómoda en mobile.
- **Composición**: hero dividido en dos columnas (mobile stacked) con foto del instructor recortada sobre fondo degradado, acompañada por badge del curso y CTA. Sección de entregables tipo “case board” con tarjetas superpuestas y conectores que sugieran flujo de trabajo. Ilustración del robot como asset companion en secciones de metodología/entregables.
- **Animaciones**: micro-animaciones con GSAP para revelar secciones (fade/slide) y resaltar CTA; transiciones sutiles al hacer hover en beneficios/resultados.

## C. Estructura de la página
1. **Hero** – Nombre del curso, tagline, pain/solución, datos clave, CTA clase gratuita + link rápido al programa, foto del instructor y robot acompañando sin competir.
2. **Confianza inicial** – Credenciales verificadas del instructor y logos de herramientas IA (OpenAI Codex, Claude Code).
3. **Para quién es** – Segmentos target con iconografía diferenciada y disclaimers.
4. **Resultados de aprendizaje** – Grid narrativo que conecta objetivos con beneficios prácticos.
5. **Metodología con agentes** – Diagrama del flujo Idea→…→Code Review y robot como guía visual.
6. **Programa de las 5 clases** – Timeline vertical responsive con detalle por clase y estados pendientes marcados.
7. **Qué te llevás** – Sección heroica de entregables (board visual) destacando prototipo, método, plantillas, documentación, repo, herramientas testing.
8. **Instructor** – Foto mayor, bio resumida, insignia MCT, enlaces sociales.
9. **Información práctica** – Tabla responsive, tag de “fechas a confirmar”.
10. **Precio y preventa** – Módulo comparativo lista/preventa con CTA “Reservar” y botón secundario WhatsApp, indicación clara de integraciones pendientes.
11. **Preguntas frecuentes** – Acordeón con estado pendiente marcado cuando aplique.
12. **Capacitación para equipos** – Callout diferenciado con CTA a formulario/WhatsApp.
13. **Footer** – Contacto directo, enlaces legales futuros.

## D. Componentes
- `HeroSection`: layout doble columna, badges, CTA, integración imagen instructor + robot.
- `TrustStrip`: contenedor para credenciales y logos IA.
- `AudienceSection`: cards segmentadas con iconos.
- `OutcomesSection`: grid de resultados con iconografía/GSAP reveal.
- `MethodFlow`: diagrama con timeline + robot pointer.
- `CurriculumTimeline`: timeline 5 clases con estados pendientes.
- `DeliverablesShowcase`: tablero visual con tarjetas apiladas para cada entregable.
- `InstructorSection`: perfil completo con insignias.
- `PracticalInfo`: tabla/stack responsive.
- `PricingModule`: panel preventa + link a pago externo.
- `FAQSection`: acordeón.
- `TeamCTA`: bloque final equipos.
- `Header`/`Footer`: actualizar navegación ancla y CTA.

## E. Recursos visuales
- **Fotografía instructor**: `public/assets/images/00PerfilCuadrada.jpg` (existente). Se adaptará a cutout con fondo degradado y borde luminoso.
- **Robot amistoso**: crear ilustración original (SVG/PNG) alineada al estilo del curso; recurso definitivo, sin placeholders.
- **Logos OpenAI Codex y Claude Code**: obtener versiones oficiales (vector/PNG) y optimizarlas para la web.
- **Representación entregables**: generar assets internos (cards, mockups de repo, checklist) dentro del propio proyecto React utilizando Tailwind y recursos gráficos exportados cuando sea necesario.

## F. Funcionalidades
- **Implementables inmediatamente**:
  - Navegación por anclas con header sticky.
  - CTA primarios y secundarios (WhatsApp) vinculados a URLs reales cuando estén disponibles.
  - Animaciones de scroll con GSAP (no bloqueantes sin JS).
- **Dependientes de servicios externos/decisiones**:
  - Formulario real de preinscripción y gestión de leads (integración con ESP/CRM).
  - Botones de pago (Mercado Pago, PayPal, Wise) con links finales.
  - Automatización de correos de confirmación.
  - FAQs cuyas respuestas dependen de definiciones pendientes (licencias, horarios, certificados).

## G. Archivos a crear o modificar
- `src/App.tsx`: organizar secciones en orden propuesto.
- `src/components/layout/Header.tsx` / `Footer.tsx`: actualizar navegación, CTA, info contacto.
- `src/components/layout/Section.tsx`: extender props sólo de ser necesario.
- `src/components/ui/PrimaryButton.tsx` y componentes existentes reutilizados.
- Nuevos componentes únicamente cuando aporten valor directo (p.ej. `TrustStrip`, `DeliverablesShowcase`, `PricingModule`).
- `src/sections/*`: crear/actualizar secciones listadas.
- `src/hooks/useGsapScroll.ts`: ajustar para nuevas animaciones si fuese necesario.
- `src/index.css` / `tailwind.config.ts`: definir tokens extra si se requieren.
- `public/assets/images/`: incorporar robot y logos oficiales.
- `index.html`: actualizar meta/OG para curso cuando se definan textos finales.

## H. Plan de implementación
1. **Consolidar contenido**: validar con Esteban qué copy está confirmado y qué datos siguen pendientes (lista en I).
2. **Preparar assets internos**: foto recortada, ilustración del robot, logos IA oficiales.
3. **Estructurar código**: crear secciones y componentes necesarios directamente en React/Tailwind.
4. **Integrar contenido**: cargar textos confirmados, etiquetar información pendiente dentro de la UI.
5. **Afinar visuales/animaciones**: aplicar estilos y GSAP manteniendo performance y accesibilidad.
6. **Configurar CTA**: enlazar botones a URLs reales o indicar claramente “Integración pendiente”.
7. **QA manual**: revisión en mobile y desktop por parte del equipo (sin automatizaciones).

## I. Decisiones pendientes críticas
- Fechas exactas clase gratuita y curso; horarios/días.
- Distribución final Clase 5 y detalle de contenidos.
- Herramientas IA definitivas y stack del proyecto integrador.
- Requisitos previos, licencias necesarias, política de grabaciones/certificados.
- Cupo mínimo/máximo, política de cancelación/devolución.
- Precio en USD, medios de pago confirmados, responsable de facturación.
- Datos concretos para preguntas frecuentes (respuestas 1,3,4,5,7,8).
- Métricas o resultados a mostrar (una vez disponibles), testimonios reales, clientes autorizados.
- Confirmación y provisión de logos oficiales y asset del robot.

## J. Criterios de aceptación
- Hero muestra foto del instructor, robot amigable y CTA clase gratuita visibles en mobile en el primer viewport.
- Navegación fluida via anclas, header sticky en mobile y desktop.
- Secciones cubren los 11 bloques prioritarios del documento con copy aprobado o indicación explícita de “Dato pendiente”.
- Sección entregables presenta representación visual completa de los seis outputs.
- Logos oficiales de OpenAI Codex y Claude Code visibles en sección confianza.
- Botones preventa y WhatsApp presentes con enlaces reales o texto “Integración pendiente”.
- FAQ funcional con acordeón y estados pendientes destacados.
- Página responde adecuadamente en dispositivos ≥320px y ≥1440px (layout consistente).
- Animaciones GSAP no bloquean contenido si JS falla.
- Validación se realiza manualmente; no se ejecutan pruebas automatizadas ni comandos adicionales fuera de la implementación directa.
