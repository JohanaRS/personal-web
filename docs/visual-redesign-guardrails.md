# Human Evolution — Visual Redesign Only

## Instrucción global y obligatoria

El objetivo de este proyecto es exclusivamente evolucionar la identidad estética y visual del sitio existente joharios.com hacia la nueva dirección creativa Human Evolution — Human-Centered Editorial.

Este trabajo debe tratarse como un **Visual-Only Refactor**, no como una reconstrucción, migración, reestructuración funcional ni rediseño de producto.

Estas restricciones tienen prioridad sobre cualquier instrucción posterior relacionada con el rediseño. Ante cualquier contradicción, prevalecen estas restricciones.

## 1. Principio fundamental

La versión resultante debe ser funcionalmente equivalente a la versión actual.

Todo lo que funciona antes del rediseño debe continuar funcionando exactamente de la misma manera después.

El único cambio esperado por el usuario final es la experiencia estética y visual.

## 2. Cambios autorizados

Se permite modificar exclusivamente:

- Paleta cromática.
- Design tokens.
- Variables CSS relacionadas con presentación.
- Tipografías de la interfaz, excluyendo el logo.
- Jerarquías tipográficas.
- Espaciados, márgenes y paddings.
- Fondos, bordes, sombras y radios.
- Estilos visuales de componentes existentes.
- Composición visual de las secciones existentes, sin modificar su contenido, orden lógico ni comportamiento.
- Layout responsive.
- Iconografía exclusivamente decorativa.
- Elementos gráficos abstractos y decorativos.
- Transiciones y microanimaciones exclusivamente visuales.
- Estilos de gráficos y reportes, preservando sus datos y lógica.
- Ajustes de accesibilidad relacionados con la presentación visual.

Priorizar cambios en la capa de presentación, CSS, Tailwind, design tokens y propiedades visuales de componentes existentes.

## 3. Cambios estrictamente prohibidos

No modificar, eliminar, sustituir, regenerar ni refactorizar:

### Contenido y marca

- Textos, títulos, subtítulos y descripciones existentes.
- Copywriting comercial.
- Servicios, nombres y categorías.
- Propuesta de valor.
- Credenciales, experiencia y certificaciones.
- Preguntas frecuentes y respuestas.
- Logo original, favicon y fotografías.
- Traducciones y contenido localizado.
- Textos y destinos de los CTA existentes.

No agregar contenido comercial nuevo, testimonios, métricas, servicios ni afirmaciones profesionales.

### Funcionalidad

- Lógica de negocio.
- Algoritmos y cálculos.
- Validaciones de formularios.
- Event handlers.
- Flujos de usuario.
- Estado de la aplicación.
- Hooks funcionales.
- Persistencia de datos.
- LocalStorage, SessionStorage y cookies.
- Generación y descarga de reportes.
- Comportamiento de recursos interactivos.
- Contratos de componentes relacionados con funcionalidad.

### Arquitectura e infraestructura

- Arquitectura de la aplicación.
- Rutas y URLs.
- Redirects y rewrites.
- Middleware.
- APIs y endpoints.
- Server Actions.
- Autenticación y autorización.
- Bases de datos, esquemas y migraciones.
- Variables de entorno.
- Secrets y credenciales.
- Configuraciones de deployment.
- Configuraciones de Vercel.
- Dominios y DNS.
- Configuraciones de seguridad.
- Dependencias y versiones existentes, salvo aprobación explícita.
- Archivos de configuración funcionales.

### Integraciones y servicios externos

Preservar exactamente todas las integraciones existentes, incluyendo, cuando corresponda:

- Calendly.
- WhatsApp.
- Formularios de contacto.
- Servicios de email.
- Analytics.
- Tracking de conversiones.
- Eventos personalizados.
- Integraciones con terceros.
- Growth OS / Crecer.
- Cualquier otra integración detectada durante el discovery.

No modificar aplicaciones externas vinculadas al sitio.

### SEO

Preservar:

- Metadata.
- Titles y descriptions.
- Canonical URLs.
- Open Graph.
- Structured data.
- Sitemap.
- Robots.
- URLs indexadas.
- Jerarquía semántica del contenido.
- Identificadores utilizados por integraciones o tracking.

## 4. Estrategia de implementación

Antes de implementar:

1. Inspeccionar el repositorio y documentar el estado actual.
2. Identificar las capas de presentación y funcionalidad.
3. Establecer un baseline funcional y visual.
4. Identificar los archivos que pueden modificarse exclusivamente por razones estéticas.
5. Identificar los archivos y configuraciones protegidos.
6. Registrar cualquier riesgo de regresión.

Durante la implementación:

- Reutilizar componentes existentes.
- Aplicar cambios incrementales y de alcance reducido.
- Evitar reescrituras completas de archivos.
- No realizar refactors oportunistas.
- No eliminar código por considerarlo innecesario.
- No modificar funcionalidades para simplificar la implementación visual.
- No realizar tareas de mantenimiento ajenas al alcance.
- Preservar los contratos y comportamientos de los componentes.
- Mantener cambios fácilmente reversibles.
- Revisar el diff de cada iteración.

Si un cambio visual requiere modificar lógica, configuración, contenido, dependencias o arquitectura, detener esa modificación y solicitar aprobación explícita.

No tomar decisiones funcionales por cuenta propia.

## 5. Control de regresiones

Después de cada etapa:

- Ejecutar build, lint, typecheck y tests disponibles.
- Verificar que no existan errores nuevos.
- Comparar el comportamiento con el baseline.
- Revisar el diff de Git.
- Confirmar que los cambios corresponden exclusivamente a presentación.
- Validar responsive y accesibilidad.
- Verificar que los archivos protegidos no hayan sido modificados.
- Reportar cualquier limitación de las pruebas realizadas.

No corregir problemas preexistentes fuera del alcance. Documentarlos separadamente.

## 6. Deployment

- Trabajar exclusivamente en una rama de rediseño o entorno preview.
- Preservar la versión actual de producción.
- No modificar configuraciones de ambientes.
- No ejecutar migraciones.
- No realizar despliegues a producción.
- No realizar merge a la rama de producción sin aprobación explícita.

## 7. Definition of Done

El rediseño se considera completo únicamente cuando:

- La nueva identidad visual Human Evolution está aplicada.
- El contenido original permanece intacto.
- El logo y las fotografías originales se conservan.
- Todas las funcionalidades mantienen su comportamiento previo.
- Las integraciones existentes funcionan.
- Las configuraciones e infraestructura permanecen intactas.
- No existen regresiones funcionales introducidas por el rediseño.
- El diff ha sido revisado y corresponde al alcance visual autorizado.
- La versión preview ha sido aprobada por la propietaria del sitio.

## 8. Persistencia de estas instrucciones

Guardar estas reglas en el mecanismo de instrucciones persistentes del proyecto, si existe, y documentarlas en `docs/visual-redesign-guardrails.md`.

No sobrescribir instrucciones existentes del proyecto.

Todos los prompts posteriores relacionados con Human Evolution deben respetar estas restricciones.

Antes de comenzar, confirmar la comprensión de estas reglas, identificar posibles conflictos y presentar el plan de trabajo.

No implementar cambios todavía.

---

## Anexo A — Decisiones aprobadas por la propietaria

Estas decisiones complementan las secciones anteriores. Si hubiera un conflicto, prevalecen las secciones 1 a 8.

### A.1 Excepción documental

- Se autoriza crear `docs/` y versionar únicamente `docs/visual-redesign-guardrails.md` y `docs/design-system.md`.
- Se versionan en la rama `v0/visual-redesign` con un commit documental independiente y reversible.

### A.2 Paleta definitiva

La paleta obligatoria y los tokens semánticos derivados están en `docs/design-system.md`. Deep Ocean (`#203C3D`) reemplaza al oliva como color de autoridad. No se puede reinterpretar ni sustituir.

### A.3 Tipografías

- Fraunces para titulares, Inter para cuerpo, navegación y controles, y Manrope solo donde ya se usa (herramientas Pausa).
- No se pueden incorporar nuevas familias.
- No se puede modificar la tipografía embebida en los PDF.

### A.4 Logo y fotografías

- Los assets originales se conservan exactamente. No se pueden recolorear, regenerar, editar ni sustituir.
- El logo tiene fondo blanco opaco, así que siempre debe ir sobre una superficie clara compatible. El header se mantiene claro.

### A.5 Fuera de alcance: interior de herramientas y Growth OS

No se puede modificar el interior de las herramientas interactivas (Radar/Rueda de Liderazgo, Rueda de la Vida, Ikigai Profesional, Pausa, Pausa Estratégica) ni `/growth-os`. Esto incluye sus gráficos, reportes, exportaciones, cálculos, persistencia, analytics, state management, `brand.ts`, kits PDF y fuentes embebidas.

La página pública `/recursos` y sus cards de acceso sí están dentro del alcance.

Que un archivo quede fuera de la allowlist no garantiza su aislamiento visual. Antes de cambiar tokens globales hay que auditar qué subárboles los consumen. El aislamiento se resuelve solo en la capa de presentación y sin cambios de lógica ni de arquitectura.

### A.6 Exclusiones adicionales

- No implementar modo oscuro.
- No eliminar código aparentemente huérfano.
- No consolidar rutas duplicadas.
- No modificar `ignoreBuildErrors`.
- No actualizar dependencias.
- No corregir deuda técnica ajena al rediseño.
- No modificar SEO, metadata, tracking, configuraciones, integraciones ni infraestructura.
- No revertir cambios previos sin aprobación explícita.

## Anexo B. Rediseño 2027 del sitio completo

Decisiones aprobadas por Joha en diciembre de 2026. Donde contradicen a las secciones 1 a 8 o al anexo A, prevalecen estas.

- **Alcance:** todo el sitio público, incluidos los textos, el menú, el pie, `/growth-os` y la presentación de las herramientas.
- **Mensaje:** la landing habla primero a personas. Eslogan: «La claridad empieza con una pausa». Coaching personal: «Pará. Escuchate. Elegí.» Coaching ejecutivo: «Para autoliderarte y mejorar sin romperte en el intento.»
- **Precios:** en coaching personal se recomienda el proceso de 8 sesiones (USD 288) y se presenta la sesión individual (USD 40) como opción a tu ritmo, con valor propio. Coaching ejecutivo y el resto de los servicios se cotizan, sin precio publicado.
- **Duración:** las sesiones de coaching son de 1 hora.
- **Tipografías:** Newsreader para títulos y Manrope para cuerpo y controles.
- **Metadata:** el título y la descripción general siguen al nuevo eslogan. El dominio declarado es `https://www.joharios.com`, también en el PDF del Radar.
- **Herramientas:** cambian colores, tipografía y botones con la clase `.he-tool`. No cambian los cálculos, la persistencia ni el contenido de los reportes y PDF.
- **Siguen vigentes:** no incorporar dependencias, no modificar los assets originales de logo y fotos (las páginas usan copias livianas `*-web.jpg`), no tocar integraciones ni configuración.
